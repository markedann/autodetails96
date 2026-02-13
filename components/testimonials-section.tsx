import { Star, ExternalLink, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    name: "a***a",
    score: "(1031)",
    rating: 5,
    text: "Super Ware, super schneller Versand und gut verpackt, absolut zu empfehlen!",
    date: "Letzte 6 Monate",
    verified: true,
  },
  {
    name: "i***d",
    score: "(709)",
    rating: 5,
    text: "Top EBayer, schneller Versand, Qualitat passt, jederzeit wieder.",
    date: "Letzter Monat",
    verified: true,
  },
  {
    name: "r***0",
    score: "(1)",
    rating: 5,
    text: "Ja der Artikel ist wie in der Anzeige beschrieben.",
    date: "Letzter Monat",
    verified: true,
  },
  {
    name: "l***.",
    score: "(1407)",
    rating: 5,
    text: "Alles bestens, gerne wieder!",
    date: "Letzte 6 Monate",
    verified: true,
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: rating }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
      ))}
    </div>
  )
}

export function TestimonialsSection() {
  return (
    <section id="bewertungen" className="relative py-24 bg-muted/40 dark:bg-card/30">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Echte eBay Bewertungen
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            100% positive Bewertungen auf eBay
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Unsere Kunden sprechen fuer sich. Alle Bewertungen stammen direkt von verifizierten eBay-Kaeufern.
          </p>

          {/* Stats bar */}
          <div className="mt-8 inline-flex items-center gap-8 rounded-2xl border border-primary/20 bg-primary/5 px-10 py-5 shadow-sm">
            <div className="text-center">
              <p className="font-display text-3xl font-bold text-primary">100%</p>
              <p className="mt-1 text-xs text-muted-foreground">Positiv</p>
            </div>
            <div className="h-10 w-px bg-border" />
            <div className="text-center">
              <p className="font-display text-3xl font-bold text-foreground">7</p>
              <p className="mt-1 text-xs text-muted-foreground">Bewertungen</p>
            </div>
            <div className="h-10 w-px bg-border" />
            <div className="text-center">
              <p className="font-display text-3xl font-bold text-foreground">48</p>
              <p className="mt-1 text-xs text-muted-foreground">Verkauft</p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-border/50 bg-background p-6 shadow-sm transition-all duration-300 hover:border-primary/20 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5 dark:bg-card"
            >
              <div className="flex items-center justify-between">
                <StarRating rating={testimonial.rating} />
                {testimonial.verified && (
                  <div className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5">
                    <ShieldCheck className="h-3 w-3 text-primary" />
                    <span className="text-[10px] font-medium text-primary">Verifiziert</span>
                  </div>
                )}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {`"${testimonial.text}"`}
              </p>
              <div className="mt-6 border-t border-border/50 pt-4">
                <p className="text-sm font-semibold text-foreground">
                  {testimonial.name}{" "}
                  <span className="text-xs font-normal text-muted-foreground">{testimonial.score}</span>
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">{testimonial.date}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild variant="outline" size="lg" className="gap-2">
            <a
              href="https://www.ebay.de/usr/autodetails96?_tab=feedback"
              target="_blank"
              rel="noopener noreferrer"
            >
              Alle Bewertungen auf eBay ansehen
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
