"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MessageSquare, BarChart3, Users, UserCheck, FolderOpen, TrendingUp, Gift, Zap, Globe, CreditCard, Bot, Plug, Settings } from "lucide-react";

const features = [
  {
    num: "01",
    title: "Communication",
    desc: "Direct partner messaging with conversation tracking, tags, and file sharing.",
    href: "/feature-to-outcome-guide/communication",
    icon: MessageSquare,
  },
  {
    num: "02",
    title: "Partner Insights",
    desc: "Real-time dashboards with KPIs, charts, and partner leaderboards.",
    href: "/feature-to-outcome-guide/partner-insights",
    icon: BarChart3,
  },
  {
    num: "03",
    title: "Partner Onboarding",
    desc: "Centralized invites, applications, programs, and contracts in one place.",
    href: "/feature-to-outcome-guide/partner-onboarding",
    icon: UserCheck,
  },
  {
    num: "04",
    title: "Partner Management",
    desc: "Your central hub to onboard, organize, and grow your partner ecosystem.",
    href: "/feature-to-outcome-guide/partner-management",
    icon: Users,
  },
  {
    num: "05",
    title: "Directories",
    desc: "Partner Profiles, Tech Partners, and Contracts in a centralized view.",
    href: "/feature-to-outcome-guide/directories",
    icon: FolderOpen,
  },
  {
    num: "06",
    title: "Referrals & Deals",
    desc: "Co-selling hub to capture, track, and attribute partner opportunities.",
    href: "/feature-to-outcome-guide/referals-deals",
    icon: TrendingUp,
  },
  {
    num: "07",
    title: "Rewards & Payouts",
    desc: "Commission tracking, reward confirmation, and Stripe-integrated payouts.",
    href: "/feature-to-outcome-guide/rewards-payouts",
    icon: Gift,
  },
  {
    num: "08",
    title: "Growth Programs",
    desc: "Campaigns, affiliate activity, and referral programs with performance tracking.",
    href: "/feature-to-outcome-guide/growth-programs",
    icon: Zap,
  },
  {
    num: "09",
    title: "Public Pages Builder",
    desc: "Design and publish your partner directory, profiles, and program pages.",
    href: "/feature-to-outcome-guide/public-pages-builder",
    icon: Globe,
  },
  {
    num: "10",
    title: "My Subscription",
    desc: "Manage your plan, view transaction history, and refer a friend.",
    href: "/feature-to-outcome-guide/my-subscription",
    icon: CreditCard,
  },
  {
    num: "11",
    title: "Automation",
    desc: "Rule-based workflows for matchmaking, lead routing, and partner invitations.",
    href: "/feature-to-outcome-guide/automation",
    icon: Bot,
  },
  {
    num: "12",
    title: "Integrations",
    desc: "Connect Salesforce, HubSpot, Slack, Mailchimp, SendGrid, and Stripe.",
    href: "/feature-to-outcome-guide/integrations",
    icon: Plug,
  },
  {
    num: "13",
    title: "Settings",
    desc: "Company config, user roles, partner classifications, and developer tools.",
    href: "/feature-to-outcome-guide/settings",
    icon: Settings,
  },
];

export default function FeatureGuide() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 mesh-bg grid-overlay relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-brand/6 rounded-full blur-3xl" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full border border-pink-brand/30 bg-pink-brand/5 text-pink-brand text-xs font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-pink-brand" />
              Feature Guide
            </div>
            <h1 className="text-4xl lg:text-5xl font-black text-atlantic mb-6 leading-tight">
              A practical overview of how each{" "}
              <span className="text-pink-brand">AppVentory Channels</span>{" "}
              feature supports the partner lifecycle
            </h1>
            <p className="text-atlantic/60 text-lg leading-relaxed">
              What to use, when to use it, and the outcomes it delivers. Explore all 13 feature modules below.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.href}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                >
                  <Link href={feature.href} className="block glass-card glass-card-hover p-6 h-full group">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-pink-brand/10 flex items-center justify-center group-hover:bg-pink-brand/20 transition-colors">
                        <Icon className="w-6 h-6 text-pink-brand" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-pink-brand/50 text-xs font-bold mb-1">{feature.num}</div>
                        <h3 className="text-atlantic font-bold text-lg mb-2 group-hover:text-pink-brand transition-colors leading-tight">
                          {feature.title}
                        </h3>
                        <p className="text-atlantic/55 text-sm leading-relaxed">{feature.desc}</p>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-1 text-pink-brand text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
