import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Datenschutzerklaerung | autodetails96",
  description: "Datenschutzerklaerung fuer autodetails96 gemaess DSGVO.",
}

export default function DatenschutzPage() {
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
          Datenschutzerklaerung
        </h1>

        <div className="mt-10 space-y-10 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="mb-3 font-display text-lg font-semibold text-foreground">
              1. Datenschutz auf einen Blick
            </h2>
            <h3 className="mb-2 font-display text-base font-medium text-foreground">Allgemeine Hinweise</h3>
            <p>
              Die folgenden Hinweise geben einen einfachen Ueberblick darueber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persoenlich identifiziert werden koennen. Ausfuehrliche Informationen zum Thema Datenschutz entnehmen Sie unserer nachstehend aufgefuehrten Datenschutzerklaerung.
            </p>
            <h3 className="mb-2 mt-4 font-display text-base font-medium text-foreground">Datenerfassung auf dieser Website</h3>
            <p>
              <strong className="text-foreground">Wer ist verantwortlich fuer die Datenerfassung auf dieser Website?</strong><br />
              Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten koennen Sie dem Abschnitt &bdquo;Hinweis zur verantwortlichen Stelle&ldquo; in dieser Datenschutzerklaerung entnehmen.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-semibold text-foreground">
              2. Hosting
            </h2>
            <p>
              Wir hosten die Inhalte unserer Website bei Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA. Details entnehmen Sie der Datenschutzerklaerung von Vercel:{" "}
              <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                https://vercel.com/legal/privacy-policy
              </a>
            </p>
            <p className="mt-3">
              Die Verwendung von Vercel erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Wir haben ein berechtigtes Interesse an einer moeglichst zuverlaessigen Darstellung unserer Website. Sofern eine entsprechende Einwilligung abgefragt wurde, erfolgt die Verarbeitung ausschliesslich auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-semibold text-foreground">
              3. Verantwortliche Stelle
            </h2>
            <p>
              Die verantwortliche Stelle fuer die Datenverarbeitung auf dieser Website ist:
            </p>
            <p className="mt-3">
              Marko Volchkov<br />
              Eugen-Adolff-Strasse 30<br />
              71522 Backnang<br />
              Deutschland
            </p>
            <p className="mt-3">
              E-Mail: autodetails96@gmail.com
            </p>
            <p className="mt-3">
              Verantwortliche Stelle ist die natuerliche oder juristische Person, die allein oder gemeinsam mit anderen ueber die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten (z.B. Namen, E-Mail-Adressen o. Ae.) entscheidet.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-semibold text-foreground">
              4. Ihre Rechte
            </h2>
            <p>Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf:</p>
            <ul className="mt-3 list-inside list-disc space-y-1">
              <li>Unentgeltliche Auskunft ueber Ihre gespeicherten personenbezogenen Daten (Art. 15 DSGVO)</li>
              <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
              <li>Loeschung Ihrer gespeicherten Daten (Art. 17 DSGVO)</li>
              <li>Einschraenkung der Datenverarbeitung (Art. 18 DSGVO)</li>
              <li>Datenuebertragbarkeit (Art. 20 DSGVO)</li>
              <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
              <li>Widerruf einer erteilten Einwilligung (Art. 7 Abs. 3 DSGVO)</li>
            </ul>
            <p className="mt-3">
              Hierzu sowie zu weiteren Fragen zum Thema personenbezogene Daten koennen Sie sich jederzeit an uns wenden.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-semibold text-foreground">
              5. Beschwerderecht bei der Aufsichtsbehoerde
            </h2>
            <p>
              Sofern datenschutzrechtliche Verstoesse vorliegen, steht dem Betroffenen ein Beschwerderecht bei der zustaendigen Aufsichtsbehoerde zu. Zustaendige Aufsichtsbehoerde in datenschutzrechtlichen Fragen ist der Landesdatenschutzbeauftragte des Bundeslandes Baden-Wuerttemberg.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-semibold text-foreground">
              6. Datenerfassung auf dieser Website
            </h2>
            <h3 className="mb-2 font-display text-base font-medium text-foreground">Server-Log-Dateien</h3>
            <p>
              Der Provider der Seiten erhebt und speichert automatisch Informationen in sogenannten Server-Log-Dateien, die Ihr Browser automatisch an uns uebermittelt. Dies sind:
            </p>
            <ul className="mt-3 list-inside list-disc space-y-1">
              <li>Browsertyp und Browserversion</li>
              <li>Verwendetes Betriebssystem</li>
              <li>Referrer URL</li>
              <li>Hostname des zugreifenden Rechners</li>
              <li>Uhrzeit der Serveranfrage</li>
              <li>IP-Adresse</li>
            </ul>
            <p className="mt-3">
              Eine Zusammenfuehrung dieser Daten mit anderen Datenquellen wird nicht vorgenommen. Die Erfassung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Der Websitebetreiber hat ein berechtigtes Interesse an der technisch fehlerfreien Darstellung und der Optimierung seiner Website &ndash; hierzu muessen die Server-Log-Dateien erfasst werden.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-semibold text-foreground">
              7. Cookies
            </h2>
            <p>
              Diese Website verwendet ausschliesslich technisch notwendige Cookies, die fuer den Betrieb der Website erforderlich sind (z.B. Speicherung Ihrer Cookie-Einstellungen und der Theme-Praeferenz). Diese Cookies werden auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO gesetzt. Der Websitebetreiber hat ein berechtigtes Interesse an der Speicherung technisch notwendiger Cookies zur technisch fehlerfreien und optimierten Bereitstellung seiner Dienste.
            </p>
            <p className="mt-3">
              Sie koennen Ihren Browser so einstellen, dass Sie ueber das Setzen von Cookies informiert werden und Cookies nur im Einzelfall erlauben, die Annahme von Cookies fuer bestimmte Faelle oder generell ausschliessen sowie das automatische Loeschen der Cookies beim Schliessen des Browsers aktivieren.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-semibold text-foreground">
              8. Externe Links
            </h2>
            <p>
              Diese Website enthaelt Links zu externen Websites, insbesondere zu eBay (ebay.de). Beim Klicken auf diese Links verlassen Sie unsere Website. Fuer die Datenverarbeitung auf diesen externen Websites sind die jeweiligen Betreiber verantwortlich. Bitte beachten Sie die Datenschutzerklaerungen der jeweiligen Anbieter.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-semibold text-foreground">
              9. SSL- bzw. TLS-Verschluesselung
            </h2>
            <p>
              Diese Seite nutzt aus Sicherheitsgruenden und zum Schutz der Uebertragung vertraulicher Inhalte eine SSL- bzw. TLS-Verschluesselung. Eine verschluesselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von &bdquo;http://&ldquo; auf &bdquo;https://&ldquo; wechselt und an dem Schloss-Symbol in Ihrer Browserzeile.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-semibold text-foreground">
              10. Aenderung dieser Datenschutzerklaerung
            </h2>
            <p>
              Wir behalten uns vor, diese Datenschutzerklaerung anzupassen, damit sie stets den aktuellen rechtlichen Anforderungen entspricht oder um Aenderungen unserer Leistungen in der Datenschutzerklaerung umzusetzen. Fuer Ihren erneuten Besuch gilt dann die neue Datenschutzerklaerung.
            </p>
            <p className="mt-3 text-xs text-muted-foreground/70">
              Stand: Februar 2026
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
