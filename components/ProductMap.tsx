"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, X, Play } from "lucide-react";

/* ── Types ──────────────────────────────────────────────────────────── */
type PersonaId = "starting" | "structure" | "scaling";
type StageId   = "recruit" | "onboard" | "enable" | "grow" | "retain";

interface Feature {
  id: string;
  name: string;
  stage: StageId;
  personas: PersonaId[];
  href: string;
  outcome: string;
  description: string;
}

/* ── Data ───────────────────────────────────────────────────────────── */
const PERSONAS: { id: PersonaId; label: string; desc: string }[] = [
  { id: "starting",  label: "Just getting started",        desc: "Setting up your first partner program" },
  { id: "structure", label: "Have partners, need structure", desc: "Organising and enabling your existing base" },
  { id: "scaling",   label: "Ready to scale",               desc: "Automating and optimising at volume" },
];

const STAGES: { id: StageId; label: string; step: string }[] = [
  { id: "recruit", label: "Recruit", step: "01" },
  { id: "onboard", label: "Onboard", step: "02" },
  { id: "enable",  label: "Enable",  step: "03" },
  { id: "grow",    label: "Grow",    step: "04" },
  { id: "retain",  label: "Retain",  step: "05" },
];

// Alternating color accent per stage index
const STAGE_ACCENT = (i: number) =>
  i % 2 === 0
    ? { bg: "rgba(85,4,67,0.28)",    border: "rgba(196,25,110,0.45)", dot: "#C4196E", text: "#C4196E" }
    : { bg: "rgba(28,44,68,0.55)",   border: "rgba(91,141,184,0.40)", dot: "#5B8DB8", text: "#5B8DB8" };

