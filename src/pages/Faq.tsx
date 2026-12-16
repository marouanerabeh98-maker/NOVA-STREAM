import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import WhatsAppButton from '../components/WhatsAppButton'
import { trialFaq } from '../offers/freeTrial'

const baseFaqs = [
  { q: 'Qu’est-ce que NOVA STREAM ?', a: 'NOVA STREAM est un service de divertissement qui propose films, séries, chaînes TV et sports, avec des abonnements à tarif personnalisé.' },
  { q: 'Quelles durées d’abonnement proposez-vous ?', a: 'Nous proposons des abonnements de 1, 3, 6 et 12 mois. Le tarif est personnalisé selon votre demande.' },
  { q: 'Pourquoi les tarifs sont-ils personnalisés ?', a: 'Chaque besoin est différent (durée, appareils, nombre d’écrans). Nous préférons vous proposer une offre adaptée plutôt qu’une grille unique.' },
  { q: 'Sur quels appareils puis-je regarder ?', a: 'Smart TV, Android, iOS et d’autres appareils compatibles. Consultez la page Compatibilité ou écrivez-nous pour vérifier le vôtre.' },
  { q: 'Comment passer commande ?', a: 'Tout se passe sur WhatsApp : choisissez une durée sur le site, envoyez le message prérempli et nous nous occupons de la suite.' },
  { q: 'Comment puis-je obtenir de l’aide ?', a: 'Notre assistance est disponible directement via WhatsApp.' },
]

const faqs = [...baseFaqs.slice(0, 1), ...trialFaq, ...baseFaqs.slice(1)]

export default function Faq() {
  const [active, setActive] = useState<number | null>(0)

  return (
    <>
      <PageHeader tag="FAQ" title="Vos questions," accent="nos réponses." />

      <section className="faq-section">
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div className="faq-item" key={faq.q}>
              <button className="faq-question" onClick={() => setActive(active === index ? null : index)} aria-expanded={active === index}>
                <span>{faq.q}</span>
                <span className="faq-toggle">{active === index ? '−' : <Plus size={19} />}</span>
              </button>
              <AnimatePresence>
                {active === index && (
                  <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                    <p>{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        <div className="products-bottom">
          <WhatsAppButton message="Bonjour NOVA STREAM, j’ai une question.">Poser ma question</WhatsAppButton>
        </div>
      </section>
    </>
  )
}
