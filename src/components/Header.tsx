import { motion, useScroll, useTransform } from 'motion/react'
import { ease } from '../motion'

const links = [
  { href: '#modulos', label: 'Módulos' },
  { href: '#plano', label: 'Plano semanal' },
  { href: '#progresso', label: 'Progresso' },
]

export function Logo() {
  return (
    <a href="#" className="text-lg font-medium tracking-tight">
      <span>
        English<span className="font-display text-xl text-bronze italic">Boost</span>
      </span>
    </a>
  )
}

export default function Header() {
  const { scrollY } = useScroll()
  const backgroundColor = useTransform(scrollY, [0, 120], ['rgba(13,13,12,0)', 'rgba(13,13,12,0.8)'])
  const borderColor = useTransform(scrollY, [0, 120], ['rgba(122,118,115,0)', 'rgba(122,118,115,0.25)'])

  return (
    <motion.header
      style={{ backgroundColor, borderColor }}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease }}
      className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md"
    >
      <div className="wrap flex h-16 items-center justify-between">
        <Logo />
        <nav aria-label="Principal" className="hidden gap-10 text-sm text-silver md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-bronze after:transition-transform after:duration-300 hover:text-mist hover:after:scale-x-100"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#jogar"
          className="rounded-full border border-stone/40 px-4 py-2 text-sm transition-colors duration-300 hover:border-mist hover:bg-mist hover:text-ink"
        >
          Começar
        </a>
      </div>
    </motion.header>
  )
}
