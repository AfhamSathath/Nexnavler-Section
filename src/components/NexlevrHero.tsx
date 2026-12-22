"use client";

import { useState } from "react";

type Pillar = {
  id: string;
  index: string;
  name: string;
  tag: string;
  headline: string;
  description: string;
  deliverables: string[];
  metricLabel: string;
  metricValue: string;
};

const PILLARS: Pillar[] = [
  {
    id: "automate",
    index: "01",
    name: "Automate",
    tag: "AI Agents & Workflows",
    headline: "Eliminate manual bottlenecks around the clock.",
    description:
      "Custom AI agents and automated pipelines for sales, customer support, and internal operations—so your team scales output without expanding headcount.",
    deliverables: [
      "24/7 support & lead agents",
      "Internal AI copilots",
      "End-to-end process automation",
    ],
    metricLabel: "Typical time saved",
    metricValue: "20+ hrs/wk",
  },
  {
    id: "elevate",
    index: "02",
    name: "Elevate",
    tag: "Brands & Digital Experiences",
    headline: "Sharp design accelerated by modern AI.",
    description:
      "Brand identities, high-converting websites, and launch films engineered to capture attention quickly and turn visitors into customers.",
    deliverables: [
      "Brand identity systems",
      "High-converting web apps",
      "AI-accelerated launch media",
    ],
    metricLabel: "Avg. conversion lift",
    metricValue: "2.4x",
  },
  {
    id: "amplify",
    index: "03",
    name: "Amplify",
    tag: "AI Marketing & Growth",
    headline: "Turn organic reach into predictable revenue.",
    description:
      "AI content engines, data-driven marketing funnels, and targeted growth campaigns built to compound distribution across channels.",
    deliverables: [
      "AI content engines",
      "Full-funnel attribution",
      "Automated outreach campaigns",
    ],
    metricLabel: "Content velocity",
    metricValue: "5x faster",
  },
  {
    id: "build",
    index: "04",
    name: "Build",
    tag: "Custom AI Products",
    headline: "Proprietary systems competitors can't copy.",
    description:
      "Custom AI platforms, intelligent dashboards, and AI-native products engineered directly around your company's unique data ecosystem.",
    deliverables: [
      "RAG & private data platforms",
      "Intelligent analytics dashboards",
      "AI-native SaaS MVPs",
    ],
    metricLabel: "Ship to production",
    metricValue: "4–6 wks",
  },
];

export function NexlevrHero() {
  const [activeId, setActiveId] = useState<string>(PILLARS[0].id);
  const activePillar =
    PILLARS.find((pillar) => pillar.id === activeId) ?? PILLARS[0];

  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      {/* Subtle Background Grid + Warm Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 nexlevr-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_25%,black_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Core Hero Messaging */}
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-border-strong bg-surface px-3 py-1 shadow-xs">
              <span className="inline-flex items-center rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                Studio
              </span>
              <span className="text-xs font-medium text-foreground-muted">
                AI Innovation &amp; Business Growth
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]">
              Your own AI,
              <br />
              <span className="text-accent">built on your data.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground-muted sm:text-lg">
              Nexlevr helps businesses grow in the AI era through intelligent
              automation, AI agents, custom AI products, branding, digital
              experiences, and AI-powered marketing.
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              id="start"
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a
                href="https://nexlevr.app"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-accent/25 transition-all hover:bg-accent-hover hover:shadow-md hover:shadow-accent/30"
              >
                Book a Discovery Call
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-4 w-4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border-strong bg-surface px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface-tint"
              >
                Explore 4 Pillars
              </a>
            </div>

            {/* Proof / Pillars Summary Row */}
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-6 sm:max-w-lg sm:gap-8">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-foreground-subtle">
                  Core Pillars
                </dt>
                <dd className="mt-1 font-mono text-xl font-bold text-foreground sm:text-2xl">
                  04
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-foreground-subtle">
                  Edge
                </dt>
                <dd className="mt-1 font-mono text-xl font-bold text-foreground sm:text-2xl">
                  100%
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-foreground-subtle">
                  Focus
                </dt>
                <dd className="mt-1 text-xl font-bold text-foreground sm:text-2xl">
                  ROI
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Interactive Service Blueprint Card */}
          <div id="services" className="lg:col-span-5">
            <div className="rounded-3xl border border-border-strong bg-surface p-5 shadow-[0_20px_50px_-24px_rgba(217,56,41,0.18)] sm:p-6">
              {/* Card Header */}
              <div className="flex items-center justify-between gap-2 border-b border-border pb-4">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-foreground-subtle">
                    Capabilities
                  </span>
                  <span className="rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    {activePillar.index} / 04
                  </span>
                </div>
                <span className="rounded-full bg-surface-soft px-3 py-1 font-mono text-[11px] font-semibold text-foreground-muted">
                  nexlevr.app
                </span>
              </div>

              {/* Interactive Pillar Tabs */}
              <div
                role="tablist"
                aria-label="Nexlevr service pillars"
                className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2"
              >
                {PILLARS.map((pillar) => {
                  const isActive = pillar.id === activePillar.id;
                  return (
                    <button
                      key={pillar.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveId(pillar.id)}
                      className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all ${
                        isActive
                          ? "border-accent bg-surface-tint text-accent shadow-xs"
                          : "border-border bg-background text-foreground-muted hover:border-border-strong hover:text-foreground"
                      }`}
                    >
                      <span>{pillar.name}</span>
                      <span className="font-mono text-[10px] opacity-70">
                        {pillar.index}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Pillar Detail Panel */}
              <div
                role="tabpanel"
                className="mt-4 rounded-2xl bg-surface-tint/85 p-5"
              >
                <p className="text-[11px] font-bold uppercase tracking-widest text-accent">
                  {activePillar.tag}
                </p>
                <h2 className="mt-1.5 text-lg font-bold leading-snug text-foreground">
                  {activePillar.headline}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                  {activePillar.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {activePillar.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent"
                      >
                        <svg
                          viewBox="0 0 12 12"
                          fill="none"
                          className="h-2.5 w-2.5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M2.5 6.5l2.2 2.2 4.8-5.2" />
                        </svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer Strip */}
              <div className="mt-4 flex items-center justify-between gap-3 pt-1">
                <div>
                  <p className="text-[11px] font-medium text-foreground-subtle">
                    {activePillar.metricLabel}
                  </p>
                  <p className="font-mono text-sm font-bold text-foreground">
                    {activePillar.metricValue}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-soft px-3 py-1.5 text-xs font-semibold text-foreground-muted">
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    className="h-3.5 w-3.5 text-accent"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 4L1 8l4 4M11 4l4 4-4 4" />
                  </svg>
                  Next.js + Tailwind
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
