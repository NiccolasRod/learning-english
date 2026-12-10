import CallToAction from './components/CallToAction'
import Features from './components/Features'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Progress from './components/Progress'
import WeeklyPlan from './components/WeeklyPlan'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <WeeklyPlan />
        <Progress />
        <CallToAction />
      </main>
      <Footer />
    </>
  )
}
