import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const Sculpture = lazy(() => import('../scene/Sculpture'))

function hasWebGL(): boolean {
  try { return !!document.createElement('canvas').getContext('webgl') } catch { return false }
}

export default function Hero() {
  const [gl, setGl] = useState(false)
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!hasWebGL()) return
    const idle = (window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback
    if (idle) idle(() => setGl(true), { timeout: 2000 })
    else setTimeout(() => setGl(true), 1000)
  }, [])

  /* ── Entrance animation ───────────────────────────────────────────── */
  useLayoutEffect(() => {
    if (!root.current) return
    const q = gsap.utils.selector(root.current)
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ delay: 0.05 })

      // 1. portrait reveals bottom-to-top
      tl.fromTo('.h-portrait-wrap',
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'power3.inOut' }, 0)

      // 2. LAURA – chars slide up
      tl.fromTo(q('.h-line-a .h-ch'),
        { yPercent: 115 },
        { yPercent: 0, duration: 1.1, ease: 'power3.out', stagger: 0.035 }, 0.3)

      // 3. ESAM – chars slide up with slight delay
      tl.fromTo(q('.h-line-b .h-ch'),
        { yPercent: 115 },
        { yPercent: 0, duration: 1.1, ease: 'power3.out', stagger: 0.035 }, 0.5)

      // 4. tagline + scroll cue
      tl.fromTo(q('.h-meta'),
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.1 }, 0.9)

      // 5. decorative line grows
      tl.fromTo(q('.h-line-deco'),
        { scaleX: 0 },
        { scaleX: 1, duration: 1, ease: 'power3.inOut', transformOrigin: 'left' }, 0.6)
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('.h-portrait-wrap', { clipPath: 'inset(0% 0 0 0)' })
      gsap.set(q('.h-ch, .h-meta, .h-line-deco'), { yPercent: 0, opacity: 1, scaleX: 1 })
    })

    return () => mm.revert()
  }, [])

  /* ── Subtle mouse parallax ────────────────────────────────────────── */
  useEffect(() => {
    if (!root.current) return
    const el = root.current
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0

    const onMove = (e: MouseEvent) => {
      const { innerWidth: W, innerHeight: H } = window
      tx = (e.clientX / W - 0.5) * 18
      ty = (e.clientY / H - 0.5) * 10
    }
    const tick = () => {
      cx += (tx - cx) * 0.05
      cy += (ty - cy) * 0.05
      const portrait = el.querySelector<HTMLElement>('.h-portrait-wrap')
      const nameEl   = el.querySelector<HTMLElement>('.h-name')
      if (portrait) {
        portrait.style.transform = `translate(${cx * -0.3}px, ${cy * -0.3}px)`
      }
      if (nameEl) {
        nameEl.style.transform = `translate(${cx * 0.15}px, ${cy * 0.1}px)`
      }
      raf = requestAnimationFrame(tick)
    }
    el.addEventListener('mousemove', onMove)
    raf = requestAnimationFrame(tick)
    return () => { el.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf) }
  }, [])

  return (
    <section
      id="top"
      ref={root}
      aria-label="Introduction"
      className="relative w-full overflow-hidden"
      style={{ minHeight: '100svh', background: '#0d0d0d' }}
    >

      {/* ── BACKGROUND TEXTURE ─────────────────────────────────────────── */}
      {/* Subtle noise grain */}
      <div aria-hidden className="absolute inset-0 pointer-events-none z-0 opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '256px 256px',
        }} />

      {/* Radial glow behind portrait */}
      <div aria-hidden className="absolute inset-0 pointer-events-none z-0"
        style={{ background: 'radial-gradient(ellipse 55% 65% at 68% 42%, rgba(200,169,110,0.07) 0%, transparent 70%)' }} />

      {/* ── LAYOUT GRID ──────────────────────────────────────────────────
           Desktop: portrait occupies right half, name overlaps left+center
           Mobile:  portrait top, name below
      ─────────────────────────────────────────────────────────────────── */}

      {/* ── PORTRAIT ─────────────────────────────────────────────────── */}
      {/*
        Desktop: positioned right-center, slightly clipped on right edge.
        z-index 2 so name can sit both behind and in front.
      */}
      <div
        className="h-portrait-wrap absolute z-[2] pointer-events-none select-none"
        style={{
          /* position: right half, vertically centered */
          right: 0,
          top: 0,
          bottom: 0,
          width: 'clamp(300px, 46vw, 680px)',
          clipPath: 'inset(100% 0 0 0)',   /* animated away */
        }}
      >
        {/* Full-height portrait, edge-to-edge within its column */}
        <img
          src="/art/portrait.webp"
          alt="Laura Esam William"
          fetchPriority="high"
          draggable={false}
          className="w-full h-full object-cover object-top"
          style={{ objectPosition: 'center top' }}
        />
        {/* Gradient fade to left so text blends through */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to right, #0d0d0d 0%, rgba(13,13,13,0.45) 35%, transparent 65%)' }}
        />
        {/* Bottom fade */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, #0d0d0d 0%, transparent 30%)' }}
        />
      </div>

      {/* ── 3D SCULPTURE ─────────────────────────────────────────────── */}
      {/* Small elegant object in top-right corner — purely decorative */}
      {gl && (
        <div
          className="absolute z-[5] pointer-events-none"
          aria-hidden
          style={{
            top: '5%',
            right: '2%',
            width: 'clamp(100px, 14vw, 180px)',
            height: 'clamp(100px, 14vw, 180px)',
          }}
        >
          <Suspense fallback={null}><Sculpture /></Suspense>
        </div>
      )}

      {/* ── MAIN NAME + TEXT ─────────────────────────────────────────── */}
      {/*
        Sits at z-[3] — in FRONT of portrait, creating editorial layering.
        Left-aligned, vertically centered.
      */}
      <div
        className="h-name absolute z-[3] pointer-events-none select-none"
        style={{
          left: 'clamp(1.5rem, 5vw, 5rem)',
          top: '50%',
          transform: 'translateY(-50%)',
        }}
      >
        {/* Decorative horizontal rule */}
        <div className="h-line-deco h-px bg-gold/40 mb-6 origin-left" style={{ width: 'clamp(3rem, 8vw, 7rem)' }} />

        {/* LAURA */}
        <div className="h-line-a overflow-hidden leading-[0.9]">
          {'LAURA'.split('').map((ch, i) => (
            <span
              key={i}
              className="h-ch inline-block font-display font-light text-ink"
              style={{ fontSize: 'clamp(5rem, 15vw, 15rem)', letterSpacing: '-0.03em' }}
            >
              {ch}
            </span>
          ))}
        </div>

        {/* ESAM — slightly indented, gold accent */}
        <div className="h-line-b overflow-hidden leading-[0.9] -mt-[0.05em]" style={{ paddingLeft: 'clamp(0.4rem, 1.5vw, 2rem)' }}>
          {'ESAM'.split('').map((ch, i) => (
            <span
              key={i}
              className="h-ch inline-block font-display font-light"
              style={{ fontSize: 'clamp(5rem, 15vw, 15rem)', letterSpacing: '-0.03em', color: '#c8a96e' }}
            >
              {ch}
            </span>
          ))}
          {/* italic serif period */}
          <span
            className="h-ch inline-block font-display italic"
            style={{ fontSize: 'clamp(5rem, 15vw, 15rem)', letterSpacing: '-0.03em', color: '#c8a96e', marginLeft: '0.04em' }}
          >
            .
          </span>
        </div>

        {/* Tagline row */}
        <div className="mt-6 flex items-center gap-4">
          <span className="h-meta font-sans text-[11px] md:text-xs tracking-[0.25em] uppercase text-mut opacity-0">
            Graphic Design
          </span>
          <span className="h-meta w-1 h-1 rounded-full bg-gold/50 opacity-0" aria-hidden />
          <span className="h-meta font-sans text-[11px] md:text-xs tracking-[0.25em] uppercase text-mut opacity-0">
            Animation
          </span>
          <span className="h-meta w-1 h-1 rounded-full bg-gold/50 opacity-0" aria-hidden />
          <span className="h-meta font-sans text-[11px] md:text-xs tracking-[0.25em] uppercase text-mut opacity-0">
            Book Art
          </span>
        </div>
      </div>

      {/* ── CORNER METADATA ──────────────────────────────────────────── */}
      {/* Bottom-left: year + university */}
      <div className="absolute z-[4] bottom-8 left-[clamp(1.5rem,5vw,5rem)]">
        <p className="h-meta font-sans text-[10px] tracking-[0.2em] uppercase text-mut/60 opacity-0">
          Assiut University · Fine Arts · 2026
        </p>
      </div>

      {/* ── SCROLL CUE ───────────────────────────────────────────────── */}
      <a
        href="#works"
        aria-label="Scroll to selected works"
        className="h-meta absolute z-[4] bottom-8 left-1/2 -translate-x-1/2 opacity-0 flex flex-col items-center gap-2 group"
      >
        <span className="font-sans text-[10px] tracking-[0.22em] uppercase text-mut/60 group-hover:text-gold transition-colors">
          Scroll
        </span>
        <div className="relative w-px h-10 overflow-hidden" style={{ background: 'rgba(200,169,110,0.15)' }}>
          <div
            className="absolute inset-x-0 top-0 bg-gold"
            style={{ height: '100%', animation: 'heroScrollLine 2s cubic-bezier(0.4,0,0.2,1) infinite' }}
          />
        </div>
      </a>

      <style>{`
        @keyframes heroScrollLine {
          0%   { transform: scaleY(0) translateY(0); transform-origin: top; }
          49%  { transform: scaleY(1) translateY(0); transform-origin: top; }
          50%  { transform: scaleY(1) translateY(0); transform-origin: bottom; }
          100% { transform: scaleY(0) translateY(0); transform-origin: bottom; }
        }
      `}</style>
    </section>
  )
}
