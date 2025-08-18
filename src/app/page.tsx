"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { LandingHeader } from '@/components/landing-header';
import { LandingFooter } from '@/components/landing-footer';
import { Bookmark, Sparkles, Zap } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <LandingHeader />
      <main className="flex-1">
        <section className="container mx-auto px-4 py-16 text-center md:py-24 lg:py-32">
          <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl">
            Organize, Summarize, and Access Your Links
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Linksage is the intelligent bookmark manager that uses AI to automatically
            summarize web pages, so you can remember what's important.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            {user ? (
              <Button asChild size="lg">
                <Link href="/dashboard">Go to Your Dashboard</Link>
              </Button>
            ) : (
              <>
                <Button asChild size="lg">
                  <Link href="/signup">Get Started for Free</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/signin">Sign In</Link>
                </Button>
              </>
            )}
          </div>
        </section>

        <section className="bg-card py-16 md:py-24">
          <div className="container mx-auto grid gap-12 px-4 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-primary p-3 text-primary-foreground">
                <Bookmark className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold">Smart Bookmarking</h3>
              <p className="mt-2 text-muted-foreground">
                Save any link and never lose track of valuable content again.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-primary p-3 text-primary-foreground">
                <Sparkles className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold">AI-Powered Summaries</h3>
              <p className="mt-2 text-muted-foreground">
                Instantly get a concise summary of any article or page you save.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-primary p-3 text-primary-foreground">
                <Zap className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold">Quick Access</h3>
              <p className="mt-2 text-muted-foreground">
                Organize with tags and find what you need in seconds.
              </p>
            </div>
          </div>
        </section>
      </main>
     <LandingFooter />
    </div>
  );
}
