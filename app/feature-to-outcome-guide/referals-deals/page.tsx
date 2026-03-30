"use client";

import FeaturePage from "@/components/FeaturePage";
import { TrendingUp } from "lucide-react";

// metadata removed for client component
// export const metadata = { title: "Referrals & Deals | AppVentory Channels" };

export default function ReferralsDealsPage() {
  return (
    <FeaturePage
      badge="Feature Guide"
      title="Referrals & Deals"
      intro="Referrals & Deals is the co-selling hub in AppVentory Channels, built to help you capture partner-sourced opportunities, track them end-to-end, and keep attribution clear."
      icon={TrendingUp}
      sections={[
        {
          heading: "Referrals",
          content: (
            <>
              <p>The <strong>Referrals</strong> section is where you capture and manage new opportunities submitted by your partners.</p>
              <ul>
                <li><strong>Submit referrals easily</strong> via Submit New Referral, either one-by-one or in bulk using CSV</li>
                <li><strong>Assign the right partner(s) and owner:</strong> select one or multiple connected partners, capture key prospect details, and assign an owner for follow-up.</li>
                <li><strong>Shared visibility across portals:</strong> once submitted, the referral is visible in both the partner portal and the provider portal.</li>
                <li><strong>Convert referrals into deals:</strong> when a referral is won, use Convert to turn it into a deal — automatically adding it to the Deals list.</li>
                <li><strong>Referral credits (if enabled):</strong> credits can be awarded for qualifying actions and redeemed via invoice application.</li>
              </ul>
            </>
          ),
        },
        {
          heading: "Deals",
          content: (
            <>
              <p>The <strong>Deals</strong> section is where you manage converted referrals and direct deal submissions through to completion. It gives you a clear view of your pipeline using:</p>
              <ul>
                <li><strong>List view</strong> — detailed list of all deals</li>
                <li><strong>Kanban view</strong> — visual pipeline by stage</li>
              </ul>
              <ul>
                <li><strong>View and manage your pipeline</strong> in List or Kanban, making it easy to track deal stages at a glance.</li>
                <li><strong>Submit deals directly</strong> using Submit Deal, even without converting from a referral.</li>
                <li><strong>Update deal status</strong> as it progresses and click into any deal to view a detailed prospect record.</li>
                <li><strong>Close the loop with notifications:</strong> when a deal is marked Closed Won, notifications are sent to relevant parties.</li>
              </ul>
            </>
          ),
        },
      ]}
      furtherReading={[
        { label: "Referrals and Deals", href: "https://support.appventory.com/support/solutions/articles/153000144587-referrals-and-deals" },
      ]}
    />
  );
}
