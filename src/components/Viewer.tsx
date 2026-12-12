import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ArrowLeft, ArrowRight } from 'lucide-react'
import { full, thumb, projects } from '../data/projects'

export interface ViewerState { p: number; i: number }
interface Props { state: ViewerState | null; onChange: (s: ViewerState) => void; onClose: () => void }

export default function Viewer({ state, onChange, onClose }: Props) {
  const closeBtn = useRef<HTMLButtonElement>(null)
  const imgWrap  = useRef<HTMLDivElement>(null)
  const [loaded, setLoaded] = useState(false)

  /* lock scroll */
  useEffect(() => {
    if (!state) return
    const prev = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    return () => { document.body.style.overflow = ''; prev?.focus?.() }
  }, [state === null])

  /* keyboard */
  useEffect(() => {
    if (!state) return
    const n = projects[state.p].images.length
    const h = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChange({ p: state.p, i: (state.i + 1) % n })
      if (e.key === 'ArrowLeft')  onChange({ p: state.p, i: (state.i - 1 + n) % n })
    }
    addEventListener('keydown', h)
    return () => removeEventListener('keydown', h)
  }, [state, onChange, onClose])

  const P    = state ? projects[state.p] : null
  const step = (d: number) => state && P && onChange({ p: state.p, i: (state.i + d + P.images.length) % P.images.length })
  const proj = (d: number) => state && onChange({ p: (state.p + d + projects.length) % projects.length, i: 0 })

  /* image reveal */
  useLayoutEffect(() => {
    setLoaded(false)
  }, [state?.p, state?.i])

  return (
    <AnimatePresence>
      {state && P && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={P.title}
          className="fixed inset-0 z-50 overflow-y-auto"
          style={{ background: '#050505', color: '#f0ebe3' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* grain */}
          <div className="grain fixed inset-0 pointer-events-none opacity-50" aria-hidden />

          {/* ── top bar ──────────────────────────────────────────────── */}
          <div className="sticky top-0 z-10 flex items-center justify-between px-[clamp(1.2rem,4vw,4rem)] py-4"
            style={{ background: 'linear-gradient(to bottom, #050505 60%, transparent)' }}>
            <div>
              <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-mut">{P.category}</p>
              <h2 className="font-display font-light text-[clamp(1.4rem,3.5vw,2.8rem)] mt-0.5" dir="auto">{P.title}</h2>
            </div>
            <button
              ref={closeBtn}
              onClick={onClose}
              aria-label="Close viewer"
              className="h-11 w-11 grid place-items-center rounded-full border border-ink/20 hover:border-gold hover:text-gold transition-colors shrink-0 ml-4"
            >
              <X size={18} />
            </button>
          </div>

          {/* ── main image ───────────────────────────────────────────── */}
          <div ref={imgWrap} className="relative min-h-[55vh] flex items-center justify-center px-[clamp(1.2rem,5vw,8rem)] py-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${state.p}-${state.i}`}
                className="relative max-w-5xl w-full"
                initial={{ opacity: 0, scale: 0.97, clipPath: 'inset(8% 0 0 0)' }}
                animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0 0 0)' }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                <img
                  src={full(P.images[state.i])}
                  alt={`${P.title}, image ${state.i + 1}`}
                  className="w-full h-auto max-h-[72vh] object-contain mx-auto block"
                  onLoad={() => setLoaded(true)}
                  style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.3s' }}
                />
                {!loaded && (
                  <div className="absolute inset-0 bg-sur animate-pulse" style={{ aspectRatio: '4/3' }} />
                )}
              </motion.div>
            </AnimatePresence>

            {/* side arrows */}
            {P.images.length > 1 && (
              <>
                <button onClick={() => step(-1)} aria-label="Previous image"
                  className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 h-12 w-12 grid place-items-center rounded-full bg-bg/80 backdrop-blur-sm border border-ink/15 hover:border-gold hover:text-gold transition-colors z-10">
                  <ChevronLeft size={20} />
                </button>
                <button onClick={() => step(1)} aria-label="Next image"
                  className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 h-12 w-12 grid place-items-center rounded-full bg-bg/80 backdrop-blur-sm border border-ink/15 hover:border-gold hover:text-gold transition-colors z-10">
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>

          {/* ── info + thumbnails ─────────────────────────────────────── */}
          <div className="px-[clamp(1.2rem,5vw,8rem)] pb-16 grid md:grid-cols-[1fr_auto] gap-8 items-start">
            <div className="max-w-[55ch]">
              {/* image counter */}
              {P.images.length > 1 && (
                <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-gold mb-3">
                  {String(state.i + 1).padStart(2, '0')} — {String(P.images.length).padStart(2, '0')}
                </p>
              )}

              {/* description */}
              <p className="text-base text-ink/70 leading-relaxed">{P.description}</p>

              {/* project nav */}
              <div className="flex gap-3 mt-8">
                <button onClick={() => proj(-1)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-ink/20 text-sm hover:border-gold hover:text-gold transition-colors">
                  <ArrowLeft size={14} /> Prev project
                </button>
                <button onClick={() => proj(1)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-ink/20 text-sm hover:border-gold hover:text-gold transition-colors">
                  Next project <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* thumbnail strip */}
            {P.images.length > 1 && (
              <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-x-visible md:overflow-y-auto max-h-[50vh] pb-1">
                {P.images.map((ki, ii) => (
                  <button key={ki} onClick={() => onChange({ p: state.p, i: ii })}
                    aria-label={`Image ${ii + 1}`}
                    aria-current={ii === state.i}
                    className="shrink-0 w-16 md:w-20 h-16 md:h-20 overflow-hidden border-2 transition-all duration-200"
                    style={{ borderColor: ii === state.i ? '#c8a96e' : 'transparent', opacity: ii === state.i ? 1 : 0.5 }}>
                    <img src={thumb(ki)} alt="" loading="lazy" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
