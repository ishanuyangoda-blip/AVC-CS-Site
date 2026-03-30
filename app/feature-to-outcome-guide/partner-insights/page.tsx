"use client";

import FeaturePage from "@/components/FeaturePage";
import { BarChart3 } from "lucide-react";

// metadata removed for client component
// export const metadata = { title: "Partner Insights | AppVentory Channels" };

export default function PartnerInsightsPage() {
  return (
    <FeaturePage
      badge="Feature Guide"
      title="Partner Insights"
      intro="The dashboard brings key metrics, visualizations, campaign data, and partner leaderboards into one navigable space. Its modular design lets users access real-time insights quickly and act with confidence."
      icon={BarChart3}
      sections={[
        {
          heading: "Dashboard Features",
          content: (
            <>
              <p>The Dashboard provides interactive graphs and charts to visualize performance data and trends clearly.</p>
              <h3>Chart Types</h3>
              <ul>
                <li><strong>Line Graphs:</strong> Track trends over time, such as engagement or conversion changes.</li>
                <li><strong>Bar Charts:</strong> Compare performance across campaigns or partners.</li>
                <li><strong>Pie Charts:</strong> Show data distribution, like conversion sources.</li>
              </ul>
              <h3>Widgets & Icons</h3>
              <ul>
                <li><strong>Information Icon:</strong> Hover to view an explanation of the widget.</li>
                <li><strong>Filters Icon:</strong> Apply filters to refine data; charts update instantly after submission.</li>
                <li><strong>Compare Icon:</strong> Compares data based on the selected time period.</li>
                <li><strong>Grid / Pie View Icon:</strong> Toggle between grid and pie views while retaining filters.</li>
                <li><strong>Remove Widget:</strong> Deletes the widget from the dashboard.</li>
              </ul>
            </>
          ),
        },
        {
          heading: "Performance Dashboard",
          content: <p>Provides a comprehensive overview of key metrics, including partner performance, referrals, and deal data. Through visualizations such as pie charts, it gives a clear view of trends and results.</p>,
        },
        {
          heading: "Financial Dashboard",
          content: <p>Focuses on <strong>revenue, payouts</strong>, and <strong>commissions</strong>. It displays total earnings, pending and completed payouts, and commission structures. This dashboard helps providers and partners monitor their financial performance and ensure timely payments.</p>,
        },
        {
          heading: "Engagement Dashboard",
          content: <p>Tracks <strong>user interactions</strong> with campaigns, including <strong>clicks, views, sign-ups</strong>, and <strong>partner applications</strong>. It provides insights into audience behavior and engagement levels, helping optimize marketing strategies.</p>,
        },
      ]}
      furtherReading={[
        { label: "Dashboard Knowledge Base", href: "https://support.appventory.com/support/solutions/articles/153000235120-dashboard" },
      ]}
    />
  );
}
