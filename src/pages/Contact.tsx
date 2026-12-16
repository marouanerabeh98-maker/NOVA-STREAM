import { Clock, MessageCircle, Receipt } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import WhatsAppButton from '../components/WhatsAppButton'
import { BRAND } from '../config'
import { TrialContactCard } from '../offers/freeTrial'

const options = [
  { icon: Receipt, title: 'Tarif personnalisé', text: 'Recevez une offre adaptée à la durée choisie.', message: 'Bonjour NOVA STREAM, je souhaite recevoir un tarif personnalisé.', cta: 'Demander mon tarif' },
  { icon: MessageCircle, title: 'Assistance', text: 'Une question ou un souci avec votre accès ?', message: 'Bonjour NOVA STREAM, j’ai besoin d’aide avec mon abonnement.', cta: 'Contacter le support' },
]

export default function Contact() {
  return (
    <>
      <PageHeader tag="CONTACT" title="Commande et assistance" accent="sur WhatsApp.">
        Un seul canal, une réponse directe. Choisissez votre demande : le message est déjà rédigé.
      </PageHeader>

      <section className="products-section">
        <div className="contact-options">
          <TrialContactCard />
          {options.map((o) => {
            const Icon = o.icon
            return (
              <article className="product-card" key={o.title}>
                <div className="product-top"><div className="product-icon"><Icon size={25} /></div></div>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
                <WhatsAppButton message={o.message}>{o.cta}</WhatsAppButton>
              </article>
            )
          })}
        </div>
        <p className="page-footnote"><Clock size={14} /> WhatsApp : {BRAND.whatsappDisplay} · {BRAND.country}</p>
      </section>
    </>
  )
}
