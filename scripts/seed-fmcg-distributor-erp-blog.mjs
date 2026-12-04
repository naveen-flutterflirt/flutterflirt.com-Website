/**
 * Seed script to publish the FMCG Distributor ERP blog into the database.
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.flutterflirt.com";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@flutterflirt.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "memyselfherog@123";

const FMCG_ERP_BLOG = {
  title: "FMCG Distributor ERP: Unifying Van Sales, Godown Inventory, Fleet Delivery, and Financial Settlements",
  slug: "fmcg-distributor-erp-unifying-van-sales-godown-fleet-and-finance",
  excerpt:
    "How modern FMCG distributors replace fragmented spreadsheets with a unified web-based ERP—connecting order capture, van sales, beat routing, godown inventory, trade schemes, and collections in real time.",
  cover_image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=1200&auto=format&fit=crop&q=80",
  category: "ERP & Distribution",
  author: "FlutterFlirt Enterprise ERP Practice",
  featured: false,
  status: "published",
  sections: [
    {
      heading: "Centralizing High-Velocity FMCG Distribution in One Unified Dashboard",
      slug: "centralizing-fmcg-distribution-unified-dashboard",
      content: {
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Fast-Moving Consumer Goods (FMCG) distributors operate on thin margins and relentless daily volume. Managing hundreds of retail outlets, fast-expiring SKUs, and daily dispatch schedules across disconnected billing tools and manual registers quickly leads to stockouts, billing delays, and missed collections.",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "FMCG Distributor ERP solves this complexity by bringing every operational workflow into a modern, responsive web-based Distribution Management System. Its Dashboard & Analytics module gives owners and operations managers a live command center with interactive charts and real-time KPIs, while Orders & Billing streamlines end-to-end order capture, GST-compliant invoicing, and rapid billing workflows.",
              },
            ],
          },
        ],
      },
    },
    {
      heading: "Field Execution: Van Sales, Outlets & Beats, and Representative Tracking",
      slug: "field-execution-van-sales-outlets-beats-and-field-team",
      content: {
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Winning at the retail shelf requires disciplined territory coverage and frictionless on-the-spot billing. FMCG Distributor ERP structures retail networks cleanly through its Outlets & Beats module, organizing kirana stores, supermarkets, and wholesale counters by designated sales beats and territories.",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Van Sales & Spot Billing: " },
                      {
                        type: "text",
                        text: "Equip mobile sales teams to load stock onto delivery vans, track direct-to-outlet sales, and generate instant spot invoices right at the retailer's counter.",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Field Team & Reports: " },
                      {
                        type: "text",
                        text: "Monitor sales representative coverage, beat productivity, order strike rates, and actionable daily business reports from anywhere.",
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
      heading: "Warehouse-to-Retail Logistics: Purchase, Godown Stock, and Fleet Delivery",
      slug: "warehouse-to-retail-purchase-godown-and-fleet-delivery",
      content: {
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Accurate inventory visibility between inbound manufacturer shipments and outbound retail deliveries is the backbone of distribution profitability. The Purchase & Godown module tracks supplier procurement, batch-wise stock levels, and multi-godown inventory movements to prevent dead stock or sudden shortages.",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Once invoices are generated, the Delivery & Fleet module coordinates dispatch scheduling, vehicle load planning, route tracking, and proof-of-delivery handoffs—ensuring every beat receives stock on time with minimal fuel and turnaround waste.",
              },
            ],
          },
        ],
      },
    },
    {
      heading: "Protecting Margins: Trade Schemes, Claims, and Collections Accounting",
      slug: "protecting-margins-schemes-claims-and-collections",
      content: {
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "In FMCG distribution, profitability is often won or lost in promotional reconciliations and credit control. FMCG Distributor ERP automates complex trade discounts and settlement workflows:",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Schemes & Claims: " },
                      {
                        type: "text",
                        text: "Configure volume slabs, free-goods offers, and seasonal trade schemes automatically during billing, and track distributor claim processing with manufacturers without losing rightful reimbursements.",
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
                      { type: "text", marks: [{ type: "bold" }], text: "Collections & Accounts: " },
                      {
                        type: "text",
                        text: "Manage retailer credit limits, track cash/UPI/cheque payment collections, reconcile party ledgers, and close daily financial accounts with complete audit accuracy.",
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
                text: "By unifying field sales, godown operations, fleet dispatch, and financial settlements into a single dashboard, FMCG Distributor ERP empowers distributors to scale territory coverage while keeping working capital tight and transparent.",
              },
            ],
          },
        ],
      },
    },
  ],
};

async function runSeed() {
  console.log("🌱 Seeding FMCG Distributor ERP Blog...");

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

  console.log(`\n📝 Publishing: "${FMCG_ERP_BLOG.title}"...`);
  try {
    const createRes = await fetch(`${API_URL}/api/admin/blogs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(FMCG_ERP_BLOG),
    });

    if (!createRes.ok) {
      const errorText = await createRes.text();
      console.error(`❌ Failed to publish "${FMCG_ERP_BLOG.slug}" (${createRes.status}):`, errorText);
      process.exit(1);
    }

    const result = await createRes.json();
    console.log(
      `✅ Successfully published "${FMCG_ERP_BLOG.slug}"! ID:`,
      result.data?.id || result.blog?.id || "OK"
    );
  } catch (err) {
    console.error(`❌ Error publishing "${FMCG_ERP_BLOG.slug}":`, err.message);
    process.exit(1);
  }

  console.log("\n🎉 Seeding complete!");
}

runSeed();
