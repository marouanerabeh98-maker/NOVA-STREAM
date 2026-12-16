import { motion } from 'motion/react'
import type { ReactNode } from 'react'

export default function PageHeader({
  tag,
  title,
  accent,
  children,
}: {
  tag: string
  title: string
  accent: string
  children?: ReactNode
}) {
  return (
    <header className="page-header">
      <div className="hero-glow" />
      <motion.div
        className="page-header-inner"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-tag">{tag}</span>
        <h1>
          {title} <span className="gradient-text">{accent}</span>
        </h1>
        {children && <p>{children}</p>}
      </motion.div>
    </header>
  )
}
