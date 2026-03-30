"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Play, BookOpen, Shield, Phone, BarChart3, Boxes } from "lucide-react";
import ProductMap from "@/components/ProductMap";

// Atlantic: #1C2C44 | Dark Red: #550443 | Mid: #8B0A5E | Light: #C4196E
const featureCards = [
  {
    title: "Quick Feature Demos",
    subtitle: "Watch bite-sized walkthroughs of every feature — no reading required.",
    href: "/quick-feature-demos",
    icon: Play,
    accent: "rgba(85,4,67,0.20)",
    iconColor: "#C4196E",
  },
  {
    title: "Feature-to-Outcome Guide",
    subtitle: "Map each capability to the real-world result it drives for your business.",
    href: "/feature-to-outcome-guide",
    icon: BookOpen,
    accent: "rgba(28,44,68,0.55)",
    iconColor: "#6B9AC4",
  },
  {
    title: "Sandbox Account Access",
    subtitle: "Experiment freely in a fully isolated environment — no risk, full access.",
    href: "/sandbox-account-access",
    icon: Boxes,
    accent: "rgba(85,4,67,0.15)",
    iconColor: "#8B0A5E",
  },
  {
    title: "Knowledge Base & Academy",
    subtitle: "Deep-dive docs, how-to guides, and learning paths for every skill level.",
    href: "https://support.appventory.com/en-us",
    icon: BarChart3,
    accent: "rgba(28,44,68,0.55)",
    iconColor: "#5B8DB8",
    external: true,
  },
  {
    title: "Trust Centre",
    subtitle: "Security posture, compliance certifications, and privacy documentation.",
    href: "https://trust.coachbar.io/",
    icon: Shield,
    accent: "rgba(85,4,67,0.18)",
    iconColor: "#C4196E",
    external: true,
  },
  {
    title: "Book a Call with Customer Success",
    subtitle: "Get a dedicated session with our team — strategy, onboarding, or support.",
    href: "https://calendar.app.google/YjV4pfMXeSd2xh5u9",
    icon: Phone,
    accent: "rgba(28,44,68,0.55)",
    iconColor: "#8B0A5E",
    external: true,
  },
];

const stats = [
  { value: "13+", label: "Feature Modules" },
  { value: "3", label: "Portal Views" },
  { value: "24/7", label: "Support Access" },
  { value: "100%", label: "Cloud-Based" },
];

// Stagger container variant
const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

