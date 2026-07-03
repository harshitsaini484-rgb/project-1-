import { MessageCircle } from "lucide-react"
import { whatsappLink } from "@/lib/site"

export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink("Hi Own Bakery! I'd like to order a cake.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Own Bakery on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-accent px-5 py-3.5 font-medium text-accent-foreground shadow-lg transition-transform hover:scale-105"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">Order on WhatsApp</span>
    </a>
  )
}
