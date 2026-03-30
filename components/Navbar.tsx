"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown } from "lucide-react";

const featureGuideLinks = [
  { label: "Communication", href: "/feature-to-outcome-guide/communication" },
  { label: "Partner Insights", href: "/feature-to-outcome-guide/partner-insights" },
  { label: "Partner Onboarding", href: "/feature-to-outcome-guide/partner-onboarding" },
  { label: "Partner Management", href: "/feature-to-outcome-guide/partner-management" },
  { label: "Directories", href: "/feature-to-outcome-guide/directories" },
  { label: "Referrals & Deals", href: "/feature-to-outcome-guide/referals-deals" },
  { label: "Rewards & Payouts", href: "/feature-to-outcome-guide/rewards-payouts" },
  { label: "Growth Programs", href: "/feature-to-outcome-guide/growth-programs" },
  { label: "Public Pages Builder", href: "/feature-to-outcome-guide/public-pages-builder" },
  { label: "My Subscription", href: "/feature-to-outcome-guide/my-subscription" },
  { label: "Automation", href: "/feature-to-outcome-guide/automation" },
  { label: "Integrations", href: "/feature-to-outcome-guide/integrations" },
  { label: "Settings", href: "/feature-to-outcome-guide/settings" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b shadow-md shadow-black/30"
          : "bg-transparent border-b border-transparent"
      }`}
      style={scrolled ? {
        background: 'rgba(255, 255, 255, 0.92)',
        backdropFilter: 'blur(20px) saturate(160%)',
        WebkitBackdropFilter: 'blur(20px) saturate(160%)',
        borderColor: 'rgba(28,44,68,0.10)',
      } : { background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 lg:h-[80px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <Image
              src="/logo-eggplant.png"
              alt="AppVentory Channels"
              width={200}
              height={200}
              className="w-44 h-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <Link
              href="/"
              className="px-4 py-2 text-[0.875rem] font-medium text-atlantic/70 hover:text-atlantic transition-colors rounded-lg hover:bg-atlantic/[0.06]"
            >
              Home
            </Link>

            {/* Feature Guide Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <Link
                href="/feature-to-outcome-guide"
                className="flex items-center gap-1 px-4 py-2 text-[0.875rem] font-medium text-atlantic/70 hover:text-atlantic transition-colors rounded-lg hover:bg-atlantic/[0.06]"
              >
                Feature Guide
                <ChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
              </Link>

              {dropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-64 glass-card p-2 shadow-xl shadow-black/40">
                  <div className="grid grid-cols-1 gap-0.5 max-h-96 overflow-y-auto">
                    {featureGuideLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="px-3 py-2 text-sm text-atlantic/65 hover:text-atlantic hover:bg-atlantic/[0.06] rounded-lg transition-colors"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/quick-feature-demos"
              className="px-4 py-2 text-[0.875rem] font-medium text-atlantic/70 hover:text-atlantic transition-colors rounded-lg hover:bg-atlantic/[0.06]"
            >
              Quick Demos
            </Link>

            <Link
              href="/sandbox-account-access"
              className="px-4 py-2 text-[0.875rem] font-medium text-atlantic/70 hover:text-atlantic transition-colors rounded-lg hover:bg-atlantic/[0.06]"
            >
              Sandbox
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-2.5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <a
              href="https://calendar.app.google/YjV4pfMXeSd2xh5u9"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 text-[0.875rem] font-medium text-atlantic/80 btn-outline-glow rounded-lg whitespace-nowrap"
            >
              Book a Call with CS
            </a>
            <a
              href="https://my.channelboost.com/login"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 text-[0.875rem] font-semibold text-white btn-glow rounded-lg whitespace-nowrap"
            >
              Log in to AppVentory Channels
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-white/80 hover:text-pink-brand transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden glass-card mb-4 p-4">
            <nav className="flex flex-col gap-2">
              <Link href="/" className="px-3 py-2 text-sm text-white/80 hover:text-pink-brand transition-colors" onClick={() => setMobileOpen(false)}>Home</Link>
              <Link href="/feature-to-outcome-guide" className="px-3 py-2 text-sm text-white/80 hover:text-pink-brand transition-colors font-semibold" onClick={() => setMobileOpen(false)}>Feature Guide</Link>
              {featureGuideLinks.map((link) => (
                <Link key={link.href} href={link.href} className="px-6 py-1.5 text-sm text-white/60 hover:text-pink-brand transition-colors" onClick={() => setMobileOpen(false)}>
                  {link.label}
                </Link>
              ))}
              <Link href="/quick-feature-demos" className="px-3 py-2 text-sm text-white/80 hover:text-pink-brand transition-colors" onClick={() => setMobileOpen(false)}>Quick Demos</Link>
              <Link href="/sandbox-account-access" className="px-3 py-2 text-sm text-white/80 hover:text-pink-brand transition-colors" onClick={() => setMobileOpen(false)}>Sandbox</Link>
              <div className="pt-2 flex flex-col gap-2">
                <a href="https://calendar.app.google/YjV4pfMXeSd2xh5u9" target="_blank" rel="noopener noreferrer" className="px-4 py-2 text-sm text-center text-white/80 btn-outline-glow rounded-lg">Book a Call with CS</a>
                <a href="https://my.channelboost.com/login" target="_blank" rel="noopener noreferrer" className="px-4 py-2 text-sm text-center font-semibold text-white btn-glow rounded-lg">Log in to AppVentory Channels</a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
