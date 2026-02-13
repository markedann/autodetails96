"use client"

import { useState } from "react"
import { Menu, X, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"

const navLinks = [
  { label: "Startseite", href: "#hero" },
  { label: "Produkte", href: "#produkte" },
  { label: "Vorteile", href: "#vorteile" },
  { label: "Prozess", href: "#prozess" },
  { label: "Bewertungen", href: "#bewertungen" },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/70 backdrop-blur-2xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary shadow-md shadow-primary/20">
            <span className="font-display text-sm font-bold text-primary-foreground">A96</span>
          </div>
          <span className="font-display text-lg font-bold tracking-tight text-foreground">
            autodetails96
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-lg px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button asChild size="sm" className="gap-2 shadow-md shadow-primary/20">
            <a
              href="https://www.ebay.de/usr/autodetails96"
              target="_blank"
              rel="noopener noreferrer"
            >
              eBay Shop
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Button>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <button
            className="rounded-lg p-2 text-foreground transition-colors hover:bg-secondary"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Navigation schliessen" : "Navigation oeffnen"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-border/40 bg-background/95 backdrop-blur-2xl lg:hidden">
          <ul className="flex flex-col gap-1 px-6 py-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2 pb-1">
              <Button asChild className="w-full gap-2 shadow-md shadow-primary/20">
                <a
                  href="https://www.ebay.de/usr/autodetails96"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  eBay Shop besuchen
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
