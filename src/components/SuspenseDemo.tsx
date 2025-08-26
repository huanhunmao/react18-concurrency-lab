import React from 'react'
const SlowPanel = React.lazy(()=> import('./_SlowPanel'))

export default function SuspenseDemo(){
  return (
    <React.Suspense fallback={<div>加载中…（Suspense 占位）</div>}>
      <SlowPanel />
    </React.Suspense>
  )
}
