import ButtonLink from './ButtonLink'
import Reveal from './Reveal'

export default function CallToAction() {
  return (
    <section id="comecar" className="border-t border-stone/20">
      <div className="wrap flex flex-col gap-12 py-24 lg:flex-row lg:items-end lg:justify-between">
        <Reveal>
          <h2 className="max-w-3xl text-4xl font-medium tracking-tight text-balance sm:text-5xl xl:text-6xl">
            Comece hoje. <em>Leva só 15 minutos.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="shrink-0 lg:max-w-xs">
          <p className="text-lg text-silver">Sem cadastro complicado: abra, escolha a atividade do dia e pratique.</p>
          <div className="mt-8">
            <ButtonLink href="#jogar">Começar agora</ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
