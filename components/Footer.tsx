import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-atlantic/10" style={{ background: "rgba(28,44,68,0.04)" }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Image
              src="/logo-eggplant.png"
              alt="AppVentory Channels"
              width={180}
              height={60}
              className="h-12 w-auto object-contain mb-4"
            />
            <p className="text-atlantic/60 text-sm leading-relaxed max-w-xs">
              Your partner success platform. Turn complex tech stack data into clear, actionable insights.
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm text-atlantic/60">
              <Mail className="w-4 h-4 text-pink-brand" />
              <a href="mailto:support@appventory.com" className="hover:text-pink-brand transition-colors">
                support@appventory.com
              </a>
            </div>
            <div className="mt-3">
              <a
                href="https://calendar.app.google/YjV4pfMXeSd2xh5u9"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 btn-glow text-white text-sm font-semibold rounded-lg"
              >
                Book a Call
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-atlantic font-semibold text-sm mb-4 uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-atlantic/60 hover:text-pink-brand transition-colors">Home</Link></li>
              <li><Link href="/feature-to-outcome-guide" className="text-atlantic/60 hover:text-pink-brand transition-colors">Feature Guide</Link></li>
              <li><Link href="/quick-feature-demos" className="text-atlantic/60 hover:text-pink-brand transition-colors">Quick Demos</Link></li>
              <li><Link href="/sandbox-account-access" className="text-atlantic/60 hover:text-pink-brand transition-colors">Sandbox Access</Link></li>
              <li><a href="https://support.appventory.com/en-us" target="_blank" className="text-atlantic/60 hover:text-pink-brand transition-colors">Knowledge Base</a></li>
              <li><a href="https://trust.coachbar.io/" target="_blank" className="text-atlantic/60 hover:text-pink-brand transition-colors">Trust Centre</a></li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-atlantic font-semibold text-sm mb-4 uppercase tracking-wider">Features</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Communication", href: "/feature-to-outcome-guide/communication" },
                { label: "Partner Insights", href: "/feature-to-outcome-guide/partner-insights" },
                { label: "Partner Onboarding", href: "/feature-to-outcome-guide/partner-onboarding" },
                { label: "Referrals & Deals", href: "/feature-to-outcome-guide/referals-deals" },
                { label: "Growth Programs", href: "/feature-to-outcome-guide/growth-programs" },
                { label: "Integrations", href: "/feature-to-outcome-guide/integrations" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-atlantic/60 hover:text-pink-brand transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-atlantic/8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-atlantic/40 text-xs">
            © {new Date().getFullYear()} AppVentory Channels. All rights reserved.
          </p>
          <p className="text-atlantic/40 text-xs">
            Need help? Contact{" "}
            <a href="mailto:support@appventory.com" className="text-pink-brand/70 hover:text-pink-brand transition-colors">
              support@appventory.com
            </a>{" "}
            or your Customer Success Manager.
          </p>
        </div>
      </div>
    </footer>
  );
}
