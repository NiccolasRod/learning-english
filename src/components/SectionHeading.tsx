import type { ReactNode } from 'react'
import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return (
    <Reveal>
      <p className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-silver uppercase">
        <span className="h-px w-8 bg-bronze" />
        {eyebrow}
      </p>
      <h2 className="mt-5 max-w-2xl text-3xl font-medium tracking-tight text-balance sm:text-4xl xl:text-5xl">{children}</h2>
    </Reveal>
  )
}
