"use client";

import FeaturePage from "@/components/FeaturePage";
import { Globe } from "lucide-react";

// metadata removed for client component
// export const metadata = { title: "Public Pages Builder | AppVentory Channels" };

export default function PublicPagesBuilderPage() {
  return (
    <FeaturePage
      badge="Feature Guide"
      title="Public Page Builder"
      intro="Public Page Builder lets you create and customise the public-facing experience of your partner ecosystem, so your Partner Directory, Tech Partners, AppStack, and Partner Programs pages look on-brand and guide visitors to take action."
      icon={Globe}
      sections={[
        {
          heading: "Links",
          content: (
            <>
              <p>The <strong>Links</strong> section is where you set up <strong>branded, shareable URLs</strong> for your <strong>public-facing directories</strong> (Partners, App Stack, Tech Partners, and Partner Programs).</p>
              <ul>
                <li><strong>Step 1 — Set your Subdomain (required)</strong> — This becomes the base for all directory links (e.g., partners.yourdomain.com).</li>
                <li><strong>Step 2 — Generate Directory Links</strong> — Once saved, the platform creates unique links for each directory type.</li>
                <li><strong>Step 3 — Add Forms Legal & Terms links</strong> — Attach your Terms of Use, Privacy Policy, and Cookies Policy to forms and directory pages.</li>
                <li><strong>Step 4 — Upload Favicons</strong> — Add a default favicon for all directories, or set specific favicons per directory.</li>
              </ul>
            </>
          ),
        },
        {
          heading: "Pages",
          content: (
            <>
              <p>The <strong>Pages</strong> section is where you <strong>design, edit, and publish</strong> the public-facing pages connected to your directories.</p>
              <h3>Partner Programs Pages</h3>
              <ul>
                <li>Design Partner Program Catalog — create a catalog-style view of all partner programs</li>
                <li>Edit Application Form — customise the program application form partners use</li>
              </ul>
              <h3>Partner Directory Pages</h3>
              <ul>
                <li>Design Partner Directory — build the main directory listing page</li>
                <li>Design Partner Profile Page — customise the layout of individual partner profile pages</li>
                <li>Edit Partner Application Form — control how new partners apply to be listed</li>
                <li>Edit Matchmaking Form — create a &quot;request a partner recommendation&quot; form</li>
              </ul>
              <h3>AppStack Directory Pages</h3>
              <ul>
                <li>Design AppStack Directory — publish your apps/tools listing directory</li>
                <li>Design AppStack Blog Homepage — create a blog landing page template</li>
                <li>Edit Inquiry Form & Contact Form</li>
              </ul>
              <h3>Tech Partners Directory Pages</h3>
              <ul>
                <li>Design Marketplace — showcase available technology solutions/integrations</li>
                <li>Design Tech Partner Page — create the detailed page per tech partner</li>
                <li>Edit Inquiry Form and Application Form</li>
              </ul>
            </>
          ),
        },
      ]}
      furtherReading={[
        { label: "Brand Awareness", href: "https://support.appventory.com/support/solutions/articles/153000238482-brand-awareness" },
      ]}
    />
  );
}
