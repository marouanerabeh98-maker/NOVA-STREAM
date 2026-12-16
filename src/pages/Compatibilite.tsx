import { motion } from 'motion/react'
import { MonitorPlay, Smartphone, Tablet, Tv, Laptop, Cast } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import WhatsAppButton from '../components/WhatsAppButton'

const devices = [
  { icon: Tv, title: 'Smart TV', text: 'Samsung, LG, Android TV et autres téléviseurs connectés compatibles.' },
  { icon: Smartphone, title: 'Android', text: 'Smartphones et tablettes Android.' },
  { icon: Tablet, title: 'iOS', text: 'iPhone et iPad.' },
  { icon: MonitorPlay, title: 'Box Android TV', text: 'Boîtiers multimédias et clés de streaming compatibles.' },
  { icon: Laptop, title: 'Ordinateur', text: 'PC et Mac, via une application ou un lecteur compatible.' },
  { icon: Cast, title: 'Autres appareils', text: 'Dites-nous ce que vous utilisez, nous vérifions la compatibilité.' },
]

export default function Compatibilite() {
  return (
    <>
      <PageHeader tag="COMPATIBILITÉ" title="Un seul abonnement," accent="tous vos écrans.">
        NOVA STREAM s’adapte à vos appareils. En cas de doute, demandez-nous avant de commander.
      </PageHeader>

      <section className="products-section">
        <div className="products-grid">
          {devices.map((d, i) => {
            const Icon = d.icon
            return (
              <motion.article className="product-card" key={d.title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
                <div className="product-top">
                  <div className="product-icon"><Icon size={25} /></div>
                </div>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </motion.article>
            )
          })}
        </div>
        <div className="products-bottom">
          <WhatsAppButton message="Bonjour NOVA STREAM, je souhaite vérifier la compatibilité avec mon appareil.">
            Vérifier mon appareil
          </WhatsAppButton>
        </div>
      </section>
    </>
  )
}
