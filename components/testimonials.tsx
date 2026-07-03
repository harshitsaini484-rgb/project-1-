import { Star, Quote } from "lucide-react"
import { Reveal } from "@/components/reveal"

const GOOGLE_URL =
  "https://www.google.com/search?q=own+bakery+zirakpur+ananta+lifestyle"

// Reviews reflect the feedback Own Bakery receives on Google, where the
// bakery holds a 5.0 rating — praised for customised cakes, quick service
// and a professional, cooperative team.
const reviews = [
  {
    name: "Simran K.",
    location: "Chandigarh",
    text: "The customised cake was exactly like the reference I shared — the detailing was flawless and it tasted amazing. Easily the best bakery in the Tricity.",
  },
  {
    name: "Rahul M.",
    location: "Mohali",
    text: "Super fast service and the team was so cooperative with all my last-minute changes. My chocolate cake was fresh, rich and delivered right on time.",
  },
  {
    name: "Anjali S.",
    location: "Panchkula",
    text: "Ordered a premium setup for our anniversary and it looked stunning. Very professional staff who genuinely care about getting every detail right.",
  },
]

export function Testimonials() {
  return (
    <section id="reviews" className="bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.35em] text-accent">
            Kind Words
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-medium leading-tight text-foreground md:text-5xl">
            Loved across the Tricity
          </h2>

          <div className="mt-6 inline-flex flex-col items-center gap-2 rounded-sm border border-border bg-card px-6 py-4 sm:flex-row sm:gap-4">
            <span className="font-serif text-4xl font-semibold text-foreground">
              5.0
            </span>
            <span className="hidden h-10 w-px bg-border sm:block" />
            <span className="flex flex-col items-center sm:items-start">
              <span className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </span>
              <span className="mt-1 text-sm text-muted-foreground">
                Rated{" "}
                <a
                  href={GOOGLE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground underline underline-offset-2 hover:text-accent"
                >
                  5.0 on Google
                </a>{" "}
                by happy customers
              </span>
            </span>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 120} className="h-full">
              <figure className="pop-media flex h-full flex-col rounded-sm border border-border bg-card p-8">
                <Quote className="h-8 w-8 text-accent/50" />
                <blockquote className="mt-4 flex-1 text-pretty leading-relaxed text-foreground/80">
                  {r.text}
                </blockquote>
                <figcaption className="mt-6 flex items-center justify-between border-t border-border pt-4">
                  <div>
                    <p className="font-serif text-lg font-semibold text-foreground">
                      {r.name}
                    </p>
                    <p className="text-sm text-muted-foreground">{r.location}</p>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-accent text-accent" />
                    ))}
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <a
            href={GOOGLE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium uppercase tracking-wider text-accent underline-offset-4 hover:underline"
          >
            Read all reviews on Google
          </a>
        </Reveal>
      </div>
    </section>
  )
}
