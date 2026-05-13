"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { cn } from "@/features/utils"

export function ThemeToggle({ className }: { className?: string }) {
    const { setTheme, theme } = useTheme()

    return (
        <button
            className={cn(
                "relative inline-flex h-10 w-10 aspect-square items-center justify-center rounded-full bg-transparent hover:bg-background-hover transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
                className
            )}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
            <Sun className="h-5 w-5 rotate-0 transition-all text-text-default hover:text-text-muted" />
            <Moon className=" h-5 w-5  transition-all text-text-default hover:text-text-muted" />
            <span className="sr-only">Toggle theme</span>
        </button>
    )
}
