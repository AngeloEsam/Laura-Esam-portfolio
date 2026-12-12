import { useMemo, useRef, useState } from 'react'
import { allWorks, filters, projects, ratio, thumb } from '../data/projects'

interface Props { onOpen: (p: number, i: number) => void }

export default function AllWorks({ onOpen }: Props) {
  const [f, setF] = useState<(typeof filters)[number]>('All')
  const list = useMemo(() => allWorks.filter(w => f === 'All' || w.tags.includes(f)), [f])
  const ref  = useRef<HTMLElement>(null)

  return (
    <section id="all" ref={ref} aria-label="All works"
      className="px-[clamp(1.2rem,5vw,5rem)] py-[clamp(4rem,10vh,8rem)]"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>

      <div className="flex items-end justify-between gap-4 mb-12">
        <div>
          <span className="font-sans text-[11px] tracking-[0.25em] uppercase text-mut">Archive</span>
          <h2 className="text-[clamp(2.4rem,6vw,5.5rem)] mt-1">All<br /><i className="text-gold">works.</i></h2>
        </div>
        {/* filter pills */}
        <div role="group" aria-label="Filter by category"
          className="hidden md:flex flex-wrap gap-2 justify-end max-w-[50vw]">
          {filters.map(cat => (
            <button key={cat} aria-pressed={f === cat} onClick={() => setF(cat)}
              className={`px-4 py-1.5 rounded-full border font-sans text-[11px] tracking-[0.14em] uppercase transition-all duration-200 ${
                f === cat
                  ? 'bg-gold text-bg border-gold'
                  : 'border-ink/15 text-mut hover:border-ink/40 hover:text-ink'
              }`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* mobile filters */}
      <div className="md:hidden flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none" role="group" aria-label="Filter">
        {filters.map(cat => (
          <button key={cat} aria-pressed={f === cat} onClick={() => setF(cat)}
            className={`shrink-0 px-4 py-1.5 rounded-full border font-sans text-[11px] tracking-[0.14em] uppercase transition-all ${
              f === cat ? 'bg-gold text-bg border-gold' : 'border-ink/15 text-mut'
            }`}>
            {cat}
          </button>
        ))}
      </div>

      {/* masonry grid */}
      <div className="columns-2 md:columns-3 xl:columns-4 gap-3 md:gap-4">
        {list.map(w => (
          <button key={w.k} onClick={() => onOpen(w.p, w.i)}
            aria-label={`Open ${projects[w.p].title}`}
            style={{ aspectRatio: ratio(w.k), background: '#111' }}
            className="group relative mb-3 md:mb-4 block w-full break-inside-avoid overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >

            <img src={thumb(w.k)} alt={projects[w.p].title}
              width={640} height={Math.round(640 / ratio(w.k))}
              loading="lazy" decoding="async"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" />

            {/* overlay */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 pointer-events-none flex flex-col justify-end p-4"
              style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.78) 0%, transparent 55%)' }}>
              <span className="font-sans text-[9px] tracking-[0.2em] uppercase text-gold mb-0.5">{w.tags[0]}</span>
              <span className="font-display text-sm text-ink">{projects[w.p].title}</span>
            </div>
          </button>
        ))}
      </div>

      {/* count */}
      <p className="mt-10 text-xs text-mut font-sans tracking-[0.15em] uppercase">
        {list.length} {list.length === 1 ? 'work' : 'works'} shown
      </p>
    </section>
  )
}
