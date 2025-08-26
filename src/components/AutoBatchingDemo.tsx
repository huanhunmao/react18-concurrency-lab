import React from 'react'

export default function AutoBatchingDemo(){
  const [a, setA] = React.useState(0)
  const [b, setB] = React.useState(0)
  const renders = React.useRef(0); renders.current++

  function handleTimeout(){
    setTimeout(()=>{
      setA(x=>x+1)
      setB(x=>x+1)
      // React 18 下：即使在 setTimeout 中也会自动批处理 -> 仅一次渲染
    }, 0)
  }

  return (
    <div>
      <button onClick={handleTimeout}>跨事件批处理 +1</button>
      <div className="row">
        <span>A: {a}</span>
        <span>B: {b}</span>
        <span className="muted">renders: {renders.current}</span>
      </div>
    </div>
  )
}
