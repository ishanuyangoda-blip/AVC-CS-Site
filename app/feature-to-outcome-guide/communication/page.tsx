"use client";

import FeaturePage from "@/components/FeaturePage";
import { MessageSquare } from "lucide-react";

// metadata removed for client component
// export const metadata = { title: "Communication | AppVentory Channels" };

export default function CommunicationPage() {
  return (
    <FeaturePage
      badge="Feature Guide"
      title="Partner Communication"
      intro="The Communication module allows you to communicate directly with partner companies from within ChannelBoost. You can start a conversation, assign it to a specific owner, add a subject, tags, message content, and attach relevant files before sending."
      icon={MessageSquare}
      sections={[
        {
          heading: "Overview",
          content: (
            <>
              <p>All conversations are organized under <strong>For You</strong> and <strong>All Chats</strong>, making it easy to track updates, follow up with partners, and gather feedback. This feature enables clear, structured communication to understand partner needs and collaborate effectively in one place.</p>
            </>
          ),
        },
        {
          heading: "Start Conversation",
          content: (
            <>
              <p>To start a conversation, click the <strong>plus (+) icon</strong> in the Conversations module. Select the <strong>partner company</strong> and the specific <strong>partner user</strong>, then enter <strong>a subject</strong> and your <strong>message</strong>.</p>
              <p>You can optionally add <strong>tags</strong> to categorize the conversation, create new tags, and color-code them for easy tracking. Attach files, then click <strong>Send</strong>.</p>
              <p>Once sent, the selected partner user receives an <strong>email notification</strong>, and the conversation continues in a chat-style thread where both sides can reply and collaborate in one place.</p>
            </>
          ),
        },
      ]}
      furtherReading={[]}
    />
  );
}
