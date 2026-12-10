import { weeklyPlan } from '../content'

export default function WeeklyPlan() {
  return (
    <section id="plano" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="text-sm font-semibold text-brand-600">Plano semanal</h2>
          <p className="mt-2 text-3xl font-semibold tracking-tight">Um ciclo de 7 dias.</p>
          <p className="mt-4 text-zinc-600">
            Cada dia traz uma atividade diferente para desenvolver todas as habilidades de forma equilibrada. Você só
            precisa abrir e fazer a de hoje.
          </p>
        </div>
        <ol className="divide-y divide-zinc-200 rounded-2xl border border-zinc-200">
          {weeklyPlan.map(({ icon: Icon, name, desc, time }, i) => (
            <li key={name} className="flex items-center gap-4 px-5 py-4">
              <span className="w-12 shrink-0 text-xs font-medium text-zinc-400">Dia {i + 1}</span>
              <Icon className="size-5 shrink-0 text-brand-600" aria-hidden />
              <div className="min-w-0 flex-1">
                <p className="font-medium">{name}</p>
                <p className="truncate text-sm text-zinc-500">{desc}</p>
              </div>
              <span className="shrink-0 rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600">
                {time}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
