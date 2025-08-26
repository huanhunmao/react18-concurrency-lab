type Listener = () => void

function createStore(initial = 0){
  let value = initial
  const subs = new Set<Listener>()
  return {
    getSnapshot: () => value,
    subscribe: (fn: Listener) => { subs.add(fn); return () => subs.delete(fn) },
    set: (v: number) => { value = v; subs.forEach(fn=>fn()) }
  }
}

export const counterStore = createStore(0)
