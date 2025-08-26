import React from 'react'

export default function DeferredList({ rawItems }: { rawItems: string[] }){
  const [q, setQ] = React.useState('')
  const deferredQ = React.useDeferredValue(q)

  const filtered = React.useMemo(()=>{
    // 模拟昂贵计算
    let burn = 0; for(let i=0;i<1_500_000;i++) burn += i%3
    return rawItems.filter(x => x.includes(deferredQ)).slice(0, 3000)
  }, [rawItems, deferredQ])

  return (
    <div>
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="昂贵计算用旧值，保证顺滑" />
      <div className="muted">即时显示：{q} / 计算使用：{deferredQ}</div>
      <ul>
        {filtered.map((x, i)=><li key={i}>{x}</li>)}
      </ul>
    </div>
  )
}
