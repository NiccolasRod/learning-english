import { animate, motion, useInView, useMotionValue, useTransform } from 'motion/react'
import { useEffect, useRef } from 'react'
import { ease } from '../motion'

export default function Counter({ to, delay = 0 }: { to: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const value = useMotionValue(0)
  const text = useTransform(value, (v) => Math.round(v).toString())

  useEffect(() => {
    if (!inView) return
    const controls = animate(value, to, { duration: 1.8, delay, ease })
    return () => controls.stop()
  }, [inView, to, delay, value])

  return <motion.span ref={ref}>{text}</motion.span>
}
