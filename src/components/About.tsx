import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { thumb } from '../data/projects'

gsap.registerPlugin(ScrollTrigger)

/* ── artwork thumbnails used as decorative cards ─────────────────── */
const CARDS = [
  { k: 'm01',     label: 'Myth Revealed',         cat: 'Book Art'   },
  { k: 'i11',     label: 'New Valley Identity',   cat: 'Branding'   },
  { k: 'nescafe', label: 'Nescafé Gold',           cat: 'Advertising'},
  { k: 'oro_r',   label: 'Orovex Packaging',       cat: 'Packaging'  },
]

const stats: ReadonlyArray<readonly [string, string, string]> = [
  ['06', 'Projects', 'completed'],
  ['02', 'Languages', 'on the page'],
  ['2026', 'Class', 'of Assiut Univ.'],
]

export default function About() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        /* heading words slide in */
        gsap.from('.ab-heading-word', {
          yPercent: 110, opacity: 0, stagger: 0.08, duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.ab-heading', start: 'top 82%', once: true },
        })

        /* bio lines reveal */
        gsap.from('.ab-bio-line', {
          opacity: 0, y: 20, stagger: 0.12, duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.ab-bio', start: 'top 80%', once: true },
        })

        /* artwork cards stagger in */
        gsap.from('.ab-card', {
          opacity: 0, y: 40, scale: 0.94, stagger: 0.1, duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.ab-cards', start: 'top 78%', once: true },
        })

        /* stats count up feel */
        gsap.from('.ab-stat', {
          opacity: 0, y: 24, stagger: 0.1, duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.ab-stats', start: 'top 85%', once: true },
        })
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={root}
      aria-label="About Laura"
      style={{ background: '#0d0d0d', borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >

      {/* ── TOP STRIP: label ─────────────────────────────────────────── */}
      <div className="px-[clamp(1.5rem,5vw,5rem)] pt-[clamp(4rem,10vh,8rem)]">
        <span className="font-sans text-[11px] tracking-[0.28em] uppercase text-mut/60">
          About the artist
        </span>
      </div>

      {/* ── HEADING ──────────────────────────────────────────────────── */}
      <div className="ab-heading px-[clamp(1.5rem,5vw,5rem)] mt-5 overflow-hidden">
        {/* Line 1 */}
        <div className="overflow-hidden">
          <span className="ab-heading-word inline-block font-display font-light text-ink leading-[1]"
            style={{ fontSize: 'clamp(2.8rem,7vw,7.5rem)', letterSpacing: '-0.025em' }}>
            Gods, governorates
          </span>
        </div>
        {/* Line 2 — italic gold */}
        <div className="overflow-hidden">
          <span className="ab-heading-word inline-block font-display italic text-gold leading-[1]"
            style={{ fontSize: 'clamp(2.8rem,7vw,7.5rem)', letterSpacing: '-0.025em' }}>
            and mouthwash.
          </span>
        </div>
      </div>

      {/* ── MAIN BODY: 2-col on desktop ──────────────────────────────── */}
      <div className="px-[clamp(1.5rem,5vw,5rem)] mt-[clamp(3rem,6vh,5rem)] grid md:grid-cols-[1fr_1.1fr] gap-[clamp(2rem,5vw,5rem)] items-start">

        {/* LEFT — bio text + stats */}
        <div>
          {/* Bio — full opacity, readable, 3 short punchy sentences */}
          <div className="ab-bio flex flex-col gap-5">
            {[
              'Laura Esam William makes the first thing people see of a story.',
              'A bilingual book on Greek myths. A visual identity for a governorate. A box for strawberry syrup.',
              'Fine Arts graduate of Assiut University, 2026. Specialisation: Animation and Book Art.',
            ].map((line, i) => (
              <p key={i} className="ab-bio-line font-display font-light leading-[1.5] text-ink"
                style={{ fontSize: 'clamp(1.1rem,1.7vw,1.5rem)' }}>
                {line}
              </p>
            ))}
          </div>

          {/* Stats */}
          <dl className="ab-stats mt-[clamp(2.5rem,5vh,4rem)] grid grid-cols-3 gap-6">
            {stats.map(([n, label, sub]) => (
              <div key={label} className="ab-stat">
                <dt className="font-display font-light text-gold tabular-nums"
                  style={{ fontSize: 'clamp(2.2rem,4vw,3.8rem)', letterSpacing: '-0.03em' }}>
                  {n}
                </dt>
                <dd>
                  <span className="block font-sans text-[11px] tracking-[0.18em] uppercase text-ink mt-1">
                    {label}
                  </span>
                  <span className="block font-sans text-[10px] text-mut mt-0.5">{sub}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* RIGHT — artwork grid */}
        <div className="ab-cards grid grid-cols-2 gap-3">
          {CARDS.map(({ k, label, cat }) => (
            <div key={k} className="ab-card group relative overflow-hidden"
              style={{ aspectRatio: '4/5', background: '#111' }}>
              <img
                src={thumb(k)}
                alt={label}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
              />
              {/* label bar */}
              <div className="absolute inset-x-0 bottom-0 p-3 pt-8"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)' }}>
                <span className="block font-sans text-[9px] tracking-[0.2em] uppercase text-gold mb-0.5">{cat}</span>
                <span className="block font-display text-sm text-ink leading-tight">{label}</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* ── BOTTOM RULE ──────────────────────────────────────────────── */}
      <div className="px-[clamp(1.5rem,5vw,5rem)] mt-[clamp(3rem,8vh,6rem)] pb-[clamp(3rem,8vh,6rem)]">
        <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)' }} />
      </div>

    </section>
  )
}
