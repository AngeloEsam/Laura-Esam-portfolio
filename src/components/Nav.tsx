import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links: ReadonlyArray<readonly [string, string]> = [
  ['About',      '#about'],
  ['Works',      '#works'],
  ['All Works',  '#all'],
  ['Background', '#background'],
  ['Contact',    '#contact'],
]

export default function Nav() {
  const [open, setOpen]         = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden]     = useState(false)
  const lastY = useRef(0)

  /* hide nav on scroll-down, show on scroll-up */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 60)
      setHidden(y > lastY.current && y > 200)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* lock body scroll when menu open */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      {/* ── HEADER BAR ─────────────────────────────────────────────── */}
      <header
        className="fixed inset-x-0 top-0 z-50 transition-transform duration-500"
        style={{
          transform: hidden && !open ? 'translateY(-100%)' : 'translateY(0)',
          paddingTop: 'calc(0.9rem + env(safe-area-inset-top))',
          paddingBottom: '0.9rem',
          background: open
            ? '#0d0d0d'
            : scrolled
              ? 'rgba(13,13,13,0.90)'
              : 'transparent',
          backdropFilter: !open && scrolled ? 'blur(16px)' : 'none',
          borderBottom: !open && scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
        }}
      >
        <div className="flex items-center justify-between px-[clamp(1.2rem,5vw,5rem)]">

          {/* Logo */}
          <a
            href="#top"
            onClick={close}
            className="font-display font-light text-ink text-lg tracking-[-0.02em] hover:text-gold transition-colors z-10 relative"
          >
            Laura<span className="text-gold">.</span>
          </a>

          {/* Desktop links */}
          <nav aria-label="Main" className="hidden md:flex gap-8">
            {links.map(([t, h]) => (
              <a key={h} href={h}
                className="font-sans text-[11px] tracking-[0.18em] uppercase text-mut hover:text-ink transition-colors relative group">
                {t}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a href="#contact"
            className="hidden md:inline-flex items-center gap-2 font-sans text-[11px] tracking-[0.16em] uppercase px-5 py-2 border border-ink/20 hover:border-gold hover:text-gold transition-all rounded-full">
            Hire me
          </a>

          {/* Mobile burger — always on top */}
          <button
            className="md:hidden relative z-10 p-2 -mr-2 text-ink"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(o => !o)}
          >
            {/* animated icon */}
            <span
              className="block w-5 transition-all duration-300"
              style={{ opacity: open ? 0 : 1, transform: open ? 'rotate(45deg)' : 'none' }}
            >
              <Menu size={22} />
            </span>
            <span
              className="absolute inset-0 flex items-center justify-center transition-all duration-300"
              style={{ opacity: open ? 1 : 0 }}
            >
              <X size={22} />
            </span>
          </button>

        </div>
      </header>

      {/* ── MOBILE FULLSCREEN OVERLAY ───────────────────────────────── */}
      {/*
        Separate from header so it can be truly fixed inset-0 z-40
        (below header z-50 so the bar stays on top).
      */}
      <div
        className="md:hidden fixed inset-0 z-40 flex flex-col"
        aria-hidden={!open}
        style={{
          background: '#0d0d0d',
          /* slide in from top */
          transform: open ? 'translateY(0)' : 'translateY(-100%)',
          transition: 'transform 0.55s cubic-bezier(0.76, 0, 0.24, 1)',
          pointerEvents: open ? 'auto' : 'none',
          paddingTop: 'calc(5rem + env(safe-area-inset-top))',
          paddingBottom: 'calc(2rem + env(safe-area-inset-bottom))',
        }}
      >
        {/* subtle grain */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: '200px 200px',
          }}
        />

        {/* links */}
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col flex-1 justify-center px-[clamp(1.5rem,8vw,3rem)] gap-0"
        >
          {links.map(([t, h], i) => (
            <a
              key={h}
              href={h}
              onClick={close}
              className="group flex items-baseline gap-4 py-4 border-b text-ink hover:text-gold transition-colors duration-200"
              style={{
                borderColor: 'rgba(255,255,255,0.07)',
                /* stagger slide-in when open */
                transform: open ? 'translateX(0)' : 'translateX(-24px)',
                opacity: open ? 1 : 0,
                transition: `transform 0.5s cubic-bezier(0.16,1,0.3,1) ${0.08 + i * 0.06}s,
                             opacity   0.4s ease               ${0.08 + i * 0.06}s,
                             color     0.2s ease`,
              }}
            >
              <span className="font-sans text-[11px] tracking-[0.2em] text-mut group-hover:text-gold transition-colors tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span
                className="font-display font-light leading-none"
                style={{ fontSize: 'clamp(2.4rem,9vw,3.8rem)', letterSpacing: '-0.025em' }}
              >
                {t}
              </span>
            </a>
          ))}
        </nav>

        {/* bottom CTA */}
        <div
          className="px-[clamp(1.5rem,8vw,3rem)]"
          style={{
            opacity: open ? 1 : 0,
            transform: open ? 'translateY(0)' : 'translateY(16px)',
            transition: `opacity 0.5s ease ${0.08 + links.length * 0.06}s,
                         transform 0.5s cubic-bezier(0.16,1,0.3,1) ${0.08 + links.length * 0.06}s`,
          }}
        >
          <a
            href="#contact"
            onClick={close}
            className="inline-flex items-center gap-2 font-sans text-[11px] tracking-[0.2em] uppercase text-gold border border-gold/30 px-6 py-3 rounded-full hover:bg-gold hover:text-bg transition-all duration-200"
          >
            Get in touch
          </a>
        </div>
      </div>
    </>
  )
}
