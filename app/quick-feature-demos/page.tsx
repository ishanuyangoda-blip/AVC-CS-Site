"use client";

import { motion } from "framer-motion";
import { ExternalLink, Play } from "lucide-react";

const section1 = [
  {
    feature: "Communication",
    desc: "A quick walkthrough of the built-in communication module, showing how providers and partners collaborate.",
    href: "https://www.loom.com/share/0481020d81f24260bd4b12ba95dcd874",
  },
  {
    feature: "Partner Insights",
    desc: "A quick walkthrough of the Partner Insights dashboard, showing how to monitor key KPIs, trends, and performance.",
    href: "https://www.loom.com/share/151e9bbfef8342d282b8821305aa46ce",
  },
  {
    feature: "Partner Onboarding",
    desc: "See how partner invites, applications, and contracts are handled in a structured flow to keep partners progressing.",
    href: "https://www.loom.com/share/151e9bbfef8342d282b8821305aa46ce",
  },
  {
    feature: "Partner Management",
    desc: "A short demo of how to manage partner records, roles, permissions, and engagement from a single central hub.",
    href: "https://www.loom.com/share/3075378511cc454b8afbf0585f6a1793",
  },
];

const section2 = [
  {
    feature: "Directories",
    desc: "Learn how Partner Profiles, Tech Directories, and Contracts are organized and used to promote integrations.",
    href: "https://www.loom.com/share/5761e76bb13b48e2a7b74d8b92264c74",
  },
  {
    feature: "Referrals & Deals",
    desc: "This demo shows how referrals and deals are submitted, classified, and tracked end-to-end, giving full pipeline visibility.",
    href: "https://www.loom.com/share/18f8e66b391b47ad84c4daf9ccd4418d",
  },
  {
    feature: "Growth Programs",
    desc: "A walkthrough of how rewards and payouts are managed, including invoice status updates and transparency.",
    href: "https://www.loom.com/share/a2f811abca9e4eceae038b6198b0e53e",
  },
  {
    feature: "Rewards & Payouts",
    desc: "A walkthrough of how rewards and payouts are managed, including invoice status updates and transparency.",
    href: "https://www.loom.com/share/9e98fcd75b25420dbb65d54ce41a515f",
  },
];

const section3 = [
  {
    feature: "Integrations",
    desc: "A short demo of how integrations with tools like Salesforce, HubSpot, Slack, and Stripe keep partner data in sync.",
    href: "https://www.loom.com/share/a2e57940f45a4222b06baedf6d6eb816",
  },
  {
    feature: "Public Pages Builder",
    desc: "See how to design and publish directory pages, partner profiles, and program pages using the Public Page Builder.",
    href: "https://www.loom.com/share/15b0df7a4e424c77a101c67802f78268",
  },
  {
    feature: "Automation",
    desc: "Learn how automation rules are used to streamline partner matchmaking, lead handling, invitations, and deal workflows.",
    href: "https://www.loom.com/share/87a8c9b59e164ba28d37fb7f61cb71df",
  },
  {
    feature: "Subscription Management",
    desc: "A quick look at how to view subscription details, manage billing, and access transaction history.",
    href: "https://www.loom.com/share/fd7269f96bf54a67af2974e4b6f91530",
  },
  {
    feature: "Settings",
    desc: "A quick overview of key settings used to manage workspace preferences, user roles, permissions, notifications and more.",
    href: "https://www.loom.com/share/4b4d071fe1d2481db255dd45c0e578fa",
  },
];

function DemoCard({ feature, desc, href, i }: { feature: string; desc: string; href: string; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.07, duration: 0.5 }}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="block glass-card glass-card-hover p-5 h-full group"
      >
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-pink-brand/15 flex items-center justify-center group-hover:bg-pink-brand/25 transition-colors">
            <Play className="w-5 h-5 text-pink-brand ml-0.5" />
          </div>
          <div className="flex-1">
            <h3 className="text-atlantic font-bold mb-1 group-hover:text-pink-brand transition-colors">{feature}</h3>
            <p className="text-atlantic/55 text-sm leading-relaxed">{desc}</p>
            <div className="mt-3 flex items-center gap-1 text-pink-brand text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
              <ExternalLink className="w-3 h-3" />
              <span>Watch on Loom</span>
            </div>
          </div>
        </div>
      </a>
    </motion.div>
  );
}

function DemoSection({ title, items }: { title: string; items: typeof section1 }) {
  return (
    <div className="mb-16">
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-2xl font-bold text-atlantic mb-6 flex items-center gap-3"
      >
        <span className="w-1 h-6 bg-pink-brand rounded-full" />
        {title}
      </motion.h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items.map((item, i) => (
          <DemoCard key={item.feature} {...item} i={i} />
        ))}
      </div>
    </div>
  );
}

export default function QuickFeatureDemos() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 mesh-bg grid-overlay relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-brand/6 rounded-full blur-3xl" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full border border-pink-brand/30 bg-pink-brand/5 text-pink-brand text-xs font-semibold uppercase tracking-wider">
              <Play className="w-3 h-3" />
              Quick Feature Demos
            </div>
            <h1 className="text-4xl lg:text-5xl font-black text-atlantic mb-4">
              Short focused demos that show{" "}
              <span className="text-pink-brand">how each AppVentory Channels Feature works</span>{" "}
              and when to use it
            </h1>
            <p className="text-atlantic/60 text-lg max-w-2xl">
              Watch bite-sized Loom walkthroughs for every major feature. Each demo is designed to get you productive quickly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Demo Sections */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <DemoSection title="Working With Your Partners" items={section1} />
          <DemoSection title="Partner Activity & Commercial Outcomes" items={section2} />
          <DemoSection title="Your AppVentory Channels Setup" items={section3} />
        </div>
      </section>
    </div>
  );
}
