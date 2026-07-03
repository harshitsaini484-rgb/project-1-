import Image from "next/image"
import { Reveal } from "@/components/reveal"

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="pop-media relative aspect-[4/5] rounded-sm">
            <Image
              src="/images/about-baker.png"
              alt="Pastry chef hand-decorating a cake at Own Bakery"
              fill
              data-pop-img
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden rounded-sm border border-border bg-card px-8 py-6 shadow-lg md:block">
            <p className="font-serif text-4xl font-semibold text-accent">Est.</p>
            <p className="text-sm uppercase tracking-widest text-muted-foreground">
              Tricity&apos;s own
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <span className="text-xs uppercase tracking-[0.35em] text-accent">
            Our Story
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-medium leading-tight text-foreground md:text-5xl">
            Baked with heart, finished with artistry
          </h2>
          <div className="mt-6 space-y-5 text-pretty leading-relaxed text-muted-foreground">
            <p>
              Own Bakery began with a simple belief — that every celebration
              deserves a centrepiece as memorable as the moment itself. From our
              kitchen in Zirakpur, we handcraft cakes that look extraordinary and
              taste even better.
            </p>
            <p>
              Whether it&apos;s a grand wedding setup, an intimate anniversary, or a
              child&apos;s first birthday, each cake is made fresh to order using
              premium ingredients and a designer&apos;s eye for detail. No shortcuts,
              no compromises — just genuine craft.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6">
            {[
              { title: "Premium Ingredients", desc: "Real cream, fine chocolate, fresh flavours." },
              { title: "Fully Customised", desc: "Designed around your theme and taste." },
              { title: "Freshly Baked", desc: "Made to order, never off the shelf." },
              { title: "Tricity Delivery", desc: "Chandigarh, Mohali, Panchkula, Zirakpur." },
            ].map((f) => (
              <div key={f.title} className="border-l-2 border-accent pl-4">
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  {f.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
