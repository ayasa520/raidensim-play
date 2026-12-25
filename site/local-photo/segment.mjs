import {FilesetResolver,InteractiveSegmenter} from './vision_bundle.mjs'

export async function createSegmenter(){
  const files=await FilesetResolver.forVisionTasks(new URL('wasm',import.meta.url).href)
  return InteractiveSegmenter.createFromOptions(files,{
    baseOptions:{modelAssetPath:new URL('magic_touch.tflite',import.meta.url).href,delegate:'CPU'},
    outputCategoryMask:true,outputConfidenceMasks:false
  })
}

export function select(segmenter,image,keypoint){
  const result=segmenter.segment(image,{keypoint})
  try{
    const {width,height}=result.categoryMask
    if(width!==image.width||height!==image.height)throw Error('Unexpected mask size')
    const data=result.categoryMask.getAsUint8Array()
    const foreground=data[Math.floor(keypoint.y*height)*width+Math.floor(keypoint.x*width)]
    return Uint8Array.from(data,pixel=>Number(pixel===foreground))
  }finally{result.close()}
}
