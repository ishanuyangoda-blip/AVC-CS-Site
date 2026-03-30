"use client";

import FeaturePage from "@/components/FeaturePage";
import { Bot } from "lucide-react";

// metadata removed for client component
// export const metadata = { title: "Automation | AppVentory Channels" };

export default function AutomationPage() {
  return (
    <FeaturePage
      badge="Feature Guide"
      title="Automation"
      intro="Automation helps you run your channel program with less manual work by turning key partner workflows into repeatable, rule-based processes — including matchmaking, lead management, partner invitations, and deal handling."
      icon={Bot}
      sections={[
        {
          heading: "What is Automation?",
          content: (
            <>
              <p>The Automation module helps you streamline repetitive partner workflows by automatically handling tasks such as:</p>
              <ul>
                <li><strong>Faster lead routing & follow-up:</strong> Automatically send leads to the most relevant partner based on conditions and rules.</li>
                <li><strong>Consistent processes:</strong> Standardise how leads and deals are handled across teams — no missed steps or inconsistent handovers.</li>
                <li><strong>Smarter partner matching:</strong> Apply conditions (e.g., region-based rules) to ensure the right partner is engaged every time.</li>
                <li><strong>Better visibility & troubleshooting:</strong> Use Logs to monitor automation execution and quickly identify where a workflow may have failed.</li>
              </ul>
            </>
          ),
        },
        {
          heading: "How to Create Automation Rules",
          content: (
            <>
              <p>How automation rules are created (high-level):</p>
              <ul>
                <li>Go to Automation and click <strong>Create Automation</strong>.</li>
                <li>Choose to <strong>build from a template or from scratch</strong>.</li>
                <li>Add a name and description, then select the module, define the trigger point, and name the event.</li>
                <li><strong>Add conditions and actions</strong> (you can branch actions based on True/False outcomes).</li>
                <li><strong>Save and mark the automation as Active</strong>, then track results in Logs.</li>
              </ul>
            </>
          ),
        },
      ]}
      furtherReading={[
        { label: "Automation", href: "https://support.appventory.com/support/solutions/articles/153000217042-automation" },
      ]}
    />
  );
}
