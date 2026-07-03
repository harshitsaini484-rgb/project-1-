import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Signatures } from "@/components/signatures"
import { Gallery } from "@/components/gallery"
import { Testimonials } from "@/components/testimonials"
import { OrderForm } from "@/components/order-form"
import { Visit } from "@/components/visit"
import { Footer } from "@/components/footer"
import { WhatsAppFab } from "@/components/whatsapp-fab"

export default function Page() {
  return (
    <main className="bg-background">
      <Navbar />
      <Hero />
      <About />
      <Signatures />
      <Gallery />
      <Testimonials />
      <OrderForm />
      <Visit />
      <Footer />
      <WhatsAppFab />
    </main>
  )
}
