// 轻量指标采集：INP / LCP / FPS（FPS 在 fps.ts 中）
// 仅供教学使用，并不等价于生产可观测性平台。

export type Metric = { name: string; value: number; unit?: string }

const listeners = new Set<(m: Metric)=>void>()
export function onMetric(fn: (m: Metric)=>void){ listeners.add(fn); return ()=>listeners.delete(fn) }
function emit(m: Metric){ listeners.forEach(fn => fn(m)) }

// LCP
try {
  const po = new PerformanceObserver((list) => {
    const entries = list.getEntries()
    const last = entries[entries.length - 1] as any
    if (last) emit({ name: 'LCP', value: last.startTime, unit: 'ms' })
  })
  po.observe({ type: 'largest-contentful-paint', buffered: true as any })
} catch {}

// INP（需要新浏览器）
try {
  const po2 = new PerformanceObserver((list) => {
    for(const entry of list.getEntries() as any){
      // interactionId 汇聚多次事件；这里取最大值
      emit({ name: 'INP', value: entry.interactionId ? entry.duration : entry.duration, unit: 'ms' })
    }
  })
  po2.observe({ type: 'event', buffered: true as any, durationThreshold: 16 }) // 16ms 以上才关心
} catch {}

