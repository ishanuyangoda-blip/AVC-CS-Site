"use client";

import FeaturePage from "@/components/FeaturePage";
import { Settings } from "lucide-react";

// metadata removed for client component
// export const metadata = { title: "Settings | AppVentory Channels" };

export default function SettingsPage() {
  return (
    <FeaturePage
      badge="Feature Guide"
      title="Settings"
      intro="Settings is the configuration hub for AppVentory Channels, where you tailor the portal to match your organisation's needs and partner program structure."
      icon={Settings}
      sections={[
        {
          heading: "Company Settings",
          content: (
            <>
              <ul>
                <li><strong>Account Settings:</strong> Update company information, operational preferences, and branding assets like logos/colours.</li>
                <li><strong>Domain Setup:</strong> Verify your email domain so outbound emails and notifications align with your brand (DNS setup required).</li>
                <li><strong>Users & Roles:</strong> Invite users, assign roles/permissions, resend or delete invites, and filter users by status/role.</li>
              </ul>
            </>
          ),
        },
        {
          heading: "Brand Setup",
          content: (
            <>
              <ul>
                <li><strong>Partner Industries:</strong> Categorise partners by industry and request new industries if needed.</li>
                <li><strong>System Grids:</strong> Configure structured grid/table views used across the platform.</li>
                <li><strong>Personas:</strong> Define partner and customer personas to personalise experiences and communications.</li>
              </ul>
            </>
          ),
        },
        {
          heading: "Partner Settings",
          content: (
            <>
              <ul>
                <li><strong>Partner Statuses:</strong> Define proficiency levels (e.g., beginner/intermediate/expert).</li>
                <li><strong>Partner Types & Groups:</strong> Classify partners (e.g., reseller, implementation, referral).</li>
                <li><strong>Provider Products:</strong> List the software/products you offer.</li>
                <li><strong>Partner Tiers:</strong> Set tiers to reflect partner priority/value and influence directory placement.</li>
                <li><strong>Partner Profile Requirements:</strong> Define what partners must provide to be eligible for listing.</li>
              </ul>
            </>
          ),
        },
        {
          heading: "Additional Settings",
          content: (
            <>
              <ul>
                <li><strong>Notification Settings:</strong> Control what alerts are sent for key activities.</li>
                <li><strong>Template Settings:</strong> Pre-build email templates for common outcomes.</li>
                <li><strong>Referral Settings:</strong> Configure how referrals are captured and how outcomes are communicated.</li>
                <li><strong>Deal Settings:</strong> Configure your deal form and manage synced fields.</li>
                <li><strong>Webhooks:</strong> Send real-time event notifications to external systems.</li>
                <li><strong>API Keys:</strong> Generate/manage API keys to control secure access for integrations.</li>
              </ul>
            </>
          ),
        },
      ]}
      furtherReading={[
        { label: "Settings", href: "https://support.appventory.com/support/solutions/articles/153000234567-settings" },
      ]}
    />
  );
}
