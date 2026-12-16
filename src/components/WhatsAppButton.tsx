import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { getWhatsAppLink } from '../config'

export default function WhatsAppButton({
  message,
  children,
  variant = 'primary',
}: {
  message: string
  children: string
  variant?: 'primary' | 'secondary'
}) {
  return (
    <a
      href={getWhatsAppLink(message)}
      target="_blank"
      rel="noreferrer"
      className={variant === 'primary' ? 'primary-button' : 'secondary-button'}
    >
      <MessageCircle size={19} />
      {children}
      <ArrowUpRight size={18} />
    </a>
  )
}
