"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BookOpen, Menu, X } from "lucide-react"
import { useState } from "react"

interface HeaderProps {
  isAuthenticated?: boolean
}

export function Header({ isAuthenticated = false }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-accent" />
          <span className="text-xl font-bold">ABM Mock Test</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          {isAuthenticated ? (
            <>
              <Link href="/dashboard" className="text-sm font-medium hover:text-accent transition-colors">
                Dashboard
              </Link>
              <Link href="/exams" className="text-sm font-medium hover:text-accent transition-colors">
                Exams
              </Link>
              <Link href="/analytics" className="text-sm font-medium hover:text-accent transition-colors">
                Analytics
              </Link>
              <Link href="/profile" className="text-sm font-medium hover:text-accent transition-colors">
                Profile
              </Link>
              <Button variant="outline" size="sm">
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link href="/#features" className="text-sm font-medium hover:text-accent transition-colors">
                Features
              </Link>
              <Link href="/#pricing" className="text-sm font-medium hover:text-accent transition-colors">
                Pricing
              </Link>
              <Link href="/auth" className="text-sm font-medium hover:text-accent transition-colors">
                Login
              </Link>
              <Button asChild size="sm">
                <Link href="/auth?mode=signup">Get Started</Link>
              </Button>
            </>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="container mx-auto flex flex-col gap-4 px-4 py-4">
            {isAuthenticated ? (
              <>
                <Link href="/dashboard" className="text-sm font-medium hover:text-accent transition-colors">
                  Dashboard
                </Link>
                <Link href="/exams" className="text-sm font-medium hover:text-accent transition-colors">
                  Exams
                </Link>
                <Link href="/analytics" className="text-sm font-medium hover:text-accent transition-colors">
                  Analytics
                </Link>
                <Link href="/profile" className="text-sm font-medium hover:text-accent transition-colors">
                  Profile
                </Link>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/#features" className="text-sm font-medium hover:text-accent transition-colors">
                  Features
                </Link>
                <Link href="/#pricing" className="text-sm font-medium hover:text-accent transition-colors">
                  Pricing
                </Link>
                <Link href="/auth" className="text-sm font-medium hover:text-accent transition-colors">
                  Login
                </Link>
                <Button asChild size="sm" className="w-full">
                  <Link href="/auth?mode=signup">Get Started</Link>
                </Button>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
