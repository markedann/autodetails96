"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { Sun, Moon } from "lucide-react"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const isDark = resolvedTheme === "dark"

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="group relative flex h-9 w-[4.5rem] items-center rounded-full border border-border/60 bg-secondary p-1 transition-all duration-300 hover:border-primary/40 hover:shadow-sm hover:shadow-primary/10"
      aria-label="Theme wechseln"
      suppressHydrationWarning
    >
      {/* Sliding indicator */}
      <span
        suppressHydrationWarning
        className={`absolute flex h-7 w-7 items-center justify-center rounded-full bg-primary shadow-md shadow-primary/30 transition-all duration-300 ease-out ${
          !mounted ? "left-[calc(100%-1.875rem-0.125rem)]" : isDark ? "left-[calc(100%-1.875rem-0.125rem)]" : "left-1"
        }`}
      >
        {mounted ? (
          isDark ? (
            <Moon className="h-3.5 w-3.5 text-primary-foreground" />
          ) : (
            <Sun className="h-3.5 w-3.5 text-primary-foreground" />
          )
        ) : (
          <Moon className="h-3.5 w-3.5 text-primary-foreground" />
        )}
      </span>

      {/* Background icons */}
      <span className="flex w-full items-center justify-between px-2" suppressHydrationWarning>
        <Sun
          className={`h-3.5 w-3.5 transition-opacity duration-300 ${
            !mounted || isDark ? "text-muted-foreground opacity-40" : "opacity-0"
          }`}
        />
        <Moon
          className={`h-3.5 w-3.5 transition-opacity duration-300 ${
            !mounted || isDark ? "opacity-0" : "text-muted-foreground opacity-40"
          }`}
        />
      </span>
    </button>
  )
}
