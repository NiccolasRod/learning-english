import { Logo } from './Header'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-stone/20">
      <div className="wrap flex flex-col items-center justify-between gap-4 py-10 text-sm text-silver sm:flex-row">
        <Logo />
        <p>© {year} EnglishBoost. Inglês para carreira e viagens.</p>
      </div>
    </footer>
  )
}
