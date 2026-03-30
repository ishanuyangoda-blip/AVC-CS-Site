"use client";

import FeaturePage from "@/components/FeaturePage";
import { Zap } from "lucide-react";

// metadata removed for client component
// export const metadata = { title: "Growth Programs | AppVentory Channels" };

export default function GrowthProgramsPage() {
  return (
    <FeaturePage
      badge="Feature Guide"
      title="Growth Programs"
      intro="Growth Programs is where you launch and manage the initiatives that drive measurable partner-led growth — campaigns, affiliate activity, and referral programs. It brings program creation, participation, tracking links, and performance reporting into one place."
      icon={Zap}
      sections={[
        {
          heading: "Campaign Performance",
          content: (
            <>
              <p>The <strong>Campaign Performance</strong> dashboard gives you a <strong>clear, real-time view</strong> of how your partner campaigns are performing. You can understand <strong>what&apos;s running, who&apos;s engaging, and which incentives are driving results</strong>.</p>
              <p>This section is especially useful for <strong>optimizing campaign setup</strong>, improving partner engagement, and demonstrating the impact of your partner program.</p>
            </>
          ),
        },
        {
          heading: "Campaign Analytics",
          content: (
            <>
              <p>The <strong>Campaign Analytics</strong> page is your &quot;results and efficiency&quot; view for campaigns. While Campaign Performance shows activity, Campaign Analytics goes deeper into outcomes — helping you <strong>understand engagement quality, reward spend, and conversion performance</strong>.</p>
              <p>This section is ideal for <strong>monthly reporting, campaign optimisation, and proving impact</strong> because it connects partner engagement to reward spend and measurable outcomes.</p>
            </>
          ),
        },
        {
          heading: "Affiliate Campaigns",
          content: (
            <>
              <p>The Campaigns module allows providers to create and manage partner-driven marketing campaigns using <strong>CPC (Cost per Click), CPA (Cost per Action), or CPL (Cost per Lead)</strong> reward models.</p>
              <p>Campaigns are <strong>Not Active</strong> until manually launched using <strong>Go Live</strong>. Once live, partners can apply, generate affiliate tracking links, and start promoting.</p>
            </>
          ),
        },
        {
          heading: "Referral Program",
          content: (
            <>
              <p>The <strong>Referral Programs</strong> page is where you create and manage structured programs that incentivize partners to generate referrals.</p>
              <p>From this page, you can <strong>create a new referral program</strong> by defining its rules, reward structure, and schedule, then monitor all programs with clear status indicators (<strong>Draft, Live, Finished</strong>).</p>
            </>
          ),
        },
        {
          heading: "Program Participants",
          content: (
            <>
              <p>The <strong>Program Participants</strong> page provides a centralized view of everyone enrolled in your referral programs. From this page, you can review participant details, access each participant&apos;s <strong>unique referral link</strong> for accurate attribution, and track key metrics such as <strong>total referrals</strong> and <strong>rewards earned</strong>.</p>
            </>
          ),
        },
      ]}
      furtherReading={[
        { label: "Campaigns", href: "https://support.appventory.com/support/solutions/articles/153000233562-campaigns" },
        { label: "Campaign Dashboard", href: "https://support.appventory.com/support/solutions/articles/153000235120-dashboard#campaign-dashboard" },
      ]}
    />
  );
}
