import { ArrowRight, Briefcase, Flame, Plane, Trophy } from 'lucide-react'

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-16 px-6 py-20 md:py-28 lg:grid-cols-2">
      <div>
        <p className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
          <Briefcase className="size-3.5" aria-hidden /> Carreira
          <span className="text-brand-100">•</span>
          <Plane className="size-3.5" aria-hidden /> Viagens
        </p>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          Inglês de verdade em <span className="text-brand-600">15 minutos</span> por dia.
        </h1>
        <p className="mt-6 max-w-lg text-lg text-zinc-600">
          Um plano diário com flashcards, listening, leitura, escrita e conversação. Pouco tempo, todo dia, com
          progresso visível.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#comecar"
            className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-medium text-white transition-colors hover:bg-brand-700"
          >
            Começar agora <ArrowRight className="size-4" aria-hidden />
          </a>
          <a href="#modulos" className="px-2 py-3 font-medium text-zinc-700 hover:text-zinc-900">
            Ver como funciona
          </a>
        </div>
      </div>

      {/* Prévia ilustrativa do dashboard do app */}
      <div aria-hidden className="mx-auto w-full max-w-sm rounded-3xl border border-zinc-200 bg-zinc-50 p-5 shadow-xl shadow-zinc-200/60">
        <div className="rounded-2xl bg-white p-5 ring-1 ring-zinc-200">
          <p className="text-sm text-zinc-500">Hoje</p>
          <p className="mt-1 font-semibold">Listening · 15 min</p>
          <div className="mt-4 h-2 rounded-full bg-zinc-100">
            <div className="h-2 w-2/3 rounded-full bg-brand-600" />
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white p-5 ring-1 ring-zinc-200">
            <Flame className="size-5 text-streak" />
            <p className="mt-3 text-2xl font-semibold">12</p>
            <p className="text-sm text-zinc-500">dias seguidos</p>
          </div>
          <div className="rounded-2xl bg-white p-5 ring-1 ring-zinc-200">
            <Trophy className="size-5 text-brand-600" />
            <p className="mt-3 text-2xl font-semibold">Nível 4</p>
            <p className="text-sm text-zinc-500">
              <span className="font-medium text-xp">+40 XP</span> hoje
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
