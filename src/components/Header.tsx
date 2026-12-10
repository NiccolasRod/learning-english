const links = [
  { href: '#modulos', label: 'Módulos' },
  { href: '#plano', label: 'Plano semanal' },
  { href: '#progresso', label: 'Progresso' },
]

export function Logo() {
  return (
    <a href="#" className="flex items-center gap-2 font-semibold tracking-tight">
      <img src="/favicon.svg" alt="" className="size-7" />
      EnglishBoost
    </a>
  )
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Logo />
        <nav aria-label="Principal" className="hidden gap-8 text-sm text-zinc-600 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-zinc-900">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#comecar"
          className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
        >
          Começar
        </a>
      </div>
    </header>
  )
}
