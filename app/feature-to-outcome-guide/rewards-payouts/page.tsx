"use client";

import FeaturePage from "@/components/FeaturePage";
import { Gift } from "lucide-react";

// metadata removed for client component
// export const metadata = { title: "Rewards & Payouts | AppVentory Channels" };

export default function RewardsPayoutsPage() {
  return (
    <FeaturePage
      badge="Feature Guide"
      title="Rewards & Payouts"
      intro="The Payouts & Rewards section enables seamless commission tracking and payments for partners. New manual payout handling ensures full transparency even when Stripe is not used for payment processing."
      icon={Gift}
      sections={[
        {
          heading: "Rewards Setup",
          content: (
            <>
              <p>Reward Setup defines the rules for how and when partners are rewarded. Users can create rewards using <strong>pre-built templates</strong> or from scratch, supporting outcome-based and performance-based models.</p>
              <p>Supported reward types: <strong>Outcome, Revenue, Quota, Product Target, Tiered, CPL (Cost per Lead), CPC (Cost per Click), and CPA (Cost per Action)</strong>.</p>
              <p>Rewards can be configured with calculation intervals, eligibility rules, payout stages, and reclaim options.</p>
            </>
          ),
        },
        {
          heading: "Reward Confirmation",
          content: (
            <>
              <p>Reward Confirmation allows providers to review, approve, and confirm partner rewards before payout. Supports <strong>installment-based commissions</strong> for recurring or long-term deals, including <strong>prorated payouts</strong> when billing starts mid-cycle.</p>
              <p>Rewards are reviewed under <strong>Estimated Rewards</strong> and <strong>Rewards to Approve</strong>, where values can be adjusted, approved, put on hold, or rejected. Once confirmed, rewards are moved to <strong>Payouts</strong>, an invoice is generated, and payouts are processed through the integrated <strong>Stripe</strong> payment system.</p>
            </>
          ),
        },
        {
          heading: "Payouts",
          content: (
            <>
              <p>AppVentory Channels supports manual payout handling for exception-based workflows. Bulk transaction imports allow rewards to be updated using CSV uploads, while refund imports support corrections and adjustments.</p>
              <p><strong>Note:</strong> Stripe operates in test mode until live activation, and no real transactions are processed during testing.</p>
            </>
          ),
        },
      ]}
      furtherReading={[
        { label: "Rewards & Payouts", href: "https://support.appventory.com/support/solutions/articles/153000171485-rewards-payouts" },
      ]}
    />
  );
}
