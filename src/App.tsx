import { MotionConfig } from 'motion/react'
import { useEffect, useState } from 'react'
import CallToAction from './components/CallToAction'
import Features from './components/Features'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Progress from './components/Progress'
import WeeklyPlan from './components/WeeklyPlan'
import Play from './play/Play'

export default function App() {
  // "#jogar" abre os jogos; o voltar do navegador retorna à landing
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const onHash = () => setHash(location.hash)
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])

  return (
    // respeita "reduzir movimento" do sistema operacional
    <MotionConfig reducedMotion="user">
      {hash === '#jogar' ? (
        <Play />
      ) : (
        <>
          <Header />
          <main>
            <Hero />
            <Marquee />
            <Features />
            <WeeklyPlan />
            <Progress />
            <CallToAction />
          </main>
          <Footer />
        </>
      )}
    </MotionConfig>
  )
}
