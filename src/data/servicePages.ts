import type { AnswerPageData } from "@/components/AnswerPage";
import { formatTierPrice, getPricing } from "@/data/pricing";

// Service, mobile-by-industry and hire pages added 2026-12-30.
// Rules: founder voice ("I"), facts only, prices from src/data/pricing.ts,
// no dashes in visible copy. Proof links point at real Genikode work only.

const custom = getPricing("custom-software")!;
const web = getPricing("website-development")!;
const app = getPricing("mobile-app-development")!;
const strategy = getPricing("strategy")!;
const dev = getPricing("dedicated-developers")!;
const uiux = getPricing("ui-ux")!;

const from = (n: number) => `$${n.toLocaleString("en-US")}`;
// Pricing timelines are written "3–6 weeks"; visible copy uses "3 to 6 weeks".
const weeks = (t?: string) => (t ?? "").replace(/\s*–\s*/g, " to ");

const CUSTOM_START = from(custom.tiers[0].min);
const WEB_APP_START = from(web.tiers[2].min);
const APP_START = from(app.tiers[0].min);
const DISCOVERY_START = from(strategy.tiers[0].min);
const HOURLY = formatTierPrice(dev.tiers[0]);
const MONTHLY = formatTierPrice(dev.tiers[1]);

const SERVICES = { name: "Services", href: "/services" };
const MOBILE = { name: "Mobile app development", href: "/mobile-app-development" };
const HIRE = { name: "Hire developers", href: "/hire-developers" };

const sharedTrust = [
  { title: "One person, start to finish", desc: "The person who scopes your project writes the code and answers your messages. Nothing is lost between a salesperson and a developer." },
  { title: "Fixed quote, paid by milestone", desc: "You get one price in US dollars before work starts, and pay as each agreed milestone is delivered and working." },
  { title: "Everything in your name", desc: "Code, hosting, domains and app store accounts belong to you from day one, with a full handover at the end." },
];

const buildProcess = (thing: string) => [
  { title: "Free call", desc: `You explain what the ${thing} must do and who will use it. I ask questions until the first version is clear.` },
  { title: "Fixed quote", desc: "You get the scope, the milestones, the timeline and one price in US dollars before any work starts." },
  { title: "Build in milestones", desc: "You see working software every week or two, and pay as each milestone is delivered." },
  { title: "Launch and support", desc: "I put it live, hand over every account and stay available for fixes and new features." },
];

const hireProcess = (role: string) => [
  { title: "Tell me the work", desc: `Share your product, your stack and what you need a ${role} to do first.` },
  { title: "Pick a model", desc: "Hourly for smaller tasks, a monthly dedicated arrangement for ongoing work, or a fixed price for a defined project." },
  { title: "Start in your tools", desc: "I join your repository, your task board and your chat, and agree regular overlap hours for calls." },
  { title: "Ship every week", desc: "Small pull requests, written updates and demos, so you always know what changed and why." },
];

// Real projects with their stack, taken from the case study pages.
const proof = {
  cartonxpert: { title: "CartonXpert: factory website and staff portal", desc: "Next.js, TypeScript and MySQL. Quotes, work orders, payroll and accounts in one system.", href: "/work/cartonxpert" },
  makkah: { title: "Makkah Food Factory: sales and accounts system", desc: "Next.js, TypeScript and MySQL, installable on a phone. Quotations, invoices and double-entry books.", href: "/work/makkah-food-factory" },
  sarah: { title: "Sarah Palace: banquet hall booking platform", desc: "Next.js, Node.js and PostgreSQL. Halls, packages and date availability online.", href: "/work/sarah-palace" },
  welab: { title: "Welab Health: telemedicine platform", desc: "A telemedicine and diagnostics platform connecting patients with specialist doctors.", href: "/work/welab" },
  papersdock: { title: "Papersdock: computer science learning platform", desc: "Course pages, a browser-based pseudocode compiler and student portals.", href: "/work/papersdock" },
};

