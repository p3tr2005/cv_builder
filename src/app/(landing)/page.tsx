import Link from "next/link";
import { 
  FileText, 
  Zap, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Layout,
  MousePointer2
} from "lucide-react";

import { Button } from "@/ui/components/button";
import { Badge } from "@/ui/components/badge";
import { 
  Card, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/ui/components/card";

export default async function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background selection:bg-primary/10">
      {/* --- Navigation --- */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-primary rounded-lg p-1.5 transition-transform group-hover:rotate-3">
              <FileText className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight">CVBuilder</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Features
            </Link>
            <Link href="#templates" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Templates
            </Link>
            <div className="h-4 w-[1px] bg-border mx-2" />
            <Button variant="ghost" size="sm">Log in</Button>
            <Button size="sm" className="shadow-md">Get Started</Button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* --- Hero Section --- */}
        <section className="relative px-4 pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden">
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:44px_44px]"></div>
          
          <div className="container mx-auto flex flex-col items-center text-center">
            <Badge variant="outline" className="mb-6 py-1 px-4 border-primary/20 bg-primary/5 text-primary animate-in fade-in slide-in-from-bottom-3 duration-1000">
              <Sparkles className="mr-2 h-3.5 w-3.5 fill-primary/20" />
              Now with AI-powered content analysis
            </Badge>
            
            <h1 className="max-w-4xl text-5xl font-extrabold tracking-tight sm:text-7xl">
              Build a resume that <span className="text-primary italic">actually</span> gets read.
            </h1>
            
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl leading-relaxed">
              Stop fighting with margin spacing in Word. Use our professional, ATS-optimized templates to land your next interview faster.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full justify-center sm:w-auto">
              <Link href="/cv/create">
              <Button size="lg" className="h-12 px-10 text-base font-semibold transition-all hover:scale-105">
                Create My CV <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              </Link>
              <Button variant="outline" size="lg" className="h-12 px-10 text-base">
                View Examples
              </Button>
            </div>

            {/* Visual Preview */}
            <div className="mt-20 relative w-full max-w-5xl rounded-2xl border bg-card p-2 shadow-[0_0_50px_-12px_rgba(0,0,0,0.12)]">
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl border bg-muted/30">
                <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
                  <Layout className="h-16 w-16 text-muted/30 animate-pulse" />
                  <div className="flex items-center gap-2 px-4 py-2 bg-background rounded-full border shadow-sm">
                    <MousePointer2 className="h-4 w-4 text-primary" />
                    <span className="text-xs font-medium uppercase tracking-wider">Interactive Builder Preview</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Features Section --- */}
        <section id="features" className="container mx-auto px-4 py-24 border-t">
          <div className="grid gap-12 md:grid-cols-3">
            <Card className="relative overflow-hidden border-none bg-transparent group">
              <CardHeader className="p-0">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Zap className="h-6 w-6" />
                </div>
                <CardTitle className="text-2xl">One-Click Formatting</CardTitle>
                <CardDescription className="text-base pt-2">
                  Change templates and fonts instantly. We handle the alignment and page breaks automatically.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="relative overflow-hidden border-none bg-transparent group">
              <CardHeader className="p-0">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <CardTitle className="text-2xl">ATS-Ready Export</CardTitle>
                <CardDescription className="text-base pt-2">
                  Our clean, structured PDF exports ensure Applicant Tracking Systems can read your data perfectly.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="relative overflow-hidden border-none bg-transparent group">
              <CardHeader className="p-0">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <CardTitle className="text-2xl">Privacy Focused</CardTitle>
                <CardDescription className="text-base pt-2">
                  No tracking, no selling data. Your professional info stays between you and your employer.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>

        {/* --- Final CTA --- */}
        <section className="container mx-auto px-4 py-24">
          <div className="rounded-3xl bg-primary px-8 py-20 text-center text-primary-foreground shadow-2xl relative overflow-hidden">
            {/* Decorative background circle */}
            <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-black/10 blur-3xl" />
            
            <h2 className="text-3xl font-bold sm:text-5xl tracking-tight">Ready to upgrade your career?</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg opacity-80 leading-relaxed">
              Join 10,000+ professionals who have landed roles at companies like Vercel, Stripe, and Linear using our templates.
            </p>
            <Button variant="secondary" size="lg" className="mt-10 h-14 px-12 text-lg font-bold shadow-xl hover:scale-105 transition-transform">
              Start Building Now
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t py-12 bg-muted/30">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 grayscale opacity-70">
            <FileText className="h-5 w-5" />
            <span className="font-bold tracking-tight">CVBuilder</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 CVBuilder. Handcrafted for job seekers.
          </p>
          <div className="flex gap-8 text-sm font-semibold text-muted-foreground">
            <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
            <Link href="#" className="hover:text-primary transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
