import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MaterialIcon } from "@/components/ui/material-icon";

export default function LoginPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 py-12">
      <div className="light-leak-top pointer-events-none fixed -top-1/4 left-1/2 h-[520px] w-[1100px] -translate-x-1/2 blur-[2px]" />
      <div className="light-leak-side pointer-events-none fixed -bottom-32 -right-32 h-[420px] w-[420px] rounded-full blur-2xl" />
      <main className="relative z-10 grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <section className="mx-auto w-full max-w-md">
          <div className="mb-10">
            <div className="mb-4 flex items-center gap-3">
              <MaterialIcon name="auto_awesome" filled className="text-3xl text-primary" />
              <h1 className="font-headline text-2xl font-extrabold text-gradient">SocialPulse AI</h1>
            </div>
            <h2 className="font-headline text-4xl font-bold">Welcome back</h2>
            <p className="mt-2 text-sm text-on-surface-variant">Enter your credentials to access your digital curator.</p>
          </div>

          <div className="glass-panel rounded-2xl p-8 ghost-border">
            <form className="space-y-5">
              <div>
                <label className="mb-2 ml-1 block text-[11px] font-bold uppercase tracking-[0.1em] text-on-surface-variant">Email Address</label>
                <Input type="email" placeholder="name@company.com" />
              </div>
              <div>
                <div className="mb-2 ml-1 flex items-center justify-between">
                  <label className="block text-[11px] font-bold uppercase tracking-[0.1em] text-on-surface-variant">Password</label>
                  <Link href="#" className="text-xs text-primary hover:underline">
                    Forgot password?
                  </Link>
                </div>
                <Input type="password" placeholder="••••••••" />
              </div>
              <Button size="lg" className="w-full">
                Sign In
                <MaterialIcon name="arrow_forward" />
              </Button>
            </form>
            <div className="my-6 h-px bg-outline-variant/15" />
            <Button variant="secondary" className="w-full">
              <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden>
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="currentColor" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="currentColor" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="currentColor" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="currentColor" />
              </svg>
              Google Workspace
            </Button>
          </div>
          <p className="mt-6 text-center text-sm text-on-surface-variant">
            Don&apos;t have an account? <Link className="text-primary" href="/dashboard">Join the waitlist</Link>
          </p>
        </section>

        <section className="relative hidden lg:block">
          <div className="relative overflow-hidden rounded-3xl bg-surface-container-low p-3 shadow-ambient ghost-border">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvqUFIIXpRzmpYdIn1bBFfaS1s4fBgura4nxKSxwPBo9sI00sOlNHQX-jU4xMFKsmtlLUpkCD9IMYS34JgI4-efKm91mbjfQlckRACsRHyqEP-LZ6gGgfzq8BIhSygPaevypJzBbQ44TBErobzcMI7aAjfDzasYwUs8ck2khToYXFtB9cP7SVUuoXg90nT3L1sr1rewJxsDR0H9eGVzCrR31UNoKrkY-LqYZ7GK6IY548xJlQrOUHGMEiRSQxDqkrQ5yoJv4ujBing"
              alt="Abstract digital data flow"
              width={700}
              height={700}
              className="h-[620px] w-full rounded-2xl object-cover opacity-80"
            />
          </div>
        </section>
      </main>
    </div>
  );
}
