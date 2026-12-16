import { motion } from 'motion/react'
import { Baby, Globe2, Music2, Newspaper, Trophy, Clapperboard, Landmark, Compass } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import WhatsAppButton from '../components/WhatsAppButton'
import { ORDER_MESSAGE } from '../config'

const categories = [
  { icon: Trophy, title: 'Sports', text: 'Football, sports de combat, tennis, basket et grands événements.' },
  { icon: Newspaper, title: 'Actualités', text: 'Information en continu, locale et internationale.' },
  { icon: Clapperboard, title: 'Cinéma & divertissement', text: 'Chaînes dédiées aux films, séries et émissions.' },
  { icon: Baby, title: 'Jeunesse', text: 'Dessins animés et programmes éducatifs.' },
  { icon: Compass, title: 'Documentaires', text: 'Découverte, nature, histoire et voyages.' },
  { icon: Music2, title: 'Musique', text: 'Clips, concerts et chaînes musicales.' },
  { icon: Landmark, title: 'Culture & religion', text: 'Programmes culturels et spirituels.' },
  { icon: Globe2, title: 'International', text: 'Chaînes de différentes régions et langues.' },
]

export default function ChainesSports() {
  return (
    <>
      <PageHeader tag="CHAÎNES TV & SPORTS" title="La télévision" accent="à votre façon.">
        Retrouvez les grandes catégories disponibles sur NOVA STREAM. La liste des chaînes dépend de l’offre autorisée au moment de votre abonnement.
      </PageHeader>

      <section className="products-section">
        <div className="products-grid">
          {categories.map((c, i) => {
            const Icon = c.icon
            return (
              <motion.article className="product-card" key={c.title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <div className="product-top">
                  <div className="product-icon"><Icon size={25} /></div>
                  <span className="product-number">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </motion.article>
            )
          })}
        </div>
        <div className="products-bottom">
          <WhatsAppButton message={ORDER_MESSAGE}>Commander sur WhatsApp</WhatsAppButton>
        </div>
      </section>
    </>
  )
}
