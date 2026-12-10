import type { MouseEvent } from 'react'
import { modules } from '../content'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

// Posiciona o brilho do card no cursor
function spotlight(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
}

export default function Features() {
  return (
    <section id="modulos" className="wrap py-24">
      <SectionHeading eyebrow="Módulos">
        Todas as habilidades, <em>em doses curtas.</em>
      </SectionHeading>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map(({ icon: Icon, name, desc }, i) => (
          <Reveal key={name} delay={(i % 3) * 0.1} className="h-full">
            <article
              onMouseMove={spotlight}
              className="group relative h-full overflow-hidden rounded-2xl border border-stone/20 bg-white/[0.02] p-7 transition-colors duration-500 hover:border-bronze/50"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: 'radial-gradient(420px circle at var(--x) var(--y), rgb(142 109 74 / 0.16), transparent 60%)' }}
              />
              <div className="relative flex items-start justify-between">
                <Icon className="size-6 text-bronze transition-transform duration-500 group-hover:-translate-y-1" aria-hidden />
                <span className="font-display text-lg text-stone italic">0{i + 1}</span>
              </div>
              <h3 className="relative mt-10 text-lg font-medium">{name}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-silver">{desc}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
