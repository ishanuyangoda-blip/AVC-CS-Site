"use client";

import FeaturePage from "@/components/FeaturePage";
import { UserCheck } from "lucide-react";

// metadata removed for client component
// export const metadata = { title: "Partner Onboarding | AppVentory Channels" };

export default function PartnerOnboardingPage() {
  return (
    <FeaturePage
      badge="Feature Guide"
      title="Partner Onboarding"
      intro="The Partner Onboarding module centralizes how you add, manage, and govern partner relationships. It brings together invites, applications, programs, and contracts in one place."
      icon={UserCheck}
      sections={[
        {
          heading: "Invites & Applications",
          content: (
            <>
              <p>This section lists all partners who register through the <strong>Partner Application Form</strong>. Click a partner entry to view more details. After reviewing an application, you can <strong>accept</strong> or <strong>reject</strong> it:</p>
              <ul>
                <li><strong>Accept:</strong> Select the partner type, compose an email, and send the invite. The partner is added to the Channels platform.</li>
                <li><strong>Reject:</strong> Add an internal note and optionally notify the applicant.</li>
              </ul>
              <p>AppVentory Channels also allows providers to <strong>invite partners directly</strong>. Invitations remain valid for <strong>30 days</strong>. Invited partners register using the email link, verify via OTP, and gain access to the Partner Portal.</p>
            </>
          ),
        },
        {
          heading: "Partner Programs",
          content: (
            <>
              <p>The Partner Program allows software providers to create, manage, and customize programs for engaging partners. Programs are created from the <strong>Program List Page</strong>, where you can specify partner types, regions, industries, and other eligibility rules.</p>
              <p>A <strong>Cross Program Check</strong> helps identify partners already enrolled in other programs to avoid overlap. Each program supports <strong>tier-based performance tracking</strong>, with automatic upgrades calculated every 24 hours.</p>
              <p>Programs can be <strong>activated or deactivated</strong> at any time, allowing full control over visibility in the Partner Directory while retaining all program data.</p>
            </>
          ),
        },
        {
          heading: "Contracts",
          content: (
            <>
              <p>ChannelBoost allows you to send, track, and manage partner contracts directly from the <strong>My Partners</strong> module. Navigate to <strong>My Partners → Contracts</strong> to view all connected partners.</p>
              <p>Assign a <strong>Partner Manager</strong>, review the partner profile, and upload the contract. Once uploaded, the contract is automatically set to <strong>Pending</strong> status and updates to <strong>Active</strong> once the signed contract is uploaded by the partner.</p>
              <p>Contracts can be <strong>resent, edited</strong>, or <strong>terminated</strong> at any time from the partner profile.</p>
            </>
          ),
        },
      ]}
      furtherReading={[
        { label: "My Partners", href: "https://support.appventory.com/support/solutions/articles/153000235122-my-partners" },
        { label: "Partner Program", href: "https://support.appventory.com/support/solutions/articles/153000230770-partner-program" },
        { label: "Managing Contracts", href: "https://support.appventory.com/support/solutions/articles/153000169782-managing-contracts" },
      ]}
    />
  );
}
