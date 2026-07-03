"use client"

import { useEffect, useState } from "react"
import { Menu, X, Phone } from "lucide-react"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Signatures", href: "#signatures" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit", href: "#visit" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#home" className="flex flex-col leading-none">
          <span className="font-serif text-2xl font-semibold tracking-tight text-foreground">
            Own Bakery
          </span>
          <span className="text-[0.6rem] uppercase tracking-[0.35em] text-accent">
            Zirakpur • Tricity
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-foreground/80 transition-colors hover:text-accent"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${site.phone}`}
            className="flex items-center gap-2 text-sm font-medium text-foreground/80 transition-colors hover:text-accent"
          >
            <Phone className="h-4 w-4" />
            {site.phoneDisplay}
          </a>
          <a
            href="#order"
            className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            Order a Cake
          </a>
        </div>

        <button
          className="lg:hidden text-foreground"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-background/95 backdrop-blur-md lg:hidden">
          <ul className="flex flex-col px-5 py-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-medium text-foreground/85"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-3 flex flex-col gap-3">
              <a
                href={`tel:${site.phone}`}
                className="flex items-center gap-2 py-1 text-base font-medium text-foreground/85"
              >
                <Phone className="h-4 w-4" /> {site.phoneDisplay}
              </a>
              <a
                href="#order"
                onClick={() => setOpen(false)}
                className="rounded-full bg-primary px-6 py-3 text-center text-sm font-medium text-primary-foreground"
              >
                Order a Cake
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
