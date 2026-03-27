import Link from 'next/link';

import { Badge } from '@/ui/components/badge';
import { Button } from '@/ui/components/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/ui/components/card';
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Layout,
  MousePointer2,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';

export default async function HomePage() {
  return (
    <div className="bg-background selection:bg-primary/10 flex min-h-screen flex-col">
      {/* --- Navigation --- */}
      <header className="bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="group flex cursor-pointer items-center gap-2">
            <div className="bg-primary rounded-lg p-1.5 transition-transform group-hover:rotate-3">
              <FileText className="text-primary-foreground h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight">CVBuilder</span>
          </div>

          <nav className="hidden items-center gap-6 md:flex">
            <Link
              href="#features"
              className="text-muted-foreground hover:text-primary text-sm font-medium transition-colors"
            >
              Features
            </Link>
            <Link
              href="#templates"
              className="text-muted-foreground hover:text-primary text-sm font-medium transition-colors"
            >
              Templates
            </Link>
            <div className="bg-border mx-2 h-4 w-[1px]" />
            <Button variant="ghost" size="sm">
              Log in
            </Button>
            <Button size="sm" className="shadow-md">
              Get Started
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* --- Hero Section --- */}
        <section className="relative overflow-hidden px-4 pt-20 pb-16 md:pt-32 md:pb-24">
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:44px_44px]"></div>

          <div className="container mx-auto flex flex-col items-center text-center">
            <Badge
              variant="outline"
              className="border-primary/20 bg-primary/5 text-primary animate-in fade-in slide-in-from-bottom-3 mb-6 px-4 py-1 duration-1000"
            >
              <Sparkles className="fill-primary/20 mr-2 h-3.5 w-3.5" />
              Now with AI-powered content analysis
            </Badge>

            <h1 className="max-w-4xl text-5xl font-extrabold tracking-tight sm:text-7xl">
              Build a resume that <span className="text-primary italic">actually</span> gets read.
            </h1>

            <p className="text-muted-foreground mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl">
              Stop fighting with margin spacing in Word. Use our professional, ATS-optimized
              templates to land your next interview faster.
            </p>

            <div className="mt-10 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row">
              <Link href="/cv">
                <Button
                  size="lg"
                  className="h-12 px-10 text-base font-semibold transition-all hover:scale-105"
                >
                  Create My CV <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="h-12 px-10 text-base">
                View Examples
              </Button>
            </div>

            {/* Visual Preview */}
            <div className="bg-card relative mt-20 w-full max-w-5xl rounded-2xl border p-2 shadow-[0_0_50px_-12px_rgba(0,0,0,0.12)]">
              <div className="bg-muted/30 relative aspect-[16/9] overflow-hidden rounded-xl border">
                <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
                  <Layout className="text-muted/30 h-16 w-16 animate-pulse" />
                  <div className="bg-background flex items-center gap-2 rounded-full border px-4 py-2 shadow-sm">
                    <MousePointer2 className="text-primary h-4 w-4" />
                    <span className="text-xs font-medium tracking-wider uppercase">
                      Interactive Builder Preview
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Features Section --- */}
        <section id="features" className="container mx-auto border-t px-4 py-24">
          <div className="grid gap-12 md:grid-cols-3">
            <Card className="group relative overflow-hidden border-none bg-transparent">
              <CardHeader className="p-0">
                <div className="bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground mb-5 flex h-12 w-12 items-center justify-center rounded-xl transition-colors">
                  <Zap className="h-6 w-6" />
                </div>
                <CardTitle className="text-2xl">One-Click Formatting</CardTitle>
                <CardDescription className="pt-2 text-base">
                  Change templates and fonts instantly. We handle the alignment and page breaks
                  automatically.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="group relative overflow-hidden border-none bg-transparent">
              <CardHeader className="p-0">
                <div className="bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground mb-5 flex h-12 w-12 items-center justify-center rounded-xl transition-colors">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <CardTitle className="text-2xl">ATS-Ready Export</CardTitle>
                <CardDescription className="pt-2 text-base">
                  Our clean, structured PDF exports ensure Applicant Tracking Systems can read your
                  data perfectly.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="group relative overflow-hidden border-none bg-transparent">
              <CardHeader className="p-0">
                <div className="bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground mb-5 flex h-12 w-12 items-center justify-center rounded-xl transition-colors">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <CardTitle className="text-2xl">Privacy Focused</CardTitle>
                <CardDescription className="pt-2 text-base">
                  No tracking, no selling data. Your professional info stays between you and your
                  employer.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>

        {/* --- Final CTA --- */}
        <section className="container mx-auto px-4 py-24">
          <div className="bg-primary text-primary-foreground relative overflow-hidden rounded-3xl px-8 py-20 text-center shadow-2xl">
            {/* Decorative background circle */}
            <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-black/10 blur-3xl" />

            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
              Ready to upgrade your career?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed opacity-80">
              Join 10,000+ professionals who have landed roles at companies like Vercel, Stripe, and
              Linear using our templates.
            </p>
            <Button
              variant="secondary"
              size="lg"
              className="mt-10 h-14 px-12 text-lg font-bold shadow-xl transition-transform hover:scale-105"
            >
              Start Building Now
            </Button>
          </div>
        </section>
      </main>

      <footer className="bg-muted/30 border-t py-12">
        <div className="container mx-auto flex flex-col items-center justify-between gap-8 px-4 md:flex-row">
          <div className="flex items-center gap-2 opacity-70 grayscale">
            <FileText className="h-5 w-5" />
            <span className="font-bold tracking-tight">CVBuilder</span>
          </div>
          <p className="text-muted-foreground text-sm">
            © 2026 CVBuilder. Handcrafted for job seekers.
          </p>
          <div className="text-muted-foreground flex gap-8 text-sm font-semibold">
            <Link href="#" className="hover:text-primary transition-colors">
              Privacy
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Terms
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
