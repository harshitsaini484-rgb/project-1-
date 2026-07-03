import { Cake, Heart, Gift, Sparkles, PartyPopper, Croissant } from "lucide-react"
import { Reveal } from "@/components/reveal"

const offerings = [
  {
    icon: Heart,
    title: "Wedding Cakes",
    desc: "Multi-tier statement cakes with fresh florals, gold detailing and flawless finishes for your big day.",
    price: "From ₹2,500 / kg",
  },
  {
    icon: Sparkles,
    title: "Premium Dessert Setups",
    desc: "Complete dessert tables — cake, cupcakes, macarons and props styled to match your theme.",
    price: "Custom quote",
  },
  {
    icon: Cake,
    title: "Customised Cakes",
    desc: "Any flavour, any design. Photo prints, fondant sculpting and personalised toppers.",
    price: "From ₹900 / kg",
  },
  {
    icon: PartyPopper,
    title: "Birthday & Celebration",
    desc: "Playful themed cakes for milestones big and small, made to bring the wow factor.",
    price: "From ₹800 / kg",
  },
  {
    icon: Gift,
    title: "Anniversary Specials",
    desc: "Elegant, romantic designs to mark another beautiful year together.",
    price: "From ₹1,000 / kg",
  },
  {
    icon: Croissant,
    title: "Pastries & Treats",
    desc: "Cupcakes, brownies, macarons and jar desserts — perfect for gifting or grazing.",
    price: "From ₹80 / piece",
  },
]

export function Signatures() {
  return (
    <section id="signatures" className="bg-primary py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.35em] text-accent">
            What We Bake
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-medium leading-tight text-primary-foreground md:text-5xl">
            Signature creations for every occasion
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-primary-foreground/70">
            From once-in-a-lifetime weddings to a Sunday craving, there&apos;s a cake
            for every reason to celebrate.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {offerings.map((o, i) => (
            <Reveal key={o.title} delay={(i % 3) * 100} className="h-full">
              <div className="group h-full rounded-sm border border-primary-foreground/15 bg-primary-foreground/5 p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/60 hover:bg-primary-foreground/10 hover:shadow-xl hover:shadow-primary/40">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent transition-transform duration-300 group-hover:scale-110">
                  <o.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 font-serif text-2xl font-semibold text-primary-foreground">
                  {o.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/70">
                  {o.desc}
                </p>
                <p className="mt-6 text-sm font-medium uppercase tracking-wider text-accent">
                  {o.price}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-primary-foreground/60">
          Prices are indicative and vary with design, flavour and size. Reach out
          for an exact quote.
        </p>
      </div>
    </section>
  )
}
