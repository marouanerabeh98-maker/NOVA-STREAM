import { motion } from 'motion/react'
import {
  ArrowUpRight,
  Clapperboard,
  Gem,
  Headset,
  MonitorSmartphone,
  Play,
  Send,
  ShieldCheck,
  Trophy,
  Tv,
  Zap,
} from 'lucide-react'
import { BRAND, ORDER_MESSAGE, getWhatsAppLink } from '../config'
import { TrialBanner, TrialSticker } from '../offers/freeTrial'
import { MoviesArt, SeriesArt, SportsArt } from '../components/HeroArt'

const features = [
  { icon: Tv, title: 'LIVE TV', text: 'Chaînes en direct' },
  { icon: Trophy, title: 'LIVE SPORTS', text: 'Foot, combat, tennis… en direct' },
  { icon: Clapperboard, title: 'MOVIES', text: 'Films à la demande' },
  { icon: Play, title: 'TV SERIES', text: 'Vos séries préférées' },
  { icon: MonitorSmartphone, title: 'ALL DEVICES', text: 'Smart TV, Android, iOS…' },
]

const trustBar = [
  { icon: Zap, label: 'Activation rapide' },
  { icon: ShieldCheck, label: 'Sérieux & stable' },
  { icon: Headset, label: 'Support 7j/7' },
  { icon: Gem, label: 'Prix abordable' },
]

/**
 * Panneaux du téléviseur.
 * Pour utiliser vos propres photos (dont vous détenez les droits), déposez-les
 * dans `public/hero/` avec ces noms exacts :
 *   sports.jpg · movies.jpg · series.jpg   (format portrait, 800 px de large minimum)
 * Rien d'autre à modifier. Si un fichier est absent, l'illustration SVG s'affiche.
 */
const panels: { cls: string; icon: typeof Trophy; label: string; Art: () => React.JSX.Element; image: string }[] = [
  { cls: 'panel-sports', icon: Trophy, label: 'SPORTS', Art: SportsArt, image: '/hero/sports.jpg' },
  { cls: 'panel-movies', icon: Clapperboard, label: 'MOVIES', Art: MoviesArt, image: '/hero/movies.jpg' },
  { cls: 'panel-series', icon: Play, label: 'SERIES', Art: SeriesArt, image: '/hero/series.jpg' },
]

const steps = [
  { n: '01', title: 'Découvrez', text: 'Parcourez NOVA STREAM et choisissez la durée qui vous convient.' },
  { n: '02', title: 'Demandez votre tarif', text: 'Un tarif personnalisé, en un clic, selon la durée choisie.' },
  { n: '03', title: 'Discutez sur WhatsApp', text: 'Un message est déjà prêt : il ne reste qu’à l’envoyer.' },
  { n: '04', title: 'Profitez', text: 'Votre demande est prise en charge et votre accès activé.' },
]

export default function Home() {
  return (
    <>
      <section className="hero-section" id="home">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="hero-copy">
            <motion.p className="hero-subline" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              {BRAND.subline}
            </motion.p>

            <motion.h1 initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              Your Entertainment,
              <span className="gradient-text">Your Way.</span>
            </motion.h1>

            <motion.p className="hero-description" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}>
              Films, séries, chaînes et sports sur tous vos écrans. Choisissez votre durée,
              recevez un tarif personnalisé et activez votre accès via WhatsApp.
            </motion.p>

            <ul className="feature-list">
              {features.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <span className="feature-orb"><Icon size={24} /></span>
                  <span><strong>{title}</strong><small>{text}</small></span>
                </li>
              ))}
            </ul>

            <motion.div className="hero-actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
              <a href="#/abonnements" className="primary-button">
                Voir les abonnements <ArrowUpRight size={19} />
              </a>
              <a href={getWhatsAppLink(ORDER_MESSAGE)} target="_blank" rel="noreferrer" className="secondary-button">
                <Send size={18} /> Commander
              </a>
            </motion.div>
          </div>
        </div>

        <motion.div className="hero-visual" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }}>
            <div className="visual-orbit" />
            <TrialSticker />

            <div className="tv-frame">
              <div className="tv-screen">
                {panels.map(({ cls, icon: Icon, label, Art, image }) => (
                  <div className={`tv-panel ${cls}`} key={label}>
                    <Art />
                    <img
                      className="tv-panel-img"
                      src={image}
                      alt=""
                      onError={(e) => { e.currentTarget.style.display = 'none' }}
                    />
                    <span className="tv-panel-label"><Icon size={20} /> {label}</span>
                  </div>
                ))}
              </div>
              <div className="tv-stand" />
            </div>

            <div className="quality-badges">
              <span><b>HD</b> Full HD 1080p</span>
              <span><b>4K</b> Ultra HD</span>
            </div>
        </motion.div>
      </section>

      <section className="trust-bar" aria-label="Nos engagements">
        {trustBar.map(({ icon: Icon, label }) => (
          <div key={label}><Icon size={26} /><span>{label}</span></div>
        ))}
      </section>

      <section className="why-section">
        <div className="section-heading">
          <span className="section-tag">COMMENT ÇA MARCHE</span>
          <h2>Simple, du premier clic <span className="gradient-text">à l’activation.</span></h2>
          <p>Quatre étapes, un seul interlocuteur.</p>
        </div>
        <div className="advantages-grid">
          {steps.map((s, i) => (
            <motion.div className="advantage-card" key={s.n} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div className="advantage-icon nova-step">{s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="contact-section">
        <div className="plans-section" style={{ paddingBottom: 0 }}>
          <TrialBanner />
        </div>
        <div className="available-cta">
          <a href={getWhatsAppLink(ORDER_MESSAGE)} target="_blank" rel="noreferrer" className="available-pill">
            <Send size={30} />
            <span>
              <strong>DISPONIBLE</strong>
              <small>Rejoignez-nous dès maintenant !</small>
            </span>
          </a>
        </div>
      </section>
    </>
  )
}
