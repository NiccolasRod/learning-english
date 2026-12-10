import { Flame, Save, Smartphone, Zap } from 'lucide-react'
import Counter from './Counter'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const stats = [
  { value: 15, unit: 'min', label: 'por dia, no seu ritmo' },
  { value: 6, unit: 'módulos', label: 'de prática guiada' },
  { value: 7, unit: 'dias', label: 'por ciclo completo' },
]

const items = [
  { icon: Flame, title: 'Streak diário', desc: 'Acompanhe quantos dias seguidos você estudou.' },
  { icon: Zap, title: 'XP e níveis', desc: 'Cada atividade concluída rende XP e faz você subir de nível.' },
  { icon: Save, title: 'Salvo automaticamente', desc: 'Feche e volte quando quiser: seu progresso continua lá.' },
  { icon: Smartphone, title: 'Instalável e offline', desc: 'Adicione à tela inicial e estude mesmo sem internet.' },
]

export default function Progress() {
  return (
    <section id="progresso" className="border-t border-stone/20 bg-white/[0.015]">
      <div className="wrap py-24">
        <SectionHeading eyebrow="Progresso">
          Constância que <em>você consegue ver.</em>
        </SectionHeading>

        <div className="mt-12 grid divide-stone/20 border-y border-stone/20 sm:grid-cols-3 sm:divide-x">
          {stats.map(({ value, unit, label }, i) => (
            <Reveal key={unit} delay={i * 0.1} className="py-8 sm:px-8 sm:first:pl-0">
              <p className="font-display text-5xl leading-none sm:text-6xl">
                <Counter to={value} />
                <span className="ml-2 text-2xl text-bronze italic">{unit}</span>
              </p>
              <p className="mt-3 text-sm text-silver">{label}</p>
            </Reveal>
          ))}
        </div>

        <dl className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <dt>
                <Icon className="size-5 text-bronze" aria-hidden />
                <span className="mt-5 block font-medium">{title}</span>
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-silver">{desc}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
