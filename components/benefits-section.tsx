import { Layers, Target, Zap, Shield, Truck, Wrench } from "lucide-react"

const benefits = [
  {
    icon: Target,
    title: "Perfekte Passform",
    description:
      "Jedes Teil wird millimetergenau konstruiert und gedruckt, damit es exakt wie das Original passt.",
  },
  {
    icon: Layers,
    title: "Hochwertige Materialien",
    description:
      "Wir verwenden nur robustes, hitzebestaendiges PETG-Filament, das fuer den Einsatz im Fahrzeug geeignet ist.",
  },
  {
    icon: Zap,
    title: "Schnelle Fertigung",
    description:
      "Dank modernster 3D-Drucktechnologie sind Ihre Teile in kuerzester Zeit fertig und versandbereit.",
  },
  {
    icon: Shield,
    title: "Langlebig & Stabil",
    description:
      "Unsere Teile sind auf Haltbarkeit ausgelegt und halten den Anforderungen des Alltags stand.",
  },
  {
    icon: Truck,
    title: "Schneller Versand",
    description:
      "Schnelle Bearbeitung und zuverlaessiger Versand innerhalb Deutschlands und europaweit.",
  },
  {
    icon: Wrench,
    title: "Einfache Montage",
    description:
      "Alle Teile sind so konstruiert, dass sie ohne Spezialwerkzeug montiert werden koennen.",
  },
]

export function BenefitsSection() {
  return (
    <section id="vorteile" className="relative py-24 bg-muted/40 dark:bg-card/30">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Warum autodetails96
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Ihre Vorteile auf einen Blick
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Wir verbinden innovative 3D-Drucktechnologie mit automobiler Praezision,
            um Ihnen die besten Ersatzteile zu liefern.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="group rounded-2xl border border-border/50 bg-background p-8 shadow-sm transition-all duration-300 hover:border-primary/30 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5 dark:bg-card"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-md group-hover:shadow-primary/25">
                <benefit.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
