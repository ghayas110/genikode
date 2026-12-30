import type { AnswerPageData } from "@/components/AnswerPage";
import { formatTierPrice, getPricing, HOURLY_RATE_RANGE } from "@/data/pricing";

// Industry landing pages (/industries/[slug]) and the hire-developers page.
// Each is built around real Genikode case studies, so the proof is specific.

const custom = getPricing("custom-software")!;
const CUSTOM_START = `$${custom.tiers[0].min.toLocaleString("en-US")}`;
const web = getPricing("website-development")!;
const STORE_START = `$${web.tiers[1].min.toLocaleString("en-US")}`;
// Pricing timelines are written "3–6 weeks"; visible copy uses "3 to 6 weeks".
const weeks = (t?: string) => (t ?? "").replace(/\s*–\s*/g, " to ");
const INDUSTRIES = { name: "Industries", href: "/industries" };

const sharedTrust = [
  {
    title: "Built around your workflow",
    desc: "I map how your team actually works before designing anything, so the system fits your process instead of forcing a new one.",
  },
  {
    title: "Fixed quotes, clear milestones",
    desc: "You get a fixed USD quote after a free consultation, and pay by milestone for working software.",
  },
  {
    title: "You own everything",
    desc: "Your code, data, hosting and accounts are in your name from day one, with a full handover at the end.",
  },
];

const sharedProcess = (thing: string) => [
  { title: "Discovery", desc: `I map your current process, users and pain points, and we agree what the ${thing} must do first.` },
  { title: "Design", desc: "Wireframes and clickable designs, reviewed with the people who will use the system every day." },
  { title: "Build in milestones", desc: "Working software every few weeks, with demos so you see progress and can adjust early." },
  { title: "Launch & training", desc: "Data migration, staff training, and support while your team settles in." },
];

