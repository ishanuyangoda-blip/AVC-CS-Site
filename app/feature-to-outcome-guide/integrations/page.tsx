"use client";

import FeaturePage from "@/components/FeaturePage";
import { Plug } from "lucide-react";

// metadata removed for client component
// export const metadata = { title: "Integrations | AppVentory Channels" };

export default function IntegrationsPage() {
  return (
    <FeaturePage
      badge="Feature Guide"
      title="Integrations"
      intro="The Integrations page provides access to ChannelBoost's supported platform connections, allowing your systems to work together seamlessly. Supported integrations include CRM platforms, communication tools, email services, and Stripe for payments."
      icon={Plug}
      sections={[
        {
          heading: "HubSpot & Salesforce Integration",
          content: (
            <>
              <p>The HubSpot & Salesforce integration enables configurable data synchronization between ChannelBoost and your CRM. This integration ensures accurate CRM alignment, controlled data flow, and unified visibility across both platforms.</p>
            </>
          ),
        },
        {
          heading: "Slack Integration",
          content: (
            <>
              <p>The Slack integration allows teams to receive real-time notifications for referrals and deals directly in Slack channels. Notifications can be further refined using Referral Tag Alerts, ensuring alerts are only sent for referrals matching specific tags.</p>
            </>
          ),
        },
        {
          heading: "Mailchimp & SendGrid Integration",
          content: (
            <>
              <p>The SendGrid & Mailchimp integration enables <strong>automated, reliable partner communication</strong> from AppVentory Channels. System events such as partner onboarding, referrals, deal updates, and payouts trigger automated email communications.</p>
              <p>This integration handles secure delivery, scalability, and email performance tracking, while AppVentory Channels manages the triggers and content.</p>
            </>
          ),
        },
      ]}
      furtherReading={[
        { label: "HubSpot Integration", href: "https://support.appventory.com/support/solutions/articles/153000170335-hubspot-integration" },
        { label: "Salesforce Integration", href: "https://support.appventory.com/support/solutions/articles/153000226232-salesforce-integration-provider-portal" },
        { label: "Slack Integration", href: "https://support.appventory.com/support/solutions/articles/153000221034-slack-integration" },
      ]}
    />
  );
}
