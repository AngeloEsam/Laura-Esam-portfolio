import { useEffect, useRef, useState } from 'react'

interface Props { onDone: () => void }

/** Full-screen loading reveal — counts to 100 then slides away. */
export default function Loader({ onDone }: Props) {
  const [count, setCount] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const raf = useRef(0)
  const start = useRef(performance.now())

  useEffect(() => {
    const duration = 1600
    const tick = (now: number) => {
      const p = Math.min(1, (now - start.current) / duration)
      // ease-out expo
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p)
      setCount(Math.floor(eased * 100))
      if (p < 1) {
        raf.current = requestAnimationFrame(tick)
      } else {
        // slight pause then leave
        setTimeout(() => {
          setLeaving(true)
          setTimeout(onDone, 900)
        }, 180)
      }
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [onDone])

  return (
    <div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
      style={{
        background: '#0a0a0a',
        transform: leaving ? 'translateY(-100%)' : 'translateY(0)',
        transition: leaving ? 'transform 0.9s cubic-bezier(0.76, 0, 0.24, 1)' : 'none',
      }}
    >
      {/* Grain */}
      <div className="grain absolute inset-0 pointer-events-none" aria-hidden />

      {/* Name */}
      <p
        className="font-display text-[clamp(1.4rem,4vw,2.4rem)] text-ink/80 tracking-[0.2em] uppercase"
        style={{ opacity: leaving ? 0 : 1, transition: 'opacity 0.4s' }}
      >
        Laura Esam William
      </p>

      {/* Counter */}
      <p
        className="font-display text-[clamp(5rem,18vw,14rem)] text-ink leading-none mt-2 tabular-nums"
        style={{ opacity: leaving ? 0 : 1, transition: 'opacity 0.3s' }}
      >
        {String(count).padStart(3, '0')}
      </p>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-sur2">
        <div
          className="h-full bg-gold"
          style={{ width: `${count}%`, transition: 'width 0.08s linear' }}
        />
      </div>
    </div>
  )
}
