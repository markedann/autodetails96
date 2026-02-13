import { ExternalLink } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="relative border-t border-border/50 bg-muted/30 dark:bg-card/50">
      {/* Top accent line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-md shadow-primary/20">
                <span className="font-display text-sm font-bold text-primary-foreground">A96</span>
              </div>
              <div>
                <span className="font-display text-lg font-bold tracking-tight text-foreground">
                  autodetails96
                </span>
                <p className="text-xs text-muted-foreground">3D-Druck Ersatzteile</p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Hochwertige 3D-gedruckte Ersatzteile fuer Ihr Fahrzeug. Gefertigt mit dem Bambu Lab P1S aus schwarzem PETG-Filament.
            </p>
            <a
              href="https://www.ebay.de/usr/autodetails96"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/80"
            >
              eBay Shop besuchen
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-sm font-semibold text-foreground">Navigation</h3>
            <nav className="mt-4 flex flex-col gap-3">
              <a href="#hero" className="text-sm text-muted-foreground transition-colors hover:text-primary">Startseite</a>
              <a href="#produkte" className="text-sm text-muted-foreground transition-colors hover:text-primary">Produkte</a>
              <a href="#vorteile" className="text-sm text-muted-foreground transition-colors hover:text-primary">Vorteile</a>
              <a href="#prozess" className="text-sm text-muted-foreground transition-colors hover:text-primary">Prozess</a>
              <a href="#bewertungen" className="text-sm text-muted-foreground transition-colors hover:text-primary">Bewertungen</a>
            </nav>
          </div>

          {/* Rechtliches */}
          <div>
            <h3 className="font-display text-sm font-semibold text-foreground">Rechtliches</h3>
            <nav className="mt-4 flex flex-col gap-3">
              <Link href="/impressum" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                Impressum
              </Link>
              <Link href="/datenschutz" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                Datenschutzerklaerung
              </Link>
            </nav>
          </div>
        </div>

        <div className="mt-12 border-t border-border/50 pt-8">
          <p className="text-center text-xs text-muted-foreground">
            {`\u00A9 ${new Date().getFullYear()} autodetails96. Alle Rechte vorbehalten.`}
          </p>
        </div>
      </div>
    </footer>
  )
}
