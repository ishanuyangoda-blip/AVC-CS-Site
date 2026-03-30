"use client";

import { motion } from "framer-motion";
import { Boxes, CheckCircle, AlertTriangle, HelpCircle, Copy } from "lucide-react";
import { useState } from "react";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className="p-1.5 text-atlantic/40 hover:text-pink-brand transition-colors"
      title="Copy"
    >
      {copied ? <CheckCircle className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
    </button>
  );
}

function CredentialRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-atlantic/8 last:border-0">
      <span className="text-atlantic/55 text-sm">{label}</span>
      <div className="flex items-center gap-2">
        <code className="text-pink-brand text-sm font-mono">{value}</code>
        <CopyButton text={value} />
      </div>
    </div>
  );
}

export default function SandboxPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 mesh-bg grid-overlay relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-brand/6 rounded-full blur-3xl" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full border border-pink-brand/30 bg-pink-brand/5 text-pink-brand text-xs font-semibold uppercase tracking-wider">
              <Boxes className="w-3 h-3" />
              Sandbox Account
            </div>
            <h1 className="text-4xl lg:text-5xl font-black text-atlantic mb-4">
              Access a dedicated demo and sandbox environment to explore{" "}
              <span className="text-pink-brand">AppVentory Channels</span>{" "}
              features safely and confidently
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main */}
            <div className="lg:col-span-2 space-y-6">
              {/* About */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6">
                <h2 className="text-xl font-bold text-atlantic mb-4 flex items-center gap-2">
                  <span className="w-1 h-5 bg-pink-brand rounded-full" />
                  About the demo account
                </h2>
                <div className="content-body">
                  <p>The demo account is a pre-configured environment designed to help you explore <strong>AppVentory Channels</strong> features from both the Provider and Partner perspectives.</p>
                  <p>While this is not a dedicated sandbox environment, the demo account can be used to:</p>
                  <ul>
                    <li>Understand feature behaviour</li>
                    <li>Explore end-to-end, Provider–Partner workflows</li>
                    <li>Follow along with feature demos and guides</li>
                  </ul>
                  <p>The demo account is shared and intended for learning and evaluation purposes only.</p>
                </div>
              </motion.div>

              {/* Provider Portal */}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }} className="glass-card p-6">
                <h2 className="text-xl font-bold text-atlantic mb-4 flex items-center gap-2">
                  <span className="w-1 h-5 bg-pink-brand rounded-full" />
                  Demo Provider Portal
                </h2>
                <p className="text-atlantic/60 text-sm mb-4">Use this login to experience AppVentory Channels from the <strong className="text-atlantic">Provider</strong> perspective.</p>
                <div className="bg-atlantic/5 rounded-xl p-4 border border-atlantic/10">
                  <CredentialRow label="Username" value="success+client1@coachbar.io" />
                  <CredentialRow label="Password" value="Sandbox@1234" />
                  <CredentialRow label="Login URL" value="https://my.channelboost.com/" />
                </div>
                <div className="mt-4">
                  <a href="https://my.channelboost.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 btn-glow text-white text-sm font-semibold rounded-xl">
                    Open Provider Portal
                  </a>
                </div>
              </motion.div>

              {/* Partner Portal */}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="glass-card p-6">
                <h2 className="text-xl font-bold text-atlantic mb-4 flex items-center gap-2">
                  <span className="w-1 h-5 bg-pink-brand rounded-full" />
                  Demo Partner Portal
                </h2>
                <p className="text-atlantic/60 text-sm mb-4">Use this login to experience the <strong className="text-atlantic">Partner</strong> view of the platform.</p>
                <div className="bg-atlantic/5 rounded-xl p-4 border border-atlantic/10">
                  <CredentialRow label="Username" value="success+clientsc@coachbar.io" />
                  <CredentialRow label="Password" value="Sandboxsc@1234" />
                  <CredentialRow label="Login URL" value="https://sc.channelboost.com/" />
                </div>
                <div className="mt-4">
                  <a href="https://sc.channelboost.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 btn-outline-glow text-atlantic text-sm font-semibold rounded-xl">
                    Open Partner Portal
                  </a>
                </div>
              </motion.div>

              {/* Important Notes */}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.25 }} className="glass-card p-6">
                <h2 className="text-xl font-bold text-atlantic mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-yellow-500" />
                  Important Notes
                </h2>
                <ul className="space-y-2">
                  {[
                    "This is a shared demo account, not a dedicated sandbox.",
                    "Data may be modified by others or reset periodically.",
                    "Content created here may appear in CS-led demos or recordings.",
                    "Do not test with real partners, providers, or live business data.",
                  ].map((note) => (
                    <li key={note} className="flex items-start gap-2 text-atlantic/65 text-sm">
                      <AlertTriangle className="w-4 h-4 text-yellow-500/70 flex-shrink-0 mt-0.5" />
                      {note}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              {/* Safe to Explore */}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="glass-card p-6">
                <h3 className="text-atlantic font-bold mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  Safe to Explore
                </h3>
                <ul className="space-y-2">
                  {[
                    "Navigating all modules and menus",
                    "Viewing sample partner records and programs",
                    "Exploring directories, programs, and settings",
                    "Creating test referrals, deals, or programs using dummy data",
                    "Testing automation logic with sample records",
                    "Logging into both Provider and Partner portals",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-atlantic/65 text-sm">
                      <CheckCircle className="w-3.5 h-3.5 text-green-500/70 flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Avoid Doing */}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="glass-card p-6">
                <h3 className="text-atlantic font-bold mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                  Avoid Doing
                </h3>
                <ul className="space-y-2">
                  {[
                    "Testing with real partners or providers",
                    "Adding or inviting real partner email addresses",
                    "Sending emails, invites, or notifications to real clients",
                    "Uploading real contracts, invoices, or customer data",
                    "Relying on demo data as persistent or production-ready",
                    "Using the demo account for live partner management",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-atlantic/65 text-sm">
                      <AlertTriangle className="w-3.5 h-3.5 text-red-500/70 flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Need Help */}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="glass-card p-6">
                <h3 className="text-atlantic font-bold mb-2 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-pink-brand" />
                  Need Help?
                </h3>
                <p className="text-atlantic/55 text-sm mb-4">If access is unavailable or you need any clarification, please reach out to your dedicated Customer Success Manager.</p>
                <div className="space-y-2">
                  <a href="https://calendar.app.google/YjV4pfMXeSd2xh5u9" target="_blank" rel="noopener noreferrer" className="block w-full text-center px-4 py-2 btn-glow text-white text-sm font-semibold rounded-lg">
                    Book a Call
                  </a>
                  <a href="mailto:support@appventory.com" className="block w-full text-center px-4 py-2 btn-outline-glow text-atlantic text-sm font-semibold rounded-lg">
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
