# React 18 并发实验室（Vite + TS）

一站式演示 **React 18 并发渲染范式**：`createRoot`、自动批处理、`startTransition/useTransition`、`useDeferredValue`、`Suspense`、`useId`、`useSyncExternalStore`、`useInsertionEffect`，并内置 **INP/LCP/FPS 指标面板**，用于观测交互质量的提升。

## 快速开始
```bash
pnpm i   # 或 npm i / yarn
pnpm dev # http://localhost:5173
```

## 目录
- `src/components/AutoBatchingDemo.tsx`：自动批处理
- `src/components/TransitionSearch.tsx`：过渡更新（可打断的渲染）
- `src/components/DeferredList.tsx`：推迟昂贵依赖的消费
- `src/components/ExternalStoreDemo.tsx`：并发一致快照协议
- `src/components/StyleInjectionDemo.tsx`：样式注入时机
- `src/components/SuspenseDemo.tsx` + `_SlowPanel.tsx`：懒加载 + Suspense
- `src/components/MetricsPanel.tsx`：INP/LCP/FPS 指标采集
- `src/utils/metrics.ts`：LCP/INP（基于 PerformanceObserver）
- `src/utils/fps.ts`：极简 FPS 估算器

## 实验脚本建议
1. 打开页面，在 **Transition** 示例处快速输入，观察 INP 与 FPS；
2. 切换到 **DeferredValue** 示例，缓慢输入/快速输入对比；
3. 将昂贵循环（示例里 for 循环）注释/开启，对比指标；
4. 使用浏览器 Performance/Profiler 录制一次，观察更新优先级。

## 生产化注意
- `useTransition` 仅包裹**可等待**的更新；输入/光标/按钮反馈需保持紧急更新；
- 对昂贵子树使用 `useDeferredValue` 或拆出 `Suspense` 边界；
- 外部状态统一通过 `useSyncExternalStore` 封装；
- 样式库作者使用 `useInsertionEffect` 避免 FOUC；
- SSR 侧（Next/Remix）打开 **Streaming + 选择性水合** 才能吃满红利。

## License
MIT