const showcase = {
  cartonxpert: {
    name: "CartonXpert",
    kind: "Carton and packaging manufacturer",
    image: "/images/work/cartonxpert.jpg",
    href: "https://cartonxpert.com",
    caseStudy: "/work/cartonxpert",
    built: [
      "Public website where every page leads to a quote form",
      "Quote requests arrive in a staff portal and become work orders",
      "Attendance, payroll and accounts in the same system",
    ],
  },
  papersdock: {
    name: "Papersdock",
    kind: "A-Level Computer Science platform",
    image: "/images/work/papersdock.jpg",
    href: "https://papersdock.com",
    caseStudy: "/work/papersdock",
    built: [
      "Course pages with registration for each new course",
      "A pseudocode compiler that runs in the browser",
      "A student portal and a query portal for questions",
    ],
  },
  skylight: {
    name: "Skylight Ballroom & Catering",
    kind: "Wedding venue and in-house caterer",
    image: "/images/work/skylight-ballroom.jpg",
    href: "https://www.skylightballroom.com",
    caseStudy: "/work/skyline-ballroom",
    built: [
      "Public site with a booking request",
      "A staff portal behind the site",
      "Each event keeps its hall, date, package and menu together",
    ],
  },
  tapedges: {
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
  elite: {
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
  faaslay: {
    name: "Faaslay",
    kind: "Clothing brand selling hoodies in drops",
    image: "/images/work/faaslay.jpg",
    href: "https://faaslay.com",
    built: [
      "Collections released as drops, with sizes and sale prices",
      "Cash on delivery, Easypaisa, JazzCash and bank transfer",
      "Size guide, exchange policy and WhatsApp help",
    ],
  },
};

export const servicePages: AnswerPageData[] = [
  // ───────────────────────────────────────── Custom software development
  {
    slug: "software-development",
    parent: SERVICES,
    serviceType: "Custom Software Development",
    metaTitle: "Custom Software Development Company, Fixed Price",
    metaDescription:
      "Custom software development for businesses worldwide: internal systems, portals and platforms built around your workflow, at a fixed USD price paid by milestone.",
    h1: "Looking for a custom software development company that builds around how you work?",
    intro:
      "I build custom business software: staff portals, quoting and order systems, booking platforms, accounts and reporting. You get one system shaped around your process, a fixed price in US dollars, and the code in your name.",
    definition: {
      heading: "What is custom software development?",
      lead: "Custom software development means designing and building software for one business's exact process, instead of renting a general tool and changing the way you work to fit it.",
      body: [
        "Off-the-shelf tools are the right choice when your process is standard. Custom software pays off when you are copying data between spreadsheets, paying for several tools that do not talk to each other, or losing orders because no system matches how your team really works.",
        "A typical system has a web app your staff log in to, roles and permissions, the records your business runs on (customers, quotes, orders, stock, payments), printable documents and reports. It runs in the browser and on phones, so nobody installs anything.",
      ],
    },
    process: { heading: "How I build your system", steps: buildProcess("system") },
    cost: {
      heading: "How much does custom software cost?",
      lead: `A system that does one job well, such as quoting or bookings, usually takes ${weeks(custom.tiers[0].timeline)}. A platform with several connected modules takes ${weeks(custom.tiers[1].timeline)}.`,
      startingPrice: CUSTOM_START,
      factors: [
        "How many modules and user roles you need",
        "Documents to print or email (quotes, invoices, statements)",
        "Integrations with payments, accounting or your website",
        "Moving existing data in from spreadsheets or an old system",
        "Reports and dashboards for owners and managers",
      ],
    },
    pricingId: "custom-software",
    showcase: { heading: "Business software I've built", items: [showcase.cartonxpert, showcase.skylight] },
    related: {
      heading: "More systems and where to go next",
      items: [
        proof.makkah,
        { title: "Custom ERP software", desc: "Production, stock, purchasing and orders in one system.", href: "/industries/erp-software-development" },
        { title: "Point of sale software", desc: "Billing, stock and reports for shops and restaurants.", href: "/industries/pos-software-development" },
      ],
    },
    guides: {
      heading: "Questions buyers ask before they start",
      items: [
        { title: "How much does custom software cost?", desc: "Price ranges by size, with what drives the cost.", href: "/blog/custom-software-development-cost" },
        { title: "Signs you need custom software", desc: "When renting more tools stops making sense.", href: "/blog/signs-you-need-custom-software" },
        { title: "Who owns the code?", desc: "What your contract should say about ownership.", href: "/blog/who-owns-the-code" },
        { title: "What does fixed price development mean?", desc: "What a fixed quote covers, and how changes work.", href: "/blog/fixed-price-software-development" },
      ],
    },
    trust: { heading: "Why businesses choose Genikode for custom software", points: sharedTrust },
    faqs: [
      { question: "Do I need custom software or an off-the-shelf tool?", answer: "If a standard tool covers your process with small compromises, use it: it is cheaper. Custom software makes sense when your team works around the tool, copies data by hand, or pays for several tools that should be one. On the free call I will tell you honestly which one fits." },
      { question: "How long does custom software take to build?", answer: `A focused system usually takes ${weeks(custom.tiers[0].timeline)}. A larger platform with several modules takes ${weeks(custom.tiers[1].timeline)}, delivered in milestones so you use parts of it early.` },
      { question: "Can you move our data from spreadsheets?", answer: "Yes. Importing existing customers, products, orders or balances is part of the launch milestone, and it is checked with you before the old sheets are retired." },
      { question: "Who owns the software when it is finished?", answer: "You do. The code repository, hosting account and database are set up in your name, and you can take the system to another developer at any time." },
      { question: "What technology do you use?", answer: "Next.js and TypeScript for the web app, Node.js for the backend, and a SQL database such as MySQL or PostgreSQL. These are widely used, so any good developer can maintain the system after me." },
    ],
  },

  // ───────────────────────────────────────── Web app development
  {
    slug: "web-app-development",
    parent: SERVICES,
    serviceType: "Web App Development",
    metaTitle: "Web App Development Company, Next.js and Node.js",
    metaDescription:
      "Web app development with Next.js and Node.js: customer portals, dashboards, marketplaces and SaaS products that run in any browser, at a fixed USD price.",
    h1: "Need a web app development company to build your portal, dashboard or platform?",
    intro:
      "I build web apps with Next.js and Node.js: customer portals, staff dashboards, booking and ordering platforms, and SaaS products. They run in any browser, install on phones like an app, and come with a fixed price in US dollars.",
    definition: {
      heading: "What is a web app?",
      lead: "A web app is software that runs in the browser, where people log in and do something (book, order, manage, learn), unlike a website, which mainly gives information.",
      body: [
        "Because it runs in the browser, one web app works on laptops, tablets and phones with no app store approval. It can also be installed on a phone's home screen as a progressive web app, which is often enough for staff tools and customer portals.",
        "Most web apps share the same parts: accounts and roles, a database, an admin panel, payments or integrations, and email or WhatsApp notifications. The work is in shaping those parts around your users.",
      ],
    },
    process: { heading: "How I build your web app", steps: buildProcess("web app") },
    cost: {
      heading: "How much does a web app cost?",
      lead: `Custom web applications start at ${WEB_APP_START} and usually take ${weeks(web.tiers[2].timeline)}, depending on how many user types and integrations the first version needs.`,
      startingPrice: WEB_APP_START,
      factors: [
        "Number of user types (customers, staff, admins, partners)",
        "Payments, subscriptions and invoices",
        "Third-party integrations and APIs",
        "Real-time features such as chat or live status",
        "Admin panel and reporting depth",
      ],
    },
    pricingId: "website-development",
    showcase: { heading: "Web apps and platforms I've built", items: [showcase.papersdock, showcase.tapedges, showcase.elite] },
    guides: {
      heading: "Questions buyers ask before they start",
      items: [
        { title: "How much does a web app cost?", desc: "Ranges for portals, dashboards and platforms.", href: "/blog/web-app-development-cost" },
        { title: "Website or web app?", desc: "Which one your idea actually needs.", href: "/blog/website-vs-web-app" },
        { title: "PWA or native app?", desc: "When a web app is enough, and when it is not.", href: "/blog/pwa-vs-native-app" },
        { title: "Does my app need a backend?", desc: "What the backend does and what it costs.", href: "/blog/does-my-app-need-a-backend" },
      ],
    },
    trust: { heading: "Why founders choose Genikode for web apps", points: sharedTrust },
    faqs: [
      { question: "Why Next.js for a web app?", answer: "Next.js gives fast first loads, good search visibility for public pages, and one codebase for the frontend and API routes. It is widely used, so hiring help later is easy." },
      { question: "Can my web app work on phones like an app?", answer: "Yes. I build web apps to work on small screens first, and they can be installed on the home screen as a progressive web app. If you need App Store and Google Play listings, the same backend can serve a React Native app later." },
      { question: "How long does a web app take?", answer: `Usually ${weeks(web.tiers[2].timeline)} for the first version. I split it into milestones so you can test real screens early.` },
      { question: "Can you take over a web app someone else started?", answer: "Yes. I review the code first and tell you what is solid and what needs fixing, then quote the remaining work. If a rebuild is cheaper than repairs, I will say so." },
    ],
  },

  // ───────────────────────────────────────── SaaS development
  {
    slug: "saas-development",
    parent: SERVICES,
    serviceType: "SaaS Development",
    metaTitle: "SaaS Development Company for Founders, Fixed Price",
    metaDescription:
      "SaaS development for founders: accounts, teams, subscriptions, admin and onboarding built with Next.js and Node.js. Launch a first version at a fixed USD price.",
    h1: "Building a SaaS product and need a developer who can take it from idea to paying customers?",
    intro:
      "I build SaaS products with Next.js and Node.js: sign up, teams and roles, subscriptions, the core feature your customers pay for, and the admin you need to run it. The first version is scoped small so you can launch, learn and grow it.",
    definition: {
      heading: "What is SaaS development?",
      lead: "SaaS development is building software that customers use online and pay for by subscription, where one codebase serves many customer accounts.",
      body: [
        "A SaaS product needs more than its main feature. It needs sign up and login, organisations with team members and roles, subscription billing with trials and upgrades, emails, an admin panel to see accounts, and data kept separate between customers.",
        "The common mistake is building everything before the first customer. A good first version does one job well, charges money from day one, and is built so new features can be added without starting again.",
      ],
    },
    process: {
      heading: "How I build your SaaS",
      steps: [
        { title: "Shape the first version", desc: "We cut the idea down to the feature people will pay for, plus sign up, billing and admin." },
        { title: "Fixed quote", desc: "You get the scope, milestones and one price in US dollars before work starts." },
        { title: "Build and test with users", desc: "Working screens every week or two, so you can show early users and adjust." },
        { title: "Launch and grow", desc: "Live with payments switched on, then new features in small, priced milestones." },
      ],
    },
    cost: {
      heading: "How much does it cost to build a SaaS?",
      lead: `A focused first version starts at ${WEB_APP_START}. Products with several user types, integrations and reporting cost more, and are usually built in stages.`,
      startingPrice: WEB_APP_START,
      factors: [
        "How much of the product must exist before launch",
        "Team accounts, roles and permissions",
        "Subscription plans, trials, coupons and invoices",
        "Integrations your customers expect",
        "Analytics and admin tools for you",
      ],
    },
    pricingId: "website-development",
    related: {
      heading: "Related work and services",
      items: [
        proof.papersdock,
        { title: "Web app development", desc: "Portals, dashboards and platforms in Next.js.", href: "/web-app-development" },
        { title: "Mobile app development", desc: "iPhone and Android apps for your product.", href: "/mobile-app-development" },
      ],
    },
    guides: {
      heading: "Questions founders ask before they start",
      items: [
        { title: "How much does SaaS development cost?", desc: "Price ranges by stage, from first version to scale.", href: "/blog/saas-development-cost" },
        { title: "What should an MVP include?", desc: "How to cut an idea down to a first version.", href: "/blog/mvp-app-development" },
        { title: "How to validate an app idea", desc: "Cheap tests to run before you build.", href: "/blog/validate-app-idea" },
        { title: "Who owns the code?", desc: "Why the repository must be in your name.", href: "/blog/who-owns-the-code" },
      ],
    },
    trust: { heading: "Why founders choose Genikode for SaaS", points: sharedTrust },
    faqs: [
      { question: "Can you build just the MVP?", answer: "Yes, and I recommend it. We agree the smallest product people will pay for, build it with sign up and billing, and add features once real customers show what they need." },
      { question: "How do subscriptions and payments work?", answer: "I integrate a payment provider such as Stripe for plans, trials, upgrades and invoices. Your account with the provider is in your name, so the revenue goes straight to you." },
      { question: "How is each customer's data kept separate?", answer: "Every record belongs to an organisation, and every query is limited to the signed-in user's organisation. I also set up roles so team members only see what their role allows." },
      { question: "What happens after launch?", answer: "You can keep me on hourly or monthly for new features and fixes, or hand the code to your own team. Either way you have the full repository and documentation." },
    ],
  },

  // ───────────────────────────────────────── Software consulting
  {
    slug: "software-consulting",
    parent: SERVICES,
    serviceType: "Software Development Consulting",
    metaTitle: "Software Development Consulting and Tech Review",
    metaDescription:
      "Software development consulting: discovery workshops, technical reviews and second opinions on quotes or code, so you know what to build and what it should cost.",
    h1: "Need software consulting before you spend money on development?",
    intro:
      "I help you decide what to build, how, and what it should cost before you commit. That can be a discovery workshop that turns an idea into a priced scope, a review of an existing system, or a second opinion on a quote or a codebase.",
    definition: {
      heading: "What does a software consultant do?",
      lead: "A software consultant helps a business make technical decisions: what to build first, which tools and stack to use, whether a quote is fair, and whether existing software can be saved.",
      body: [
        "Most failed software projects go wrong before any code is written: the scope was vague, the wrong thing was built first, or the price was guessed. A short consulting phase fixes that by putting the users, features, risks and costs on paper.",
        "You keep the output whoever builds the project. A written scope and technical plan lets you compare developers fairly, because everyone is quoting for the same thing.",
      ],
    },
    process: {
      heading: "How a consulting engagement works",
      steps: [
        { title: "Free call", desc: "You explain the decision in front of you: a new product, a stuck project or a quote you are unsure about." },
        { title: "Review", desc: "I go through your idea, documents, existing system or code, and talk to the people who will use it." },
        { title: "Written plan", desc: "You get a scope, a recommended stack, the risks and a cost range, in plain language." },
        { title: "Your choice", desc: "Build it with me, with your own team or with another studio. The plan is yours either way." },
      ],
    },
    cost: {
      heading: "How much does software consulting cost?",
      lead: `A discovery workshop starts at ${DISCOVERY_START}. A short code or quote review is usually cheaper; a full product scope with designs costs more.`,
      startingPrice: DISCOVERY_START,
      factors: [
        "Whether you need a scope, a review or both",
        "Size of the existing system or codebase",
        "Number of user types and workflows to map",
        "Whether clickable designs are included",
        "How many people need to be interviewed",
      ],
    },
    pricingId: "strategy",
    guides: {
      heading: "Read before you decide",
      items: [
        { title: "What is a software discovery phase?", desc: "How an idea becomes a scope that can be priced.", href: "/blog/software-discovery-phase" },
        { title: "Need a discovery session before development?", desc: "What a good session includes and costs.", href: "/blog/discovery-session-before-development" },
        { title: "Why software projects fail in the design phase", desc: "The early decisions that sink projects.", href: "/blog/why-software-projects-fail-design-phase" },
        { title: "Questions to ask a development company", desc: "How to compare quotes and studios.", href: "/blog/questions-to-ask-a-web-development-company" },
        { title: "How to write a project brief", desc: "A template that gets you accurate quotes.", href: "/blog/website-project-brief" },
      ],
    },
    trust: {
      heading: "Why ask Genikode for advice",
      points: [
        { title: "Advice from someone who builds", desc: "I write production code every week, so the plan is based on how long things really take." },
        { title: "No pressure to hire me", desc: "The plan is written so any capable developer can quote from it." },
        { title: "Plain language", desc: "You get decisions and costs you can act on, not jargon." },
      ],
    },
    faqs: [
      { question: "Can you review a quote I received from another company?", answer: "Yes. I check whether the scope is complete, whether the timeline is realistic and whether anything important is missing, so you can negotiate or compare fairly." },
      { question: "Can you review existing code?", answer: "Yes. I look at structure, security, performance and how hard it will be to keep building on, and tell you whether to continue, repair or rebuild." },
      { question: "Do I have to build the project with you afterwards?", answer: "No. Many clients do, but the scope and plan are yours to use with any developer." },
      { question: "What do I receive at the end?", answer: "A written scope with features and user roles, a recommended stack, the main risks, a milestone plan and a cost range. Clickable designs can be added when they help." },
    ],
  },

  // ───────────────────────────────────────── Software modernization
  {
    slug: "software-modernization",
    parent: SERVICES,
    serviceType: "Legacy Software Modernization",
    metaTitle: "Legacy Software Modernization and Rebuilds",
    metaDescription:
      "Replace slow, outdated or unsupported software with a modern web app. I move your data, keep what works and rebuild the rest, at a fixed USD price.",
    h1: "Is your old software slowing the business down? Here is how modernization works.",
    intro:
      "I rebuild outdated business software as modern web apps: old desktop programs, ageing PHP systems, Access databases and spreadsheets that grew into systems. Your data comes with you, your team keeps the workflows that work, and everything else gets faster and easier.",
    definition: {
      heading: "What is software modernization?",
      lead: "Software modernization means replacing or rebuilding old software on current technology, so it is secure, supported, usable on any device and easy to change again.",
      body: [
        "Old systems usually fail slowly. Only one person knows how they work, they only run on one office computer, they cannot connect to anything new, and every change takes weeks. Modernizing removes that risk.",
        "It does not always mean starting from zero. Sometimes the database is sound and only the screens need replacing; sometimes it is cheaper to rebuild in stages, module by module, while the old system keeps running.",
      ],
    },
    process: {
      heading: "How a modernization project runs",
      steps: [
        { title: "Audit the old system", desc: "I map what it does, which data it holds, who uses it and what they work around." },
        { title: "Plan the move", desc: "We decide what to keep, what to drop and whether to switch at once or module by module." },
        { title: "Rebuild in milestones", desc: "Each milestone replaces a part of the old system, tested with real data before go-live." },
        { title: "Migrate and switch over", desc: "Data is moved and checked, staff are shown the new screens, and the old system is retired." },
      ],
    },
    cost: {
      heading: "How much does it cost to modernize software?",
      lead: "Replacing a single-purpose tool sits at the lower end. Rebuilding a system that runs a whole business is priced per module, so you can spread the cost.",
      startingPrice: CUSTOM_START,
      factors: [
        "How many screens and workflows the old system has",
        "Quality and size of the existing data",
        "Whether the switch is all at once or module by module",
        "Integrations the old system must keep",
        "Whether documentation or the original source code exists",
      ],
    },
    pricingId: "custom-software",
    related: {
      heading: "Systems I've built",
      items: [proof.cartonxpert, proof.makkah, { title: "Custom software development", desc: "New systems built around how you work.", href: "/software-development" }],
    },
    guides: {
      heading: "Questions buyers ask before they start",
      items: [
        { title: "How to rescue a failing software project", desc: "What to do when a build has stalled.", href: "/blog/rescue-failing-software-project" },
        { title: "How much does a website redesign cost?", desc: "When to redesign and when to rebuild.", href: "/blog/website-redesign-cost" },
        { title: "WordPress or Next.js?", desc: "Moving an old site onto a modern stack.", href: "/blog/wordpress-vs-nextjs" },
        { title: "How much does custom software cost?", desc: "Ranges for new systems and rebuilds.", href: "/blog/custom-software-development-cost" },
      ],
    },
    trust: { heading: "Why businesses trust Genikode with a rebuild", points: sharedTrust },
    faqs: [
      { question: "Will we lose our data?", answer: "No. Data migration is planned from the start, tested on copies, and checked with you before the switch. The old system stays available until you are happy." },
      { question: "Can the old and new systems run side by side?", answer: "Yes. For larger systems I often replace one module at a time, so the business keeps running and staff learn the new screens gradually." },
      { question: "What if we do not have the original source code?", answer: "That is common. I work from the database, the screens and how your staff use them. The new system is written from scratch, so the old code is not required." },
      { question: "Should we repair the old system instead?", answer: "Sometimes, yes. If the core is sound, fixing the worst parts is cheaper. I tell you which option costs less over the next few years, not just this month." },
    ],
  },

  // ───────────────────────────────────────── Offshore software development
  {
    slug: "offshore-software-development",
    parent: SERVICES,
    serviceType: "Offshore Software Development",
    metaTitle: "Offshore Software Development from Pakistan",
    metaDescription: `Offshore software development from Pakistan for clients worldwide: web, mobile and custom software at ${HOURLY}, ${MONTHLY}, or a fixed project price in USD.`,
    h1: "Thinking about offshore software development? Here is what working with me from Pakistan looks like.",
    intro:
      "I build websites, mobile apps and business software from Karachi for clients around the world. You get senior work at offshore rates, direct contact with the developer, clear written updates and payment by milestone in US dollars.",
    definition: {
      heading: "What is offshore software development?",
      lead: "Offshore software development means hiring a developer or studio in another country, usually to get experienced work at a lower cost than hiring locally.",
      body: [
        "Offshoring goes wrong when there are too many layers between you and the person writing the code, when updates are vague, or when the price changes halfway through. It works when you talk to the developer directly, see working software often and pay for delivered milestones.",
        "Pakistan has a large, English-speaking software industry. Karachi is on UTC+5, so there is working-day overlap with the Gulf, Europe and the UK, and planned overlap hours for clients in North America and Australia.",
      ],
    },
    process: { heading: "How working with me works", steps: buildProcess("project") },
    cost: {
      heading: "How much does offshore development cost?",
      lead: `You can work hourly at ${HOURLY}, take a dedicated developer at ${MONTHLY}, or agree a fixed price for a defined project.`,
      startingPrice: from(dev.tiers[0].min) + "/hr",
      factors: [
        "Hourly, monthly or fixed price model",
        "Size and clarity of the scope",
        "Platforms: web, iPhone, Android or all three",
        "Integrations and data migration",
        "How many overlap hours you need each day",
      ],
    },
    pricingId: "dedicated-developers",
    related: {
      heading: "Work for clients I can show you",
      items: [proof.cartonxpert, proof.welab, proof.sarah],
    },
    guides: {
      heading: "Questions buyers ask before they outsource",
      items: [
        { title: "Outsourcing software development: a buyer's guide", desc: "How to outsource without losing control.", href: "/blog/outsourcing-software-development" },
        { title: "Hiring software developers in Pakistan", desc: "Rates, time zones and how to vet a developer.", href: "/blog/hire-software-developers-in-pakistan" },
        { title: "Freelancer, agency or in-house?", desc: "Which model fits your project.", href: "/blog/freelancer-vs-agency-vs-in-house" },
        { title: "Fixed price or hourly?", desc: "Which contract protects you better.", href: "/blog/fixed-price-vs-hourly-development" },
      ],
    },
    trust: {
      heading: "Why clients abroad work with Genikode",
      points: [
        { title: "You talk to the developer", desc: "No account manager in between. Questions get answered by the person who wrote the code." },
        { title: "Written updates you can forward", desc: "Short progress notes and demos, so anyone on your side can see where things stand." },
        { title: "Paid in USD, by milestone", desc: "You pay for delivered, working software, with everything in your name." },
      ],
    },
    faqs: [
      { question: "How do we handle the time difference?", answer: "We agree fixed overlap hours for calls, and I send written updates so you never wait for a meeting to know what happened. Most clients find one or two calls a week is plenty." },
      { question: "How do I pay?", answer: "In US dollars by bank transfer or an international payment service, per milestone for fixed projects, or monthly for hourly and dedicated work." },
      { question: "Is my code and data safe?", answer: "The repository, hosting and databases are created in your accounts, and I work with the access you grant. You can remove access at any time." },
      { question: "Can you sign an NDA?", answer: "Yes. I sign an NDA before you share confidential details." },
    ],
  },

  // ───────────────────────────────────────── Mobile: ecommerce apps
  {
    slug: "mobile-app-development/ecommerce",
    parent: MOBILE,
    serviceType: "Ecommerce App Development",
    metaTitle: "Ecommerce App Development for iPhone and Android",
    metaDescription:
      "Ecommerce app development with React Native: product catalogue, cart, checkout, payments and push notifications for iPhone and Android, at a fixed USD price.",
    h1: "Want a shopping app for your store on iPhone and Android?",
    intro:
      "I build ecommerce apps in React Native, so one codebase runs on iPhone and Android. Your catalogue, cart, checkout, order tracking and push notifications, connected to the store and stock you already run.",
    definition: {
      heading: "What is an ecommerce app?",
      lead: "An ecommerce app is a shopping app customers install on their phone to browse products, pay and track orders, usually alongside the store's website.",
      body: [
        "An app earns its place when customers buy from you repeatedly. It keeps your store one tap away, lets you send push notifications about drops and offers, and remembers addresses and payment details, which makes reordering faster.",
        "The app should not be a second store to manage. It reads the same products, prices and stock as your website, from your existing platform or a shared backend, so one update changes both.",
      ],
    },
    process: { heading: "How I build your shopping app", steps: buildProcess("app") },
    cost: {
      heading: "How much does an ecommerce app cost?",
      lead: `A first version that connects to your existing store starts at ${APP_START}. Apps with their own backend, loyalty, multiple vendors or delivery tracking cost more.`,
      startingPrice: APP_START,
      factors: [
        "Connecting to an existing store or building a new backend",
        "Payment methods, including local wallets and cash on delivery",
        "Order tracking and delivery updates",
        "Loyalty points, coupons and referral codes",
        "Push notification campaigns",
      ],
    },
    pricingId: "mobile-app-development",
    showcase: { heading: "Stores I've built on the web", items: [showcase.faaslay, showcase.elite, showcase.tapedges] },
    guides: {
      heading: "Questions store owners ask before they start",
      items: [
        { title: "How much does an ecommerce website cost?", desc: "Start with the store, then add the app.", href: "/blog/ecommerce-website-cost" },
        { title: "How much does an app cost?", desc: "Price ranges for iPhone and Android apps.", href: "/blog/app-development-cost" },
        { title: "PWA or native app?", desc: "Whether your store needs an app store listing.", href: "/blog/pwa-vs-native-app" },
        { title: "Publishing on the App Store and Google Play", desc: "What approval involves and how long it takes.", href: "/blog/publish-app-app-store-google-play" },
      ],
    },
    related: {
      heading: "Related services",
      items: [
        { title: "Ecommerce website development", desc: "Online stores that sell on the web first.", href: "/industries/ecommerce-website-development" },
        { title: "React Native development", desc: "One codebase for iPhone and Android.", href: "/react-native-development" },
      ],
    },
    trust: { heading: "Why store owners choose Genikode", points: sharedTrust },
    faqs: [
      { question: "Can the app use my existing store's products?", answer: "Yes. If your store runs on a platform with an API, the app reads the same products, prices and stock. If it does not, I build a shared backend that serves both the website and the app." },
      { question: "Which payment methods can the app take?", answer: "Cards through a provider such as Stripe, wallets like Apple Pay and Google Pay, and local options your customers use, including cash on delivery and bank transfer." },
      { question: "Do I need an app, or is a fast website enough?", answer: "If most customers buy once, a fast mobile website is enough. An app pays off when the same customers order again and again, or when push notifications drive sales." },
      { question: "Who publishes the app to the stores?", answer: "I handle the App Store and Google Play submissions under your developer accounts, so the listings belong to you." },
    ],
  },

  // ───────────────────────────────────────── Mobile: healthcare apps
  {
    slug: "mobile-app-development/healthcare",
    parent: MOBILE,
    serviceType: "Healthcare App Development",
    metaTitle: "Healthcare App Development for Clinics and Startups",
    metaDescription:
      "Healthcare app development for clinics and health startups: appointments, patient records, telemedicine and reminders on iPhone and Android, at a fixed USD price.",
    h1: "Planning a healthcare app for patients, doctors or your clinic?",
    intro:
      "I build healthcare apps for clinics and health startups: appointment booking, patient profiles, reports, reminders and telemedicine, on iPhone and Android from one React Native codebase, with a web dashboard for staff.",
    definition: {
      heading: "What is a healthcare app?",
      lead: "A healthcare app helps patients and providers manage care on a phone: booking appointments, seeing reports, getting reminders, messaging or consulting a doctor remotely.",
      body: [
        "Most healthcare apps have two sides. Patients use the phone app to book, pay, see results and join consultations. Doctors and staff use a web dashboard to manage schedules, records and follow-ups.",
        "Health data needs more care than most data. Access is limited by role, every view of a record can be logged, data is encrypted in transit and at rest, and hosting is chosen to meet the rules where your patients live.",
      ],
    },
    process: { heading: "How I build your healthcare app", steps: buildProcess("app") },
    cost: {
      heading: "How much does a healthcare app cost?",
      lead: `An appointment and records app starts at ${APP_START}. Telemedicine, payments, lab integrations and multiple clinics add to the scope.`,
      startingPrice: APP_START,
      factors: [
        "Patient app only, or a staff dashboard as well",
        "Video consultations and chat",
        "Lab reports, prescriptions and file uploads",
        "Payments, insurance and invoicing",
        "Privacy rules in your country (such as HIPAA or GDPR)",
      ],
    },
    pricingId: "mobile-app-development",
    showcase: {
      heading: "Healthcare work I've built",
      items: [
        {
          name: "Welab Health",
          kind: "Telemedicine and diagnostics platform",
          image: "/images/welab.png",
          href: "https://welab.health",
          caseStudy: "/work/welab",
          built: ["Connects patients with specialist doctors", "Telemedicine and diagnostics in one platform"],
        },
        {
          name: "Dr Murtaza Kazmi",
          kind: "Doctor's practice website",
          image: "/images/work/murtaza-kazmi.jpg",
          href: "https://murtuzakazmi.vercel.app",
          built: ["Practice and services presented for patients", "Clear ways to get in touch and book"],
        },
      ],
    },
    related: {
      heading: "Related services",
      items: [
        { title: "Healthcare software development", desc: "Clinic management, appointments and records.", href: "/industries/healthcare-software-development" },
        { title: "Royal Dental and Aesthetic Clinic", desc: "Website for a dental and aesthetic clinic.", href: "https://royaldentalandaestheticclinic.vercel.app" },
      ],
    },
    guides: {
      heading: "Questions clinics ask before they start",
      items: [
        { title: "How much does clinic software cost?", desc: "Subscription tools compared with a custom system.", href: "/blog/clinic-management-software-cost" },
        { title: "How much does a booking app cost?", desc: "Ranges for appointment and booking apps.", href: "/blog/booking-app-cost" },
        { title: "How long does it take to build an app?", desc: "Timelines from first version to full product.", href: "/blog/how-long-to-build-an-app" },
      ],
    },
    trust: { heading: "Why health businesses choose Genikode", points: sharedTrust },
    faqs: [
      { question: "Can the app follow HIPAA or GDPR?", answer: "I build with the technical safeguards those rules expect: role-based access, encryption, audit logs and hosting that signs the right agreements. Full compliance also depends on your own policies and contracts, which we plan together at the start." },
      { question: "Can patients have video consultations in the app?", answer: "Yes. Video calls are added through a specialist video provider, with booking, reminders and notes linked to the appointment." },
      { question: "Can doctors use the system on a computer?", answer: "Yes. Staff get a web dashboard for schedules, patient records and follow-ups, while patients use the phone app." },
      { question: "Can it connect to our existing clinic software?", answer: "If your current system has an API or exports data, I can sync appointments or records. If not, we can plan a migration into the new system." },
    ],
  },

  // ───────────────────────────────────────── Mobile: fintech apps
  {
    slug: "mobile-app-development/fintech",
    parent: MOBILE,
    serviceType: "Fintech App Development",
    metaTitle: "Fintech App Development: Wallets, Payments, Lending",
    metaDescription:
      "Fintech app development with React Native: wallets, payments, budgeting and lending apps built on licensed providers, with security planned from day one.",
    h1: "Building a fintech app and need it secure, fast and approved by the app stores?",
    intro:
      "I build fintech apps for iPhone and Android in React Native: wallets, payment and payout apps, budgeting tools and lending flows. Regulated parts such as card issuing and identity checks run on licensed providers, so you launch faster and safer.",
    definition: {
      heading: "What is a fintech app?",
      lead: "A fintech app is a mobile app that moves, stores, tracks or lends money, such as a wallet, a payments app, a budgeting tool or a lending product.",
      body: [
        "Very few fintech startups build banking infrastructure themselves. They use licensed providers for accounts, cards, payments and identity checks, and build the product experience on top. That is where most of the value, and most of the work, is.",
        "Security shapes every screen: strong sign in with biometrics, sessions that expire, no sensitive data stored on the phone, encrypted traffic, and server-side checks on every transaction.",
      ],
    },
    process: { heading: "How I build your fintech app", steps: buildProcess("app") },
    cost: {
      heading: "How much does a fintech app cost?",
      lead: `A focused first version, such as a budgeting app or a payments flow on one provider, starts at ${APP_START}. Wallets with identity checks, cards and admin tools sit in the higher tiers.`,
      startingPrice: APP_START,
      factors: [
        "Which providers handle payments, accounts and identity checks",
        "Biometric login and transaction security",
        "Admin, support and compliance dashboards",
        "Reporting, statements and exports",
        "Licences and rules in your market",
      ],
    },
    pricingId: "mobile-app-development",
    related: {
      heading: "Related services",
      items: [
        { title: "Mobile app development", desc: "iPhone and Android apps with backend and admin.", href: "/mobile-app-development" },
        { title: "Software consulting", desc: "Scope and price your idea before you build.", href: "/software-consulting" },
      ],
    },
    guides: {
      heading: "Questions founders ask before they start",
      items: [
        { title: "How much does an app cost?", desc: "Price ranges for iPhone and Android apps.", href: "/blog/app-development-cost" },
        { title: "What should an MVP include?", desc: "How to launch a smaller first version.", href: "/blog/mvp-app-development" },
        { title: "Does my app need a backend?", desc: "What a fintech backend has to do.", href: "/blog/does-my-app-need-a-backend" },
        { title: "React Native or native?", desc: "Which approach suits your app.", href: "/blog/react-native-vs-native-apps" },
      ],
    },
    trust: { heading: "Why founders choose Genikode for fintech", points: sharedTrust },
    faqs: [
      { question: "Do I need a licence to launch a fintech app?", answer: "It depends on what the app does and where. Many products avoid needing their own licence by working with a licensed partner for accounts and payments. Get legal advice for your market early; I build to match the model you choose." },
      { question: "How is user money and data protected?", answer: "Money never sits in the app: it is held and moved by licensed providers. The app uses biometric login, short sessions, encrypted traffic and server checks on every transaction, and stores no card or bank details on the phone." },
      { question: "Can you integrate payment and banking providers?", answer: "Yes. I integrate providers through their APIs for payments, payouts, account data and identity checks, choosing the ones available in your market." },
      { question: "Will Apple and Google approve a finance app?", answer: "They review finance apps more strictly, asking for clear terms, a privacy policy and sometimes proof of your licence or partner. I prepare the submission so those questions are answered up front." },
    ],
  },

  // ───────────────────────────────────────── Hire: React
  {
    slug: "hire-react-developers",
    parent: HIRE,
    serviceType: "Hire React Developers",
    metaTitle: "Hire a React Developer, Hourly or Monthly",
    metaDescription: `Hire a senior React developer for your web app at ${HOURLY} or ${MONTHLY}. Components, state, performance and testing, working in your repository.`,
    h1: "Need to hire a React developer who can ship features from week one?",
    intro:
      "Hire me as your React developer, hourly or monthly. I build and fix React interfaces in TypeScript: new features, component libraries, forms, dashboards and performance work, inside your repository and your workflow.",
    definition: {
      heading: "What does a React developer do?",
      lead: "A React developer builds the interactive parts of web applications with React: screens, components, forms and the logic that loads and updates data.",
      body: [
        "Good React work is more than making screens look right. It is components that can be reused, state that stays predictable, data fetching that does not slow the page, and accessibility so everyone can use the app.",
        "Typical tasks include building new features from designs, turning a design system into components, fixing slow pages, upgrading old React code, and connecting the frontend to your APIs.",
      ],
    },
    process: { heading: "How hiring a React developer works", steps: hireProcess("React developer") },
    cost: {
      heading: "How much does it cost to hire a React developer?",
      lead: `Hourly work is ${HOURLY}. A dedicated, full-time arrangement is ${MONTHLY}. Defined projects can also be done at a fixed price.`,
      startingPrice: from(dev.tiers[0].min) + "/hr",
      factors: [
        "Hourly, monthly or fixed price",
        "Hours per week and overlap hours needed",
        "State of the existing codebase",
        "Testing and documentation expectations",
      ],
    },
    pricingId: "dedicated-developers",
    related: { heading: "React and Next.js work I've built", items: [proof.cartonxpert, proof.papersdock, proof.sarah] },
    guides: {
      heading: "Read before you hire",
      items: [
        { title: "How much does it cost to hire a React developer?", desc: "Rates by region and model.", href: "/blog/hire-react-developer-cost" },
        { title: "Web developer hourly rates", desc: "How to compare hourly quotes.", href: "/blog/web-developer-hourly-rates" },
        { title: "Freelancer, agency or in-house?", desc: "Which hiring model suits you.", href: "/blog/freelancer-vs-agency-vs-in-house" },
      ],
    },
    trust: { heading: "Why teams hire Genikode for React work", points: sharedTrust },
    faqs: [
      { question: "Do you work with TypeScript?", answer: "Yes. I write React in TypeScript by default, and can add types gradually to an existing JavaScript codebase." },
      { question: "Can you work with our existing design system?", answer: "Yes. I build with your components and tokens, and add missing pieces in the same style, whether that is Tailwind, CSS modules or a component library." },
      { question: "Can you start with a small paid task?", answer: "Yes. Many clients start with a few hours on a real ticket to see how I work before moving to a monthly arrangement." },
      { question: "Do you also handle the backend?", answer: "Yes, with Node.js. If your backend team owns the API, I work against it and flag issues early." },
    ],
  },

  // ───────────────────────────────────────── Hire: Next.js
  {
    slug: "hire-nextjs-developers",
    parent: HIRE,
    serviceType: "Hire Next.js Developers",
    metaTitle: "Hire a Next.js Developer for Your Website or App",
    metaDescription: `Hire a senior Next.js developer at ${HOURLY} or ${MONTHLY}. App Router, server components, SEO, performance and deployment for sites and web apps.`,
    h1: "Looking to hire a Next.js developer for a fast, search-friendly site or app?",
    intro:
      "Hire me as your Next.js developer. I build marketing sites, stores and web apps on the Next.js App Router: server components, data fetching, SEO, performance and deployment, so pages load fast and rank well.",
    definition: {
      heading: "What does a Next.js developer do?",
      lead: "A Next.js developer builds websites and web apps with Next.js, the React framework that renders pages on the server for speed and search visibility.",
      body: [
        "Next.js decides where each page is rendered: ahead of time, on each request or in the browser. Getting that right is what makes a Next.js site fast, cheap to host and easy for search engines and AI assistants to read.",
        "Common work includes building new sites on the App Router, moving older Pages Router or WordPress sites across, fixing Core Web Vitals, adding structured data, and connecting a headless CMS.",
      ],
    },
    process: { heading: "How hiring a Next.js developer works", steps: hireProcess("Next.js developer") },
    cost: {
      heading: "How much does a Next.js developer cost?",
      lead: `Hourly work is ${HOURLY}, a dedicated developer is ${MONTHLY}, and complete websites can be quoted at a fixed price.`,
      startingPrice: from(dev.tiers[0].min) + "/hr",
      factors: [
        "New build, migration or performance fixes",
        "CMS or ecommerce integration",
        "SEO and structured data requirements",
        "Hosting and deployment setup",
      ],
    },
    pricingId: "dedicated-developers",
    related: { heading: "Next.js projects I've built", items: [proof.cartonxpert, proof.makkah, proof.sarah] },
    guides: {
      heading: "Read before you hire",
      items: [
        { title: "WordPress or Next.js?", desc: "When moving to Next.js is worth it.", href: "/blog/wordpress-vs-nextjs" },
        { title: "Headless CMS explained", desc: "Editing content on a Next.js site.", href: "/blog/headless-cms-explained" },
        { title: "Website speed and sales", desc: "Why load time affects revenue.", href: "/blog/website-speed-and-sales" },
        { title: "Making your website readable by AI search", desc: "Structure that gets you cited.", href: "/blog/website-for-ai-search" },
      ],
    },
    trust: { heading: "Why teams hire Genikode for Next.js", points: sharedTrust },
    faqs: [
      { question: "Do you use the App Router?", answer: "Yes. New projects use the App Router with server components. I can also maintain or migrate Pages Router projects." },
      { question: "Can you move our WordPress site to Next.js?", answer: "Yes. I move the content, keep your URLs or redirect them, and keep your search rankings in mind throughout the move." },
      { question: "Where will the site be hosted?", answer: "Usually on Vercel, which is made by the Next.js team, under your own account. Other hosts work too if you prefer." },
      { question: "Can you improve our Core Web Vitals?", answer: "Yes. I measure first, then fix the usual causes: heavy images, too much client-side JavaScript, layout shifts and slow data fetching." },
    ],
  },

  // ───────────────────────────────────────── Hire: Node.js
  {
    slug: "hire-nodejs-developers",
    parent: HIRE,
    serviceType: "Hire Node.js Developers",
    metaTitle: "Hire a Node.js Developer for APIs and Backends",
    metaDescription: `Hire a senior Node.js backend developer at ${HOURLY} or ${MONTHLY}. APIs, databases, authentication, payments and integrations in TypeScript.`,
    h1: "Need to hire a Node.js developer to build or fix your backend?",
    intro:
      "Hire me as your Node.js developer for APIs and backends in TypeScript: databases, authentication, payments, file uploads, background jobs and third-party integrations for your web or mobile app.",
    definition: {
      heading: "What does a Node.js developer do?",
      lead: "A Node.js developer builds the server side of applications in JavaScript or TypeScript: the APIs, data, business rules and integrations that apps rely on.",
      body: [
        "The backend is where the important rules live: who can see what, how prices are calculated, what happens when a payment succeeds or fails. A good backend keeps those rules in one place so every app and screen behaves the same.",
        "Typical work includes designing a database, building REST or GraphQL APIs, adding login and roles, connecting payment providers and webhooks, sending emails and notifications, and making slow endpoints fast.",
      ],
    },
    process: { heading: "How hiring a Node.js developer works", steps: hireProcess("Node.js developer") },
    cost: {
      heading: "How much does a Node.js developer cost?",
      lead: `Hourly work is ${HOURLY}. A dedicated backend developer is ${MONTHLY}. Defined APIs can be built at a fixed price.`,
      startingPrice: from(dev.tiers[0].min) + "/hr",
      factors: [
        "New API or work on an existing one",
        "Database design and data migration",
        "Payments, webhooks and integrations",
        "Security and access rules",
      ],
    },
    pricingId: "dedicated-developers",
    related: { heading: "Backends I've built", items: [proof.sarah, proof.cartonxpert, proof.makkah] },
    guides: {
      heading: "Read before you hire",
      items: [
        { title: "Does my app need a backend?", desc: "What a backend does and when you need one.", href: "/blog/does-my-app-need-a-backend" },
        { title: "Who owns the code?", desc: "Keeping your backend in your accounts.", href: "/blog/who-owns-the-code" },
        { title: "Fixed price or hourly?", desc: "Choosing a contract for backend work.", href: "/blog/fixed-price-vs-hourly-development" },
      ],
    },
    trust: { heading: "Why teams hire Genikode for Node.js", points: sharedTrust },
    faqs: [
      { question: "Which databases do you work with?", answer: "Mostly SQL databases such as PostgreSQL and MySQL. I can also work with existing Firebase or MongoDB projects." },
      { question: "Can you build the API for our mobile app?", answer: "Yes. I design the API around the app's screens, with authentication, push notification triggers and file uploads." },
      { question: "Can you integrate payment providers?", answer: "Yes. I connect payment providers and handle their webhooks so orders, subscriptions and refunds stay in sync with your database." },
      { question: "Can you fix a slow or unreliable backend?", answer: "Yes. I find the slow queries and endpoints, add the missing indexes, caching or background jobs, and set up error tracking so problems show up before customers notice." },
    ],
  },

  // ───────────────────────────────────────── Hire: React Native
  {
    slug: "hire-react-native-developers",
    parent: HIRE,
    serviceType: "Hire React Native Developers",
    metaTitle: "Hire a React Native Developer for iOS and Android",
    metaDescription: `Hire a senior React Native developer at ${HOURLY} or ${MONTHLY}. iPhone and Android apps from one codebase, store releases, push notifications and fixes.`,
    h1: "Want to hire a React Native developer for your iPhone and Android app?",
    intro:
      "Hire me as your React Native developer. I build and maintain iPhone and Android apps from one TypeScript codebase: new features, store releases, push notifications, crash fixes and upgrades to newer React Native versions.",
    definition: {
      heading: "What does a React Native developer do?",
      lead: "A React Native developer builds mobile apps that run on both iPhone and Android from one shared codebase, using React and TypeScript.",
      body: [
        "One codebase means features ship to both platforms together and you pay for one team instead of two. Where a platform needs something special, such as a native module or platform-specific design, it is handled inside the same project.",
        "Typical work includes building screens from designs, offline support, push notifications, in-app purchases, camera and maps, App Store and Google Play releases, and upgrading old React Native projects.",
      ],
    },
    process: { heading: "How hiring a React Native developer works", steps: hireProcess("React Native developer") },
    cost: {
      heading: "How much does a React Native developer cost?",
      lead: `Hourly work is ${HOURLY}, a dedicated mobile developer is ${MONTHLY}, and new apps can be quoted at a fixed price from ${APP_START}.`,
      startingPrice: from(dev.tiers[0].min) + "/hr",
      factors: [
        "New app, new features or maintenance",
        "Native modules and device features",
        "Store releases and review fixes",
        "State of the existing project",
      ],
    },
    pricingId: "dedicated-developers",
    related: {
      heading: "Related pages",
      items: [
        { title: "React Native development", desc: "How I build apps with React Native.", href: "/react-native-development" },
        proof.welab,
        { title: "Mobile app development", desc: "Full app projects at a fixed price.", href: "/mobile-app-development" },
      ],
    },
    guides: {
      heading: "Read before you hire",
      items: [
        { title: "How much does a React Native developer cost?", desc: "Rates by region and model.", href: "/blog/hire-react-native-developer-cost" },
        { title: "React Native or Flutter?", desc: "Which cross-platform option to pick.", href: "/blog/react-native-vs-flutter" },
        { title: "How much does app maintenance cost?", desc: "What keeping an app running costs each year.", href: "/blog/app-maintenance-cost" },
      ],
    },
    trust: { heading: "Why teams hire Genikode for React Native", points: sharedTrust },
    faqs: [
      { question: "Do you use Expo?", answer: "Expo suits most new apps, so I use it where it fits: it speeds up builds and updates, and native modules can still be added. I also work on bare React Native projects." },
      { question: "Can you take over an app another developer built?", answer: "Yes. I review the project, get it building on current tools, fix crashes and then continue with new features." },
      { question: "Do you handle App Store and Google Play releases?", answer: "Yes, including builds, store listings, review responses and staged rollouts, all under your developer accounts." },
      { question: "Can you upgrade an old React Native app?", answer: "Yes. Upgrades are planned in steps, testing on real devices at each step, so the app keeps working throughout." },
    ],
  },

  // ───────────────────────────────────────── Hire: full-stack
  {
    slug: "hire-full-stack-developers",
    parent: HIRE,
    serviceType: "Hire Full-Stack Developers",
    metaTitle: "Hire a Full-Stack Developer for Web and Mobile",
    metaDescription: `Hire a senior full-stack developer at ${HOURLY} or ${MONTHLY}. Frontend, backend, database and deployment handled by one person who owns the feature.`,
    h1: "Need to hire a full-stack developer who can own a feature from database to screen?",
    intro:
      "Hire me as your full-stack developer. I take a feature from the database to the API to the screen, on web with Next.js and on mobile with React Native, and deploy it. Fewer handovers, fewer meetings and faster releases.",
    definition: {
      heading: "What does a full-stack developer do?",
      lead: "A full-stack developer works on every layer of an application: the user interface, the backend logic and API, the database and the deployment.",
      body: [
        "Full-stack developers are most valuable for startups and small teams, where one person can design a table, write the API and build the screen without waiting on anyone else.",
        "My stack is TypeScript throughout: Next.js and React for web, React Native for mobile, Node.js for APIs, and SQL databases, deployed on modern cloud hosting.",
      ],
    },
    process: { heading: "How hiring a full-stack developer works", steps: hireProcess("full-stack developer") },
    cost: {
      heading: "How much does a full-stack developer cost?",
      lead: `Hourly work is ${HOURLY}. A dedicated full-stack developer is ${MONTHLY}, often less than one local hire for one layer of the stack.`,
      startingPrice: from(dev.tiers[0].min) + "/hr",
      factors: [
        "Web, mobile or both",
        "Hours per week",
        "Existing codebase or new product",
        "Infrastructure and DevOps needs",
      ],
    },
    pricingId: "dedicated-developers",
    related: { heading: "Full products I've built", items: [proof.cartonxpert, proof.sarah, proof.makkah] },
    guides: {
      heading: "Read before you hire",
      items: [
        { title: "Hiring software developers in Pakistan", desc: "Rates, time zones and vetting.", href: "/blog/hire-software-developers-in-pakistan" },
        { title: "Freelancer, agency or in-house?", desc: "Which model suits your stage.", href: "/blog/freelancer-vs-agency-vs-in-house" },
        { title: "How to prevent scope creep", desc: "Keep a build on budget.", href: "/blog/how-to-prevent-scope-creep" },
      ],
    },
    trust: { heading: "Why startups hire Genikode for full-stack work", points: sharedTrust },
    faqs: [
      { question: "Can one developer really handle the whole stack?", answer: "For most startups and internal tools, yes. When a project needs more hands, I say so and help you plan the extra roles." },
      { question: "Can you set up hosting and deployment?", answer: "Yes. I set up hosting, databases, environment settings and automatic deployments in your accounts." },
      { question: "Do you write tests?", answer: "Yes, focused on what breaks expensively: payments, permissions and core business rules." },
      { question: "Can you work alongside our existing developers?", answer: "Yes. I follow your branching, review and release process, and pick up whichever layer is most behind." },
    ],
  },

  // ───────────────────────────────────────── Hire: UI/UX
  {
    slug: "hire-ui-ux-designers",
    parent: HIRE,
    serviceType: "Hire UI/UX Designers",
    metaTitle: "Hire a UI/UX Designer for Your App or Website",
    metaDescription: `Hire a UI/UX designer who also builds: user flows, wireframes, high-fidelity UI and prototypes. UX audits from ${formatTierPrice(uiux.tiers[0])}.`,
    h1: "Need to hire a UI/UX designer whose designs can actually be built?",
    intro:
      "Hire me for UI/UX design on your app, web app or website. User flows, wireframes, high-fidelity screens, clickable prototypes and design systems, designed by someone who also writes the code, so nothing is lost at handover.",
    definition: {
      heading: "What does a UI/UX designer do?",
      lead: "A UI/UX designer decides how a product works and looks: the steps people take (UX) and the screens, type, colour and components they see (UI).",
      body: [
        "Good UX design removes friction: fewer steps to sign up, clearer choices, forms that do not fight the user. Good UI design makes the product look trustworthy and consistent on every screen size.",
        "Because I build what I design, the screens come with real states (loading, empty, error), realistic content and components that map directly to code.",
      ],
    },
    process: {
      heading: "How a design engagement works",
      steps: [
        { title: "Understand the users", desc: "Who uses the product, what they are trying to do and where they get stuck today." },
        { title: "Flows and wireframes", desc: "The steps and layout of each screen, agreed before any colour or polish." },
        { title: "High-fidelity UI", desc: "Final screens and a component library, in Figma, for every key state." },
        { title: "Prototype and handover", desc: "A clickable prototype to test, then specs, or I build it myself." },
      ],
    },
    cost: {
      heading: "How much does it cost to hire a UI/UX designer?",
      lead: `A UX audit of an existing product is ${formatTierPrice(uiux.tiers[0])}. Designing a new product or full redesign is ${formatTierPrice(uiux.tiers[1])}.`,
      startingPrice: from(uiux.tiers[0].min),
      factors: [
        "Audit of an existing product or a new design",
        "Number of screens and user flows",
        "Design system and component library",
        "Prototype and user testing",
      ],
    },
    pricingId: "ui-ux",
    related: {
      heading: "Related services",
      items: [
        { title: "UI/UX design service", desc: "Design packages and process.", href: "/service/ui-ux" },
        { title: "Prototyping", desc: "Clickable prototypes for users and investors.", href: "/service/prototyping" },
        { title: "Web app development", desc: "I can build the designs too.", href: "/web-app-development" },
      ],
    },
    guides: {
      heading: "Read before you hire",
      items: [
        { title: "How much does UI/UX design cost?", desc: "Prices for audits, redesigns and new products.", href: "/blog/ui-ux-design-cost" },
        { title: "Why software projects fail in the design phase", desc: "Design decisions that cost the most later.", href: "/blog/why-software-projects-fail-design-phase" },
        { title: "What is the software design phase?", desc: "What happens between scope and code.", href: "/blog/software-design-phase" },
      ],
    },
    trust: { heading: "Why teams hire Genikode for design", points: sharedTrust },
    faqs: [
      { question: "Which tools do you design in?", answer: "Usually Figma, with shared files and a component library that stay in your account." },
      { question: "Can you build the designs as well?", answer: "Yes. That is the main reason teams hire me: the same person designs and builds, so the finished product matches the design." },
      { question: "Can you improve an existing app instead of redesigning it?", answer: "Yes. A UX audit finds the biggest problems and gives you a prioritised list of fixes, which is often better value than a full redesign." },
      { question: "Do you design for accessibility?", answer: "Yes. Contrast, text size, focus states and touch targets are checked as part of every design." },
    ],
  },
];

export const getServicePage = (slug: string) => servicePages.find((p) => p.slug === slug);

/** Top-level pages (services and hire), served by src/app/[slug]. */
export const topLevelPages = servicePages.filter((p) => !p.slug.includes("/"));
/** Mobile app pages, served by src/app/mobile-app-development/[slug]. */
export const mobilePages = servicePages.filter((p) => p.slug.startsWith("mobile-app-development/"));
