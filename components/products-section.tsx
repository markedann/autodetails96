import { ExternalLink, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const products = [
  {
    title: "Mercedes SLK R170 (1997-2004) Dash Vent Lueftungsduese",
    description:
      "Neu 3D-Druck Lueftungsduese fuer Mercedes SLK R170 (1997-2004). Perfekter Ersatz fuer das Originalteil, exakte Passform.",
    image: "/images/product-vent.webp",
    badge: "Neu",
  },
  {
    title: "2x H7 LED Adapter Typ H fuer Philips Ultinon Pro6000 Hyundai i30",
    description:
      "3D-Druck LED-Adapter Typ H fuer Philips Ultinon Pro6000. Passend fuer Hyundai i30 - einfache Montage, sicherer Halt.",
    image: "/images/product-adapter.webp",
    badge: "Bestseller",
  },
  {
    title: "Luftduese Smart Forfour 454 - Lueftungsduese Reparatursatz",
    description:
      "Lueftungsduese Reparatursatz vorne mitte fuer Smart Forfour 454 (3D-Druck). Robuster Ersatz fuer das defekte Originalteil.",
    image: "/images/product-ring.webp",
    badge: "Beliebt",
  },
]

export function ProductsSection() {
  return (
    <section id="produkte" className="relative py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Unsere Produkte
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            3D-Druck Ersatzteile fuer Ihr Auto
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Entdecken Sie unser wachsendes Sortiment an hochwertigen 3D-gedruckten
            Ersatzteilen, die Originalteile perfekt ersetzen.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm text-primary">
            <Layers className="h-4 w-4" />
            <span>Alle Teile aus schwarzem PETG-Filament gefertigt</span>
          </div>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {products.map((product) => (
            <a
              key={product.title}
              href="https://www.ebay.de/usr/autodetails96"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              {/* Image area with blend mode to hide white background */}
              <div className="relative aspect-[4/3] overflow-hidden bg-muted dark:bg-card">
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <div className="relative h-full w-full">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-contain mix-blend-darken transition-transform duration-500 group-hover:scale-110 dark:mix-blend-lighten dark:brightness-90 dark:invert"
                    />
                  </div>
                </div>
                <div className="absolute top-4 left-4 z-10">
                  <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-md">
                    {product.badge}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-card to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                  {product.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {product.description}
                </p>
                <div className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
                  <Layers className="h-3 w-3 text-primary" />
                  <span>Schwarz PETG</span>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Auf eBay ansehen
                  <ExternalLink className="h-3.5 w-3.5" />
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild variant="outline" size="lg" className="gap-2">
            <a
              href="https://www.ebay.de/usr/autodetails96"
              target="_blank"
              rel="noopener noreferrer"
            >
              Alle Produkte auf eBay entdecken
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
