"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Cookie, Shield, X } from "lucide-react"
import Link from "next/link"

export function CookieBanner() {
  const [visible, setVisible] = useState(false)
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent")
    if (!consent) {
      // Small delay so the page loads first
      const timer = setTimeout(() => setVisible(true), 800)
      return () => clearTimeout(timer)
    }
  }, [])

  function acceptAll() {
    localStorage.setItem("cookie-consent", "accepted")
    localStorage.setItem("cookie-consent-date", new Date().toISOString())
    setVisible(false)
  }

  function acceptEssential() {
    localStorage.setItem("cookie-consent", "essential")
    localStorage.setItem("cookie-consent-date", new Date().toISOString())
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-background/60 backdrop-blur-sm" aria-hidden="true" />

      {/* Banner */}
      <div className="relative w-full max-w-2xl animate-fade-in-up rounded-2xl border border-border bg-background p-6 shadow-2xl shadow-primary/5">
        {/* Close button */}
        <button
          onClick={acceptEssential}
          className="absolute right-4 top-4 rounded-lg p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="Cookie-Banner schliessen"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
            <Cookie className="h-5 w-5 text-primary" />
          </div>
          <div className="pr-6">
            <h3 className="font-display text-base font-semibold text-foreground">
              Cookie-Einstellungen
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Wir verwenden ausschliesslich technisch notwendige Cookies, um die Funktionalitaet
              dieser Website sicherzustellen (z.B. Theme-Einstellung). Es werden keine
              Tracking- oder Marketing-Cookies eingesetzt.
            </p>
          </div>
        </div>

        {/* Details toggle */}
        {showDetails && (
          <div className="mt-4 rounded-xl border border-border bg-muted/50 p-4 dark:bg-card/50">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Technisch notwendige Cookies</span>
              <span className="ml-auto rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                Immer aktiv
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Diese Cookies sind fuer die Grundfunktionen der Website erforderlich. Sie speichern
              Ihre Cookie-Einstellungen und Theme-Praeferenz (hell/dunkel). Ohne diese Cookies
              kann die Website nicht ordnungsgemaess funktionieren. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO.
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            {showDetails ? "Details ausblenden" : "Details anzeigen"}
          </button>

          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              variant="outline"
              size="sm"
              onClick={acceptEssential}
              className="text-sm"
            >
              Nur notwendige
            </Button>
            <Button
              size="sm"
              onClick={acceptAll}
              className="text-sm"
            >
              Alle akzeptieren
            </Button>
          </div>
        </div>

        {/* Privacy link */}
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Weitere Informationen finden Sie in unserer{" "}
          <Link href="/datenschutz" className="text-primary hover:underline">
            Datenschutzerklaerung
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
