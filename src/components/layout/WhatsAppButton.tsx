import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '../../lib/site'

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with KIVSPIRE on WhatsApp"
      className="fixed right-4 bottom-4 z-30 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-3.5 py-3 text-sm font-semibold text-[#04231a] shadow-[0_10px_30px_-8px_rgba(37,211,102,.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1fbe59] sm:right-6 sm:bottom-6 sm:px-4"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp us</span>
    </a>
  )
}
