import { motion } from 'motion/react'
import { Clapperboard, Film, Laugh, Rocket, Search, Sparkles, Tv2, Baby } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import WhatsAppButton from '../components/WhatsAppButton'
import { ORDER_MESSAGE } from '../config'

const categories = [
  { icon: Film, title: 'Films', text: 'Action, drame, thriller, aventure : des films pour chaque soirée.' },
  { icon: Tv2, title: 'Séries', text: 'Suivez vos séries, saison après saison.' },
  { icon: Laugh, title: 'Comédie', text: 'De quoi rire en famille ou entre amis.' },
  { icon: Rocket, title: 'Science-fiction & fantastique', text: 'Des univers à explorer sans limite.' },
  { icon: Search, title: 'Documentaires', text: 'Nature, histoire, découvertes et société.' },
  { icon: Baby, title: 'Jeunesse', text: 'Des programmes adaptés aux plus jeunes.' },
]

export default function FilmsSeries() {
  return (
    <>
      <PageHeader tag="FILMS & SÉRIES" title="Des histoires" accent="pour chaque envie.">
        Un catalogue pensé autour de contenus que NOVA STREAM est autorisé à proposer. Les titres disponibles peuvent évoluer ; contactez-nous pour connaître l’offre du moment.
      </PageHeader>

      <section className="products-section">
        <div className="products-grid">
          {categories.map((c, i) => {
            const Icon = c.icon
            return (
              <motion.article className="product-card" key={c.title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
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
        <p className="page-footnote"><Sparkles size={14} /> <Clapperboard size={14} /> Le contenu proposé dépend de votre abonnement et de ses conditions d’accès.</p>
      </section>
    </>
  )
}
