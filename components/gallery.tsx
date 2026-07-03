"use client"

import Image from "next/image"
import { useState } from "react"
import { X, ZoomIn } from "lucide-react"
import { Reveal } from "@/components/reveal"

const items = [
  { src: "/images/hero-wedding-cake.png", title: "Grand Wedding Tier", span: "lg:row-span-2" },
  { src: "/images/cake-chocolate.png", title: "Chocolate Drip", span: "" },
  { src: "/images/cake-blackforest.png", title: "Classic Black Forest", span: "" },
  { src: "/images/cake-tiered-gold.png", title: "Gold Engagement", span: "lg:row-span-2" },
  { src: "/images/cake-custom-birthday.png", title: "Floral Celebration", span: "" },
  { src: "/images/cake-red-velvet.png", title: "Red Velvet", span: "" },
  { src: "/images/cake-cupcakes.png", title: "Gourmet Cupcakes", span: "" },
  { src: "/images/cake-pastries.png", title: "Patisserie Selection", span: "" },
]

export function Gallery() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <section id="gallery" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="text-xs uppercase tracking-[0.35em] text-accent">
          The Gallery
        </span>
        <h2 className="mt-4 text-balance font-serif text-4xl font-medium leading-tight text-foreground md:text-5xl">
          A taste of our handiwork
        </h2>
        <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
          A curated look at cakes we&apos;ve baked for weddings, birthdays and
          everything in between.
        </p>
      </Reveal>

      <div className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal key={item.title} className={item.span} delay={(i % 4) * 90}>
            <button
              onClick={() => setActive(i)}
              className={`pop-media group relative h-full w-full rounded-sm ${item.span}`}
              aria-label={`View ${item.title}`}
            >
              <Image
                src={item.src || "/placeholder.svg"}
                alt={item.title}
                fill
                data-pop-img
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/10 to-transparent opacity-40 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-primary opacity-0 transition-all duration-300 group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" />
              </span>
              <span className="absolute bottom-4 left-4 translate-y-2 font-serif text-lg font-medium text-background opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {item.title}
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-primary/95 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute right-5 top-5 text-background/80 transition-colors hover:text-accent"
            onClick={() => setActive(null)}
            aria-label="Close"
          >
            <X className="h-8 w-8" />
          </button>
          <div
            className="relative h-[80vh] w-full max-w-4xl overflow-hidden rounded-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={items[active].src || "/placeholder.svg"}
              alt={items[active].title}
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </section>
  )
}
