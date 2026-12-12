import { useEffect, useState } from 'react'
export function useMedia(q: string): boolean {
  const [m, setM] = useState<boolean>(() => typeof matchMedia !== 'undefined' && matchMedia(q).matches)
  useEffect(() => { const mq = matchMedia(q); const f = () => setM(mq.matches); mq.addEventListener('change', f); f(); return () => mq.removeEventListener('change', f) }, [q])
  return m
}
export const useReducedMotion = (): boolean => useMedia('(prefers-reduced-motion: reduce)')
