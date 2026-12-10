import { Flame, Save, Smartphone, Zap } from 'lucide-react'

const items = [
  { icon: Flame, color: 'text-streak', title: 'Streak diário', desc: 'Acompanhe quantos dias seguidos você estudou.' },
  { icon: Zap, color: 'text-xp', title: 'XP e níveis', desc: 'Cada atividade concluída rende XP e faz você subir de nível.' },
  { icon: Save, color: 'text-brand-600', title: 'Salvo automaticamente', desc: 'Feche e volte quando quiser: seu progresso continua lá.' },
  { icon: Smartphone, color: 'text-zinc-900', title: 'Instalável e offline', desc: 'Adicione à tela inicial e estude mesmo sem internet.' },
]

export default function Progress() {
  return (
    <section id="progresso" className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-sm font-semibold text-brand-600">Progresso</h2>
        <p className="mt-2 max-w-xl text-3xl font-semibold tracking-tight">Constância que você consegue ver.</p>
        <dl className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, color, title, desc }) => (
            <div key={title}>
              <dt>
                <Icon className={`size-6 ${color}`} aria-hidden />
                <span className="mt-4 block font-semibold">{title}</span>
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-zinc-600">{desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
