import React from 'react'
import AutoBatchingDemo from './components/AutoBatchingDemo'
import TransitionSearch from './components/TransitionSearch'
import DeferredList from './components/DeferredList'
import ExternalStoreDemo from './components/ExternalStoreDemo'
import StyleInjectionDemo from './components/StyleInjectionDemo'
import SuspenseDemo from './components/SuspenseDemo'
import MetricsPanel from './components/MetricsPanel'

export default function App(){
  const items = React.useMemo(()=> Array.from({length: 35000}, (_,i)=> `Item ${i} — ${'x'.repeat(80)}`), [])

  return (
    <div className="grid">
      <div className="card">
        <h3>指标面板（INP / FPS / LCP）</h3>
        <p className="muted">在使用 Transition / DeferredValue 时，观察交互质量是否提升。</p>
        <MetricsPanel />
      </div>

      <div className="card">
        <h3>自动批处理（Automatic Batching）</h3>
        <p className="muted">跨事件源的多次 setState 合并为一次渲染。</p>
        <AutoBatchingDemo />
      </div>

      <div className="card">
        <h3>Transition：输入即时响应，重渲染可打断</h3>
        <p className="muted">使用 useTransition/startTransition 标记“非紧急更新”。</p>
        <TransitionSearch items={items} />
      </div>

      <div className="card">
        <h3>DeferredValue：昂贵子树吃“旧值”</h3>
        <p className="muted">推迟昂贵计算/渲染的依赖，平滑 UI。</p>
        <DeferredList rawItems={items} />
      </div>

      <div className="card">
        <h3>useSyncExternalStore：一致快照协议</h3>
        <p className="muted">外部数据源（Redux/Zustand/自研）在并发下保持一致读。</p>
        <ExternalStoreDemo />
      </div>

      <div className="card">
        <h3>useInsertionEffect：样式注入时机</h3>
        <p className="muted">库作者用于避免 FOUC，示例为演示用途。</p>
        <StyleInjectionDemo />
      </div>

      <div className="card">
        <h3>Suspense + 懒加载</h3>
        <p className="muted">组件粒度的“优雅等待”。SSR 场景可用 Streaming + 选择性水合。</p>
        <SuspenseDemo />
      </div>
    </div>
  )
}
