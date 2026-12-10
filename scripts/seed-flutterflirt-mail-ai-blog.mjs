/**
 * Seed script to publish the "Introducing FlutterFlirt Mail: Fast, Private, AI-Powered Business Email on Your Own Domain" blog.
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.flutterflirt.com";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@flutterflirt.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "memyselfherog@123";

const COVER_IMAGE_URL =
  "https://raw.githubusercontent.com/naveen-flutterflirt/flutterflirt.com-Website/main/public/blog/flutterflirt-mail-ai-hero.jpg";

const FLUTTERFLIRT_MAIL_AI_BLOG = {
  title: "Introducing FlutterFlirt Mail: Fast, Private, AI-Powered Business Email on Your Own Domain",
  slug: "introducing-flutterflirt-mail-fast-private-ai-powered-business-email-on-your-own-domain",
  excerpt:
    "Discover FlutterFlirt Mail—a modern, multi-tenant business email platform with custom domains, AI-assisted drafting & smart replies, built-in Calendar, Contacts & Tasks, 2048-bit DKIM/SPF/DMARC security, and transparent ₹99/mo pricing.",
  cover_image: COVER_IMAGE_URL,
  category: "FlutterFlirt Mail",
  author: "FlutterFlirt Product Team",
  featured: false,
  status: "published",
  sections: [
    {
      heading: "Why We Built FlutterFlirt Mail",
      slug: "why-we-built-flutterflirt-mail",
      content: {
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Your business domain is one of your strongest brand assets. Yet, many growing teams still rely on generic free inboxes or overpay ₹150–₹250 per user every month for bloated suites filled with tools they rarely use—often with ad-tracking or opaque data policies.",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "FlutterFlirt Mail (by FlutterFlirt Private Limited) is built to change that. It is a fast, privacy-first, multi-tenant business email and productivity platform designed to give startups, agencies, and enterprises complete ownership of their communication—at a transparent, predictable price.",
              },
            ],
          },
        ],
      },
    },
    {
      heading: "1. Professional Webmail Built for Speed and Safety",
      slug: "professional-webmail-built-for-speed-and-safety",
      content: {
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "FlutterFlirt Mail features a responsive, 3-pane Webmail interface engineered with Next.js for instant navigation and zero clutter:",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Instant Prefetching & Smooth Navigation: " },
                      {
                        type: "text",
                        text: "Browse folders, search messages, and preview or download attachments (up to 10 files per email) without sluggish page reloads.",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Sandboxed HTML Email Viewer: " },
                      {
                        type: "text",
                        text: "Every incoming HTML email renders inside an isolated, script-disabled sandbox—protecting your team from Cross-Site Scripting (XSS) and malicious tracking scripts.",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Multi-Account Support: " },
                      {
                        type: "text",
                        text: "Switch between multiple connected email accounts seamlessly from a single workspace.",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Self-Service Account Security: " },
                      {
                        type: "text",
                        text: "Update passwords anytime or recover access securely using configured security questions.",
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
      heading: "2. Built-In AI Email Assistant (Drafts & Smart Replies)",
      slug: "built-in-ai-email-assistant-drafts-and-smart-replies",
      content: {
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Writing and replying to dozens of emails every day takes time. FlutterFlirt Mail includes an integrated AI Assistant right inside your composer and inbox:",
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
                      { type: "text", marks: [{ type: "bold" }], text: "AI Compose Drafts: " },
                      {
                        type: "text",
                        text: "Enter a short prompt or subject line, choose your preferred tone (Professional, Friendly, Concise, or Formal), and generate a complete, ready-to-send subject and structured HTML email draft in seconds.",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Context-Aware Smart Replies: " },
                      {
                        type: "text",
                        text: "For incoming emails, generate up to 5 tailored reply options—ranging from quick confirmations to thoughtful responses (Concise, Professional, Positive, Clarify, and Decline)—cached for instant access.",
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
      heading: "3. Schedule Emails & Manage Work in One Place",
      slug: "schedule-emails-and-manage-work-in-one-place",
      content: {
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "FlutterFlirt Mail goes beyond a basic inbox with built-in productivity tools so your team doesn't have to juggle separate apps:",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Scheduled Send: " },
                      {
                        type: "text",
                        text: "Draft an email with attachments now and schedule it to be delivered automatically at the exact date and time you choose, with full control to view or cancel queued messages.",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Integrated Calendar: " },
                      {
                        type: "text",
                        text: "Create, edit, and manage meetings and events right alongside your inbox.",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Built-In Contacts: " },
                      {
                        type: "text",
                        text: "Maintain a clean, searchable business address book for clients and teammates.",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Task Manager: " },
                      {
                        type: "text",
                        text: "Track action items and to-dos directly inside your mail workspace.",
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
      heading: "4. Works Everywhere: Standard IMAP/SMTP & One-Click Autoconfig",
      slug: "works-everywhere-standard-imap-smtp-and-one-click-autoconfig",
      content: {
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Prefer using Apple Mail, Outlook, iPhone Mail, Android, or Thunderbird? FlutterFlirt Mail works seamlessly across every major desktop and mobile client:",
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
                      {
                        type: "text",
                        text: "Encrypted IMAP (Port 993 SSL/TLS) and SMTP (Port 587 STARTTLS / Port 465 / Port 25) for real-time sync across devices.",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Autoconfig Support: " },
                      {
                        type: "text",
                        text: "Automatic client configuration (config-v1.1.xml) so apps like Thunderbird detect server settings effortlessly.",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Keep Your Registrar: " },
                      {
                        type: "text",
                        text: "Keep your domain on GoDaddy, Cloudflare, Namecheap, or any registrar—no domain transfer required. Simply point your DNS records and go live in under 10 minutes.",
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
      heading: "5. Enterprise-Grade Security & Inbox Deliverability",
      slug: "enterprise-grade-security-and-inbox-deliverability",
      content: {
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Landing in the Primary Inbox (and keeping attackers out) requires strict email authentication. FlutterFlirt Mail automates the heavy lifting:",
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
                      { type: "text", marks: [{ type: "bold" }], text: "2048-Bit RSA DKIM Signing: " },
                      {
                        type: "text",
                        text: "Every outgoing email is cryptographically signed for your domain to prove authenticity and boost deliverability.",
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
                      { type: "text", marks: [{ type: "bold" }], text: "SPF & DMARC Alignment: " },
                      {
                        type: "text",
                        text: "Guided DNS records and strict policies prevent domain spoofing and impersonation of your CEO, billing, or support addresses.",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Rspamd + Sieve Filtering: " },
                      {
                        type: "text",
                        text: "Real-time spam and phishing heuristics inspect incoming mail and automatically route suspicious messages to Junk.",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Strict Sender Login Policy: " },
                      {
                        type: "text",
                        text: "Users can only send from their verified mailbox or authorized aliases—eliminating unauthorized internal spoofing.",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Zero-Ad, Isolated NVMe Infrastructure: " },
                      {
                        type: "text",
                        text: "Your emails live on dedicated NVMe storage with strict tenant isolation—zero ad profiling, zero data brokers, and zero AI training on your threads.",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Master-User Architecture: " },
                      {
                        type: "text",
                        text: "Internal mailbox access operates without caching or storing plaintext user passwords.",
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
      heading: "6. Centralized Admin Console & Live DMARC Analytics",
      slug: "centralized-admin-console-and-live-dmarc-analytics",
      content: {
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "For founders and IT admins, managing a growing team is effortless from the Admin Console:",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Custom Domain & Live DNS Verification: " },
                      {
                        type: "text",
                        text: "Add domains and verify MX, SPF, DKIM, and DMARC records with a single click.",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Mailbox & Alias Provisioning: " },
                      {
                        type: "text",
                        text: "Create or manage employee mailboxes in seconds, configure storage quotas, and set up forwarding aliases like sales@, support@, or billing@.",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Automated DMARC Report Ingestion: " },
                      {
                        type: "text",
                        text: "FlutterFlirt Mail automatically unpacks and analyzes aggregate DMARC XML reports from major providers (such as Google, Yahoo, and Zoho) every 10 minutes—giving you real-time visibility into authentication health and spoofing attempts.",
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
      heading: "7. Simple, Transparent Pricing & Getting Started",
      slug: "simple-transparent-pricing-and-getting-started",
      content: {
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "No hidden tiers or forced mailbox bundles—pay strictly for what your team uses:",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Standard Plan (₹99/month or ₹999/year per mailbox): " },
                      {
                        type: "text",
                        text: "Includes 1 custom domain integration, 10 GB NVMe storage per mailbox, Webmail + IMAP/SMTP, Rspamd protection, and guided SPF/DKIM setup.",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Scale & Custom Teams (25+ Mailboxes): " },
                      {
                        type: "text",
                        text: "Unlimited custom domains, 50 GB+ storage per mailbox, centralized Admin Console & aliases, automated DMARC analytics, assisted migration, and priority SLA.",
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Ready to own your business email? Stop renting cluttered, ad-supported inboxes or overpaying per seat. Move your custom domain to FlutterFlirt Mail and give your team fast, secure, AI-ready business email in minutes.",
              },
            ],
          },
        ],
      },
    },
  ],
};

async function runSeed() {
  console.log("🌱 Seeding FlutterFlirt Mail AI Business Email Blog...");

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

  console.log(`\n📝 Publishing: "${FLUTTERFLIRT_MAIL_AI_BLOG.title}"...`);
  try {
    const createRes = await fetch(`${API_URL}/api/admin/blogs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(FLUTTERFLIRT_MAIL_AI_BLOG),
    });

    if (!createRes.ok) {
      const errorText = await createRes.text();
      console.error(`❌ Failed to publish "${FLUTTERFLIRT_MAIL_AI_BLOG.slug}" (${createRes.status}):`, errorText);
      process.exit(1);
    }

    const result = await createRes.json();
    console.log(
      `✅ Successfully published "${FLUTTERFLIRT_MAIL_AI_BLOG.slug}"! ID:`,
      result.data?.id || result.blog?.id || "OK"
    );
  } catch (err) {
    console.error(`❌ Error publishing "${FLUTTERFLIRT_MAIL_AI_BLOG.slug}":`, err.message);
    process.exit(1);
  }

  console.log("\n🎉 Seeding complete!");
}

runSeed();
