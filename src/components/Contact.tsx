import { Mail, Phone, MapPin } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" aria-label="Contact"
      className="relative overflow-hidden grain"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>

      <div className="px-[clamp(1.2rem,5vw,5rem)] pt-[clamp(5rem,14vh,12rem)] pb-[clamp(3rem,8vh,6rem)]">

        {/* label */}
        <span className="font-sans text-[11px] tracking-[0.25em] uppercase text-mut mb-4 block">
          Let's work together
        </span>

        {/* headline */}
        <h2 className="text-[clamp(2.8rem,8.5vw,8.5rem)] max-w-[18ch]">
          Let's make something<br /><i className="text-gold">people keep.</i>
        </h2>

        {/* contact links */}
        <div className="mt-14 flex flex-col gap-5">
          <a href="mailto:Lauraesam555@gmail.com"
            className="group inline-flex items-center gap-4 font-display font-light text-[clamp(1.1rem,2.6vw,2.1rem)] border-b border-ink/10 pb-5 hover:border-gold/40 transition-all">
            <Mail size={22} className="text-gold shrink-0" aria-hidden />
            <span className="group-hover:text-gold transition-colors">Lauraesam555@gmail.com</span>
          </a>
          <a href="tel:+201027882649"
            className="group inline-flex items-center gap-4 font-display font-light text-[clamp(1.1rem,2.6vw,2.1rem)] border-b border-ink/10 pb-5 hover:border-gold/40 transition-all">
            <Phone size={22} className="text-gold shrink-0" aria-hidden />
            <span className="group-hover:text-gold transition-colors">+20 102 788 2649</span>
          </a>
          <span className="inline-flex items-center gap-4 text-mut text-base">
            <MapPin size={18} className="text-mut/60 shrink-0" aria-hidden />
            Assiut, Egypt
          </span>
        </div>

      </div>

      {/* footer */}
      <div className="px-[clamp(1.2rem,5vw,5rem)] py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3"
        style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <p className="font-sans text-xs text-mut tracking-[0.15em] uppercase">
          © 2026 Laura Esam William
        </p>
        <div className="flex gap-6">
          {[['Fine Arts', '#about'], ['Works', '#works'], ['Background', '#background']].map(([t, h]) => (
            <a key={h} href={h} className="font-sans text-xs tracking-[0.12em] uppercase text-mut hover:text-ink transition-colors">{t}</a>
          ))}
        </div>
      </div>

      {/* large ghost name */}
      <span aria-hidden
        className="absolute bottom-0 right-0 font-display text-[clamp(5rem,16vw,16rem)] text-ink/[0.025] select-none pointer-events-none leading-none translate-y-[20%] translate-x-[4%]">
        William
      </span>
    </section>
  )
}
