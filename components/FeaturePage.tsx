"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, BookOpen, ExternalLink } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface Section {
  heading: string;
  content: React.ReactNode;
}

interface FeaturePageProps {
  badge: string;
  title: string;
  intro: string;
  icon: LucideIcon;
  sections: Section[];
  furtherReading?: { label: string; href: string }[];
  backLabel?: string;
}

export default function FeaturePage({
  badge,
  title,
  intro,
  icon: Icon,
  sections,
  furtherReading,
  backLabel = "Feature Guide",
}: FeaturePageProps) {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-16 mesh-bg grid-overlay relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-pink-brand/6 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/feature-to-outcome-guide"
              className="inline-flex items-center gap-2 text-atlantic/50 hover:text-red-brand text-sm mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {backLabel}
            </Link>

            <div className="flex items-start gap-5">
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-pink-brand/15 border border-pink-brand/20 flex items-center justify-center">
                <Icon className="w-8 h-8 text-pink-brand" />
              </div>
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded-full border border-pink-brand/30 bg-pink-brand/5 text-pink-brand text-xs font-semibold uppercase tracking-wider">
                  {badge}
                </div>
                <h1 className="text-3xl lg:text-4xl font-black text-atlantic mb-4">{title}</h1>
                <p className="text-atlantic/60 text-base leading-relaxed max-w-2xl">{intro}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-6">
              {sections.map((section, i) => (
                <motion.div
                  key={section.heading}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="glass-card p-6"
                >
                  <h2 className="text-xl font-bold text-atlantic mb-4 flex items-center gap-2">
                    <span className="w-1 h-5 bg-pink-brand rounded-full flex-shrink-0" />
                    {section.heading}
                  </h2>
                  <div className="content-body">{section.content}</div>
                </motion.div>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              {/* Demo placeholder */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="glass-card p-6"
              >
                <h3 className="text-sm font-bold text-atlantic/60 uppercase tracking-wider mb-4">Feature Demo</h3>
                <div className="aspect-video bg-atlantic/8 rounded-xl border border-atlantic/10 flex items-center justify-center mb-4">
                  <div className="text-center">
                    <div className="w-12 h-12 rounded-full bg-pink-brand/20 flex items-center justify-center mx-auto mb-2">
                      <svg className="w-5 h-5 text-pink-brand ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </div>
                    <p className="text-atlantic/45 text-xs">Video demo available</p>
                  </div>
                </div>
                <p className="text-atlantic/55 text-xs">Watch the Quick Feature Demos page for full walkthroughs.</p>
                <Link href="/quick-feature-demos" className="mt-3 inline-flex items-center gap-1 text-pink-brand text-sm hover:underline">
                  View Demos <ExternalLink className="w-3 h-3" />
                </Link>
              </motion.div>

              {/* Further Reading */}
              {furtherReading && furtherReading.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="glass-card p-6"
                >
                  <h3 className="text-sm font-bold text-atlantic/60 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-pink-brand" />
                    Further Reading
                  </h3>
                  <ul className="space-y-3">
                    {furtherReading.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm text-atlantic/55 hover:text-pink-brand transition-colors"
                        >
                          <ExternalLink className="w-3 h-3 flex-shrink-0" />
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {/* Need Help CTA */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="glass-card p-6 border-pink-brand/20"
              >
                <h3 className="text-atlantic font-bold mb-2">Need Help?</h3>
                <p className="text-atlantic/55 text-sm mb-4">Contact your Customer Success Manager or reach support.</p>
                <div className="space-y-2">
                  <a
                    href="https://calendar.app.google/YjV4pfMXeSd2xh5u9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center px-4 py-2 btn-glow text-white text-sm font-semibold rounded-lg"
                  >
                    Book a Call
                  </a>
                  <a
                    href="mailto:support@appventory.com"
                    className="block w-full text-center px-4 py-2 btn-outline-glow text-atlantic text-sm font-semibold rounded-lg"
                  >
                    Email Support
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
