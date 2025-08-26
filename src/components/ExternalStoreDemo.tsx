import React from 'react'
import { counterStore } from '../utils/store'

export default function ExternalStoreDemo(){
  const value = React.useSyncExternalStore(counterStore.subscribe, counterStore.getSnapshot)
  return (
    <div className="row">
      <button onClick={()=>counterStore.set(value+1)}>外部 store +1</button>
      <span>value: {value}</span>
      <span className="muted">通过 useSyncExternalStore 保证并发下一致快照</span>
    </div>
  )
}
