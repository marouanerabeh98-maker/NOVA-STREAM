import { motion } from 'motion/react'
import { MessageCircle, Menu, X } from 'lucide-react'
import { useState } from 'react'
import Logo from './Logo'
import { ORDER_MESSAGE, ROUTES, getWhatsAppLink } from '../config'

export default function Navbar({ current }: { current: string }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="navbar"
    >
      <Logo />

      <nav className={`nav-links ${menuOpen ? 'active' : ''}`} aria-label="Navigation principale">
        {ROUTES.map((link) => (
          <a
            key={link.path}
            href={`#${link.path}`}
            className={current === link.path ? 'is-current' : undefined}
            aria-current={current === link.path ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <a
        href={getWhatsAppLink(ORDER_MESSAGE)}
        target="_blank"
        rel="noreferrer"
        className="nav-cta"
      >
        <MessageCircle size={17} /> Commander
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Ouvrir ou fermer le menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </motion.header>
  )
}
