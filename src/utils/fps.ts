// 极简 FPS 估算器
import { onMetric } from './metrics'

let last = performance.now()
let frames = 0
let rafId = 0

function tick(){
  frames++; const now = performance.now()
  if(now - last >= 1000){
    const fps = Math.round(frames * 1000 / (now - last))
    frames = 0; last = now
    onMetricListener && onMetricListener(fps)
  }
  rafId = requestAnimationFrame(tick)
}

let onMetricListener: ((fps: number)=>void) | null = null

export function startFPS(cb: (fps: number)=>void){
  onMetricListener = cb
  if(!rafId) rafId = requestAnimationFrame(tick)
  return () => { cancelAnimationFrame(rafId); rafId = 0; onMetricListener = null }
}
