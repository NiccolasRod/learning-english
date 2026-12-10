import { motion } from 'motion/react'
import { phrases } from '../content'

export default function Marquee() {
  return (
    <div
      aria-hidden
      className="overflow-hidden border-y border-stone/20 py-6 [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]"
    >
      {/* lista duplicada: deslocar -50% volta exatamente ao início */}
      <motion.div
        className="flex w-max"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
      >
        {[...phrases, ...phrases].map((p, i) => (
          <span key={i} className="flex items-center gap-12 pr-12 font-display text-2xl whitespace-nowrap text-stone italic md:text-3xl">
            {p}
            <span className="size-1.5 rounded-full bg-bronze" />
          </span>
        ))}
      </motion.div>
    </div>
  )
}
