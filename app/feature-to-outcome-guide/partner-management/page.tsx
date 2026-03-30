"use client";

import FeaturePage from "@/components/FeaturePage";
import { Users } from "lucide-react";

// metadata removed for client component
// export const metadata = { title: "Partner Management | AppVentory Channels" };

export default function PartnerManagementPage() {
  return (
    <FeaturePage
      badge="Feature Guide"
      title="Partner Management"
      intro="Partner Management in AppVentory Channels is your central hub to onboard, organise, and grow your partner ecosystem — with everything you need to keep partner data clean, partner engagement consistent, and performance visible."
      icon={Users}
      sections={[
        {
          heading: "Leaderboard",
          content: <p>The <strong>Leaderboard Dashboard</strong> ranks partners based on key performance metrics, giving a real-time view of top and underperforming partners.</p>,
        },
        {
          heading: "My Partners",
          content: (
            <>
              <p><strong>My Partners</strong> is the central hub for managing all partners associated with your software. It provides a structured view of all partners.</p>
              <p>Each partner has a detailed <strong>Partner Card</strong> that brings together contact details, performance insights, onboarding progress, contracts, programs, and more.</p>
            </>
          ),
        },
        {
          heading: "Resource Library & Co-Branded Assets",
          content: (
            <>
              <p>The <strong>Assets</strong> section allows you to store, organize, and share materials with partners, including marketing assets and other resources.</p>
              <p>The <strong>Co-Branded Assets</strong> feature enables the creation of partner-specific marketing materials using templates or blank layouts. This section ensures partners always have access to the right, up-to-date content while maintaining brand consistency.</p>
            </>
          ),
        },
      ]}
      furtherReading={[
        { label: "My Partners", href: "https://support.appventory.com/support/solutions/articles/153000235122-my-partners" },
        { label: "Learning Management System", href: "https://support.appventory.com/support/solutions/articles/153000193123-learning-management-system-lms-" },
        { label: "Leaderboard", href: "https://support.appventory.com/support/solutions/articles/153000235120-dashboard#leaderboard-dashboard" },
      ]}
    />
  );
}