const FEATURES: Feature[] = [
  // ── Recruit
  { id: "tech-partners-dir", name: "Tech Partners Directory", stage: "recruit", personas: ["starting","structure","scaling"],
    href: "/feature-to-outcome-guide/directories",
    outcome: "Showcase your partner ecosystem publicly",
    description: "A searchable, public-facing directory of your technology partners — helping buyers discover who you work with and driving inbound partner applications. Part of the Directories module." },
  { id: "app-stack-dir",    name: "App Stack Directory",     stage: "recruit", personas: ["starting","structure","scaling"],
    href: "/feature-to-outcome-guide/directories",
    outcome: "Surface your integrated app ecosystem",
    description: "Publish a curated directory of apps and integrations your partners support — giving prospects confidence in your tech ecosystem and increasing co-sell opportunities. Part of the Directories module." },
  { id: "partner-dir",      name: "Partner Directory",       stage: "recruit", personas: ["starting","structure","scaling"],
    href: "/feature-to-outcome-guide/directories",
    outcome: "Give partners a place to be discovered",
    description: "A dedicated directory listing your channel partners — resellers, referral partners, and solution providers — making your ecosystem visible and searchable to potential buyers and collaborators. Part of the Directories module." },
  { id: "public-pages",  name: "Public Pages Builder", stage: "recruit", personas: ["starting","scaling"],
    href: "/feature-to-outcome-guide/public-pages-builder",
    outcome: "Launch branded recruitment pages without code",
    description: "Design and publish partner portal landing pages that convert — no developer needed. Reflect your brand from the first touchpoint." },
  { id: "referrals",     name: "Referrals & Deals",    stage: "recruit", personas: ["structure","scaling"],
    href: "/feature-to-outcome-guide/referals-deals",
    outcome: "Drive inbound deal flow through your partner network",
    description: "Give partners a shared pipeline view — submit referrals, track deal status, and collaborate on opportunities in real time." },
  // ── Onboard
  { id: "onboarding",    name: "Partner Onboarding",   stage: "onboard", personas: ["starting","structure","scaling"],
    href: "/feature-to-outcome-guide/partner-onboarding",
    outcome: "Cut time-to-active from weeks to days",
    description: "Automated onboarding flows with e-sign contracts, partner invites, and guided setup journeys that remove friction at every step." },
  { id: "communication", name: "Communication",        stage: "onboard", personas: ["starting","structure"],
    href: "/feature-to-outcome-guide/communication",
    outcome: "Keep every partner engaged from day one",
    description: "Built-in messaging, broadcast announcements, and tag-based segmentation for targeted partner communication that scales." },
  { id: "mgmt",          name: "Partner Management",   stage: "onboard", personas: ["structure","scaling"],
    href: "/feature-to-outcome-guide/partner-management",
    outcome: "Centralise all partner data in a single view",
    description: "Manage partner profiles, tier assignments, agreements, and lifecycle status — all in one structured, searchable workspace." },
  // ── Enable
  { id: "insights",      name: "Partner Insights",     stage: "enable",  personas: ["structure","scaling"],
    href: "/feature-to-outcome-guide/partner-insights",
    outcome: "Know exactly which partners drive revenue",
    description: "Real-time KPI dashboards, performance leaderboards, and partner activity analytics to identify top performers and at-risk partners." },
  { id: "automation",    name: "Automation",           stage: "enable",  personas: ["scaling"],
    href: "/feature-to-outcome-guide/automation",
    outcome: "Eliminate manual work across the partner lifecycle",
    description: "Rule-based workflows for onboarding triggers, deal routing, status updates, and partner notifications — fully configurable." },
  { id: "integrations",  name: "Integrations",         stage: "enable",  personas: ["structure","scaling"],
    href: "/feature-to-outcome-guide/integrations",
    outcome: "Connect your full tech stack seamlessly",
    description: "Native integrations with Salesforce, HubSpot, Slack, and more — so your partner data flows where you need it, automatically." },
  // ── Grow
  { id: "programs",      name: "Growth Programs",      stage: "grow",    personas: ["structure","scaling"],
    href: "/feature-to-outcome-guide/growth-programs",
    outcome: "Incentivise performance with structured tiers",
    description: "Build Gold/Silver/Bronze partner tiers with milestone-based progression, visibility rules, and benefit stacking." },
  { id: "rewards",       name: "Rewards & Payouts",    stage: "grow",    personas: ["scaling"],
    href: "/feature-to-outcome-guide/rewards-payouts",
    outcome: "Automate incentive disbursement at scale",
    description: "Configure commissions, SPIFs, and MDF — then let AppVentory calculate and disburse rewards automatically." },
  // ── Retain
  { id: "comm-retain",   name: "Communication",        stage: "retain",  personas: ["structure","scaling"],
    href: "/feature-to-outcome-guide/communication",
    outcome: "Re-engage dormant and at-risk partners",
    description: "Segment partners by activity score, tier, or lifecycle stage and send targeted messages to re-activate and retain your program." },
  { id: "subscription",  name: "My Subscription",      stage: "retain",  personas: ["starting","structure","scaling"],
    href: "/feature-to-outcome-guide/my-subscription",
    outcome: "Scale your plan as your program grows",
    description: "View usage, manage billing, and upgrade your AppVentory plan — giving you full visibility and control over your investment." },
  { id: "settings",      name: "Settings",             stage: "retain",  personas: ["starting","structure","scaling"],
    href: "/feature-to-outcome-guide/settings",
    outcome: "Configure your portal for your brand",
    description: "Customise branding, user permissions, notification rules, and portal behaviour to match your organisation's needs." },
];

