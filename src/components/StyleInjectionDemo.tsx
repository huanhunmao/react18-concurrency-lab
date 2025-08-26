import React from 'react'

export default function StyleInjectionDemo(){
  const [color, setColor] = React.useState('#2563eb')

  React.useInsertionEffect(()=>{
    const style = document.createElement('style')
    style.textContent = `.insertion-demo-btn{ background:${color}; color:white; border:none; padding:8px 10px; border-radius:8px }`
    document.head.appendChild(style)
    return () => { document.head.removeChild(style) }
  }, [color])

  return (
    <div className="row">
      <button className="insertion-demo-btn">样式优先注入</button>
      <input type="color" value={color} onChange={e=>setColor(e.target.value)} />
      <span className="muted">useInsertionEffect：在 DOM 变更前插入样式，避免 FOUC</span>
    </div>
  )
}
