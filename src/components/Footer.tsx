import { Logo } from './Header'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-zinc-500 sm:flex-row">
        <Logo />
        <p>© {year} EnglishBoost. Inglês para carreira e viagens.</p>
      </div>
    </footer>
  )
}
