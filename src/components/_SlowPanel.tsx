import React from 'react'

export default function SlowPanel(){
  // 模拟较慢的资源/初始化
  const [ready, setReady] = React.useState(false)
  React.useEffect(()=>{
    const t = setTimeout(()=> setReady(true), 1200)
    return ()=> clearTimeout(t)
  }, [])

  if(!ready) throw new Promise(()=>{}) // 触发 Suspense fallback（示意用法）

  return (
    <div>
      <strong>已加载的子面板</strong>
      <p className="muted">这里模拟了慢资源，实际可用于代码分割/数据请求框架。</p>
    </div>
  )
}
