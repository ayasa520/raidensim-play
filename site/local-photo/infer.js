import {volume} from './triplane.js'

// This worker never sends pixels anywhere. Runtime, WASM and both sets of
// ONNX weights are resolved against the local origin of the simulator.
const asset=name=>new URL(name,import.meta.url).href
const progress=message=>self.postMessage({progress:message})
const mean=[.485,.456,.406],std=[.229,.224,.225]
// A single ONNX call is atomic. Park between passes and between decoder
// batches while the editor's tab is in the background.
let paused,resume
function foreground(){return paused}
function visibility(hidden){
  if(hidden&&!paused)paused=new Promise(resolve=>resume=resolve)
  if(!hidden&&paused){resume();paused=resume=null}
}
function tensor(ort,{width:w,height:h,data},normalize){
  const pixels=new Float32Array(w*h*3)
  for(let c=0;c<3;c++)for(let i=0;i<w*h;i++){
    const v=data[4*i+c]/255
    pixels[c*w*h+i]=normalize?(v-mean[c])/std[c]:v
  }
  return new ort.Tensor('float32',pixels,[1,3,h,w])
}

async function runtime(mode){
  const ort=await import('./ort.'+mode+'.min.mjs')
  ort.env.wasm.numThreads=1
  ort.env.wasm.proxy=false
  return ort
}

async function estimate(frame){
  // The Q8 depth model has many small CPU ops. WASM is faster for a
  // single pass than transferring its tensors back and forth to WebGPU.
  const ort=await runtime('wasm')
  const net=await ort.InferenceSession.create(asset('depth-v2-small-q8.onnx'))
  await foreground()
  const {predicted_depth:result}=await net.run({pixel_values:tensor(ort,frame,true)})
  const [,height,width]=result.dims
  const data=result.data.slice()
  await net.release()
  self.postMessage({width,height,data},[data.buffer])
}

async function encode(frame,mode){
  const gpu=mode==='webgpu',ort=await runtime(mode)
  const external='triplane_q8.onnx.data'
  const backend=gpu?'显卡':'处理器'
  await foreground()
  progress('正在准备完整重建 · '+backend)
  const net=await ort.InferenceSession.create(asset('triplane_q8.onnx'),{
    executionProviders:[mode],externalData:[{path:external,data:asset(external)}]
  })
  try{
    await foreground()
    progress(gpu?'显卡正在重建物体的正面和背面…':'处理器正在重建物体，可能需要几分钟，可随时停止。')
    const {triplane}=await net.run({image:tensor(ort,frame,false)})
    return triplane.data.slice()
  }finally{await net.release()}
}

async function reconstruct(frame){
  // A software fallback adapter still presents the WebGPU API and can
  // run orders of magnitude slower than WASM. Use real adapters only.
  const adapter=await self.navigator.gpu?.requestAdapter({powerPreference:'high-performance'}).catch(()=>null)
  const gpu=adapter&&!adapter.info?.isFallbackAdapter&&!adapter.isFallbackAdapter
  let codes
  if(gpu)try{codes=await encode(frame,'webgpu')}catch{
    progress('正在切换到处理器模式…')
  }
  if(!codes)codes=await encode(frame,'wasm')
  await foreground()
  const ort=await runtime('wasm')
  const decoder=await ort.InferenceSession.create(asset('decoder.onnx'))
  const result=await volume(ort,decoder,codes,96,t=>{
    progress('正在提取曲面和颜色 · '+Math.round(t*100)+'%')
  },foreground)
  await decoder.release()
  self.postMessage(result,[result.density.buffer,result.colors.buffer])
}

self.onmessage=async({data:{frame,whole,hidden}})=>{
  if(hidden!==undefined)return visibility(hidden)
  try{
    await foreground()
    if(whole)await reconstruct(frame)
    else await estimate(frame)
  }catch{
    self.postMessage({error:whole?'完整重建未完成，保留原来的预览。':'深度模型不可用，已保留按轮廓计算的曲面。'})
  }
}
