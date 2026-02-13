import { ExternalLink, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CtaSection() {
  return (
    <section className="relative py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-b from-primary/5 via-primary/8 to-primary/5 dark:from-card dark:via-card dark:to-card">
          {/* Background pattern */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:48px_48px] opacity-15 dark:opacity-25" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.1),transparent_70%)]" />

          <div className="relative flex flex-col items-center px-8 py-24 text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 shadow-sm">
              <span className="text-xs font-medium text-primary">Jetzt einkaufen</span>
            </div>

            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              <span className="text-balance">
                Bereit fuer Ihr neues Ersatzteil?
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Besuchen Sie unseren eBay Shop und finden Sie das passende
              3D-Druck Ersatzteil fuer Ihr Fahrzeug.
            </p>

            <div className="mt-10">
              <Button asChild size="lg" className="gap-2 px-10 text-base shadow-lg shadow-primary/25">
                <a
                  href="https://www.ebay.de/usr/autodetails96"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Zum eBay Shop
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>

            <div className="mt-6 flex items-center gap-1.5 text-xs text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              Sicherer Kauf ueber eBay Kaeuferschutz
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
