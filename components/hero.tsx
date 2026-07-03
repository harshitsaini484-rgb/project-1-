import Image from "next/image"
import { Phone } from "lucide-react"
import { site, whatsappLink } from "@/lib/site"

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden">
      <Image
        src="/images/hero-wedding-cake.png"
        alt="Multi-tier luxury wedding cake by Own Bakery"
        fill
        priority
        className="animate-kenburns object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/40 to-primary/85" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-5 pt-24 pb-16 text-center md:px-8">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/50 bg-background/10 px-5 py-2 text-xs uppercase tracking-[0.3em] text-background backdrop-blur-sm">
          Handcrafted in Zirakpur
        </span>

        <h1 className="max-w-4xl text-balance font-serif text-5xl font-medium leading-[1.05] text-background md:text-7xl lg:text-8xl">
          Cakes worthy of your finest moments
        </h1>

        <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-background/85 md:text-lg">
          Bespoke wedding cakes, premium dessert setups, and fully customised
          creations — baked fresh and delivered across the Tricity.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#order"
            className="rounded-full bg-accent px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-accent-foreground transition-transform hover:scale-[1.03]"
          >
            Order Your Cake
          </a>
          <a
            href={whatsappLink("Hi Own Bakery! I'd like to enquire about a custom cake.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-background/40 bg-background/10 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-background backdrop-blur-sm transition-colors hover:bg-background/20"
          >
            <Phone className="h-4 w-4" />
            WhatsApp Us
          </a>
        </div>

        <div className="mt-16 grid w-full max-w-2xl grid-cols-3 gap-4 border-t border-background/20 pt-8">
          {[
            { stat: "500+", label: "Cakes Delivered" },
            { stat: "100%", label: "Made to Order" },
            { stat: "5★", label: "Tricity Favourite" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <p className="font-serif text-3xl font-semibold text-accent md:text-4xl">
                {item.stat}
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-background/70">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
