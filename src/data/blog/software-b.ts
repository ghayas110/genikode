import type { PostInput } from "./types";
import { P } from "./prices";

const ERP = { title: "Custom ERP software development", href: "/industries/erp-software-development" };
const POS = { title: "Custom POS software development", href: "/industries/pos-software-development" };
const INDUSTRIES = { title: "Custom software by industry", href: "/industries" };
const PRICING = { title: "Services & pricing (USD)", href: "/services" };

export const softwarePostsB: PostInput[] = [
  // ─────────────────────────────────────────────── Signs you need custom software
  {
    slug: "signs-you-need-custom-software",
    category: "software",
    metaTitle: "8 Signs Your Business Has Outgrown Spreadsheets",
    metaDescription: "Eight signs your business has outgrown spreadsheets and WhatsApp groups — and how to move to custom software in affordable phases without disrupting work.",
    h1: "8 signs your business has outgrown spreadsheets",
    keywords: ["outgrown spreadsheets", "when to get custom software", "replace excel with software", "business process software"],
    intro:
      "Spreadsheets are brilliant for starting out. But as orders, staff and locations grow, the cracks show: copies that disagree, formulas nobody understands, and hours lost to manual updates. Here are the signs it's time to move on.",
    shortAnswer: `If several people edit the same spreadsheets, data is retyped between systems, mistakes are costing money, reports take days, or the business depends on one person who 'knows the sheet', you've outgrown spreadsheets. A custom system for one core workflow typically costs ${P.swSingle}.`,
    sections: [
      {
        heading: "The eight signs",
        bullets: [
          "1. Multiple versions of the same file, and nobody knows which is right.",
          "2. The same data typed into two or three places.",
          "3. Mistakes in orders, stock or invoices that cost real money.",
          "4. Month-end reports take days of manual work.",
          "5. One person is the only one who understands the sheet.",
          "6. Customers wait while staff search for information.",
          "7. You can't see what's happening across branches in real time.",
          "8. Important work happens in WhatsApp groups with no record.",
        ],
      },
      {
        heading: "What custom software changes",
        bullets: [
          "One source of truth that everyone sees.",
          "Rules enforced by the system, not memory.",
          "Permissions so staff see only what they need.",
          "Reports generated instantly.",
          "A history of who changed what.",
        ],
      },
      {
        heading: "Move in phases",
        paragraphs: [
          "Pick the single most painful workflow — often orders, stock or bookings — and replace that first. Staff learn one new tool, the business sees results quickly, and the next phase builds on it.",
        ],
      },
      {
        heading: "Then AI becomes useful",
        paragraphs: [
          "AI can't fix scattered data. Once your data lives in one clean system, AI can summarise reports, send smart reminders and answer staff questions — real time savings on solid foundations.",
        ],
      },
      {
        heading: "How Genikode helps",
        paragraphs: [
          "We sit with your team, map how work really flows, and build the first module around it. You'll get an honest view of what you need now and what can wait, and a fixed quote for phase one.",
        ],
      },
    ],
    faqs: [
      { question: "Is custom software only for big companies?", answer: `No. Many small businesses start with a single module from ${P.swFrom}.` },
      { question: "Will my staff accept a new system?", answer: "Adoption is much higher when staff help design the screens and get training at launch." },
      { question: "Can we keep using Excel for some things?", answer: "Yes. Systems can export to Excel for analysis while the system remains the source of truth." },
    ],
    related: [INDUSTRIES, PRICING],
  },

  // ─────────────────────────────────────────────── ERP implementation
  {
    slug: "erp-implementation-steps",
    updated: "2026-12-12",
    category: "software",
    metaTitle: "How to Implement an ERP Without Disrupting Your Business",
    metaDescription: "A step-by-step ERP implementation plan for small and mid-sized businesses: process mapping, phasing, data migration, training, parallel running and go-live.",
    h1: "How to implement an ERP without disrupting your business",
    keywords: ["erp implementation steps", "erp implementation plan", "erp rollout", "erp data migration"],
    intro:
      "Most ERP failures aren't technical. They come from trying to change everything at once, migrating messy data, and launching without the people who'll use the system every day. A phased approach avoids almost all of it.",
    shortAnswer: "Implement an ERP in phases: map your current processes, choose the first module, clean and migrate the data, train key users, run the new system alongside the old one briefly, then go live and add the next module. Each phase should deliver value on its own.",
    sections: [
      {
        heading: "1. Map how work really happens",
        paragraphs: ["Document every step, handover and approval — including the workarounds. The real process is often different from the official one."],
      },
      {
        heading: "2. Pick the first module",
        paragraphs: ["Choose the workflow with the most pain and the clearest win, often inventory or orders. Avoid starting with everything."],
      },
      {
        heading: "3. Clean your data",
        paragraphs: ["Remove duplicates, standardise product codes and fix customer records before migration. Bad data in a new system is still bad data."],
      },
      {
        heading: "4. Involve key users early",
        paragraphs: ["Pick one or two people from each department to review designs and test builds. They become the champions who help everyone else."],
      },
      {
        heading: "5. Train, then run in parallel",
        paragraphs: ["Train staff on real scenarios. For critical workflows, run the old and new process side by side for a short period to build confidence."],
      },
      {
        heading: "6. Go live and support",
        paragraphs: ["Launch at a quieter time, with support on hand for the first weeks. Collect feedback and fix friction quickly."],
      },
      {
        heading: "7. Add the next module",
        paragraphs: [
          `Repeat for the next workflow. Genikode delivers ERPs this way — single modules from ${P.swSingle}, growing to full multi-module systems (${P.swErp}) at your pace.`,
        ],
      },
    ],
    faqs: [
      { question: "How long does ERP implementation take?", answer: `A single module usually takes ${P.swSingleTime}; a full ERP rollout ${P.swErpTime}, phased.` },
      { question: "What's the biggest ERP risk?", answer: "Launching everything at once without user involvement or clean data." },
      { question: "Should we stop operations to switch?", answer: "No. Phased rollouts and short parallel runs keep the business running." },
    ],
    related: [ERP, PRICING],
  },

  // ─────────────────────────────────────────────── CRM cost
  {
    slug: "crm-development-cost",
    category: "software",
    updated: "2026-12-12",
    metaTitle: "How Much Does a Custom CRM Cost to Build? (2027)",
    metaDescription: `Custom CRM development cost in 2027: lead tracking, pipelines, automation and integrations — when to build vs buy, and prices from ${P.swSingle}.`,
    h1: "How much does it cost to build a custom CRM?",
    keywords: ["how much does it cost to build a crm system", "custom crm development cost", "build a crm", "crm software price", "custom crm vs hubspot"],
    intro:
      "A CRM tracks your leads, customers and deals so nothing falls through the cracks. Popular CRMs work well for standard sales teams. Businesses with unusual sales processes, field teams or tight links to operations often get more value from a CRM built around them.",
    shortAnswer: `A custom CRM with contacts, a sales pipeline, tasks and basic reporting typically costs ${P.swSingle}. A CRM connected to quoting, operations, invoicing or a customer portal moves toward ${P.swErp}. Popular SaaS CRMs are cheaper to start but charge per user every month.`,
    sections: [
      {
        heading: "Core CRM features",
        bullets: [
          "Contacts and companies with full history.",
          "Lead capture from your website and ads.",
          "Pipeline stages tailored to how you sell.",
          "Tasks, reminders and follow-ups.",
          "Email and WhatsApp logging.",
          "Sales reports by person, source and stage.",
        ],
      },
      {
        heading: "Build vs buy",
        table: {
          head: ["", "SaaS CRM", "Custom CRM"],
          rows: [
            ["Upfront", "Low", P.swSingle],
            ["Monthly", "Per user", "Hosting only"],
            ["Fit", "Standard sales process", "Your exact process"],
            ["Links to operations", "Via integrations", "Built in"],
          ],
        },
      },
      {
        heading: "When does a custom CRM cost less than licences?",
        paragraphs: [
          "Multiply users by the monthly fee by 36 to get the three-year licence cost. Ten users at $90 per month is $32,400 over three years. Three users at $25 per month is $2,700. The first team has a reason to consider a custom build. The second does not.",
          "Setup costs come on top of licences. See [CRM implementation cost](/blog/crm-implementation-cost), or compare with [building a CRM in-house](/blog/build-crm-in-house-cost).",
        ],
      },
      {
        heading: "When custom makes sense",
        bullets: [
          "Your sales process includes site visits, custom quotes or approvals.",
          "Sales needs to see live stock, bookings or production status.",
          "Per-user fees are growing faster than the value.",
          "You want the CRM inside a wider custom system.",
        ],
      },
      {
        heading: "Add automation and AI carefully",
        paragraphs: [
          "Automated follow-ups, lead scoring and AI-drafted replies can save hours — once the basic data is clean and consistently entered. Start with the fundamentals.",
        ],
      },
      {
        heading: "CRMs by Genikode",
        paragraphs: [
          "We build CRMs around your real pipeline and connect them to your website forms and operations. If a standard CRM fits you better, we'll say so and help you set it up instead.",
        ],
      },
    ],
    faqs: [
      { question: "Can a custom CRM import from my current one?", answer: "Usually yes, via exports from your current CRM or spreadsheets." },
      { question: "Can it work on mobile?", answer: "Yes, as a responsive web app or a mobile app for field sales." },
      { question: "How long does a CRM take to build?", answer: `Typically ${P.swSingleTime} for a focused first version.` },
    ],
    related: [INDUSTRIES, PRICING],
  },

  // ─────────────────────────────────────────────── Restaurant management
  {
    slug: "restaurant-management-system",
    updated: "2026-12-12",
    category: "software",
    metaTitle: "Restaurant Management System: Features & Cost (2027)",
    metaDescription: `What a restaurant management system includes — POS, kitchen display, tables, inventory, staff and reports — and what a custom system costs (from ${P.swSingle}).`,
    h1: "What does a restaurant management system include, and what does it cost?",
    keywords: ["restaurant management system", "restaurant software cost", "kitchen display system", "restaurant pos and inventory"],
    intro:
      "Restaurants run on speed. Orders have to reach the kitchen instantly, tables have to turn, and food cost has to be controlled. A restaurant management system connects front-of-house, kitchen, stock and reporting so the whole operation runs from one place.",
    shortAnswer: `A restaurant management system typically includes POS, table and order management, a kitchen display, inventory and recipe costing, staff management and reports. A custom system for one restaurant usually costs ${P.swSingle}; multi-branch systems with central kitchens or delivery integration cost ${P.swErp}.`,
    sections: [
      {
        heading: "Core modules",
        bullets: [
          "POS for dine-in, takeaway and delivery.",
          "Table layout and order status.",
          "Kitchen display that replaces paper tickets.",
          "Menu management with modifiers.",
          "Inventory and recipe costing.",
          "Staff shifts and permissions.",
          "Daily sales and food-cost reports.",
        ],
      },
      {
        heading: "Built for real conditions",
        bullets: [
          "Offline mode for unreliable Wi-Fi during peak service.",
          "Tablets for waitstaff, synced in real time with the kitchen.",
          "Simple screens new staff can learn in a shift.",
        ],
      },
      {
        heading: "Multi-branch and delivery",
        paragraphs: [
          "Chains need central menus and pricing, stock transfers from a central kitchen, and consolidated reports. Delivery integration pulls online orders straight into the kitchen queue.",
        ],
      },
      {
        heading: "Costs",
        table: {
          head: ["Scope", "Price guide"],
          rows: [
            ["Single restaurant: POS + kitchen + reports", P.swSingle],
            ["Multi-branch with inventory and central kitchen", P.swErp],
            ["Customer ordering app", `${P.appMvp} – ${P.appBusiness}`],
          ],
        },
      },
      {
        heading: "Restaurant systems by Genikode",
        paragraphs: [
          "We build restaurant systems with offline-first tablets, kitchen displays and back-office dashboards on a Node.js and PostgreSQL backend. Rollout starts with one branch so staff can shape it before it scales.",
        ],
      },
    ],
    faqs: [
      { question: "Can it work without internet?", answer: "Yes. Orders continue offline and sync when the connection returns." },
      { question: "Can it track food cost?", answer: "Yes. Recipes linked to inventory show the cost of every dish and actual usage." },
      { question: "Can delivery orders go straight to the kitchen?", answer: "Yes, where delivery platforms provide integrations or through your own ordering app." },
    ],
    related: [POS, PRICING],
  },

  // ─────────────────────────────────────────────── Custom software cost
  {
    slug: "custom-software-development-cost",
    updated: "2026-12-12",
    category: "software",
    metaTitle: "How Much Does Custom Software Development Cost? (2027)",
    metaDescription: `Custom software development cost in 2027: prices by project type, hourly rates, what drives cost, and how to budget — from ${P.swSingle} for a single business system.`,
    h1: "How much does custom software development cost?",
    keywords: ["custom software development cost", "cost of custom software", "business software development price", "bespoke software cost"],
    intro:
      "Custom software covers everything from a small internal tool to a full ERP. The range is wide, but the logic behind every quote is the same: how many workflows, how many user types, how many integrations — multiplied by an hourly rate.",
    shortAnswer: `With an offshore studio like Genikode, a custom system for one workflow typically costs ${P.swSingle}, a multi-module business platform ${P.swErp}, and custom web applications ${P.webApp}. The same scope from US or UK agencies usually costs several times more. Hourly work is ${P.hourly}.`,
    sections: [
      {
        heading: "Prices by project type",
        table: {
          head: ["Project", "Price guide", "Timeline"],
          rows: [
            ["Internal tool or single workflow", P.swSingle, P.swSingleTime],
            ["Multi-module ERP or platform", P.swErp, P.swErpTime],
            ["Customer-facing web application", P.webApp, P.webAppTime],
            ["Mobile app (iOS + Android)", `${P.appMvp} – ${P.appBusiness}`, `${P.appMvpTime} – ${P.appBusinessTime}`],
          ],
        },
      },
      {
        heading: "What drives the cost",
        bullets: [
          "Number of workflows and screens.",
          "Number of user roles and permissions.",
          "Integrations with existing systems.",
          "Data migration.",
          "Reporting complexity.",
          "Security and compliance requirements.",
        ],
      },
      {
        heading: "Fixed price, hourly or dedicated developer?",
        table: {
          head: ["Model", "Best for"],
          rows: [
            ["Fixed price", "Defined scope; you want a known total"],
            ["Hourly", `Small changes and unclear scope (${P.hourly})`],
            ["Dedicated developer", `Ongoing development (${P.dedicated})`],
          ],
        },
      },
      {
        heading: "How to keep costs down",
        bullets: [
          "Phase the project; start with the workflow that pays back fastest.",
          "Reuse proven components instead of building everything from scratch.",
          "Involve real users early so you don't build the wrong thing.",
          "Own your code so you're never locked to one vendor.",
        ],
      },
      {
        heading: "Working with Genikode",
        paragraphs: [
          "You get a free scoping call, a fixed USD quote with milestones, and payment only for working software you've seen. Code, data and hosting are yours from day one.",
        ],
      },
    ],
    faqs: [
      { question: "Why is custom software more expensive than SaaS?", answer: "You pay upfront for software built only for you, instead of renting shared software monthly. Over several years, custom can cost less." },
      { question: "Can I get a fixed price?", answer: "Yes, for a defined scope. Genikode provides fixed USD quotes after a free consultation." },
      { question: "How do I avoid budget overruns?", answer: "Agree a written scope, phase the work, and use a change process for new requests." },
    ],
    related: [INDUSTRIES, ERP, PRICING],
  },

  // ─────────────────────────────────────────────── AI automation
  {
    slug: "business-automation-with-ai",
    updated: "2026-12-12",
    category: "software",
    metaTitle: "How Small Businesses Can Use AI to Automate Work (2027)",
    metaDescription: "Practical ways small businesses can use AI and automation in 2027 — reports, reminders, document reading, support and data entry — and what has to be in place first.",
    h1: "How can a small business use AI to automate work?",
    keywords: ["ai automation for small business", "business process automation ai", "ai for business operations", "automate data entry with ai"],
    intro:
      "AI is most useful in ordinary places: reading invoices, drafting replies, summarising the day's sales, reminding customers. The businesses getting real value from it aren't building robots — they're removing repetitive tasks one at a time.",
    shortAnswer: "Small businesses can use AI to read documents and enter data, draft customer replies, answer common questions, summarise reports, classify requests and send smart reminders. It works best on top of a clean system holding your data, with a person checking anything important.",
    sections: [
      {
        heading: "Practical automations",
        table: {
          head: ["Task", "What AI does", "Time saved"],
          rows: [
            ["Invoice and form entry", "Reads PDFs and fills in records", "High"],
            ["Customer questions", "Answers from your own FAQs and policies", "Medium to high"],
            ["Daily reports", "Summarises sales, stock and issues in plain language", "Medium"],
            ["Email triage", "Sorts and drafts replies for review", "Medium"],
            ["Follow-ups", "Sends reminders based on rules and history", "Medium"],
          ],
        },
      },
      {
        heading: "What needs to be in place first",
        bullets: [
          "Your data in one system, not scattered spreadsheets.",
          "Clear rules for what the AI may and may not do.",
          "A human review step for anything financial or customer-critical.",
          "Logging so you can see what the AI did.",
        ],
      },
      {
        heading: "Where to start",
        paragraphs: [
          "List tasks your team repeats every day. Pick one that's high-volume and low-risk — like extracting data from supplier invoices — automate it, measure the time saved, then move to the next.",
        ],
      },
      {
        heading: "Mistakes to avoid",
        bullets: [
          "Letting AI send customer messages with no review at the start.",
          "Feeding it sensitive data without checking the provider's terms.",
          "Automating a broken process instead of fixing it first.",
        ],
      },
      {
        heading: "AI and automation with Genikode",
        paragraphs: [
          `We build the system first where it's needed — ERP, CRM or booking — then add AI features that save real hours, with human checks built in. Custom systems start from ${P.swFrom}.`,
        ],
      },
    ],
    faqs: [
      { question: "Is AI automation expensive?", answer: "Focused automations are often affordable; costs depend on complexity and usage volume." },
      { question: "Will AI make mistakes?", answer: "Yes, sometimes. That's why important outputs should be reviewed and AI should work from your verified data." },
      { question: "Do I need a data scientist?", answer: "No. Most business automations use existing AI models connected to your systems." },
    ],
    related: [INDUSTRIES, PRICING],
  },
];
