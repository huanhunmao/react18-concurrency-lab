import React from 'react'

export default function TransitionSearch({ items }: { items: string[] }){
  const [q, setQ] = React.useState('')
  const [list, setList] = React.useState(items.slice(0, 2000))
  const [isPending, startTransition] = React.useTransition()

  function onChange(e: React.ChangeEvent<HTMLInputElement>){
    const v = e.target.value
    setQ(v) // 紧急更新：输入“秒回显”
    startTransition(()=>{
      // 非紧急：重算/渲染可被打断
      const filtered = items.filter(x => x.includes(v))
      setList(filtered.slice(0, 5000))
    })
  }

  return (
    <div>
      <input value={q} onChange={onChange} placeholder="输入关键字（可疯狂打字）" />
      {isPending && <span className="muted"> 计算中…</span>}
      <ul>
        {list.map((x, i)=><li key={i}>{x}</li>)}
      </ul>
    </div>
  )
}
