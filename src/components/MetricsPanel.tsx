import React from 'react'
import { onMetric } from '../utils/metrics'
import { startFPS } from '../utils/fps'

export default function MetricsPanel(){
  const [lcp, setLcp] = React.useState<number | null>(null)
  const [inp, setInp] = React.useState<number | null>(null)
  const [fps, setFps] = React.useState<number | null>(null)

  React.useEffect(()=>{
    const off = onMetric((m)=>{
      if(m.name === 'LCP') setLcp(Math.round(m.value))
      if(m.name === 'INP') setInp(Math.round(m.value))
    })
    const stop = startFPS((v)=> setFps(v))
    return ()=>{ off(); stop() }
  }, [])

  return (
    <div className="row">
      <span>LCP: <strong>{lcp ?? '-'}</strong> ms</span>
      <span>INP: <strong>{inp ?? '-'}</strong> ms</span>
      <span>FPS: <strong>{fps ?? '-'}</strong></span>
    </div>
  )
}
