import { useEffect, useRef } from 'react'

/** Smooth custom cursor — hidden on touch devices. */
export default function Cursor() {
  const wrap = useRef<HTMLDivElement>(null)
  const dot  = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // hide on touch
    if (window.matchMedia('(pointer: coarse)').matches) {
      document.body.style.cursor = 'auto'
      return
    }

    let rx = 0, ry = 0 // ring delayed position
    let dx = 0, dy = 0 // dot instant position
    let raf = 0

    const onMove = (e: MouseEvent) => {
      dx = e.clientX
      dy = e.clientY
      if (dot.current) {
        dot.current.style.transform = `translate(${dx}px, ${dy}px) translate(-50%, -50%)`
      }
    }

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const tick = () => {
      rx = lerp(rx, dx, 0.12)
      ry = lerp(ry, dy, 0.12)
      if (ring.current) {
        ring.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`
      }
      raf = requestAnimationFrame(tick)
    }

    const onEnterLink = () => document.body.classList.add('cursor-hover')
    const onLeaveLink = () => document.body.classList.remove('cursor-hover')
    const onDragStart  = () => document.body.classList.add('cursor-drag')
    const onDragEnd    = () => document.body.classList.remove('cursor-drag')

    document.addEventListener('mousemove', onMove)
    document.querySelectorAll('a, button, [role="option"], [data-cursor]')
      .forEach(el => { el.addEventListener('mouseenter', onEnterLink); el.addEventListener('mouseleave', onLeaveLink) })

    document.addEventListener('mousedown', onDragStart)
    document.addEventListener('mouseup', onDragEnd)

    raf = requestAnimationFrame(tick)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mousedown', onDragStart)
      document.removeEventListener('mouseup', onDragEnd)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={wrap} id="cursor" aria-hidden="true">
      <div ref={dot} id="cursor-dot" />
      <div ref={ring} id="cursor-ring" />
    </div>
  )
}