export const industryPages: AnswerPageData[] = [
  // ───────────────────────────────────────── Event venues / banquet halls
  {
    slug: "industries/event-venue-software",
    guides: {
      heading: "Questions buyers ask before they start",
      items: [
        { title: "What should event venue booking software do?", desc: "The features that stop double bookings and lost enquiries.", href: "/blog/event-venue-booking-software" },
        { title: "How much does a booking app cost?", desc: "Price ranges for booking apps and back offices.", href: "/blog/booking-app-cost" },
      ],
    },
    parent: INDUSTRIES,
    serviceType: "Event Venue Management Software",
    metaTitle: "Banquet Hall & Event Venue Management Software",
    metaDescription:
      "Custom booking and management software for banquet halls, ballrooms, caterers and event venues. Availability, packages, menus and payments in one system.",
    h1: "Need custom software to manage bookings for your banquet hall or event venue?",
    intro:
      "I build booking and management systems for banquet halls, ballrooms, caterers and event venues, so dates, packages, menus, payments and follow-ups live in one place instead of phone notes and chat threads.",
    definition: {
      heading: "What is event venue management software?",
      lead: "Event venue management software handles a venue's bookings end to end: checking date availability, quoting packages, taking payments and coordinating the event with staff and kitchen.",
      body: [
        "Off-the-shelf tools work for simple cases, but venues with multiple halls, in-house catering or custom packages often outgrow them. A custom system models your venue exactly: your halls, your packages, your pricing rules and your approval steps.",
        "Typical modules include an online enquiry and availability page, a booking calendar across halls, package and menu builders, quotations and invoices, payment tracking, staff assignment and reports.",
      ],
    },
    process: { heading: "How we build your venue system", steps: sharedProcess("system") },
    cost: {
      heading: "How much does venue management software cost?",
      lead: "A booking-focused system for a single venue sits at the lower end; multi-hall venues with catering, inventory and accounting integrations cost more.",
      startingPrice: CUSTOM_START,
      factors: [
        "Number of halls, spaces and package types",
        "Catering, menu and kitchen coordination",
        "Online enquiry / booking on your website",
        "Payments, invoices and accounting integration",
        "Staff roles, permissions and reports",
      ],
    },
    pricingId: "custom-software",
    showcase: {
      heading: "Venue and catering work you can see",
      items: [
        {
          name: "Skylight Ballroom & Catering",
          kind: "Wedding venue and in-house caterer",
          image: "/images/work/skylight-ballroom.jpg",
          href: "https://www.skylightballroom.com",
          caseStudy: "/work/skyline-ballroom",
          built: [
            "Public site with the ballroom, services and a booking request",
            "A staff portal behind the site",
            "Each event keeps its hall, date, package, guest count and menu together",
          ],
        },
        {
          name: "Abdul Razzak Catering",
          kind: "Wedding and event caterer",
          image: "/images/work/abdul-razzak-catering.jpg",
          href: "https://abdulrazzakcatering.com",
          built: [
            "Menu shown by dish, priced per head",
            "A quotation request for each function",
            "Staff login for the team",
          ],
        },
        {
          name: "Sarah Palace",
          kind: "Banquet hall with halls, lawns and gardens",
          image: "/images/work/sarah-palace.jpg",
          caseStudy: "/work/sarah-palace",
          built: [
            "Halls, lawns and packages presented online",
            "Date availability and package requests",
            "One dashboard for every booking",
          ],
        },
      ],
    },
    trust: { heading: "Why venues choose Genikode", points: sharedTrust },
    faqs: [
      { question: "Can customers check availability and enquire online?", answer: "Yes. We can add an availability and enquiry flow to your website that feeds straight into the booking system." },
      { question: "Can it handle multiple halls and catering?", answer: "Yes. Each event can carry the hall, date, package, guest count and catering menu as one record, visible to sales and kitchen teams." },
      { question: "How long does it take to build?", answer: `A single-module booking system typically takes ${weeks(custom.tiers[0].timeline)}; a multi-module platform takes ${weeks(custom.tiers[1].timeline)}.` },
      { question: "Can you migrate our existing bookings?", answer: "Yes. We import existing bookings and customer records from spreadsheets or your current tool as part of launch." },
    ],
  },

  // ─────────────────────────────────────────────────────────── ERP
  {
    slug: "industries/erp-software-development",
    guides: {
      heading: "Questions buyers ask before they start",
      items: [
        { title: "How much does ERP software cost?", desc: "Licensed ERP per user compared with a custom build.", href: "/blog/erp-development-cost" },
        { title: "Custom ERP or off the shelf?", desc: "When a standard ERP fits, and when it costs you more.", href: "/blog/custom-erp-vs-off-the-shelf" },
        { title: "How much does CRM implementation cost?", desc: "Licences, setup, data migration and training.", href: "/blog/crm-implementation-cost" },
        { title: "What does it cost to build a CRM or dashboard internally?", desc: "Staff time and hidden costs compared with hiring a studio.", href: "/blog/build-crm-in-house-cost" },
        { title: "Need a discovery session before development?", desc: "What a good discovery phase includes and costs.", href: "/blog/discovery-session-before-development" },
      ],
    },
    parent: INDUSTRIES,
    serviceType: "Custom ERP Software Development",
    metaTitle: "Custom ERP Software Development for Manufacturers",
    metaDescription:
      "Custom ERP software for manufacturers and distributors: production, inventory, procurement, orders and reporting in one system built around your workflow.",
    h1: "Looking for custom ERP software built around how your business actually runs?",
    intro:
      "I design and build custom ERP systems for manufacturers, distributors and growing businesses. Production, inventory, procurement, orders and reporting are connected, so your team stops retyping data between spreadsheets.",
    definition: {
      heading: "What is custom ERP software?",
      lead: "ERP (enterprise resource planning) software connects a company's core operations, such as production, inventory, purchasing, sales and finance, in one system with a single source of truth.",
      body: [
        "Large ERP suites are powerful but expensive to license and customise, and many smaller manufacturers only use a fraction of them. A custom ERP includes exactly the modules you need, mirrors your production stages, and grows with you one module at a time.",
        "I usually start with the module causing the most pain, often inventory or production tracking, then add procurement, orders, reporting and accounting integration in phases.",
      ],
    },
    process: { heading: "How I build your ERP", steps: sharedProcess("ERP") },
    cost: {
      heading: "How much does custom ERP software cost?",
      lead: "Cost depends mainly on the number of modules and integrations. Building in phases lets you start with the highest-value module and spread the investment.",
      startingPrice: CUSTOM_START,
      factors: [
        "Number of modules (production, inventory, procurement, sales, HR…)",
        "Production stages and business rules",
        "Integrations with accounting and existing tools",
        "Data migration from spreadsheets or legacy systems",
        "Users, roles and reporting needs",
      ],
    },
    pricingId: "custom-software",
    related: {
      heading: "Business systems I've built",
      items: [
        { title: "CartonXpert: factory website and ERP", desc: "Quote requests become work orders, with staff payroll, receivables, supplier bills and petty cash in the same system.", href: "/work/cartonxpert" },
        { title: "Makkah Food Factory: sales and accounts", desc: "Quotations, invoices, double-entry ledgers and petty cash, with different access for owners, managers and accountants.", href: "/work/makkah-food-factory" },
      ],
    },
    trust: { heading: "Why manufacturers choose Genikode", points: sharedTrust },
    faqs: [
      { question: "Is custom ERP better than an off-the-shelf ERP?", answer: "It depends. Off-the-shelf ERP suits standard processes; custom ERP suits businesses with specific production stages or that only need some modules, without per-user licence fees." },
      { question: "Can we build the ERP in phases?", answer: "Yes, and I recommend it. Start with the module that solves your biggest problem, then add more once it's in use." },
      { question: "Can it integrate with our accounting software?", answer: "Yes. I connect it to accounting and other existing tools through their APIs or data exports." },
      { question: "Who owns the system?", answer: "You do. The code, data and hosting are in your name, with documentation and a full handover." },
    ],
  },

  // ─────────────────────────────────────────────────── Healthcare / clinics
  {
    slug: "industries/healthcare-software-development",
    guides: {
      heading: "Questions buyers ask before they start",
      items: [
        { title: "How much does clinic management software cost?", desc: "Subscription clinic software compared with a custom system.", href: "/blog/clinic-management-software-cost" },
        { title: "What is a software discovery phase?", desc: "How an idea becomes a scope that can be priced.", href: "/blog/software-discovery-phase" },
      ],
    },
    parent: INDUSTRIES,
    serviceType: "Healthcare Software Development",
    metaTitle: "Clinic Management & Healthcare Software",
    metaDescription:
      "Custom clinic management systems and healthcare apps: appointments, patient records, billing, prescriptions and telemedicine, built around your practice.",
    h1: "Need a clinic management system or healthcare app built for your practice?",
    intro:
      "I build clinic management systems and healthcare apps that move appointments, patient records, billing, prescriptions and follow-ups off paper. Screens are designed with doctors and front-desk staff, so they are easy to use from day one.",
    definition: {
      heading: "What is clinic management software?",
      lead: "Clinic management software brings a practice's day-to-day operations, such as appointments, patient records, billing and prescriptions, into one secure system, replacing paper files and disconnected tools.",
      body: [
        "Beyond the clinic itself, many practices now add patient-facing features: online booking, reminders, telemedicine video consultations and secure sharing of reports.",
        "Health data is sensitive. I design with access controls, audit trails and encryption, and if you need to meet a specific regulation (such as HIPAA, GDPR or a local health-data law), I scope those requirements with you in writing before building.",
      ],
    },
    process: { heading: "How I build healthcare software", steps: sharedProcess("system") },
    cost: {
      heading: "How much does clinic management software cost?",
      lead: "A single-clinic appointment and records system sits at the lower end; multi-branch platforms with telemedicine and integrations cost more.",
      startingPrice: CUSTOM_START,
      factors: [
        "Modules: appointments, records, billing, prescriptions, pharmacy, lab",
        "Patient-facing apps and online booking",
        "Telemedicine video and file sharing",
        "Compliance and security requirements",
        "Integrations with labs, insurers or existing systems",
      ],
    },
    pricingId: "custom-software",
    related: {
      heading: "Healthcare work I've built",
      items: [
        { title: "Welab Health: healthcare logistics platform", desc: "Patient booking app, health professional app, automated scheduling and routing, and admin portals.", href: "/work/welab" },
        { title: "Dr Murtaza Kazmi: doctor website", desc: "A website for a family medicine specialist in Karachi.", href: "https://murtuzakazmi.vercel.app" },
        { title: "Royal Dental and Aesthetic Clinic", desc: "A website for a dental and aesthetic clinic.", href: "https://royaldentalandaestheticclinic.vercel.app" },
      ],
    },
    trust: { heading: "Why practices choose Genikode", points: sharedTrust },
    faqs: [
      { question: "Is patient data secure?", answer: "I build with role-based access, audit logs and encryption, and host with reputable cloud providers. Specific compliance requirements are scoped with you before development starts." },
      { question: "Can patients book appointments online?", answer: "Yes. I can add online booking, reminders and a patient app or portal." },
      { question: "Can you add telemedicine?", answer: "Yes. Video consultations usually come as their own phase once appointments and records are running. For a related example of patient-facing healthcare software, see Welab Health: patients book lab tests and home visits in an app, and the platform schedules and routes the health professionals." },
      { question: "Can it work for multiple branches?", answer: "Yes. Multi-branch setups with shared patient records and branch-level reporting are supported." },
    ],
  },

  // ─────────────────────────────────────────────────────────────── POS
  {
    slug: "industries/pos-software-development",
    guides: {
      heading: "Questions buyers ask before they start",
      items: [
        { title: "How much does a POS system cost?", desc: "Monthly plans, hardware, card fees and custom POS prices.", href: "/blog/pos-system-cost" },
        { title: "What is the total cost of owning a POS system?", desc: "Three years of costs, enterprise rollouts and SKU automation.", href: "/blog/pos-total-cost-of-ownership" },
        { title: "How much does inventory management software cost?", desc: "Stock systems for shops, warehouses and branches.", href: "/blog/inventory-management-software-cost" },
      ],
    },
    parent: INDUSTRIES,
    serviceType: "Custom POS Software Development",
    metaTitle: "Custom POS Software Development for Retail & Food",
    metaDescription:
      "Custom point-of-sale software for retail stores and restaurants: fast billing, barcode scanning, inventory and live reporting, even when offline.",
    h1: "Need a custom POS system that fits how your store or restaurant really works?",
    intro:
      "I build custom point-of-sale systems for retail stores, mini marts and restaurants: fast billing, barcode scanning, inventory, multi-branch reporting and offline mode, so you keep selling even when the internet drops.",
    definition: {
      heading: "What is custom POS software?",
      lead: "POS (point-of-sale) software handles sales at the counter, including billing, payments and receipts, and connects them to inventory and reporting.",
      body: [
        "Subscription POS products are a good start, but businesses with special pricing rules, multiple branches, custom workflows or specific hardware often need a system built around them, without per-terminal monthly fees.",
        "A custom POS can include billing and barcode scanning, inventory and stock alerts, purchase orders, customer loyalty, kitchen display for restaurants, multi-branch dashboards and integrations with accounting or tax systems.",
      ],
    },
    process: { heading: "How I build your POS", steps: sharedProcess("POS") },
    cost: {
      heading: "How much does custom POS software cost?",
      lead: "A single-store POS with inventory sits at the lower end; multi-branch systems with kitchen display, loyalty and integrations cost more.",
      startingPrice: CUSTOM_START,
      factors: [
        "Number of stores, terminals and users",
        "Inventory, purchasing and stock alerts",
        "Offline operation and data sync",
        "Hardware: barcode scanners, receipt printers, kitchen displays",
        "Integrations with accounting, tax or e-commerce",
      ],
    },
    pricingId: "custom-software",
    related: {
      heading: "Retail work I've built",
      items: [
        { title: "Elite Super Mart: grocery store", desc: "Over 2,600 products in 13 departments, with basket orders sent by WhatsApp.", href: "https://elite-super-mart.vercel.app" },
        { title: "Faaslay: clothing store", desc: "Product drops, size guides and cash on delivery for a clothing brand.", href: "https://faaslay.com" },
      ],
    },
    trust: { heading: "Why retailers choose Genikode", points: sharedTrust },
    faqs: [
      { question: "Does the POS work offline?", answer: "It can. I build it to keep billing when the connection drops and sync automatically when it returns." },
      { question: "Can it manage multiple branches?", answer: "Yes. Central stock, pricing and reporting across branches are supported." },
      { question: "Does it work with barcode scanners and receipt printers?", answer: "Yes. It works with standard POS hardware such as barcode scanners, receipt printers and cash drawers." },
      { question: "Why custom instead of a subscription POS?", answer: "Custom suits businesses with specific workflows, many terminals or integration needs, and you avoid ongoing per-terminal fees." },
    ],
  },

  // ─────────────────────────────────────────────── Online stores (e-commerce)
  // Facts below come from the live stores themselves (checked 2026-12-23).
  {
    slug: "industries/ecommerce-website-development",
    parent: INDUSTRIES,
    serviceType: "Custom Online Store Development",
    metaTitle: "Custom Online Store Development for Brands and Shops",
    metaDescription:
      "Custom online stores for clothing brands, grocers and product makers, with cash on delivery, WhatsApp orders and stock control. See three live stores.",
    h1: "Need a custom online store for your brand or shop?",
    intro:
      "I build online stores for businesses that sell real products: clothing drops, grocery baskets, made-to-order cards. Each one takes orders and payments the way your customers already buy.",
    showcase: {
      heading: "Stores I built that you can open right now",
      items: [
        {
          name: "Faaslay",
          kind: "Clothing brand selling hoodies in drops",
          image: "/images/work/faaslay.jpg",
          href: "https://faaslay.com",
          built: [
            "Collections released as drops, with sizes and sale prices",
            "Cash on delivery, Easypaisa, JazzCash and bank transfer",
            "Size guide, a 14-day exchange policy and WhatsApp help",
          ],
        },
        {
          name: "Elite Super Mart",
          kind: "Grocery store taking orders on WhatsApp",
          image: "/images/work/elite-super-mart.jpg",
          href: "https://elite-super-mart.vercel.app",
          built: [
            "Over 2,600 products across 13 departments",
            "Customers fill a basket and send the order on WhatsApp",
            "No app and no account needed to order",
          ],
        },
        {
          name: "TapEdges",
          kind: "NFC smart business card brand",
          image: "/images/work/tapedges.jpg",
          href: "https://tapedges.com",
          built: [
            "Card range with prices and an order flow",
            "A design studio where buyers plan their card",
            "Every card links to a profile its owner can update",
          ],
        },
      ],
    },
    definition: {
      heading: "What is a custom online store?",
      lead: "A custom online store is a shop website built around your products and the way your customers pay, instead of a template you bend to fit.",
      body: [
        "If you sell a handful of products with card payments, a hosted platform like Shopify may be all you need, and I will tell you so on the first call.",
        "A custom store makes sense when templates get in the way: cash on delivery and local wallets, orders that arrive on WhatsApp, catalogues with thousands of items, made-to-order products, or a brand that should not look like every other theme. You also stop paying monthly app fees for features you could own.",
      ],
    },
    process: {
      heading: "How I build your store",
      steps: [
        { title: "Plan the catalogue", desc: "We agree how products, sizes and collections are organised, and how a customer orders and pays." },
        { title: "Design the store", desc: "A design for phone first, since most shoppers buy on their phones, reviewed before any code is written." },
        { title: "Build and connect payments", desc: "Product pages, basket, checkout or WhatsApp ordering, and an admin panel where you manage products and orders." },
        { title: "Launch and hand over", desc: "Products loaded, search basics set up, and a short walkthrough so you can run the store yourself." },
      ],
    },
    cost: {
      heading: "How much does a custom online store cost?",
      lead: "A store with a few collections sits in the business website range. Large catalogues, stock control, customer accounts or custom ordering flows are priced as a web application.",
      startingPrice: STORE_START,
      factors: [
        "Number of products, sizes and variants",
        "Payment methods: cards, cash on delivery, local wallets",
        "WhatsApp or other custom ordering",
        "Stock and order management for your team",
        "Who writes the product copy and takes the photos",
      ],
      note: "You get a fixed USD quote after a free call. Hosting and payment provider fees are paid directly by you.",
    },
    pricingId: "website-development",
    related: {
      heading: "Read before you decide",
      items: [
        { title: "How much does an e-commerce website cost?", desc: "Real price ranges for stores, and what pushes the price up.", href: "/blog/ecommerce-website-cost" },
        { title: "Custom website or a template?", desc: "When a template is enough, and when it starts costing you sales.", href: "/blog/custom-website-vs-template" },
      ],
    },
    trust: { heading: "Why shops choose Genikode", points: sharedTrust },
    faqs: [
      { question: "Can customers pay cash on delivery?", answer: "Yes. Faaslay takes cash on delivery alongside Easypaisa, JazzCash and bank transfer. Card payments can be added through Stripe or a local payment gateway." },
      { question: "Can orders come in on WhatsApp?", answer: "Yes. On Elite Super Mart a customer fills a basket and sends the whole order as one WhatsApp message, so the shop confirms it in the chat it already uses." },
      { question: "Should I just use Shopify?", answer: "If you have a small catalogue and take card payments, Shopify is a good choice and costs less to start. A custom store pays off when you need local payment methods, custom ordering, a large catalogue or a design of your own." },
      { question: "Can I add products and change prices myself?", answer: "Yes. Every store comes with an admin panel for products, prices, stock and orders, and I show you how to use it at handover." },
      { question: "How long does it take?", answer: `Most stores take ${weeks(web.tiers[1].timeline)}. Stores with accounts, stock control or custom ordering take ${weeks(web.tiers[2].timeline)}.` },
    ],
  },

  // ─────────────────────────────────────── Learning platforms (LMS)
  {
    slug: "industries/lms-development",
    parent: INDUSTRIES,
    serviceType: "Custom LMS Development",
    metaTitle: "Custom LMS and Online Course Platform Development",
    metaDescription: "Custom learning platforms for tutors, academies and course creators: courses, student portals, practice tools and payments. See Papersdock, live now.",
    h1: "Need a custom learning platform for your courses or academy?",
    intro:
      "I build learning platforms for tutors and academies who have outgrown Zoom links and WhatsApp groups: course pages, a student portal, practice tools and one place to answer questions.",
    showcase: {
      heading: "A learning platform you can open right now",
      items: [
        {
          name: "Papersdock",
          kind: "A-Level Computer Science platform",
          image: "/images/work/papersdock.jpg",
          href: "https://papersdock.com",
          built: [
            "Course pages with registration for each new course",
            "A pseudocode compiler that runs Cambridge-style code in the browser",
            "Step-through trace tables for practice",
            "A student portal and a query portal for questions",
          ],
        },
      ],
    },
    definition: {
      heading: "What is a custom LMS?",
      lead: "A learning management system (LMS) is the platform where students sign in, take courses, practise and get help, and where you manage enrolments and content.",
      body: [
        "Hosted tools like Teachable, Thinkific or Moodle work well for video courses. They charge monthly or per student, look like every other course site, and cannot add tools built for your subject.",
        "A custom platform is worth it when the teaching needs something specific: a code runner for computer science, worked examples for maths, mock exams with your own marking, local payment methods, or a portal parents can check.",
      ],
    },
    process: {
      heading: "How I build your learning platform",
      steps: [
        { title: "Map your teaching", desc: "How students enrol, learn, practise and ask for help today, and what slows you down." },
        { title: "Design the student side", desc: "Clickable designs of the course pages and portal, tested with a few of your students." },
        { title: "Build in milestones", desc: "Working parts every few weeks: courses first, then practice tools, payments and the admin side." },
        { title: "Launch with a cohort", desc: "Go live with one group, fix what they find, then open it to everyone." },
      ],
    },
    cost: {
      heading: "How much does a custom LMS cost?",
      lead: "A course site with a student portal fits a single-module system. Platforms with quizzes, payments, several user roles and subject tools are a multi-module build.",
      startingPrice: CUSTOM_START,
      factors: [
        "Number of courses and user roles (students, teachers, parents)",
        "Quizzes, assignments and marking",
        "Payments, subscriptions and enrolment",
        "Video hosting and live class links",
        "Subject tools such as a code runner",
      ],
      note: "Video is usually hosted on a service like Vimeo or YouTube, so the platform stays fast and hosting stays cheap.",
    },
    pricingId: "custom-software",
    related: {
      heading: "Read before you decide",
      items: [
        { title: "How much does a web app cost?", desc: "Price ranges for portals and platforms with user accounts.", href: "/blog/web-app-development-cost" },
        { title: "All software cost questions", desc: "Websites, apps and business systems, answered in one place.", href: "/software-cost" },
      ],
    },
    trust: { heading: "Why educators choose Genikode", points: sharedTrust },
    faqs: [
      { question: "Why not use Teachable, Thinkific or Moodle?", answer: "They are a good start for video courses. A custom platform makes sense when you need tools for your subject, your own branding, local payments, or you want to stop paying per student." },
      { question: "Can students pay for courses online?", answer: "Yes. Card payments, local wallets or bank transfer with manual approval can all be built in, depending on where your students are." },
      { question: "Can it run code or other subject tools?", answer: "Yes. Papersdock has a pseudocode compiler that runs Cambridge-style code in the browser and points to the line with the problem. Tools like this are built for your subject." },
      { question: "Will it work on phones?", answer: "Yes. Everything is built for phones first. A separate mobile app can be added later if your students need one." },
      { question: "How long does it take?", answer: `A course site with a student portal takes ${weeks(custom.tiers[0].timeline)}. A full platform takes ${weeks(custom.tiers[1].timeline)}.` },
    ],
  },

  // ───────────────────────────────────────── Real estate and construction (added 2026-12-30)
  {
    slug: "industries/real-estate-website-development",
    parent: INDUSTRIES,
    serviceType: "Real Estate and Construction Websites",
    metaTitle: "Real Estate and Construction Website Development",
    metaDescription:
      "Websites and portals for builders, contractors, interior firms and property businesses: projects, services, listings and enquiries that turn visitors into calls.",
    h1: "Need a website that wins projects for your construction, interiors or property business?",
    intro:
      "I build websites for construction companies, interior designers, developers and property businesses: project galleries, services, before and after comparisons, property listings and enquiry forms that send serious buyers straight to you.",
    definition: {
      heading: "What should a construction or real estate website do?",
      lead: "A construction or real estate website should prove you can deliver, with finished projects, clear services and a fast way to ask for a quote or a viewing.",
      body: [
        "Buyers in this market judge you by your past work. The site's job is to show real projects with good photos, explain what you do in plain language, and make the next step (a site visit, a quote or a viewing) easy from every page.",
        "Property businesses often need more: listings with filters, maps and photo galleries, enquiry tracking for each property, and an admin panel where staff add and update listings without a developer.",
      ],
    },
    process: { heading: "How I build your site", steps: sharedProcess("site") },
    cost: {
      heading: "How much does a construction or real estate website cost?",
      lead: "A company website with projects and services sits at the lower end. Listing portals with search, maps and an admin panel are priced as web applications.",
      startingPrice: STORE_START,
      factors: [
        "Number of projects and photo galleries",
        "Property listings with search and filters",
        "Maps, floor plans and virtual tours",
        "Enquiry tracking and a staff admin panel",
        "Content in more than one language",
      ],
    },
    pricingId: "website-development",
    showcase: {
      heading: "Construction work I've built",
      items: [
        {
          name: "Arouse Enterprises",
          kind: "Interiors, exteriors and civil construction firm",
          image: "/images/work/arouse-enterprises.jpg",
          href: "https://arouseenterprises.com",
          built: [
            "Five disciplines presented as clear service pages",
            "Before and after comparison you can drag",
            "Project gallery and a start a project enquiry",
          ],
        },
      ],
    },
    related: {
      heading: "Related services",
      items: [
        { title: "Web development", desc: "Fast, search-friendly websites built with Next.js.", href: "/web-development" },
        { title: "Web app development", desc: "Listing portals and staff dashboards.", href: "/web-app-development" },
      ],
    },
    guides: {
      heading: "Questions buyers ask before they start",
      items: [
        { title: "How much does a website cost?", desc: "Price ranges for company websites.", href: "/blog/web-development-cost" },
        { title: "Custom website or template?", desc: "Which one wins more enquiries.", href: "/blog/custom-website-vs-template" },
        { title: "SEO friendly website checklist", desc: "What a site needs to be found.", href: "/blog/seo-friendly-website-checklist" },
      ],
    },
    trust: { heading: "Why builders and property firms choose Genikode", points: sharedTrust },
    faqs: [
      { question: "Can I add new projects myself?", answer: "Yes. I set up an admin panel or a content editor so you can add projects, photos and listings without a developer." },
      { question: "Can the site show property listings with search?", answer: "Yes. Listings can be filtered by area, type, price and size, with photo galleries, maps and an enquiry form on each property." },
      { question: "Will the site rank on Google for my area?", answer: "I build every site with fast pages, clean structure, local business details and structured data, which is the foundation for local search. Ranking also depends on reviews and content over time." },
      { question: "How long does it take?", answer: `A company website usually takes ${weeks(web.tiers[1].timeline)}. A listing portal takes ${weeks(web.tiers[2].timeline)}.` },
    ],
  },

  // ───────────────────────────────────────── Restaurants and catering (added 2026-12-30)
  {
    slug: "industries/restaurant-software-development",
    parent: INDUSTRIES,
    serviceType: "Restaurant and Catering Software",
    metaTitle: "Restaurant and Catering Software Development",
    metaDescription:
      "Custom software for restaurants and caterers: menus, online ordering, quotations, event bookings, kitchen tickets, invoices and accounts in one system.",
    h1: "Running a restaurant or catering business on calls, chats and notebooks?",
    intro:
      "I build websites and systems for restaurants, caterers and food businesses: menus priced per dish or per head, online orders, function quotations, kitchen tickets, invoices and accounts, so nothing is retyped between tools.",
    definition: {
      heading: "What is restaurant and catering software?",
      lead: "Restaurant and catering software manages the business behind the food: orders, menus, quotations, events, kitchen work, payments and accounts.",
      body: [
        "Restaurants mostly need fast ordering: a till, table and delivery orders, kitchen tickets and daily sales reports. Caterers need quotations per function, menus priced per head, event dates and staff, and payments that arrive in stages.",
        "A custom system fits the way you already price and serve, and connects your website, WhatsApp orders and accounts, instead of running five apps that do not talk to each other.",
      ],
    },
    process: { heading: "How I build your system", steps: sharedProcess("system") },
    cost: {
      heading: "How much does restaurant or catering software cost?",
      lead: "A website with a menu and an order or quotation form sits at the lower end. Full systems with ordering, kitchen, events and accounts are built in modules.",
      startingPrice: CUSTOM_START,
      factors: [
        "Online ordering, table service or catering quotations",
        "Kitchen tickets and order status",
        "Event dates, staff and equipment",
        "Payments, invoices and accounts",
        "Branches and user roles",
      ],
    },
    pricingId: "custom-software",
    showcase: {
      heading: "Food and catering work I've built",
      items: [
        {
          name: "Abdul Razzak Catering",
          kind: "Wedding and event caterer",
          image: "/images/work/abdul-razzak-catering.jpg",
          href: "https://abdulrazzakcatering.com",
          built: ["Menu shown by dish, priced per head", "A quotation request for each function", "Staff login for the team"],
        },
        {
          name: "Skylight Ballroom & Catering",
          kind: "Wedding venue and in-house caterer",
          image: "/images/work/skylight-ballroom.jpg",
          href: "https://www.skylightballroom.com",
          caseStudy: "/work/skyline-ballroom",
          built: ["Public site with a booking request", "A staff portal behind the site", "Each event keeps its hall, package and menu together"],
        },
      ],
    },
    related: {
      heading: "More food business systems",
      items: [
        { title: "Makkah Food Factory: sales and accounts", desc: "Quotations with retail and wholesale rates, invoices and double-entry books.", href: "/work/makkah-food-factory" },
        { title: "Demo project: ServeOS restaurant system", desc: "How till, tables, kitchen and online orders can share one system.", href: "/work/restaurant-management-system" },
        { title: "Point of sale software", desc: "Billing, stock and reports for counters.", href: "/industries/pos-software-development" },
      ],
    },
    guides: {
      heading: "Questions owners ask before they start",
      items: [
        { title: "What should a restaurant management system do?", desc: "The modules that save time and money.", href: "/blog/restaurant-management-system" },
        { title: "How much does a food delivery app cost?", desc: "Ordering apps and delivery tracking.", href: "/blog/food-delivery-app-cost" },
        { title: "What does a POS system really cost?", desc: "Software, hardware and card fees over time.", href: "/blog/pos-total-cost-of-ownership" },
      ],
    },
    trust: { heading: "Why food businesses choose Genikode", points: sharedTrust },
    faqs: [
      { question: "Can customers order from our website or WhatsApp?", answer: "Yes. Orders can come from a website menu or be sent to your WhatsApp, and either way they can land in one list for the kitchen and delivery team." },
      { question: "Can it price catering per head?", answer: "Yes. Menus can be priced per dish or per head, with retail and wholesale rates, and an accepted quotation becomes an invoice without retyping." },
      { question: "Does it work on a phone?", answer: "Yes. Systems run in the browser and can be installed on a phone like an app, so managers can check orders and payments anywhere." },
      { question: "How long does it take?", answer: `A focused system usually takes ${weeks(custom.tiers[0].timeline)}; a full system with several modules takes ${weeks(custom.tiers[1].timeline)}.` },
    ],
  },

  // ───────────────────────────────────────── Manufacturing (added 2026-12-30)
  {
    slug: "industries/manufacturing-software-development",
    parent: INDUSTRIES,
    serviceType: "Manufacturing Software Development",
    metaTitle: "Manufacturing Software and Factory Websites",
    metaDescription:
      "Software for manufacturers: a website that brings in quote requests, and a staff portal for quotes, work orders, production, payroll and accounts.",
    h1: "Need software that connects your factory's quotes, orders and production?",
    intro:
      "I build software for manufacturers: a website that brings in quote requests, and a staff portal behind it where quotes become work orders, production is tracked, and payroll and accounts read from the same records.",
    definition: {
      heading: "What is manufacturing software?",
      lead: "Manufacturing software tracks the work of a factory, from the customer's enquiry and quote to the work order, production, delivery and payment.",
      body: [
        "Many factories run on a mix of phone calls, spreadsheets and paper job cards. Prices get recalculated by hand, orders get lost between the office and the floor, and nobody sees the full picture until month end.",
        "A custom system follows your process: how you cost a job, which documents the floor and suppliers need, how attendance and overtime work, and which reports the owner checks every morning.",
      ],
    },
    process: { heading: "How I build your factory system", steps: sharedProcess("system") },
    cost: {
      heading: "How much does manufacturing software cost?",
      lead: "A single module, such as quoting and work orders, sits at the lower end. A full system with production, payroll, stock and accounts is built module by module.",
      startingPrice: CUSTOM_START,
      factors: [
        "Quoting and costing rules for your products",
        "Work orders and production stages",
        "Stock, raw materials and purchasing",
        "Attendance, overtime and payroll",
        "Accounts, receivables and supplier bills",
      ],
    },
    pricingId: "custom-software",
    showcase: {
      heading: "Manufacturing work I've built",
      items: [
        {
          name: "CartonXpert",
          kind: "Carton and packaging manufacturer",
          image: "/images/work/cartonxpert.jpg",
          href: "https://cartonxpert.com",
          caseStudy: "/work/cartonxpert",
          built: [
            "Public website where every page leads to a quote form",
            "Quote requests become work orders with print-ready PDFs",
            "Attendance, payroll and accounts in the same portal",
          ],
        },
      ],
    },
    related: {
      heading: "More systems and next steps",
      items: [
        { title: "Makkah Food Factory: sales and accounts", desc: "Quotations, invoices, ledgers and petty cash for a food producer.", href: "/work/makkah-food-factory" },
        { title: "Custom ERP software", desc: "When you need the full ERP: production, stock and purchasing.", href: "/industries/erp-software-development" },
      ],
    },
    guides: {
      heading: "Questions manufacturers ask before they start",
      items: [
        { title: "How much does ERP software cost?", desc: "Licensed ERP compared with a custom build.", href: "/blog/erp-development-cost" },
        { title: "How much does inventory software cost?", desc: "Stock and warehouse systems by size.", href: "/blog/inventory-management-software-cost" },
        { title: "ERP implementation steps", desc: "How to roll out a system without stopping production.", href: "/blog/erp-implementation-steps" },
      ],
    },
    trust: { heading: "Why manufacturers choose Genikode", points: sharedTrust },
    faqs: [
      { question: "Can the system print our job cards and quotes?", answer: "Yes. Quotes, work orders, delivery notes and salary slips print as clean, branded PDFs for the office, the floor and suppliers." },
      { question: "Can my website send quote requests into the system?", answer: "Yes. Quote forms on the website arrive in the staff portal as leads, ready to cost and send." },
      { question: "Do we need a full ERP?", answer: "Not always. Many factories start with quoting and work orders, then add payroll, stock or accounts. Each module is priced on its own." },
      { question: "How long does it take?", answer: `One module usually takes ${weeks(custom.tiers[0].timeline)}; a multi-module system takes ${weeks(custom.tiers[1].timeline)}.` },
    ],
  },
];

