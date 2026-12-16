/**
 * OFFRE TEST GRATUIT — module isolé.
 *
 * Pour DÉSACTIVER l'offre : passez `enabled` à false ci-dessous.
 * Tous les éléments « test gratuit » du site disparaissent (bandeau, sticker,
 * carte contact, question FAQ, lien du pied de page). Rien d'autre à modifier.
 *
 * Pour SUPPRIMER définitivement l'offre : supprimez ce fichier, puis retirez
 * les imports de `offers/freeTrial` (les erreurs de build vous les indiquent).
 */
import { Clock, MessageCircle, Play } from 'lucide-react'
import { getWhatsAppLink } from '../config'
import WhatsAppButton from '../components/WhatsAppButton'

export const FREE_TRIAL = {
  enabled: true,
  hours: 24,
  label: 'Test gratuit 24h',
  message: 'Bonjour NOVA STREAM, je souhaite demander mon test gratuit de 24 heures.',
} as const

export const trialFaq = FREE_TRIAL.enabled
  ? [
      {
        q: 'Comment fonctionne le test gratuit ?',
        a: `Cliquez sur « ${FREE_TRIAL.label} » : un message WhatsApp prérempli s’ouvre. Une fois votre demande reçue, nous activons votre accès d’essai pour ${FREE_TRIAL.hours} heures.`,
      },
    ]
  : []

/** Sticker doré affiché dans l'en-tête de l'accueil. */
export function TrialSticker() {
  if (!FREE_TRIAL.enabled) return null
  return (
    <a
      className="trial-sticker"
      href={getWhatsAppLink(FREE_TRIAL.message)}
      target="_blank"
      rel="noreferrer"
    >
      <Clock size={30} />
      <span>
        <strong>TEST GRATUIT</strong>
        <em>{FREE_TRIAL.hours} HEURES</em>
      </span>
    </a>
  )
}

/** Bandeau pleine largeur (page Abonnements, Accueil…). */
export function TrialBanner() {
  if (!FREE_TRIAL.enabled) return null
  return (
    <div className="trial-banner">
      <div>
        <strong>Pas encore décidé ?</strong>
        <p>Profitez de {FREE_TRIAL.hours} heures d’essai gratuit, sans engagement.</p>
      </div>
      <WhatsAppButton message={FREE_TRIAL.message} variant="secondary">
        {FREE_TRIAL.label}
      </WhatsAppButton>
    </div>
  )
}

/** Carte de la page Contact. */
export function TrialContactCard() {
  if (!FREE_TRIAL.enabled) return null
  return (
    <article className="product-card">
      <div className="product-top">
        <div className="product-icon"><Play size={25} /></div>
      </div>
      <h3>{FREE_TRIAL.label}</h3>
      <p>Essayez NOVA STREAM avant de vous abonner.</p>
      <WhatsAppButton message={FREE_TRIAL.message}>Demander le test</WhatsAppButton>
    </article>
  )
}

/** Lien secondaire du pied de page. */
export function TrialFooterLink() {
  if (!FREE_TRIAL.enabled) return null
  return (
    <a
      href={getWhatsAppLink(FREE_TRIAL.message)}
      target="_blank"
      rel="noreferrer"
      className="footer-trial"
    >
      <MessageCircle size={16} /> {FREE_TRIAL.label}
    </a>
  )
}
