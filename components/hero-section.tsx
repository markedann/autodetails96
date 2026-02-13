import { ArrowRight, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden pt-24 pb-20 md:pt-32 md:pb-28">
      {/* Background grid pattern */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(hsl(var(--border)/0.4)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--border)/0.4)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30 dark:opacity-40" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,hsl(var(--background))_70%)]" />

      {/* Extra glow orbs */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/8 blur-3xl dark:bg-primary/10" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center gap-16 lg:flex-row lg:items-center lg:gap-20">
          <div className="flex-1 text-center lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-medium text-primary">3D-Druck Technologie</span>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              <span className="text-balance">Ersatzteile der{" "}</span>
              <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">Zukunft</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground lg:mx-0">
              Hochwertige 3D-gedruckte Autoteile, die Originalteile perfekt ersetzen.
              Innovative Fertigung, exakte Passform und schneller Versand direkt zu Ihnen.
            </p>

            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <Button asChild size="lg" className="gap-2 px-8 text-base shadow-lg shadow-primary/25">
                <a
                  href="https://www.ebay.de/usr/autodetails96"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Jetzt auf eBay entdecken
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="gap-2 px-8 text-base">
                <a href="#produkte">
                  Produkte ansehen
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>

            <div className="mt-14 flex items-center justify-center gap-10 lg:justify-start">
              <div>
                <p className="font-display text-3xl font-bold text-foreground">50+</p>
                <p className="mt-1 text-xs text-muted-foreground">Zufriedene Kunden</p>
              </div>
              <div className="h-10 w-px bg-border" />
              <div>
                <p className="font-display text-3xl font-bold text-foreground">100%</p>
                <p className="mt-1 text-xs text-muted-foreground">Positive Bewertungen</p>
              </div>
              <div className="h-10 w-px bg-border" />
              <div>
                <p className="font-display text-3xl font-bold text-primary">48+</p>
                <p className="mt-1 text-xs text-muted-foreground">Artikel verkauft</p>
              </div>
            </div>
          </div>

          <div className="relative flex-1">
            <div className="animate-float relative overflow-hidden rounded-3xl border border-primary/20 bg-card shadow-2xl shadow-primary/10">
              <Image
                src="/images/autodetails96-logo.jpg"
                alt="autodetails96 Logo - 3D-Druck Ersatzteile"
                width={640}
                height={640}
                className="h-auto w-full object-cover"
                priority
              />
              <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-foreground/5" />
            </div>

            {/* Decorative glow */}
            <div className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 rounded-full bg-primary/12 blur-3xl dark:bg-primary/15" />
            <div className="pointer-events-none absolute -bottom-10 -left-10 h-56 w-56 rounded-full bg-primary/8 blur-3xl dark:bg-primary/10" />
          </div>
        </div>
      </div>
    </section>
  )
}