export const getIndustryPage = (slug: string) =>
  industryPages.find((p) => p.slug === `industries/${slug}`);

// ───────────────────────────────────────────────────────── Hire developers
const dev = getPricing("dedicated-developers")!;

export const hireDevelopersPage: AnswerPageData = {
  slug: "hire-developers",
  guides: {
    heading: "Questions buyers ask before they start",
    items: [
      { title: "How much does it cost to hire a React developer?", desc: "Freelance rates, US salary costs and agency rates by region.", href: "/blog/hire-react-developer-cost" },
      { title: "How much do web developers charge per hour?", desc: "Hourly rates by country, and how to compare quotes.", href: "/blog/web-developer-hourly-rates" },
      { title: "Fixed price or hourly?", desc: "Which contract suits your project, and why.", href: "/blog/fixed-price-vs-hourly-development" },
      { title: "What does fixed price development actually mean?", desc: "What a fixed quote covers, and how changes are handled.", href: "/blog/fixed-price-software-development" },
    ],
  },
  serviceType: "Hire a Dedicated Developer",
  metaTitle: "Hire a Dedicated React Native & Next.js Developer",
  metaDescription: `Hire a senior React Native, Next.js and Node.js developer from ${formatTierPrice(dev.tiers[0])} or ${formatTierPrice(dev.tiers[1])}. An experienced engineer who joins your team.`,
  h1: "Need to hire a dedicated developer who works as part of your team?",
  intro:
    "Hire a senior React Native, Next.js and Node.js developer from Genikode, full-time or by the hour. You work directly with the engineer who writes your code: they join your standups, work in your tools and report to you, at offshore rates and without the cost and delay of local hiring.",
  definition: {
    heading: "What is a dedicated developer?",
    lead: "A dedicated developer is an engineer who works on your product as an extension of your team, on a monthly basis, without the cost, paperwork and delay of hiring locally.",
    body: [
      "It's the middle ground between hiring in-house and outsourcing a fixed project: you set the priorities day to day, and you can move between hourly and full-time as your roadmap changes.",
      "The work covers modern JavaScript and TypeScript: React Native for iOS and Android apps, Next.js and React for web, and Node.js for APIs and backends.",
    ],
  },
  process: {
    heading: "How hiring works",
    steps: [
      { title: "Share your needs", desc: "Tell me your stack, the work and the hours you need." },
      { title: "Meet your developer", desc: "Have a call with the engineer who will do the work, and review past projects and code." },
      { title: "Onboard", desc: "Your developer joins your repositories, task board and standups, with an agreed overlap window." },
      { title: "Work & report", desc: "Weekly progress reports, month to month. You can stop any time if the fit isn't right." },
    ],
  },
  cost: {
    heading: "How much does it cost to hire a developer?",
    lead: "Hourly work suits smaller or irregular tasks; a dedicated full-time developer suits ongoing product work. Both are billed in USD.",
    startingPrice: HOURLY_RATE_RANGE.split(" ")[0] + "/hr",
    factors: [
      "Stack and specialism (React Native, Next.js, Node.js)",
      "Full-time dedicated vs. hourly",
      "Hours per month and length of engagement",
      "Required overlap with your time zone",
    ],
  },
  pricingId: "dedicated-developers",
  related: {
    heading: "Hire by skill, and products I've built",
    items: [
      { title: "Hire a React developer", desc: "Components, state and performance for your web app.", href: "/hire-react-developers" },
      { title: "Hire a Next.js developer", desc: "Fast, search-friendly sites and web apps.", href: "/hire-nextjs-developers" },
      { title: "Hire a Node.js developer", desc: "APIs, databases, payments and integrations.", href: "/hire-nodejs-developers" },
      { title: "Hire a React Native developer", desc: "iPhone and Android apps from one codebase.", href: "/hire-react-native-developers" },
      { title: "Hire a full-stack developer", desc: "One person from database to screen.", href: "/hire-full-stack-developers" },
      { title: "Hire a UI/UX designer", desc: "Flows, screens and prototypes that can be built.", href: "/hire-ui-ux-designers" },
      { title: "Bliq: fintech app (React Native)", desc: "A digital banking app built with React Native, Node.js and AWS.", href: "/work/digitalbank" },
      { title: "CartonXpert: factory ERP (Next.js)", desc: "A factory website and staff portal for quotes, work orders, payroll and accounts, built with Next.js and MySQL.", href: "/work/cartonxpert" },
    ],
  },
  trust: {
    heading: "Why teams hire a developer from Genikode",
    points: [
      { title: "Senior and hands-on", desc: "You work with an experienced engineer who has shipped real products, not a junior learning on your project." },
      { title: "Time-zone overlap", desc: "Working from UTC+5, I overlap easily with Gulf and European business hours, and calls can be scheduled for US mornings." },
      { title: "Flexible & low-risk", desc: "Month-to-month with no lock-in: scale hours up or down, or stop if it isn't the right fit." },
    ],
  },
  faqs: [
    { question: "How quickly can a developer start?", answer: "Usually within one to two weeks of agreeing the work and hours, depending on current availability." },
    { question: "Will the developer work only on my project?", answer: "A full-time engagement reserves 160 hours a month for your product. Hourly work is scheduled alongside other clients." },
    { question: "What hours will they work?", answer: "You agree a daily overlap window with your time zone, with written updates covering the rest of the day." },
    { question: "Who owns the code?", answer: "You do. Work is committed to your repositories and all IP is assigned to you." },
    { question: "Is there a minimum commitment?", answer: "Hourly work has no long-term commitment. Dedicated engagements run month to month." },
  ],
};
