import { Navbar } from "@/components/Navbar";
import { NexlevrHero } from "@/components/NexlevrHero";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <NexlevrHero />
      </main>
      <footer className="border-t border-border/70 bg-background py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-foreground-subtle sm:flex-row sm:px-6 lg:px-8">
          <p>
            Quest 1 rebuild of the{" "}
            <a
              href="https://nexlevr.app"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-foreground-muted underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent"
            >
              nexlevr.app
            </a>{" "}
            hero section.
          </p>
          <p className="font-mono text-[11px]">
            Built with Next.js 16 &amp; Tailwind CSS v4
          </p>
        </div>
      </footer>
    </div>
  );
}
