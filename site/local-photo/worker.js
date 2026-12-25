// MediaPipe's WASM loader uses importScripts, which requires a classic worker.
let segmenter
self.onmessage=async ({data:{image,keypoint}})=>{
  try{
    const {createSegmenter,select}=await import('./segment.mjs')
    segmenter??=await createSegmenter()
    const mask=select(segmenter,image,keypoint)
    self.postMessage(mask,[mask.buffer])
  }catch{
    self.postMessage(null)
  }finally{image.close()}
}
