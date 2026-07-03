"use client"

import Image from "next/image"
import { useState } from "react"
import { site, whatsappLink } from "@/lib/site"

const occasions = ["Wedding", "Birthday", "Anniversary", "Custom / Other"]

export function OrderForm() {
  const [form, setForm] = useState({
    name: "",
    occasion: "Wedding",
    date: "",
    people: "",
    details: "",
  })

  const message =
    `Hi Own Bakery! I'd like to order a cake.%0A%0A` +
    `Name: ${form.name || "-"}%0A` +
    `Occasion: ${form.occasion}%0A` +
    `Date needed: ${form.date || "-"}%0A` +
    `Serves: ${form.people || "-"}%0A` +
    `Details: ${form.details || "-"}`

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    window.open(
      `https://wa.me/${site.whatsapp}?text=${message}`,
      "_blank",
      "noopener,noreferrer",
    )
  }

  return (
    <section id="order" className="relative overflow-hidden bg-primary py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
        <div>
          <span className="text-xs uppercase tracking-[0.35em] text-accent">
            Reserve Your Cake
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-medium leading-tight text-primary-foreground md:text-5xl">
            Let&apos;s create something unforgettable
          </h2>
          <p className="mt-4 max-w-md text-pretty leading-relaxed text-primary-foreground/70">
            Share a few details and we&apos;ll continue the conversation on WhatsApp
            to finalise your design, flavour and delivery. We recommend booking
            wedding cakes at least 2 weeks in advance.
          </p>

          <div className="mt-8 hidden overflow-hidden rounded-sm lg:block">
            <Image
              src="/images/cake-tiered-gold.png"
              alt="Custom tiered cake by Own Bakery"
              width={600}
              height={400}
              className="h-64 w-full object-cover"
            />
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-sm border border-primary-foreground/15 bg-background p-8 shadow-xl"
        >
          <div className="grid gap-5">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
                Your name
              </label>
              <input
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-sm border border-input bg-card px-4 py-3 text-foreground outline-none transition-colors focus:border-accent"
                placeholder="e.g. Priya Sharma"
              />
            </div>

            <div>
              <label htmlFor="occasion" className="mb-2 block text-sm font-medium text-foreground">
                Occasion
              </label>
              <select
                id="occasion"
                value={form.occasion}
                onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                className="w-full rounded-sm border border-input bg-card px-4 py-3 text-foreground outline-none transition-colors focus:border-accent"
              >
                {occasions.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="date" className="mb-2 block text-sm font-medium text-foreground">
                  Date needed
                </label>
                <input
                  id="date"
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full rounded-sm border border-input bg-card px-4 py-3 text-foreground outline-none transition-colors focus:border-accent"
                />
              </div>
              <div>
                <label htmlFor="people" className="mb-2 block text-sm font-medium text-foreground">
                  Serves (approx.)
                </label>
                <input
                  id="people"
                  value={form.people}
                  onChange={(e) => setForm({ ...form, people: e.target.value })}
                  className="w-full rounded-sm border border-input bg-card px-4 py-3 text-foreground outline-none transition-colors focus:border-accent"
                  placeholder="e.g. 20"
                />
              </div>
            </div>

            <div>
              <label htmlFor="details" className="mb-2 block text-sm font-medium text-foreground">
                Design & flavour details
              </label>
              <textarea
                id="details"
                rows={4}
                value={form.details}
                onChange={(e) => setForm({ ...form, details: e.target.value })}
                className="w-full resize-none rounded-sm border border-input bg-card px-4 py-3 text-foreground outline-none transition-colors focus:border-accent"
                placeholder="Tell us your theme, colours, flavours or share a reference..."
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground transition-transform hover:scale-[1.02]"
            >
              Send Enquiry via WhatsApp
            </button>

            <p className="text-center text-xs text-muted-foreground">
              Prefer to talk? Call us at{" "}
              <a href={`tel:${site.phone}`} className="font-medium text-accent">
                {site.phoneDisplay}
              </a>
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}
