"use client";

import FeaturePage from "@/components/FeaturePage";
import { FolderOpen } from "lucide-react";

// metadata removed for client component
// export const metadata = { title: "Directories | AppVentory Channels" };

export default function DirectoriesPage() {
  return (
    <FeaturePage
      badge="Feature Guide"
      title="Directories"
      intro="The Directories section brings together all key partner-related records in one place, including Partner Profiles, Tech Partners, and Contracts. It provides a centralized view to manage partner information, showcase technology integrations, and maintain organized records."
      icon={FolderOpen}
      sections={[
        {
          heading: "Partner Profiles",
          content: (
            <>
              <p>ChannelBoost tracks profile completion based on required sections to determine readiness and publishability:</p>
              <ul>
                <li>Company Profile (20%)</li>
                <li>System Grid (30%)</li>
                <li>Clients (10%)</li>
                <li>Services (20%)</li>
                <li>Specialization (20%)</li>
              </ul>
              <p>The <strong>Company Profile</strong> includes mandatory business details such as company information, website, contact details, branding elements, and more. Use <strong>View Profile</strong> to see completion progress, publishing eligibility, and unmet requirements.</p>
            </>
          ),
        },
        {
          heading: "Tech Partners",
          content: (
            <>
              <p>The <strong>Tech Partners Directory</strong> is a centralized hub for onboarding, managing, and promoting technology partners and integrations. Internal users can manage partners from <strong>My Tech Partners</strong>, track partner status, installations, and click activity.</p>
              <p>Each Tech Partner profile supports pricing tables, trial links, offers with click tracking, multimedia content, and more. The <strong>Insights dashboard</strong> provides visibility into partner engagement, offer clicks, installations, and overall directory activity.</p>
            </>
          ),
        },
        {
          heading: "AppStack Grids Management",
          content: (
            <>
              <p>The <strong>AppStack Management</strong> section is the central hub for managing all entries in the AppStack Directory, including <strong>System Grids</strong> and Partner Profiles.</p>
              <p>Users can switch between <strong>List View and Grid View</strong> to manage entries in their preferred format. Each entry displays key details such as system grid information, associated partner, supported business size, industries, regions, and customer ratings.</p>
            </>
          ),
        },
      ]}
      furtherReading={[
        { label: "Profile Setup", href: "https://support.appventory.com/support/solutions/articles/153000024926-profile-setup" },
        { label: "Tech Partners", href: "https://support.appventory.com/support/solutions/articles/153000233561-tech-partners" },
        { label: "AppStack Directory", href: "https://support.appventory.com/support/solutions/articles/153000230779-appstack-directory" },
      ]}
    />
  );
}
