import { Briefcase, Plane } from 'lucide-react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useRef, type ReactNode } from 'react'
import { heroImages } from '../content'
import { ease } from '../motion'
import ButtonLink from './ButtonLink'

const lines = [
  <>Inglês para sua</>,
  <>carreira e viagens,</>,
  <>
    em <em>15 minutos</em> por dia.
  </>,
]

function FadeIn({ delay, children }: { delay: number; children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.9, ease }}>
      {children}
    </motion.div>
  )
}

// Composição de videochamada: foto principal + aluno em miniatura + legenda
function VideoCall() {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.5, duration: 1.2, ease }}
      className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-3xl border border-stone/30 shadow-2xl shadow-black/60 lg:mr-0"
    >
      <img
        src={heroImages.teacher}
        alt="Professor sorrindo em frente ao notebook durante uma aula por vídeo"
        className="size-full object-cover object-right"
      />

      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1, duration: 0.9, ease }}
        className="absolute top-4 right-4 aspect-square w-[30%] overflow-hidden rounded-2xl ring-2 ring-mist/80 shadow-xl shadow-black/40"
      >
        <img src={heroImages.student} alt="Aluno(a) participando da chamada" className="size-full object-cover" />
        <motion.span
          aria-hidden
          className="absolute top-3 left-3 size-3 rounded-full bg-bronze ring-2 ring-mist"
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <span className="absolute right-2 bottom-2 rounded-md bg-mist px-2 py-0.5 text-xs font-medium text-ink">
          Aluno(a)
        </span>
      </motion.div>

      <motion.figcaption
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.9, ease }}
        className="absolute inset-x-4 bottom-4 rounded-xl bg-ink/80 px-4 py-3 backdrop-blur-md"
      >
        <span className="text-xs tracking-wider text-silver uppercase">Conversação · 20 min</span>
        <p className="mt-1 font-display text-xl italic">“Let's schedule a meeting for Monday.”</p>
      </motion.figcaption>
    </motion.figure>
  )
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 120])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-24">
      <motion.div style={{ y, opacity }} className="relative wrap grid items-center gap-14 lg:grid-cols-2 xl:gap-20">
        <div>
          <FadeIn delay={0.1}>
            <p className="inline-flex items-center gap-3 rounded-full border border-stone/30 px-4 py-1.5 text-xs tracking-wider text-silver uppercase">
              <Briefcase className="size-3.5 text-bronze" aria-hidden /> Carreira
              <span className="size-1 rounded-full bg-stone" />
              <Plane className="size-3.5 text-bronze" aria-hidden /> Viagens
            </p>
          </FadeIn>

          <h1 className="mt-7 text-4xl leading-[1.08] font-medium tracking-tight sm:text-5xl xl:text-6xl">
            {lines.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.2 + i * 0.12, duration: 1, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <FadeIn delay={0.7}>
            <p className="mt-6 max-w-lg leading-relaxed text-silver sm:text-lg">
              Um plano diário com flashcards, listening, leitura, escrita e conversação. Pouco tempo, todo dia, com
              progresso visível.
            </p>
          </FadeIn>

          <FadeIn delay={0.85}>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <ButtonLink href="#comecar">Começar agora</ButtonLink>
              <a href="#modulos" className="text-sm text-silver transition-colors hover:text-mist">
                Ver como funciona
              </a>
            </div>
          </FadeIn>
        </div>

        <VideoCall />
      </motion.div>
    </section>
  )
}
