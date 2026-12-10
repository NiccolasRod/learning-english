import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

export default function ButtonLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-3 rounded-full bg-mist px-7 py-3.5 font-medium text-ink transition-colors duration-300 hover:bg-white"
    >
      {children}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
    </a>
  )
}
