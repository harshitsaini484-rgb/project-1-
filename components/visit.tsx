import { MapPin, Phone, Clock } from "lucide-react"
import { site, whatsappLink } from "@/lib/site"

function Instagram({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

export function Visit() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    site.mapQuery,
  )}&output=embed`

  return (
    <section id="visit" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs uppercase tracking-[0.35em] text-accent">
          Find Us
        </span>
        <h2 className="mt-4 text-balance font-serif text-4xl font-medium leading-tight text-foreground md:text-5xl">
          Visit our bakery
        </h2>
        <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
          Pop in to taste, discuss your design, or simply pick up a treat. We&apos;d
          love to see you.
        </p>
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        <div className="overflow-hidden rounded-sm border border-border">
          <iframe
            title="Own Bakery location map"
            src={mapSrc}
            className="h-full min-h-[380px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="grid gap-5">
          <InfoCard icon={MapPin} title="Address">
            <p>{site.address.line1}</p>
            <p>{site.address.line2}</p>
            <p className="mt-1 text-sm text-accent">{site.address.area}</p>
          </InfoCard>

          <InfoCard icon={Phone} title="Call / WhatsApp">
            <a href={`tel:${site.phone}`} className="transition-colors hover:text-accent">
              {site.phoneDisplay}
            </a>
            <div className="mt-3 flex flex-wrap gap-3">
              <a
                href={`tel:${site.phone}`}
                className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground"
              >
                Call Now
              </a>
              <a
                href={whatsappLink("Hi Own Bakery! I have a question.")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-accent-foreground"
              >
                WhatsApp
              </a>
            </div>
          </InfoCard>

          <InfoCard icon={Clock} title="Opening Hours">
            <ul className="space-y-1">
              {site.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4 text-sm">
                  <span className="text-muted-foreground">{h.day}</span>
                  <span className="font-medium text-foreground">{h.time}</span>
                </li>
              ))}
            </ul>
          </InfoCard>

          <InfoCard icon={Instagram} title="Follow Us">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              @ownbakery_._
            </a>
            <p className="mt-1 text-sm text-muted-foreground">
              See our latest cakes and offers on Instagram.
            </p>
          </InfoCard>
        </div>
      </div>
    </section>
  )
}

function InfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-sm border border-border bg-card p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 text-accent">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="font-serif text-xl font-semibold text-foreground">
          {title}
        </h3>
      </div>
      <div className="mt-4 text-foreground/80">{children}</div>
    </div>
  )
}
