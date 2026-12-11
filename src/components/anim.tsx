import { motion, useInView, useMotionValue, useSpring, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'

/** Aparece subindo quando entra na tela */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/** Título que entra palavra por palavra */
export function WordsIn({ text, className, highlight }: { text: string; className?: string; highlight?: string }) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  const hl = new Set((highlight ?? '').split(' ').filter(Boolean))
  return (
    <h1 className={className} aria-label={text}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          aria-hidden
          className={`inline-block whitespace-pre ${hl.has(w) ? 'text-[var(--destaque)]' : ''}`}
          initial={reduce ? false : { opacity: 0, y: 24, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.55, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
        >
          {w + (i < words.length - 1 ? ' ' : '')}
        </motion.span>
      ))}
    </h1>
  )
}

/** Faixa que corre infinita */
export function Marquee({ items, speed = 30 }: { items: ReactNode[]; speed?: number }) {
  const reduce = useReducedMotion()
  const row = (
    <div className="flex shrink-0 items-center gap-12 pr-12">
      {items.map((it, i) => (
        <div key={i} className="flex shrink-0 items-center gap-12">
          {it}
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--destaque)]" />
        </div>
      ))}
    </div>
  )
  return (
    <div className="relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <motion.div
        className="flex"
        animate={reduce ? undefined : { x: ['0%', '-50%'] }}
        transition={{ duration: speed, ease: 'linear', repeat: Infinity }}
      >
        {row}
        {row}
      </motion.div>
    </div>
  )
}

/** Número que conta até o valor quando aparece */
export function Counter({ to, prefix = '', suffix = '' }: { to: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const mv = useMotionValue(0)
  const spring = useSpring(mv, { duration: 1800, bounce: 0 })
  const [v, setV] = useState(0)
  useEffect(() => { if (inView) mv.set(to) }, [inView, mv, to])
  useEffect(() => spring.on('change', (x) => setV(Math.round(x))), [spring])
  return <span ref={ref}>{prefix}{v.toLocaleString('pt-BR')}{suffix}</span>
}

/** Card que acompanha o mouse com um brilho */
export function GlowCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect()
        ref.current!.style.setProperty('--mx', `${e.clientX - r.left}px`)
        ref.current!.style.setProperty('--my', `${e.clientY - r.top}px`)
      }}
      className={`group relative overflow-hidden rounded-2xl border border-black/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100 [background:radial-gradient(320px_circle_at_var(--mx)_var(--my),color-mix(in_srgb,var(--primaria)_14%,transparent),transparent_70%)]" />
      <div className="relative">{children}</div>
    </div>
  )
}