/* ── Component ──────────────────────────────────────────────────────── */
export default function ProductMap() {
  const [activePersona, setActivePersona] = useState<PersonaId | null>(null);
  const [selected, setSelected]           = useState<Feature | null>(null);

  const isLit = (f: Feature) => !activePersona || f.personas.includes(activePersona);
  const litCount  = FEATURES.filter(isLit).length;
  const totalCount = FEATURES.length;

  return (
    <section className="py-28 px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">

        {/* ── Header ────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-14"
        >
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.2em] mb-4"
            style={{ color: "rgba(196,25,110,0.80)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}
          >
            Partner Success Map
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-atlantic tracking-[-0.025em] leading-tight max-w-md">
              How every feature connects to{" "}
              <span className="text-shimmer">your outcomes.</span>
            </h2>
            <p
              className="text-atlantic/55 text-sm max-w-xs leading-relaxed sm:text-right"
            >
              Select your situation to highlight what matters most to you — then click any feature to explore it.
            </p>
          </div>
        </motion.div>

        {/* ── Persona Picker ────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08, duration: 0.5 }}
          className="mb-4"
        >
          {/* Filter label row */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#C4196E", boxShadow: "0 0 5px #C4196E" }} />
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: "rgba(196,25,110,0.4)" }} />
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: "rgba(196,25,110,0.2)" }} />
              </div>
              <span
                className="text-xs font-semibold uppercase tracking-[0.16em]"
                style={{ color: "rgba(28,44,68,0.55)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}
              >
                Filter by your situation
              </span>
            </div>

            {/* Live feature count */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePersona ?? "all"}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-2 px-3 py-1 rounded-full"
                style={{
                  background: activePersona ? "rgba(85,4,67,0.10)" : "rgba(28,44,68,0.07)",
                  border: activePersona ? "1px solid rgba(196,25,110,0.30)" : "1px solid rgba(28,44,68,0.15)",
                }}
              >
                <span
                  className="text-[11px] font-semibold tabular-nums"
                  style={{ color: activePersona ? "#C4196E" : "rgba(28,44,68,0.65)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}
                >
                  {litCount}
                </span>
                <span className="text-[11px]" style={{ color: "rgba(28,44,68,0.40)" }}>
                  / {totalCount} features
                </span>
                {activePersona && (
                  <span className="text-[10px] font-medium" style={{ color: "rgba(196,25,110,0.75)" }}>
                    shown
                  </span>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {PERSONAS.map((p) => {
              const active = activePersona === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => { setActivePersona(active ? null : p.id); setSelected(null); }}
                  className="relative text-left px-5 py-4 rounded-2xl transition-all duration-300 outline-none"
                  style={{
                    background: active
                      ? "linear-gradient(135deg, rgba(85,4,67,0.38) 0%, rgba(28,44,68,0.52) 100%)"
                      : "linear-gradient(135deg, rgba(28,44,68,0.62) 0%, rgba(15,26,44,0.65) 100%)",
                    border: active
                      ? "1px solid rgba(196,25,110,0.52)"
                      : "1px solid rgba(255,255,255,0.09)",
                    borderTop: active
                      ? "1px solid rgba(196,25,110,0.65)"
                      : "1px solid rgba(255,255,255,0.14)",
                    boxShadow: active
                      ? "0 0 24px rgba(85,4,67,0.22), 0 4px 16px rgba(0,0,0,0.45)"
                      : "0 2px 12px rgba(0,0,0,0.35)",
                  }}
                >
                  {/* Active indicator + "active" pill */}
                  <div className="flex items-center justify-between mb-2">
                    <div
                      className="text-sm font-semibold text-white"
                      style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}
                    >
                      {p.label}
                    </div>
                    {active ? (
                      <span
                        className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                        style={{
                          background: "rgba(196,25,110,0.22)",
                          border: "1px solid rgba(196,25,110,0.40)",
                          color: "#C4196E",
                        }}
                      >
                        Active
                      </span>
                    ) : (
                      <span
                        className="text-[9px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-full"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          color: "rgba(255,255,255,0.30)",
                        }}
                      >
                        Select
                      </span>
                    )}
                  </div>
                  <div className="text-white/62 text-xs leading-relaxed">
                    {p.desc}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Arrow + label pointing down to map */}
          <div className="flex items-center justify-center gap-3 mt-5 mb-1">
            <div className="h-px flex-1" style={{ background: "linear-gradient(90deg, transparent, rgba(28,44,68,0.12))" }} />
            <div className="flex flex-col items-center gap-1">
              <span className="text-[10px] uppercase tracking-[0.15em]" style={{ color: "rgba(28,44,68,0.45)" }}>
                {activePersona ? "Highlighted below" : "Showing all features"}
              </span>
              <motion.svg
                animate={{ y: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                width="12" height="7" viewBox="0 0 12 7" fill="none"
              >
                <path d="M1 1L6 6L11 1" stroke={activePersona ? "#C4196E" : "rgba(28,44,68,0.3)"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </motion.svg>
            </div>
            <div className="h-px flex-1" style={{ background: "linear-gradient(90deg, rgba(28,44,68,0.12), transparent)" }} />
          </div>
        </motion.div>

        {/* ── Lifecycle Map ─────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.14, duration: 0.55 }}
          className="overflow-x-auto pb-2 -mx-2 px-2"
        >
          <div style={{ minWidth: "700px" }}>

            {/* Timeline row */}
            <div className="grid grid-cols-5 mb-5 relative">
              {/* Connecting gradient line */}
              <div
                className="absolute top-5 h-px pointer-events-none"
                style={{
                  left: "10%", right: "10%",
                  background: "linear-gradient(90deg, rgba(196,25,110,0.35), rgba(91,141,184,0.35), rgba(139,10,94,0.35), rgba(107,154,196,0.35), rgba(196,25,110,0.35))",
                }}
              />
              {STAGES.map((stage, i) => {
                const accent = STAGE_ACCENT(i);
                return (
                  <div key={stage.id} className="flex flex-col items-center relative">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center mb-2.5 z-10"
                      style={{
                        background: accent.bg,
                        border: `1px solid ${accent.border}`,
                        boxShadow: `0 0 14px ${accent.bg}`,
                      }}
                    >
                      <span
                        className="text-[10px] font-bold"
                        style={{ color: accent.dot, fontFamily: "'Plus Jakarta Sans',sans-serif" }}
                      >
                        {stage.step}
                      </span>
                    </div>
                    <span
                      className="text-[12px] font-semibold uppercase tracking-wider"
                      style={{ color: accent.text }}
                    >
                      {stage.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Feature node columns */}
            <div className="grid grid-cols-5 gap-2.5">
              {STAGES.map((stage, si) => (
                <div key={stage.id} className="flex flex-col gap-2">
                  {/* Directories module group label — recruit column only */}
                  {stage.id === "recruit" && (
                    <div
                      className="flex items-center gap-1.5 px-1 mb-0.5"
                      style={{ opacity: activePersona ? (FEATURES.filter(f => f.stage === "recruit" && isLit(f)).length > 0 ? 1 : 0.2) : 1, transition: "opacity 0.3s ease" }}
                    >
                      <div className="h-px flex-1" style={{ background: "rgba(91,141,184,0.25)" }} />
                      <span className="text-[9px] font-bold uppercase tracking-[0.14em] flex-shrink-0" style={{ color: "rgba(91,141,184,0.65)" }}>
                        Directories Module
                      </span>
                      <div className="h-px flex-1" style={{ background: "rgba(91,141,184,0.25)" }} />
                    </div>
                  )}
                  {FEATURES.filter((f) => f.stage === stage.id).map((feat) => {
                    const lit = isLit(feat);
                    const isSel = selected?.id === feat.id;
                    const accent = STAGE_ACCENT(si);
                    return (
                      <motion.button
                        key={feat.id}
                        onClick={() => setSelected(isSel ? null : feat)}
                        whileHover={lit ? { y: -2 } : {}}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                        className="text-left w-full rounded-xl px-3 py-3 outline-none"
                        style={{
                          background: isSel
                            ? `linear-gradient(135deg, rgba(85,4,67,0.42) 0%, rgba(28,44,68,0.58) 100%)`
                            : lit
                            ? "rgba(28,44,68,0.65)"
                            : "rgba(12,20,34,0.38)",
                          border: isSel
                            ? `1px solid rgba(196,25,110,0.58)`
                            : lit
                            ? "1px solid rgba(255,255,255,0.10)"
                            : "1px solid rgba(255,255,255,0.04)",
                          opacity: lit ? 1 : 0.13,
                          backdropFilter: "blur(12px)",
                          WebkitBackdropFilter: "blur(12px)",
                          boxShadow: isSel
                            ? "0 0 20px rgba(85,4,67,0.20), 0 4px 12px rgba(0,0,0,0.4)"
                            : "0 2px 8px rgba(0,0,0,0.25)",
                          transition: "all 0.25s ease",
                          cursor: lit ? "pointer" : "default",
                        }}
                      >
                        <div className="flex items-start justify-between gap-1 mb-1">
                          <div
                            className="text-[13px] font-semibold leading-snug"
                            style={{
                              color: isSel ? "#C4196E" : lit ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.35)",
                              fontFamily: "'Plus Jakarta Sans',sans-serif",
                            }}
                          >
                            {feat.name}
                          </div>
                          {(feat.id === "tech-partners-dir" || feat.id === "app-stack-dir" || feat.id === "partner-dir") && lit && (
                            <span
                              className="flex-shrink-0 text-[8px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded-full mt-0.5"
                              style={{
                                background: "rgba(91,141,184,0.18)",
                                border: "1px solid rgba(91,141,184,0.30)",
                                color: "#7BAFD4",
                              }}
                            >
                              Directory
                            </span>
                          )}
                        </div>
                        <div
                          className="text-[11px] leading-relaxed"
                          style={{ color: "rgba(255,255,255,0.58)" }}
                        >
                          {feat.outcome}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Hint */}
        <AnimatePresence>
          {!selected && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center text-atlantic/45 text-xs mt-5"
            >
              Click any feature to see details, outcomes, and a demo
            </motion.p>
          )}
        </AnimatePresence>

        {/* ── Feature Detail Panel ──────────────────────────────────── */}
        <AnimatePresence>
          {selected && (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 14, scale: 0.99 }}
              animate={{ opacity: 1, y: 0,  scale: 1    }}
              exit={{ opacity: 0, y: 8,  scale: 0.99 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 rounded-2xl p-6 relative"
              style={{
                background: "linear-gradient(135deg, rgba(28,44,68,0.80) 0%, rgba(15,26,44,0.86) 100%)",
                border: "1px solid rgba(196,25,110,0.32)",
                borderTop: "1px solid rgba(196,25,110,0.48)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                boxShadow: "0 8px 40px rgba(0,0,0,0.5), 0 0 28px rgba(85,4,67,0.12)",
              }}
            >
              {/* Close */}
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-7 h-7 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
                style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.45)" }}
              >
                <X className="w-3.5 h-3.5" />
              </button>

              <div className="flex flex-col sm:flex-row gap-6 pr-8 sm:pr-0">

                {/* Left: Info */}
                <div className="flex-1 min-w-0">
                  {/* Stage breadcrumb */}
                  <div
                    className="text-[10px] font-semibold uppercase tracking-[0.18em] mb-2"
                    style={{ color: "rgba(196,25,110,0.75)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}
                  >
                    {(() => {
                      const s = STAGES.find((st) => st.id === selected.stage)!;
                      return `${s.step} · ${s.label}`;
                    })()}
                  </div>

                  <h3
                    className="text-xl font-bold text-white mb-2 tracking-[-0.02em]"
                    style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}
                  >
                    {selected.name}
                  </h3>

                  <p className="text-white/72 text-sm leading-relaxed mb-4">
                    {selected.description}
                  </p>

                  {/* Outcome tag */}
                  <div
                    className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl"
                    style={{
                      background: "rgba(85,4,67,0.18)",
                      border: "1px solid rgba(196,25,110,0.22)",
                    }}
                  >
                    <span
                      className="text-[10px] font-bold uppercase tracking-wider flex-shrink-0"
                      style={{ color: "#C4196E" }}
                    >
                      Outcome
                    </span>
                    <span className="text-white/65 text-xs leading-snug">
                      {selected.outcome}
                    </span>
                  </div>
                </div>

                {/* Right: Demo + CTA */}
                <div className="flex flex-col gap-3 sm:w-52 flex-shrink-0">
                  {/* Supademo placeholder */}
                  <div
                    className="flex-1 rounded-xl flex flex-col items-center justify-center py-8 gap-3 text-center"
                    style={{
                      background: "rgba(10,18,32,0.65)",
                      border: "1px dashed rgba(255,255,255,0.09)",
                      minHeight: "100px",
                    }}
                  >
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center"
                      style={{
                        background: "rgba(85,4,67,0.28)",
                        border: "1px solid rgba(196,25,110,0.35)",
                      }}
                    >
                      <Play className="w-4 h-4" style={{ color: "#C4196E" }} />
                    </div>
                    <div>
                      <p className="text-white/35 text-xs font-medium">Interactive demo</p>
                      <p className="text-white/20 text-[10px] mt-0.5">Supademo — coming soon</p>
                    </div>
                  </div>

                  <Link
                    href={selected.href}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold text-white"
                    style={{
                      background: "linear-gradient(135deg, #550443 0%, #8B0A5E 100%)",
                      boxShadow: "0 0 20px rgba(85,4,67,0.38)",
                      fontFamily: "'Plus Jakarta Sans',sans-serif",
                    }}
                  >
                    View Feature Guide
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
