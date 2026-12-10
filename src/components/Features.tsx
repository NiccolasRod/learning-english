import { modules } from '../content'

export default function Features() {
  return (
    <section id="modulos" className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-sm font-semibold text-brand-600">Módulos</h2>
        <p className="mt-2 max-w-xl text-3xl font-semibold tracking-tight">Todas as habilidades, em doses curtas.</p>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map(({ icon: Icon, name, desc }) => (
            <article key={name} className="rounded-2xl border border-zinc-200 bg-white p-6">
              <div className="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon className="size-5" aria-hidden />
              </div>
              <h3 className="mt-5 font-semibold">{name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
