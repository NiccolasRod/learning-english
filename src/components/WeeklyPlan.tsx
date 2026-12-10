import { motion, useScroll } from 'motion/react'
import { useRef } from 'react'
import { weeklyPlan } from '../content'
import { ease } from '../motion'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function WeeklyPlan() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })

  return (
    <section id="plano" className="border-t border-stone/20">
      <div className="wrap grid gap-16 py-24 lg:grid-cols-[1fr_1.3fr] xl:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading eyebrow="Plano semanal">
            Um ciclo de <em>7 dias.</em>
          </SectionHeading>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md leading-relaxed text-silver">
              Cada dia traz uma atividade diferente para desenvolver todas as habilidades de forma equilibrada. Você só
              precisa abrir e fazer a de hoje.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="relative">
          {/* linha do tempo que se preenche conforme o scroll */}
          <div aria-hidden className="absolute top-5 bottom-5 left-5 w-px bg-stone/25" />
          <motion.div
            aria-hidden
            style={{ scaleY: scrollYProgress }}
            className="absolute top-5 bottom-5 left-5 w-px origin-top bg-bronze"
          />
          <ol className="space-y-10">
            {weeklyPlan.map(({ icon: Icon, name, desc, time }, i) => (
              <motion.li
                key={name}
                initial={{ opacity: 0, x: 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, ease }}
                className="relative flex gap-6"
              >
                <span className="relative flex size-10 shrink-0 items-center justify-center rounded-full border border-stone/30 bg-ink">
                  <Icon className="size-4 text-bronze" aria-hidden />
                </span>
                <div className="flex-1 border-b border-stone/15 pt-1 pb-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-medium">
                      <span className="mr-3 text-xs tracking-wider text-silver uppercase">Dia {i + 1}</span>
                      {name}
                    </p>
                    <span className="shrink-0 text-sm text-silver">{time}</span>
                  </div>
                  <p className="mt-1 text-silver">{desc}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
