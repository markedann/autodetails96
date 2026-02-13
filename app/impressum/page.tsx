import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Impressum | autodetails96",
  description: "Impressum und Angaben gemaess § 5 TMG fuer autodetails96.",
}

export default function ImpressumPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <Button asChild variant="ghost" size="sm" className="mb-8 gap-2 text-muted-foreground hover:text-foreground">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Zurueck zur Startseite
          </Link>
        </Button>

        <h1 className="font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Impressum
        </h1>

        <div className="mt-10 space-y-10 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="mb-3 font-display text-lg font-semibold text-foreground">
              Angaben gemaess &sect; 5 TMG
            </h2>
            <p>
              autodetails96<br />
              Marko Volchkov<br />
              Eugen-Adolff-Strasse 30<br />
              71522 Backnang<br />
              Deutschland
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-semibold text-foreground">
              Kontakt
            </h2>
            <p>
              E-Mail: autodetails96@gmail.com<br />
              eBay:{" "}
              <a
                href="https://www.ebay.de/usr/autodetails96"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                ebay.de/usr/autodetails96
              </a>
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-semibold text-foreground">
              Verantwortlich fuer den Inhalt nach &sect; 55 Abs. 2 RStV
            </h2>
            <p>
              Marko Volchkov<br />
              Eugen-Adolff-Strasse 30<br />
              71522 Backnang
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-semibold text-foreground">
              EU-Streitschlichtung
            </h2>
            <p>
              Die Europaeische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{" "}
              <a
                href="https://ec.europa.eu/consumers/odr/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                https://ec.europa.eu/consumers/odr/
              </a>
            </p>
            <p className="mt-3">
              Unsere E-Mail-Adresse finden Sie oben im Impressum.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-semibold text-foreground">
              Verbraucherstreitbeilegung / Universalschlichtungsstelle
            </h2>
            <p>
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-semibold text-foreground">
              Haftung fuer Inhalte
            </h2>
            <p>
              Als Diensteanbieter sind wir gemaess &sect; 7 Abs. 1 TMG fuer eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach &sect;&sect; 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, uebermittelte oder gespeicherte fremde Informationen zu ueberwachen oder nach Umstaenden zu forschen, die auf eine rechtswidrige Taetigkeit hinweisen.
            </p>
            <p className="mt-3">
              Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberuehrt. Eine diesbezuegliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung moeglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-semibold text-foreground">
              Haftung fuer Links
            </h2>
            <p>
              Unser Angebot enthaelt Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb koennen wir fuer diese fremden Inhalte auch keine Gewaehr uebernehmen. Fuer die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf moegliche Rechtsverstoesse ueberprueft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-semibold text-foreground">
              Urheberrecht
            </h2>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfaeltigung, Bearbeitung, Verbreitung und jede Art der Verwertung ausserhalb der Grenzen des Urheberrechtes beduerfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur fuer den privaten, nicht kommerziellen Gebrauch gestattet.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
