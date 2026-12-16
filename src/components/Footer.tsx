import { ArrowUpRight, MessageCircle } from 'lucide-react'
import Logo from './Logo'
import { BRAND, ORDER_MESSAGE, ROUTES, getWhatsAppLink } from '../config'
import { TrialFooterLink } from '../offers/freeTrial'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Logo className="footer-logo" />
          <p>
            {BRAND.tagline}.
            <br />
            Le divertissement à votre rythme, sur tous vos écrans.
          </p>
          <a
            href={getWhatsAppLink(ORDER_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            className="footer-whatsapp"
          >
            <MessageCircle size={19} />
            Commander sur WhatsApp
            <ArrowUpRight size={17} />
          </a>
          <TrialFooterLink />
        </div>

        <div className="footer-column">
          <h3>Navigation</h3>
          {ROUTES.slice(0, 4).map((r) => (
            <a key={r.path} href={`#${r.path}`}>{r.label}</a>
          ))}
        </div>

        <div className="footer-column">
          <h3>Informations</h3>
          {ROUTES.slice(4).map((r) => (
            <a key={r.path} href={`#${r.path}`}>{r.label}</a>
          ))}
        </div>

        <div className="footer-column">
          <h3>Contact</h3>
          <a href={getWhatsAppLink('Bonjour NOVA STREAM, j’ai une question.')} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <span>{BRAND.whatsappDisplay}</span>
          <span>{BRAND.country}</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {BRAND.name}. Tous droits réservés.</span>
        <span>{BRAND.tagline}</span>
      </div>
    </footer>
  )
}
