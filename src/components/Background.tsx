const software = ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe After Effects', 'Microsoft Word']
const style    = ['Communication', 'Teamwork', 'Time management', 'Problem-solving', 'Attention to detail', 'Fast learning']

const Chip = ({ label }: { label: string }) => (
  <span className="inline-block px-4 py-1.5 rounded-full border border-ink/15 font-sans text-xs tracking-[0.1em] text-mut hover:border-gold hover:text-ink transition-all cursor-default">
    {label}
  </span>
)

const Row = ({ title, sub }: { title: string; sub: string }) => (
  <li className="py-4 border-b border-ink/10 group">
    <p className="font-display text-ink font-light text-lg group-hover:text-gold transition-colors">{title}</p>
    <small className="font-sans text-xs text-mut tracking-wide mt-0.5 block">{sub}</small>
  </li>
)

export default function Background() {
  return (
    <section id="background" aria-label="Education, courses and skills"
      className="px-[clamp(1.2rem,5vw,5rem)] py-[clamp(4rem,10vh,8rem)]"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>

      <div className="mb-12">
        <span className="font-sans text-[11px] tracking-[0.25em] uppercase text-mut mb-3 block">The artist</span>
        <h2 className="text-[clamp(2.4rem,6vw,5.5rem)]">Background<i className="text-gold">.</i></h2>
      </div>

      <div className="grid gap-10 md:gap-6 md:grid-cols-3">
        {/* col 1 */}
        <div>
          <h3 className="font-sans text-[11px] tracking-[0.25em] uppercase text-gold mb-4">Education</h3>
          <ul>
            <Row title="Bachelor of Fine Arts, Graphic Department" sub="Assiut University · Animation and Book Art · 2026" />
          </ul>
          <h3 className="font-sans text-[11px] tracking-[0.25em] uppercase text-gold mt-10 mb-4">Languages</h3>
          <ul>
            <Row title="Arabic" sub="Native" />
            <Row title="English" sub="Intermediate (B1)" />
          </ul>
        </div>

        {/* col 2 */}
        <div>
          <h3 className="font-sans text-[11px] tracking-[0.25em] uppercase text-gold mb-4">Courses</h3>
          <ul>
            <Row title="Graphic Design — Arvil Group" sub="60 hours · Jun–Aug 2024 · Final rating: Excellent" />
            <Row title="Motion Graphics — ITI" sub="90 hours · Aug 11–29, 2024" />
          </ul>
        </div>

        {/* col 3 */}
        <div>
          <h3 className="font-sans text-[11px] tracking-[0.25em] uppercase text-gold mb-4">Software</h3>
          <div className="flex flex-wrap gap-2">
            {software.map(s => <Chip key={s} label={s} />)}
          </div>
          <h3 className="font-sans text-[11px] tracking-[0.25em] uppercase text-gold mt-10 mb-4">Working style</h3>
          <div className="flex flex-wrap gap-2">
            {style.map(s => <Chip key={s} label={s} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
