import Image from "next/image"

const steps = [
  {
    number: "01",
    title: "Design & Konstruktion",
    description:
      "Jedes Teil wird digital per CAD praezise konstruiert und an die Originalspezifikationen angepasst.",
  },
  {
    number: "02",
    title: "3D-Druck Fertigung",
    description:
      "Mit unserem Bambu Lab P1S und hochwertigem schwarzem PETG-Filament wird Ihr Ersatzteil Schicht fuer Schicht aufgebaut.",
  },
  {
    number: "03",
    title: "Qualitaetskontrolle",
    description:
      "Jedes Teil wird sorgfaeltig geprueft, um eine perfekte Passform und einwandfreie Qualitaet sicherzustellen.",
  },
  {
    number: "04",
    title: "Versand zu Ihnen",
    description:
      "Ihr Ersatzteil wird sicher verpackt und schnellstmoeglich an Sie versendet.",
  },
]

export function ProcessSection() {
  return (
    <section id="prozess" className="relative py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center gap-16 lg:flex-row lg:gap-20">
          <div className="relative flex-1">
            <div className="overflow-hidden rounded-3xl border border-border/50 shadow-xl shadow-primary/5 dark:shadow-none">
              <Image
                src="/images/bambu-lab-p1s-real.png"
                alt="Bambu Lab P1S 3D-Drucker bei der Fertigung eines Ersatzteils"
                width={640}
                height={640}
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 left-4 right-4 rounded-xl border border-border/50 bg-background/90 px-5 py-3.5 shadow-lg backdrop-blur-sm dark:bg-card/90">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <span className="text-xs font-bold text-primary">3D</span>
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-foreground">Bambu Lab P1S</p>
                  <p className="text-xs text-muted-foreground">Hochleistungs-3D-Drucker</p>
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute -bottom-6 -right-6 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />
          </div>

          <div className="flex-1">
            <p className="text-sm font-medium uppercase tracking-widest text-primary">
              Unser Prozess
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Von der Idee zum fertigen Teil
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Jedes Ersatzteil durchlaeuft einen sorgfaeltigen Prozess, um hoechste
              Qualitaet und perfekte Passform zu gewaehrleisten.
            </p>

            <div className="mt-10 flex flex-col gap-0">
              {steps.map((step, index) => (
                <div key={step.number} className="group flex gap-5">
                  <div className="flex flex-col items-center">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-display text-sm font-bold text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-md group-hover:shadow-primary/25">
                      {step.number}
                    </div>
                    {index < steps.length - 1 && (
                      <div className="my-1 h-full w-px bg-gradient-to-b from-primary/30 to-border/30" />
                    )}
                  </div>
                  <div className="pb-8">
                    <h3 className="font-display text-base font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
