/**
 * Seed script to upload the FlutterFlirt Mail hero/architecture image and publish
 * the FlutterFlirt Mail blog into the database.
 */

import fs from "fs";
import path from "path";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.flutterflirt.com";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@flutterflirt.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "memyselfherog@123";
const IMAGE_PATH = path.resolve("public/blog/flutterflirt-mail-hero.jpg");

async function runSeed() {
  console.log("🌱 Seeding FlutterFlirt Mail Blog...");

  // 1. Admin Login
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

  // 2. Upload Image to S3 via /api/admin/upload
  let uploadedImageUrl =
    "https://raw.githubusercontent.com/naveen-flutterflirt/flutterflirt.com-Website/main/public/blog/flutterflirt-mail-hero.jpg";
  try {
    const fileBuffer = fs.readFileSync(IMAGE_PATH);
    const blob = new Blob([fileBuffer], { type: "image/jpeg" });
    const formData = new FormData();
    formData.append("image", blob, "flutterflirt-mail-hero.jpg");

    const uploadRes = await fetch(`${API_URL}/api/admin/upload`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!uploadRes.ok) {
      const errText = await uploadRes.text();
      console.warn(`⚠️ S3 image upload unavailable (${uploadRes.status}), using local static asset /blog/flutterflirt-mail-hero.jpg:`, errText);
    } else {
      const uploadData = await uploadRes.json();
      uploadedImageUrl = uploadData.imageUrl || uploadData.url || uploadData.data?.imageUrl || uploadedImageUrl;
      console.log("✅ Uploaded image to S3:", uploadedImageUrl);
    }
  } catch (err) {
    console.warn("⚠️ Error uploading image to S3, using local static asset:", err.message);
  }

  // 3. Publish Blog
  const blogPayload = {
    title: "Introducing FlutterFlirt Mail: A Modern, Self-Hosted Email Platform Built for Control and Security",
    slug: "introducing-flutterflirt-mail-modern-self-hosted-email-platform",
    excerpt:
      "The story and containerized microservice architecture behind FlutterFlirt Mail—combining Postfix, Rspamd, Dovecot, PostgreSQL 16, Next.js 14 webmail, and automated DKIM/SPF/DMARC security.",
    cover_image: uploadedImageUrl,
    category: "Cloud & Infrastructure",
    author: "FlutterFlirt Platform Engineering",
    featured: false,
    status: "published",
    sections: [
      {
        heading: "Intro",
        slug: "intro",
        content: {
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Welcome to our deep dive into our in-house email infrastructure! We want to share the story and architecture behind FlutterFlirt Mail—our self-hosted, multi-tenant business email platform designed for teams and clients who want full ownership of their email infrastructure without sacrificing a modern user experience.",
                },
              ],
            },
          ],
        },
      },
      {
        heading: "What is FlutterFlirt Mail?",
        slug: "what-is-flutterflirt-mail",
        content: {
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Most businesses either rely on expensive third-party email suites or struggle with complex, outdated mail servers. FlutterFlirt Mail bridges that gap by combining battle-tested mail protocols (SMTP and IMAP) with automated email security (DKIM, SPF, DMARC), a responsive Next.js 14 webmail client, and an interactive Admin Console—all orchestrated cleanly with Docker.",
                },
              ],
            },
          ],
        },
      },
      {
        heading: "How Does It Work?",
        slug: "how-does-it-work",
        content: {
          type: "doc",
          content: [
            {
              type: "image",
              attrs: {
                src: uploadedImageUrl,
                alt: "FlutterFlirt Mail self-hosted architecture overview",
                title: "FlutterFlirt Mail: Postfix + Rspamd, Dovecot IMAP & Sieve, and DMARC Analytics Pipeline",
              },
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Every part of FlutterFlirt Mail runs as a dedicated containerized microservice on a private Docker network:",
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
                          marks: [{ type: "bold" }],
                          text: "Sending & Receiving Mail (Postfix + Rspamd + Redis): ",
                        },
                        {
                          type: "text",
                          text: "Postfix handles all incoming and outgoing SMTP traffic (ports 25, 465, and 587), checking active domains, mailboxes, aliases, and strict sender-login rules directly against PostgreSQL 16. Before any email leaves or enters an inbox, Rspamd (backed by Redis) scans it for spam and phishing, verifies SPF/DKIM/DMARC records, and automatically signs outgoing emails with per-domain DKIM keys.",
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
                        {
                          type: "text",
                          marks: [{ type: "bold" }],
                          text: "Inbox Storage & Filtering (Dovecot + Sieve): ",
                        },
                        {
                          type: "text",
                          text: "Verified incoming messages are delivered from Postfix to Dovecot over LMTP. Dovecot stores emails in Maildir storage (/var/mail/vhosts/), uses Sieve rules to automatically move flagged spam into the Junk folder, and serves IMAP/IMAPS clients securely.",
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
                        {
                          type: "text",
                          marks: [{ type: "bold" }],
                          text: "Modern Webmail & Admin Console (Nginx + Next.js 14 + Express API): ",
                        },
                        {
                          type: "text",
                          text: "Nginx handles HTTPS traffic and routes users to the Next.js 14 frontend—featuring a clean 3-pane webmail layout and an Admin Console for live DNS verification and DMARC analytics. Behind the scenes, a Node.js Express API connects to mailboxes via ImapFlow and Nodemailer (using Dovecot Master User authentication so plain-text passwords are never cached), manages email-linked tasks, and runs a background worker every 10 minutes to parse DMARC aggregate XML reports.",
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

  console.log(`\n📝 Publishing: "${blogPayload.title}"...`);
  try {
    const createRes = await fetch(`${API_URL}/api/admin/blogs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(blogPayload),
    });

    if (!createRes.ok) {
      const errorText = await createRes.text();
      console.error(`❌ Failed to publish "${blogPayload.slug}" (${createRes.status}):`, errorText);
      process.exit(1);
    }

    const result = await createRes.json();
    console.log(
      `✅ Successfully published "${blogPayload.slug}"! ID:`,
      result.data?.id || result.blog?.id || "OK"
    );
  } catch (err) {
    console.error(`❌ Error publishing "${blogPayload.slug}":`, err.message);
    process.exit(1);
  }

  console.log("\n🎉 Seeding complete!");
}

runSeed();
