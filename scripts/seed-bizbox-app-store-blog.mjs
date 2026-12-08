/**
 * Seed script to publish the BizBox App Store blog into the database
 * with the uploaded BizBox App Store hero image.
 */

import fs from "fs";
import path from "path";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.flutterflirt.com";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@flutterflirt.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "memyselfherog@123";
const IMAGE_PATH = path.resolve("public/blog/bizbox-app-store-hero.jpg");

async function runSeed() {
  console.log("🌱 Seeding BizBox App Store Blog...");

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

  // 2. Upload Image to S3 via /api/admin/upload (fallback to raw GitHub URL)
  let uploadedImageUrl =
    "https://raw.githubusercontent.com/naveen-flutterflirt/flutterflirt.com-Website/main/public/blog/bizbox-app-store-hero.jpg";
  try {
    const fileBuffer = fs.readFileSync(IMAGE_PATH);
    const blob = new Blob([fileBuffer], { type: "image/jpeg" });
    const formData = new FormData();
    formData.append("image", blob, "bizbox-app-store-hero.jpg");

    const uploadRes = await fetch(`${API_URL}/api/admin/upload`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!uploadRes.ok) {
      const errText = await uploadRes.text();
      console.warn(
        `⚠️ S3 image upload unavailable (${uploadRes.status}), using GitHub raw URL:`,
        errText
      );
    } else {
      const uploadData = await uploadRes.json();
      uploadedImageUrl =
        uploadData.imageUrl || uploadData.url || uploadData.data?.imageUrl || uploadedImageUrl;
      console.log("✅ Uploaded image to S3:", uploadedImageUrl);
    }
  } catch (err) {
    console.warn("⚠️ Error uploading image to S3, using GitHub raw URL:", err.message);
  }

  // 3. Publish Blog
  const blogPayload = {
    title: "BizBox App Store: A Modular Business App Marketplace Built for Modern Commerce",
    slug: "bizbox-app-store-modular-business-app-marketplace-modern-commerce",
    excerpt:
      "Explore how FlutterFlirt’s BizBox App Store eliminates operational fragmentation by letting business owners discover, purchase via Razorpay, and deploy POS, ERP, and inventory apps onto their Edge hardware in minutes.",
    cover_image: uploadedImageUrl,
    category: "BizBox & ERP",
    author: "FlutterFlirt Product Engineering Team",
    featured: false,
    status: "published",
    sections: [
      {
        heading: "The Fragmentation Dilemma: Why Disconnected Tools Slow Growing Brands",
        slug: "fragmentation-dilemma-disconnected-tools",
        content: {
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Growing retail stores, restaurants, and distribution teams often hit the same operational wall: billing lives in one tool, inventory in spreadsheets, and accounting in another. This painful fragmentation forces teams into manual reconciliation, slows down checkout, and leaves founders without real-time visibility. Technology should accelerate business—not complicate it.",
                },
              ],
            },
          ],
        },
      },
      {
        heading: "Inside the BizBox App Store Architecture",
        slug: "inside-bizbox-app-store-architecture",
        content: {
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Instead of forcing businesses into rigid, monolithic software, the BizBox App Store introduces a modular, multi-tenant marketplace where every business runs only the capabilities it needs. Built with a unified platform core, it connects four specialized portals:",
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
                        { type: "text", marks: [{ type: "bold" }], text: "1. Public App Storefront: " },
                        {
                          type: "text",
                          text: "Discover verified POS, Kitchen Display System (KDS), Inventory, Analytics, and ERP apps tailored to your industry.",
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
                        { type: "text", marks: [{ type: "bold" }], text: "2. Business Owner Profile & Console: " },
                        {
                          type: "text",
                          text: "Manage active subscriptions, tenant licenses, and paired Edge hardware nodes from one unified workspace.",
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
                        { type: "text", marks: [{ type: "bold" }], text: "3. Developer Portal: " },
                        {
                          type: "text",
                          text: "Empower independent software builders to package, publish, and monetize modular commerce extensions.",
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
                        { type: "text", marks: [{ type: "bold" }], text: "4. Admin Governance Queue: " },
                        {
                          type: "text",
                          text: "Enforce security reviews, compatibility checks, and automated 80/20 royalty payouts across the marketplace.",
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
        heading: "Seamless Razorpay Checkout and Instant Account Provisioning",
        slug: "seamless-razorpay-checkout-instant-provisioning",
        content: {
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Purchasing business software should be as effortless as installing a mobile app. Business owners can sign up in seconds, select a plan, and complete payment securely through Razorpay Checkout. Once verified, the platform automatically provisions the license, records the GST-ready subscription, and binds the app directly to the owner's tenant account—eliminating weeks of manual onboarding or custom setup.",
                },
              ],
            },
          ],
        },
      },
      {
        heading: "Real-Time Edge Hardware Sync and Enterprise Governance",
        slug: "real-time-edge-hardware-sync-enterprise-governance",
        content: {
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Every BizBox business account pairs cloud billing with physical BizBox Edge hardware. From the Owner Console, teams can monitor live CPU, memory, storage, and node sync status, while deploying updates overnight without interrupting daily operations. Combined with JWT-authenticated APIs, role-based access control, and full audit trails, BizBox delivers turnkey speed with enterprise-grade reliability.",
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
