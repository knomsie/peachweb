import { Link, useLocation } from "wouter";
import { navLinks, companyInfo } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ShieldCheck } from "lucide-react";
import { useState } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/15 selection:text-primary">
      <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="site-container flex h-[74px] items-center justify-between py-3">
          <Link href="/" className="flex items-center gap-3 font-heading text-xl font-bold tracking-tight text-foreground">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-primary to-indigo-500 text-white shadow-[0_10px_24px_rgba(79,70,229,0.35)]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <span>{companyInfo.name}</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className={`text-[0.93rem] font-semibold tracking-wide transition-colors hover:text-primary ${
                    location === link.href ? "text-slate-900" : "text-slate-500"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
            <div className="ml-2 border-l border-border pl-5">
              <Link href="/contact">
                <Button size="lg" className="h-10 rounded-xl px-5 text-sm font-semibold btn-premium">
                  Start a Project
                </Button>
              </Link>
            </div>
          </nav>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="outline" size="icon" className="h-10 w-10 rounded-xl bg-background">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] border-l border-border p-8 sm:w-[360px]">
              <nav className="mt-10 flex flex-col gap-5">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)}>
                    <span
                      className={`text-lg font-semibold transition-colors hover:text-primary ${
                        location === link.href ? "text-primary" : "text-slate-700"
                      }`}
                    >
                      {link.label}
                    </span>
                  </Link>
                ))}
                <Link href="/contact" onClick={() => setIsOpen(false)} className="mt-4 border-t border-border pt-8">
                  <Button size="lg" className="h-12 w-full rounded-xl font-semibold">
                    Start a Project
                  </Button>
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="flex-1 w-full">
        {children}
      </main>

      <footer className="border-t border-border/70 bg-linear-to-b from-slate-50/80 to-white">
        <div className="site-container py-16 md:py-18">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5 lg:pr-10">
              <div className="flex items-center gap-3 font-heading text-xl font-bold">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-primary to-indigo-500 text-white">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span>{companyInfo.name}</span>
              </div>
              <p className="copy max-w-md">
                {companyInfo.tagline}. We help businesses design, integrate, and automate technology they can trust.
              </p>
            </div>

            <div className="lg:col-span-2">
              <h4 className="mb-5 text-sm font-semibold uppercase tracking-[0.12em] text-slate-900">Company</h4>
              <ul className="space-y-3 text-slate-600">
                <li>
                  <Link href="/about" className="transition-colors hover:text-primary">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/team" className="transition-colors hover:text-primary">
                    Team
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="transition-colors hover:text-primary">
                    Projects
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="mb-5 text-sm font-semibold uppercase tracking-[0.12em] text-slate-900">Services</h4>
              <ul className="space-y-3 text-slate-600">
                <li>
                  <Link href="/services" className="transition-colors hover:text-primary">
                    Integrations
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="transition-colors hover:text-primary">
                    AI Workflows
                  </Link>
                </li>
                <li>
                  <Link href="/compliance" className="transition-colors hover:text-primary">
                    Compliance
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-6">
              <h4 className="mb-5 text-sm font-semibold uppercase tracking-[0.12em] text-slate-900">Connect</h4>
              <div className="space-y-4 text-slate-600">
                <p>{companyInfo.location}</p>
                <a href={`mailto:${companyInfo.email}`} className="block transition-colors hover:text-primary">
                  {companyInfo.email}
                </a>
                <div className="pt-3">
                  <Link href="/contact">
                    <Button variant="outline" className="h-10 rounded-xl px-5 text-sm font-semibold">
                      Start a Conversation
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-sm text-slate-500 md:flex-row md:items-center">
            <p>&copy; {new Date().getFullYear()} {companyInfo.name}. All rights reserved. UK Registered Company.</p>
            <div className="flex gap-6">
              <Link href="/compliance" className="transition-colors hover:text-slate-900">
                Privacy Policy
              </Link>
              <Link href="/compliance" className="transition-colors hover:text-slate-900">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
