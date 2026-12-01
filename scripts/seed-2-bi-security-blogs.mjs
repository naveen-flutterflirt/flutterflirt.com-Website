/**
 * Seed script to publish 2 new enterprise technology blogs:
 * 1. Real-Time Executive KPI Intelligence with Power BI & Microsoft Fabric
 * 2. Zero-Trust Security & Compliance in Cloud ERP (Dynamics 365 & Azure)
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.flutterflirt.com";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@flutterflirt.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "memyselfherog@123";

const NEW_TWO_BLOGS = [
  // 1. Power BI & Microsoft Fabric Executive Analytics
  {
    title: "Real-Time Executive KPI Intelligence: Turning Raw ERP Data into Instant Decisions with Power BI & Microsoft Fabric",
    slug: "real-time-executive-kpi-intelligence-power-bi-microsoft-fabric",
    excerpt: "How modern enterprises replace stale Friday-afternoon spreadsheets with live Microsoft Fabric lakehouses and Power BI semantic models wired directly into Dynamics 365.",
    cover_image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80",
    category: "BI & Analytics",
    author: "FlutterFlirt BI & Data Engineering Practice",
    featured: false,
    status: "published",
    sections: [
      {
        heading: "Why Weekly Static Reports Fail Modern Operations",
        slug: "why-weekly-static-reports-fail",
        content: {
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "In fast-moving distribution, manufacturing, and retail enterprises, waiting until Monday morning to review last week's margin erosion or warehouse stockouts means reacting after revenue has already been lost. Manual CSV exports from ERP, CRM, and e-commerce platforms create conflicting numbers across finance and operations.",
                },
              ],
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "FlutterFlirt eliminates reporting lag by engineering unified analytical layers with Microsoft Fabric and Power BI—giving leadership a single, governed source of truth updated continuously throughout the day.",
                },
              ],
            },
          ],
        },
      },
      {
        heading: "Direct Lake Architecture: Zero-Copy Analytics Over Dynamics 365",
        slug: "direct-lake-architecture-over-dynamics-365",
        content: {
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Using Azure Synapse Link and Microsoft Fabric OneLake, transactional tables from Dynamics 365 Finance & Operations, Business Central, and Dataverse flow into Delta Parquet tables without straining production ERP databases.",
                },
              ],
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Power BI Direct Lake mode queries these Delta tables at in-memory speed without scheduled dataset import bottlenecks. Executives can slice gross margin by SKU, regional branch cash flow, and supplier OTIF (On-Time In-Full) metrics in sub-second response times.",
                },
              ],
            },
          ],
        },
      },
      {
        heading: "Row-Level Security and Self-Service Executive Scorecards",
        slug: "row-level-security-executive-scorecards",
        content: {
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Every Power BI semantic model built by FlutterFlirt enforces strict Row-Level Security (RLS) tied to Microsoft Entra ID. Regional branch managers automatically see only their territory's P&L and inventory turns, while C-suite leaders view consolidated multi-entity performance.",
                },
              ],
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Combined with automated Power Automate anomaly alerts in Microsoft Teams, critical KPIs proactively notify decision-makers the moment thresholds are breached.",
                },
              ],
            },
          ],
        },
      },
    ],
  },

  // 2. Zero-Trust Security & Compliance in Cloud ERP
  {
    title: "Zero-Trust Security & Compliance in Cloud ERP: Protecting Dynamics 365 & Azure Workloads at Enterprise Scale",
    slug: "zero-trust-security-compliance-cloud-erp-dynamics-365-azure",
    excerpt: "A practical security blueprint covering Microsoft Entra ID Conditional Access, private Azure endpoints, Segregation of Duties (SoD), and continuous audit logging for modern ERP.",
    cover_image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&auto=format&fit=crop&q=80",
    category: "Azure & Security",
    author: "FlutterFlirt Cloud & Security Practice",
    featured: false,
    status: "published",
    sections: [
      {
        heading: "Why Perimeter Security Is No Longer Enough for ERP",
        slug: "why-perimeter-security-is-not-enough",
        content: {
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Enterprise ERP systems house an organization's most sensitive assets—financial ledgers, payroll, vendor bank details, and proprietary pricing contracts. As hybrid workforces, external distributor portals, and API integrations expand, relying solely on corporate VPNs leaves dangerous lateral-movement gaps.",
                },
              ],
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "FlutterFlirt embeds Zero-Trust principles across every Dynamics 365 and Azure deployment: never trust, always verify every user, device, and microservice call.",
                },
              ],
            },
          ],
        },
      },
      {
        heading: "Identity Governance, Conditional Access, and Segregation of Duties",
        slug: "identity-governance-and-segregation-of-duties",
        content: {
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Security starts with identity. We enforce phishing-resistant MFA and Microsoft Entra ID Conditional Access policies that evaluate device compliance, impossible-travel risk signals, and session lifetimes before granting access to ERP workspaces.",
                },
              ],
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Inside Dynamics 365, our functional security architects configure granular Segregation of Duties (SoD) rules—ensuring no single account can both create a vendor record and approve bank disbursements, keeping enterprises audit-ready for SOC 2, ISO 27001, and statutory financial audits.",
                },
              ],
            },
          ],
        },
      },
      {
        heading: "Private Link Networking, Key Vault Secrets, and Sentinel Monitoring",
        slug: "private-link-key-vault-and-sentinel",
        content: {
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "For custom API integrations, Azure Data Factory pipelines, and Next.js portals, FlutterFlirt eliminates public database endpoints using Azure Private Link and Virtual Network service isolation. All OAuth tokens, certificates, and connection strings reside in Azure Key Vault with automated rotation.",
                },
              ],
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Telemetry from Dynamics 365 audit logs, Entra ID sign-ins, and Azure API Management streams directly into Microsoft Sentinel for real-time threat detection and automated incident response.",
                },
              ],
            },
          ],
        },
      },
    ],
  },
];

async function runSeed() {
  console.log("🌱 Seeding 2 New Curated Blogs (Power BI Fabric & Zero-Trust ERP Security)...");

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

  for (const blogData of NEW_TWO_BLOGS) {
    console.log(`\n📝 Publishing: "${blogData.title}"...`);
    try {
      const createRes = await fetch(`${API_URL}/api/admin/blogs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(blogData),
      });

      if (!createRes.ok) {
        const errorText = await createRes.text();
        console.error(`❌ Failed to publish "${blogData.slug}" (${createRes.status}):`, errorText);
      } else {
        const result = await createRes.json();
        console.log(`✅ Successfully published "${blogData.slug}"! ID:`, result.data?.id || result.blog?.id || "OK");
      }
    } catch (err) {
      console.error(`❌ Error publishing "${blogData.slug}":`, err.message);
    }
  }

  console.log("\n🎉 Seeding complete!");
}

runSeed();
