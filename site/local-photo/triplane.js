// The TripoSR ONNX decoder expects one 120-vector per sample. Sample each
// feature plane once per pair, then gather the three blocks in small batches.
function planes(features,n){
  const out=new Float32Array(3*n*n*40)
  for(let plane=0;plane<3;plane++)for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    // GridSample's align_corners=false maps [-1,1] to [-.5,63.5].
    const x=(i+.5)*64/n-.5,y=(j+.5)*64/n-.5
    const a=Math.floor(x),b=Math.floor(y),dx=x-a,dy=y-b
    for(let c=0;c<40;c++){
      const base=(plane*40+c)*4096
      function sample(u,v){return u>=0&&u<64&&v>=0&&v<64?features[base+v*64+u]:0}
      out[((plane*n+j)*n+i)*40+c]=
        (sample(a,b)*(1-dx)+sample(a+1,b)*dx)*(1-dy)+
        (sample(a,b+1)*(1-dx)+sample(a+1,b+1)*dx)*dy
    }
  }
  return out
}

export async function volume(ort,decoder,features,n,progress,foreground){
  const batch=8192,xy=n*n,count=xy*n
  const planesData=planes(features,n)
  const density=new Float32Array(count),colors=new Uint8Array(3*count)
  const input=new Float32Array(batch*120)
  for(let start=0;start<count;start+=batch){
    if(start&&start%(batch*4)===0)await new Promise(resolve=>setTimeout(resolve,0))
    await foreground?.()
    const length=Math.min(batch,count-start)
    for(let i=0;i<length;i++){
      const j=start+i,x=j%n,y=(j/n|0)%n,z=j/xy|0
      let src=(x+y*n)*40,to=i*120
      for(let c=0;c<40;c++)input[to++]=planesData[src++]
      src=(xy+x+z*n)*40
      for(let c=0;c<40;c++)input[to++]=planesData[src++]
      src=(2*xy+y+z*n)*40
      for(let c=0;c<40;c++)input[to++]=planesData[src++]
    }
    const tensor=new ort.Tensor('float32',input.subarray(0,length*120),[length,120])
    const result=await decoder.run({features:tensor})
    density.set(result.density.data,start)
    const rgb=result.color.data
    for(let i=0;i<rgb.length;i++)colors[3*start+i]=Math.round(255*rgb[i])
    result.color.dispose()
    result.density.dispose()
    tensor.dispose()
    progress?.((start+length)/count)
  }
  return {n,density,colors}
}
