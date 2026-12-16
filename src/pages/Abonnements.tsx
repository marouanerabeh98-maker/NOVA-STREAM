import { motion } from 'motion/react'
import { CheckCircle2, Sparkles } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import WhatsAppButton from '../components/WhatsAppButton'
import { planMessage } from '../config'
import { TrialBanner } from '../offers/freeTrial'

const plans = [
  { label: '1 mois', duration: '1 mois', note: 'Idéal pour découvrir', featured: false },
  { label: '3 mois', duration: '3 mois', note: 'Le bon équilibre', featured: false },
  { label: '6 mois', duration: '6 mois', note: 'Plus de tranquillité', featured: true },
  { label: '12 mois', duration: '12 mois', note: 'Le meilleur rapport durée / prix', featured: false },
]

const included = [
  'Accès sur vos appareils compatibles',
  'Assistance et activation via WhatsApp',
  'Tarif adapté à votre demande',
]

export default function Abonnements() {
  return (
    <>
      <PageHeader tag="ABONNEMENTS" title="Choisissez votre durée," accent="on s’occupe du reste.">
        Chez NOVA STREAM, chaque tarif est personnalisé. Sélectionnez une durée et recevez votre offre directement sur WhatsApp.
      </PageHeader>

      <section className="plans-section">
        <div className="plans-grid">
          {plans.map((p, i) => (
            <motion.article key={p.label} className={`plan-card ${p.featured ? 'is-featured' : ''}`} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
              {p.featured && <span className="plan-badge"><Sparkles size={13} /> Populaire</span>}
              <h3>{p.label}</h3>
              <p className="plan-note">{p.note}</p>
              <div className="plan-price">Tarif personnalisé</div>
              <ul>
                {included.map((item) => (
                  <li key={item}><CheckCircle2 size={17} /> {item}</li>
                ))}
              </ul>
              <WhatsAppButton message={planMessage(p.duration)}>Demander mon tarif</WhatsAppButton>
            </motion.article>
          ))}
        </div>

        <TrialBanner />
      </section>
    </>
  )
}
