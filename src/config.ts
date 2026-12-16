/**
 * NOVA STREAM — configuration centrale.
 * Modifiez ici le numéro WhatsApp, le nom de la marque et les offres.
 */
export const BRAND = {
  name: 'NOVA STREAM',
  tagline: 'Your Entertainment, Your Way',
  subline: 'IPTV · Films · Séries · Sport',
  whatsappNumber: '212720810821',
  whatsappDisplay: '+212 720 810 821',
  country: 'Maroc',
} as const

export function getWhatsAppLink(message: string) {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const ORDER_MESSAGE =
  'Bonjour NOVA STREAM, je souhaite commander un abonnement.'

export function planMessage(durationLabel: string) {
  return `Bonjour NOVA STREAM, je souhaite recevoir un tarif personnalisé pour l’abonnement ${durationLabel}.`
}

export const ROUTES = [
  { path: '/', label: 'Accueil' },
  { path: '/abonnements', label: 'Abonnements' },
  { path: '/films-series', label: 'Films & Séries' },
  { path: '/chaines-sports', label: 'Chaînes & Sports' },
  { path: '/compatibilite', label: 'Compatibilité' },
  { path: '/faq', label: 'FAQ' },
  { path: '/contact', label: 'Contact' },
] as const

export type RoutePath = (typeof ROUTES)[number]['path']
