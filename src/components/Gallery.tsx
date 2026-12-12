import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects, selected, thumb, ratio } from '../data/projects'
import { useReducedMotion } from '../hooks/useMedia'

gsap.registerPlugin(ScrollTrigger)

interface Props { onOpen: (p: number, i: number) => void }

const N = selected.length
const clamp = (v: number, lo = 0, hi = N - 1) => Math.max(lo, Math.min(hi, v))

/* Visual configs per card index — different sizes/offsets create rhythm */
const SIZES: Array<{ h: string; vOff: string }> = [
  { h: '62%', vOff: '-4%' },
  { h: '74%', vOff: '6%'  },
  { h: '54%', vOff: '-10%'},
  { h: '78%', vOff: '0%'  },
  { h: '60%', vOff: '8%'  },
  { h: '70%', vOff: '-6%' },
  { h: '56%', vOff: '4%'  },
  { h: '76%', vOff: '-2%' },
  { h: '64%', vOff: '10%' },
  { h: '72%', vOff: '-8%' },
  { h: '58%', vOff: '2%'  },
  { h: '80%', vOff: '-4%' },
]

interface State {
  pos: number; tgt: number; vel: number
  drag: boolean; sx: number; sp: number; moved: number
  raf: number; vis: boolean
}

export default function Gallery({ onOpen }: Props) {
  const stage   = useRef<HTMLDivElement>(null)
  const cards   = useRef<Array<HTMLButtonElement | null>>([])
  const info    = useRef<HTMLDivElement>(null)
  const s       = useRef<State>({ pos: 0, tgt: 0, vel: 0, drag: false, sx: 0, sp: 0, moved: 0, raf: 0, vis: true })
  const reduced = useReducedMotion()
  const [idx, setIdx] = useState(0)

  /* ── gap between card centers ─────────────────────────────────────── */
  const gap = (): number => {
    const el = stage.current
    if (!el) return 320
    return Math.min(el.clientWidth * 0.28, 420)
  }

  /* ── render card positions ────────────────────────────────────────── */
  const draw = useCallback(() => {
    const el = stage.current; if (!el) return
    const g = gap()
    const { pos } = s.current
    cards.current.forEach((c, i) => {
      if (!c) return
      const d = i - pos
      const a = Math.abs(d)
      if (a > 5.5) { c.style.visibility = 'hidden'; return }
      c.style.visibility = 'visible'

      const cfg  = SIZES[i % SIZES.length]
      const baseScale = 1 - a * 0.11
      const scale = Math.max(0.55, baseScale)
      const vBase = parseFloat(cfg.vOff) / 100
      const y     = d * d * el.clientHeight * 0.03 + vBase * el.clientHeight * (1 - scale)

      c.style.transform  = `translate(-50%, -50%) translateX(${d * g}px) translateY(${y}px) scale(${scale})`
      c.style.zIndex     = String(100 - Math.round(a * 10))
      c.style.opacity    = String(Math.max(0.28, 1 - a * 0.2))
      c.style.filter     = a > 0.5 ? `brightness(${Math.max(0.55, 1 - a * 0.17)})` : 'brightness(1)'
      c.style.height     = cfg.h
    })
    const r = Math.round(pos); setIdx(p => p === r ? p : r)
  }, [])

  /* ── animation loop ───────────────────────────────────────────────── */
  const tick = useCallback(() => {
    const st = s.current; st.raf = 0
    if (!st.drag) { st.tgt = clamp(st.tgt + st.vel); st.vel *= 0.88; if (Math.abs(st.vel) < 0.0005) st.vel = 0 }
    st.pos += (st.tgt - st.pos) * (reduced ? 1 : 0.1)
    if (Math.abs(st.tgt - st.pos) < 0.0003) st.pos = st.tgt
    draw()
    if (st.drag || st.vel || Math.abs(st.pos - st.tgt) > 0.0003) kick()
  }, [draw, reduced])

  const kick = useCallback(() => {
    const st = s.current
    if (!st.raf && st.vis) st.raf = requestAnimationFrame(tick)
  }, [tick])

  const go = (t: number) => { s.current.tgt = clamp(Math.round(t)); kick() }

  /* ── setup ────────────────────────────────────────────────────────── */
  useEffect(() => {
    const el = stage.current; if (!el) return
    const st = s.current

    const io = new IntersectionObserver(([e]) => { st.vis = e.isIntersecting; if (st.vis) kick() })
    io.observe(el)

    const wheel = (e: WheelEvent) => {
      const d = e.deltaX || (e.shiftKey ? e.deltaY : 0)
      if (!d) return
      e.preventDefault()
      go(st.tgt + Math.sign(d) * (Math.abs(d) > 50 ? 1 : 0))
    }
    el.addEventListener('wheel', wheel, { passive: false })

    const onResize = () => draw()
    addEventListener('resize', onResize)
    draw()

    return () => {
      io.disconnect()
      el.removeEventListener('wheel', wheel)
      removeEventListener('resize', onResize)
      cancelAnimationFrame(st.raf); st.raf = 0
    }
  }, [draw, kick])

  /* ── section entrance ─────────────────────────────────────────────── */
  useLayoutEffect(() => {
    const el = stage.current; if (!el) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(el,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
      if (info.current) {
        gsap.fromTo(info.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: 'power3.out',
            scrollTrigger: { trigger: info.current, start: 'top 90%', once: true } })
      }
    })
    return () => mm.revert()
  }, [])

  /* ── drag ─────────────────────────────────────────────────────────── */
  const down = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = s.current
    st.drag = true; st.sx = e.clientX; st.sp = st.tgt; st.moved = 0; st.vel = 0
    e.currentTarget.setPointerCapture(e.pointerId)
    document.body.classList.add('cursor-drag')
  }
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = s.current; if (!st.drag) return
    const dx = e.clientX - st.sx
    st.moved = Math.max(st.moved, Math.abs(dx))
    const n = st.sp - dx / gap()
    st.vel = (n - st.tgt) * 0.5
    st.tgt = Math.max(-0.3, Math.min(N - 0.7, n))
    kick()
  }
  const up = () => {
    const st = s.current; if (!st.drag) return
    st.drag = false
    st.tgt = clamp(Math.round(st.tgt + st.vel * 7))
    st.vel = 0
    kick()
    setTimeout(() => { st.moved = 0 }, 50)
    document.body.classList.remove('cursor-drag')
  }

  const keyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(Math.round(s.current.tgt) + 1) }
    if (e.key === 'ArrowLeft')  { e.preventDefault(); go(Math.round(s.current.tgt) - 1) }
  }

  const click = (i: number) => {
    if (s.current.moved > 6) return
    if (Math.round(s.current.tgt) !== i) { go(i) }
    else { const [p, k] = selected[i]; onOpen(p, projects[p].images.indexOf(k)) }
  }

  const [p] = selected[idx] ?? [0, '']

  return (
    <section id="works" aria-label="Selected works" className="relative overflow-hidden">
      {/* ── Section header ─────────────────────────────────────────────── */}
      <div className="px-[clamp(1.2rem,5vw,5rem)] pt-[clamp(4rem,10vh,8rem)] pb-6 flex items-end justify-between">
        <div>
          <span className="font-sans text-[11px] tracking-[0.25em] uppercase text-mut">Exhibition</span>
          <h2 className="text-[clamp(2.6rem,7.5vw,7rem)] mt-1">Selected<br /><i className="text-gold">works.</i></h2>
        </div>
        <p className="hidden md:block text-right text-sm text-mut max-w-[22ch] leading-relaxed">
          Drag, scroll sideways, or use arrow keys.<br />
          Tap the centred piece to open.
        </p>
      </div>

      {/* ── Carousel stage ─────────────────────────────────────────────── */}
      <div
        ref={stage}
        tabIndex={0}
        role="listbox"
        aria-label="Artwork carousel"
        onKeyDown={keyDown}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        className="relative h-[min(72vh,740px)] overflow-hidden cursor-grab active:cursor-grabbing select-none touch-pan-y focus-visible:outline-none"
        data-cursor
      >
        {selected.map(([pi, ki], i) => {
          const cfg = SIZES[i % SIZES.length]
          return (
            <button
              key={`${pi}-${ki}-${i}`}
              ref={el => { cards.current[i] = el }}
              role="option"
              aria-selected={idx === i}
              aria-label={projects[pi].title}
              tabIndex={idx === i ? 0 : -1}
              onClick={() => click(i)}
              className="absolute left-1/2 top-1/2 will-change-transform focus-visible:outline-none group"
              style={{
                height: cfg.h,
                aspectRatio: String(ratio(ki)),
                maxWidth: '82vw',
                background: '#111',
                boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
              }}
            >
              {/* image */}
              <img
                src={thumb(ki)}
                alt={`${projects[pi].title}`}
                loading={i < 4 ? 'eager' : 'lazy'}
                decoding="async"
                draggable={false}
                className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
              />

              {/* hover overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none flex flex-col justify-end p-5"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 60%)' }}>
                <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-gold">{projects[pi].category}</span>
                <span className="font-display text-lg text-ink mt-0.5">{projects[pi].title}</span>
              </div>

              {/* active indicator dot */}
              {idx === i && (
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold" />
              )}
            </button>
          )
        })}
      </div>

      {/* ── Info bar ───────────────────────────────────────────────────── */}
      <div ref={info} className="px-[clamp(1.2rem,5vw,5rem)] mt-10 flex items-center justify-between gap-6">
        <div className="flex items-baseline gap-4">
          <span className="font-display text-[clamp(2rem,5vw,3.5rem)] text-gold tabular-nums">
            {String(idx + 1).padStart(2, '0')}
          </span>
          <span className="text-mut font-sans text-sm">/ {String(N).padStart(2, '0')}</span>
          <span className="hidden md:block font-display text-xl text-ink ml-2">{p !== undefined ? projects[p].title : ''}</span>
        </div>

        {/* navigation dots */}
        <div className="flex gap-1.5" role="tablist" aria-label="Go to artwork">
          {selected.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={idx === i}
              aria-label={`Artwork ${i + 1}`}
              onClick={() => go(i)}
              className="transition-all duration-300"
              style={{
                width: idx === i ? '20px' : '5px',
                height: '5px',
                borderRadius: '99px',
                background: idx === i ? 'var(--c-gold)' : 'rgba(255,255,255,0.2)',
              }}
            />
          ))}
        </div>
      </div>

      {/* ── Marquee strip ──────────────────────────────────────────────── */}
      <div className="mt-14 border-t border-b border-sur2 py-3 overflow-hidden" aria-hidden>
        <div className="marquee-track flex whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, j) => (
            <span key={j} className="flex gap-16 mr-16">
              {['Graphic Design', 'Book Art', 'Animation', 'Branding', 'Packaging', 'Editorial'].map(t => (
                <span key={t} className="font-display italic text-[clamp(1.4rem,3.5vw,2.6rem)] text-sur2" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.12)' }}>
                  {t}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