export default function HomePage() {
  return (
    <div className="min-h-screen">

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 overflow-hidden mesh-bg grid-overlay">

        {/* Two clean aurora orbs — intentional, not noisy */}
        <div
          className="aurora-orb-a absolute pointer-events-none"
          style={{
            top: '-80px', left: '-60px',
            width: '680px', height: '680px',
            background: 'radial-gradient(circle at 40% 40%, rgba(255,129,227,0.09) 0%, transparent 65%)',
            filter: 'blur(48px)',
          }}
        />
        <div
          className="aurora-orb-b absolute pointer-events-none"
          style={{
            top: '-40px', right: '-80px',
            width: '600px', height: '600px',
            background: 'radial-gradient(circle at 60% 35%, rgba(61,26,110,0.22) 0%, transparent 65%)',
            filter: 'blur(56px)',
          }}
        />

        {/* Content */}
        <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center">

            {/* Top label — AppVentory Channels */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="text-[11px] font-semibold tracking-[0.20em] uppercase mb-3"
              style={{ color: 'rgba(28,44,68,0.40)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              AppVentory Channels
            </motion.p>

            {/* Badge — premium pill */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="inline-flex items-center gap-2.5 mb-8"
              style={{
                background: 'linear-gradient(135deg, rgba(85,4,67,0.10) 0%, rgba(196,25,110,0.07) 100%)',
                border: '1px solid rgba(196,25,110,0.25)',
                borderRadius: '100px',
                padding: '6px 16px 6px 10px',
                boxShadow: '0 0 0 1px rgba(196,25,110,0.06), 0 2px 8px rgba(85,4,67,0.10)',
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: '#C4196E', boxShadow: '0 0 6px rgba(196,25,110,0.70)' }}
              />
              <span
                className="text-[11px] font-semibold tracking-[0.18em] uppercase"
                style={{ color: 'rgba(196,25,110,0.85)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Customer Success Centre
              </span>
            </motion.div>

            {/* Headline — Plus Jakarta Sans, large, clean */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-6xl lg:text-[4.25rem] font-extrabold text-atlantic leading-[1.08] tracking-[-0.03em] mb-5"
            >
              Everything you need to{" "}
              <span className="text-shimmer">master</span>
              <br className="hidden lg:block" />
              {" "}AppVentory Channels.
            </motion.h1>

            {/* Subtitle — DM Sans, airy, Craft-style */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.6 }}
              className="text-atlantic/60 text-xl leading-relaxed max-w-xl mx-auto mb-8"
              style={{ fontWeight: 400, letterSpacing: '-0.01em' }}
            >
              Guides, demos, and resources that turn features into outcomes — all in one place.
            </motion.p>

            {/* CTAs — clean, Craft-generous spacing */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3"
            >
              <Link
                href="/feature-to-outcome-guide"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 btn-glow text-white font-semibold rounded-xl text-[0.9rem] tracking-[-0.01em]"
              >
                Explore Feature Guide
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/quick-feature-demos"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 btn-outline-glow text-atlantic/80 font-medium rounded-xl text-[0.9rem]"
              >
                <Play className="w-4 h-4" />
                Watch Demos
              </Link>
              <a
                href="https://my.channelboost.com/login"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 btn-outline-glow text-atlantic/80 font-medium rounded-xl text-[0.9rem]"
              >
                Log in
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>

          </div>
        </div>

        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, #ffffff)' }}
        />
      </section>

      {/* ── Section Divider ──────────────────────────────────────────── */}
      <div className="section-divider mx-auto px-8" />

      {/* ── Partner Success Map ───────────────────────────────────────── */}
      <ProductMap />

      {/* ── Section Divider ──────────────────────────────────────────── */}
      <div className="section-divider mx-auto px-8" />

      {/* ── Feature Cards Grid ───────────────────────────────────────── */}
      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">

          {/* Section header — ClickUp-style bold label + editorial heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="mb-12"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-light/70 mb-4">
              Your Success Toolkit
            </p>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-atlantic tracking-[-0.025em] leading-tight max-w-sm"
              >
                Everything in{" "}
                <span className="text-shimmer">one place.</span>
              </h2>
              <p className="text-atlantic/55 text-sm max-w-xs leading-relaxed sm:text-right">
                From feature demos to expert calls — designed for customers who want to get the most out of the platform.
              </p>
            </div>
          </motion.div>

          {/* Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {featureCards.map((card) => {
              const Icon = card.icon;

              const inner = (
                <div className="relative flex flex-col h-full p-8 overflow-hidden group">
                  {/* Corner ambient glow on hover */}
                  <div
                    className="absolute -top-10 -right-10 w-36 h-36 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle, ${card.accent.replace('0.12', '0.18')} 0%, transparent 70%)`,
                      filter: 'blur(20px)',
                    }}
                  />

                  {/* Icon */}
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-6 flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{
                      background: card.accent,
                      border: `1px solid ${card.iconColor}22`,
                      boxShadow: `0 2px 12px ${card.iconColor}18`,
                    }}
                  >
                    <Icon
                      className="w-5 h-5"
                      style={{ color: card.iconColor, filter: `drop-shadow(0 0 4px ${card.iconColor}60)` }}
                    />
                  </div>

                  {/* Text */}
                  <h3
                    className="text-atlantic font-semibold text-[1rem] mb-2.5 leading-snug tracking-[-0.015em] group-hover:text-red-light transition-colors duration-300"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {card.title}
                  </h3>
                  <p className="text-atlantic/55 text-sm leading-relaxed flex-1">
                    {card.subtitle}
                  </p>

                  {/* CTA row */}
                  <div
                    className="mt-6 pt-5 flex items-center justify-between"
                    style={{ borderTop: '1px solid rgba(28,44,68,0.08)' }}
                  >
                    <span
                      className="text-red-light text-sm font-medium flex items-center gap-1.5 opacity-0 group-hover:opacity-100 translate-x-[-6px] group-hover:translate-x-0 transition-all duration-300"
                    >
                      Explore <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center group-hover:opacity-0 transition-opacity duration-300"
                      style={{ background: 'rgba(28,44,68,0.06)', border: '1px solid rgba(28,44,68,0.10)' }}
                    >
                      <ArrowRight className="w-3.5 h-3.5 text-atlantic/30" />
                    </div>
                  </div>
                </div>
              );

              return (
                <motion.div key={card.title} variants={itemVariants} className="h-full">
                  {card.external ? (
                    <a
                      href={card.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block glass-card glass-card-hover h-full"
                    >
                      {inner}
                    </a>
                  ) : (
                    <Link href={card.href} className="block glass-card glass-card-hover h-full">
                      {inner}
                    </Link>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── Section Divider ──────────────────────────────────────────── */}
      <div className="section-divider mx-auto px-8" />

      {/* ── CTA Banner ───────────────────────────────────────────────── */}
      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card relative overflow-hidden py-16 px-8 lg:px-20 text-center"
          >
            {/* Subtle background gradient */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse 60% 80% at 50% 100%, rgba(85,4,67,0.12) 0%, transparent 70%)',
              }}
            />
            {/* Top accent line */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-48"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(139,10,94,0.6), transparent)' }}
            />

            <div className="relative z-10 max-w-lg mx-auto">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-light/60 mb-5">
                Get Started
              </p>
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-atlantic tracking-[-0.025em] leading-tight mb-4"
              >
                Ready to build your
                <br />partner ecosystem?
              </h2>
              <p className="text-atlantic/55 text-base mb-10 leading-relaxed">
                Log in or sign up to AppVentory Channels and start unlocking every feature today.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href="https://my.channelboost.com/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 btn-glow text-white font-semibold rounded-xl text-[0.9rem]"
                >
                  Log in / Sign Up
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="https://calendar.app.google/YjV4pfMXeSd2xh5u9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 btn-outline-glow text-atlantic/75 font-medium rounded-xl text-[0.9rem]"
                >
                  Book a Call
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
