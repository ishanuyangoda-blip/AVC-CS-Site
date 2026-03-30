"use client";

import FeaturePage from "@/components/FeaturePage";
import { CreditCard } from "lucide-react";

// metadata removed for client component
// export const metadata = { title: "My Subscription | AppVentory Channels" };

export default function MySubscriptionPage() {
  return (
    <FeaturePage
      badge="Feature Guide"
      title="My Subscription"
      intro="The My Subscription section allows you to manage your ChannelBoost plan, upgrade subscriptions, and view your transaction history."
      icon={CreditCard}
      sections={[
        {
          heading: "Subscription",
          content: (
            <>
              <p>The <strong>Subscription</strong> section lets you upgrade and manage your ChannelBoost plan. Select a plan that matches your business needs and upgrade as you grow.</p>
              <p>For <strong>Enterprise plans</strong>, you&apos;ll be redirected to schedule a session with the ChannelBoost team for assisted onboarding and setup.</p>
            </>
          ),
        },
        {
          heading: "Transaction History",
          content: <p>This page displays a record of all your past payments, purchases, and other transactions during your subscription.</p>,
        },
        {
          heading: "Refer a Friend",
          content: (
            <>
              <p>The <strong>Refer a Friend</strong> program lets you invite businesses to join ChannelBoost and earn subscription credits when they sign up for a <strong>premium annual plan</strong>. Invitations can be sent using a unique referral link or directly via email.</p>
              <p>Referral progress and status can be tracked in <strong>Invite History</strong>, and earned credits are automatically applied to future subscription renewals or upgrades during checkout.</p>
            </>
          ),
        },
      ]}
      furtherReading={[
        { label: "My Subscription", href: "https://support.appventory.com/support/solutions/articles/153000235126-my-subscription" },
      ]}
    />
  );
}
