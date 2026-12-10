import { ArrowRight } from 'lucide-react'

export default function CallToAction() {
  return (
    <section id="comecar" className="mx-auto max-w-6xl px-6 py-24">
      <div className="rounded-3xl bg-brand-600 px-8 py-16 text-center text-white sm:px-16">
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Comece hoje. Leva só 15 minutos.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-brand-100">
          Sem cadastro complicado: abra, escolha a atividade do dia e pratique.
        </p>
        <a
          href="#"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-brand-700 transition-colors hover:bg-brand-50"
        >
          Começar agora <ArrowRight className="size-4" aria-hidden />
        </a>
      </div>
    </section>
  )
}
