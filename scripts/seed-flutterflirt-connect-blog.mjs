/**
 * Seed script to publish the "FlutterFlirt Connect: Unified Team Messaging, Instant Meetings & Huddles" blog.
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.flutterflirt.com";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@flutterflirt.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "memyselfherog@123";

const COVER_IMAGE_URL =
  "https://raw.githubusercontent.com/naveen-flutterflirt/flutterflirt.com-Website/main/public/blog/flutterflirt-connect-hero.jpg";

const FLUTTERFLIRT_CONNECT_BLOG = {
  title: "FlutterFlirt Connect: Unified Team Messaging, Instant Meetings & Huddles",
  slug: "flutterflirt-connect-unified-team-messaging-instant-meetings-and-huddles",
  excerpt:
    "FlutterFlirt Connect is a full-stack, multi-tenant team collaboration platform available on Web and Mobile (Android) that brings real-time messaging, Google Meet-style video meetings, audio huddles, and AWS S3 file sharing into one place.",
  cover_image: COVER_IMAGE_URL,
  category: "FlutterFlirt Connect",
  author: "FlutterFlirt Product Team",
  featured: false,
  status: "published",
  sections: [
    {
      heading: "One Unified Collaboration Hub for Web & Mobile",
      slug: "one-unified-collaboration-hub-web-and-mobile",
      content: {
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Modern hybrid teams shouldn't have to bounce between separate chat apps, video conferencing tools, and file-sharing links just to get work done. FlutterFlirt Connect is a full-stack, multi-tenant team collaboration platform available on Web and Mobile (Android) that brings messaging, video meetings, audio huddles, and file sharing into one cohesive workspace.",
              },
            ],
          },
        ],
      },
    },
    {
      heading: "1. Workspaces, Channels & Direct Messaging",
      slug: "workspaces-channels-and-direct-messaging",
      content: {
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Keep every department, project, and client conversation structured and searchable in real time:",
              },
            ],
          },
          {
            type: "bulletList",
            content: [
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [
                      { type: "text", marks: [{ type: "bold" }], text: "Multi-Workspace Support: " },
                      {
                        type: "text",
                        text: "Create and switch seamlessly between multiple organization workspaces.",
                      },
                    ],
                  },
                ],
              },
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [
                      { type: "text", marks: [{ type: "bold" }], text: "Public & Private Channels: " },
                      {
                        type: "text",
                        text: "Organize team discussions by topic with instant Socket.IO message delivery.",
                      },
                    ],
                  },
                ],
              },
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [
                      { type: "text", marks: [{ type: "bold" }], text: "Direct Messages (DMs): " },
                      {
                        type: "text",
                        text: "Instant 1:1 messaging between workspace members with live online presence indicators.",
                      },
                    ],
                  },
                ],
              },
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [
                      { type: "text", marks: [{ type: "bold" }], text: "Collaboration Tools: " },
                      {
                        type: "text",
                        text: "Threaded message replies, pinned messages, polls, emoji reactions, and global search across channels, messages, and members.",
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    },
    {
      heading: "2. Instant Video Meetings (Google Meet-Style)",
      slug: "instant-video-meetings-google-meet-style",
      content: {
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Launch crystal-clear video meetings in one tap without third-party plugins or calendar friction:",
              },
            ],
          },
          {
            type: "bulletList",
            content: [
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [
                      { type: "text", marks: [{ type: "bold" }], text: "One-Tap Meeting Creation & Shareable Codes: " },
                      {
                        type: "text",
                        text: "Generate a unique meeting code (xxx-yyyy-zzz) or link and share it instantly with participants.",
                      },
                    ],
                  },
                ],
              },
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [
                      { type: "text", marks: [{ type: "bold" }], text: "Host Waiting Room: " },
                      {
                        type: "text",
                        text: "Guests request to join by code, and the host can Admit or Decline them in real time.",
                      },
                    ],
                  },
                ],
              },
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [
                      { type: "text", marks: [{ type: "bold" }], text: "In-Call Controls: " },
                      {
                        type: "text",
                        text: "Live camera (front/back flip on mobile), microphone toggle, raise hand with raised-hand counter, floating emoji reactions, in-call chat drawer, participant list, pin/spotlight view, live captions/translation, and host controls to remove/block users or end the meeting for everyone.",
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    },
    {
      heading: "3. Huddles for Spontaneous Collaboration",
      slug: "huddles-for-spontaneous-collaboration",
      content: {
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "When a quick voice sync beats typing twenty messages, Huddles let teammates connect immediately:",
              },
            ],
          },
          {
            type: "bulletList",
            content: [
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [
                      { type: "text", marks: [{ type: "bold" }], text: "Quick Live Audio/Video Huddles: " },
                      {
                        type: "text",
                        text: "Start or join lightweight huddles directly from a workspace or channel without scheduling a formal meeting.",
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    },
    {
      heading: "4. Profiles, Quick Status & Cloud File Sharing",
      slug: "profiles-quick-status-and-cloud-file-sharing",
      content: {
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Keep everyone aligned on availability and share assets securely across every device:",
              },
            ],
          },
          {
            type: "bulletList",
            content: [
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [
                      { type: "text", marks: [{ type: "bold" }], text: "AWS S3 File & Avatar Storage: " },
                      {
                        type: "text",
                        text: "Upload profile photos and share files securely using presigned S3 URLs.",
                      },
                    ],
                  },
                ],
              },
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [
                      { type: "text", marks: [{ type: "bold" }], text: "Dynamic Profiles & Quick Status: " },
                      {
                        type: "text",
                        text: "Update display names, profile pictures, and quick statuses (In a meeting, Commuting, Out sick, Vacationing, Working remotely) synced across Web and Mobile.",
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    },
    {
      heading: "5. Enterprise-Ready Security & Administration",
      slug: "enterprise-ready-security-and-administration",
      content: {
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Built from the ground up for multi-tenant isolation and straightforward team governance:",
              },
            ],
          },
          {
            type: "bulletList",
            content: [
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [
                      { type: "text", marks: [{ type: "bold" }], text: "Authentication: " },
                      {
                        type: "text",
                        text: "Email/password sign-in, account creation with email OTP verification, and Google OAuth support.",
                      },
                    ],
                  },
                ],
              },
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [
                      { type: "text", marks: [{ type: "bold" }], text: "Workspace & Admin Controls: " },
                      {
                        type: "text",
                        text: "Role-based workspace membership, invite links, and centralized admin management.",
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    },
  ],
};

async function runSeed() {
  console.log("🌱 Seeding FlutterFlirt Connect Blog...");

  let token = null;
  try {
    const loginRes = await fetch(`${API_URL}/api/admin/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
      }),
    });

    if (!loginRes.ok) {
      const err = await loginRes.text();
      console.error(`❌ Admin login failed (${loginRes.status}):`, err);
      process.exit(1);
    }

    const loginData = await loginRes.json();
    token = loginData.token || loginData.data?.token;
    console.log("✅ Admin authentication successful.");
  } catch (err) {
    console.error("❌ Network error logging into admin API:", err.message);
    process.exit(1);
  }

  console.log(`\n📝 Publishing: "${FLUTTERFLIRT_CONNECT_BLOG.title}"...`);
  try {
    const createRes = await fetch(`${API_URL}/api/admin/blogs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(FLUTTERFLIRT_CONNECT_BLOG),
    });

    if (!createRes.ok) {
      const errorText = await createRes.text();
      console.error(`❌ Failed to publish "${FLUTTERFLIRT_CONNECT_BLOG.slug}" (${createRes.status}):`, errorText);
      process.exit(1);
    }

    const result = await createRes.json();
    console.log(
      `✅ Successfully published "${FLUTTERFLIRT_CONNECT_BLOG.slug}"! ID:`,
      result.data?.id || result.blog?.id || "OK"
    );
  } catch (err) {
    console.error(`❌ Error publishing "${FLUTTERFLIRT_CONNECT_BLOG.slug}":`, err.message);
    process.exit(1);
  }

  console.log("\n🎉 Seeding complete!");
}

runSeed();
