import type { PostInput } from "./types";
import { P } from "./prices";

export const webPostsA: PostInput[] = [
  // ─────────────────────────────────────────────── E-commerce website cost
  {
    slug: "ecommerce-website-cost",
    related: [
      { title: "Custom online store development", href: "/industries/ecommerce-website-development" },
      { title: "Web development services", href: "/web-development" },
      { title: "Services & pricing (USD)", href: "/services" },
    ],
    updated: "2026-12-12",
    category: "web",
    metaTitle: "How Much Does an E-commerce Website Cost in 2027?",
    metaDescription: `E-commerce website cost in 2027: Shopify vs custom, what drives the price, and USD ranges from ${P.webBusiness} for a small store to ${P.webApp} custom.`,
    h1: "How much does an e-commerce website cost in 2027?",
    keywords: ["ecommerce website cost", "online store development cost", "custom ecommerce website price", "shopify vs custom store"],
    intro:
      "An online store is not just a website with prices on it. It has to show products well, take payments safely, send order emails, handle shipping and returns, and keep stock in sync. Each of those pieces adds work — which is why e-commerce quotes range so widely. Here is how to work out what your store should cost.",
    shortAnswer: `A small online store built on a hosted platform typically costs ${P.webBusiness} to design and set up. A custom e-commerce website with its own checkout logic, subscriptions, multiple sellers or ERP integration usually costs ${P.webApp}. Expect platform, payment and app fees of roughly $40–$300 a month on top.`,
    sections: [
      {
        heading: "E-commerce website cost by store type",
        table: {
          head: ["Store type", "Typical build cost", "Best for"],
          rows: [
            ["Hosted store (e.g. Shopify) with custom theme", P.webBusiness, "Up to a few hundred products, standard checkout"],
            ["Headless store (Next.js front end + Shopify or similar)", `${P.webBusiness} to the lower web-app range`, "Brands that need speed, custom design and strong SEO"],
            ["Fully custom e-commerce platform", P.webApp, "Marketplaces, subscriptions, B2B pricing, complex rules"],
          ],
        },
        after: ["Most new stores should start on a hosted platform. You only need a fully custom build when the way you sell doesn't fit a standard checkout."],
      },
      {
        heading: "What makes an online store more expensive",
        bullets: [
          "Product count and variants — sizes, colours and bundles multiply setup and data entry.",
          "Custom product pages — configurators, size guides, 3D views or personalisation.",
          "Checkout rules — B2B pricing, minimum orders, deposits, pre-orders or subscriptions.",
          "Multiple currencies, languages and tax regions.",
          "Integrations — inventory or ERP sync, accounting, shipping labels, marketing tools.",
          "Product photography and copywriting, if you don't have them.",
        ],
      },
      {
        heading: "Running costs to budget for",
        bullets: [
          "Platform subscription: hosted platforms start at roughly $30–$40 a month and rise with features.",
          "Payment processing: card fees of around 2–3% plus a small fixed fee per transaction are typical.",
          "Apps and plugins: reviews, upsells, subscriptions and shipping apps often cost $10–$50 a month each.",
          "Domain, email and maintenance.",
        ],
        after: ["A custom store avoids platform subscription fees but needs its own hosting and more maintenance, so it is not automatically cheaper to run."],
      },
      {
        heading: "Shopify or a custom store: how to decide",
        paragraphs: [
          "Choose a hosted platform if you sell physical products with a normal cart and checkout, want to launch quickly, and are happy to work within its rules. It is the lowest-risk route for most new stores.",
          "Choose a custom or headless build when page speed and SEO are a competitive advantage, when your checkout logic is unusual, or when the store has to work closely with your own stock, booking or ERP system.",
        ],
      },
      {
        heading: "How Genikode builds online stores",
        paragraphs: [
          "I start by asking how you actually sell — not which platform is fashionable. Many clients are best served by a hosted store with a fast, custom design; some need a Next.js storefront connected to their own inventory or ERP. You get a fixed USD quote either way, and the store, domain and payment accounts are set up in your name.",
        ],
      },
    ],
    faqs: [
      { question: "How much does a small e-commerce website cost?", answer: `A small online store with a custom design on a hosted platform typically costs ${P.webBusiness}, plus monthly platform and payment fees.` },
      { question: "Is Shopify cheaper than a custom e-commerce website?", answer: "Usually yes to start. A custom store makes sense when your checkout rules, integrations or performance needs go beyond what a hosted platform does well." },
      { question: "How long does it take to build an online store?", answer: "A store on a hosted platform usually takes 3–6 weeks. A custom e-commerce platform takes 2–4 months depending on features." },
    ],
  },

  // ─────────────────────────────────────────────── Website redesign cost
  {
    slug: "website-redesign-cost",
    updated: "2026-12-12",
    category: "web",
    metaTitle: "How Much Does a Website Redesign Cost in 2027?",
    metaDescription: `What a website redesign costs in 2027, when to redesign versus refresh, and how to keep your Google rankings. Redesigns typically cost ${P.webStarter} to ${P.webBusiness}.`,
    h1: "How much does a website redesign cost?",
    keywords: ["website redesign cost", "website redesign price", "how much to redesign a website", "redesign without losing seo"],
    intro:
      "A redesign is usually cheaper than a first build because the content, structure and goals already exist. But a careless redesign can also wipe out years of Google rankings overnight. This guide covers what a redesign should cost and how to do one without losing traffic.",
    shortAnswer: `A website redesign typically costs ${P.webStarter} for a small site and ${P.webBusiness} for a 5–15 page business site with a CMS. A visual refresh of an existing site can cost less. The biggest risk is not the price but lost search rankings, which proper redirects and on-page SEO prevent.`,
    sections: [
      {
        heading: "Redesign, refresh or rebuild?",
        table: {
          head: ["Option", "What changes", "Typical cost"],
          rows: [
            ["Refresh", "Colours, fonts, images and a few layouts on the same platform", "Often below the starter range"],
            ["Redesign", "New design and structure, content carried over", `${P.webStarter} – ${P.webBusiness}`],
            ["Rebuild", "New design, new platform, new features", `${P.webBusiness} or web-app pricing`],
          ],
        },
      },
      {
        heading: "Signs your website needs a redesign",
        bullets: [
          "It looks broken or cramped on a phone.",
          "Pages take more than a few seconds to load.",
          "Visitors arrive but don't call, book or buy.",
          "Your services, pricing or brand have changed and the site no longer matches.",
          "Every small change needs a developer.",
          "It still runs on an outdated theme or plugin stack that worries you.",
        ],
      },
      {
        heading: "How to redesign without losing Google rankings",
        bullets: [
          "Export a list of every current URL and which pages get search traffic before you start.",
          "Keep URLs the same where you can; 301-redirect every URL that changes to its closest new page.",
          "Carry over page titles, headings and content that already rank — improve them, don't delete them.",
          "Keep structured data, and submit the new sitemap in Google Search Console at launch.",
          "Watch Search Console for 404s and drops in the first weeks and fix them quickly.",
        ],
      },
      {
        heading: "What a redesign quote should include",
        bullets: [
          "A review of what works and what doesn't on the current site.",
          "New design for each page template, approved before development.",
          "Content migration and redirect mapping.",
          "Speed, mobile and SEO checks before launch.",
          "Training if you'll edit the site yourself.",
        ],
      },
      {
        heading: "How Genikode handles redesigns",
        paragraphs: [
          "Every Genikode redesign starts with a redirect and SEO map, so the pages that already bring you customers keep their rankings. I rebuild on Next.js for speed, keep the URLs that matter, and give you a fixed price before work starts.",
        ],
      },
    ],
    faqs: [
      { question: "How often should a website be redesigned?", answer: "Most business sites benefit from a redesign every three to five years, or sooner if the business, brand or technology has changed." },
      { question: "Will a redesign hurt my SEO?", answer: "Not if URLs are preserved or redirected, ranking content is kept, and the new site is fast and well structured. Many redesigns improve rankings." },
      { question: "Can I keep my content and just change the design?", answer: "Yes. Reusing existing content is the main reason redesigns cost less than new builds." },
    ],
  },

  // ─────────────────────────────────────────────── Maintenance cost
  {
    slug: "website-maintenance-cost",
    updated: "2026-12-12",
    category: "web",
    metaTitle: "Website Maintenance Cost per Month in 2027",
    metaDescription: "How much website maintenance costs per month in 2027, what a maintenance plan should include, and when pay-as-you-go makes more sense than a retainer.",
    h1: "How much does website maintenance cost per month?",
    keywords: ["website maintenance cost", "website maintenance cost per month", "website maintenance plan", "website support cost"],
    intro:
      "A website isn't finished at launch. Software needs updates, content goes out of date and things occasionally break. The good news is that maintenance for a modern, well-built site is usually cheap. Here's what to expect and what you should actually pay for.",
    shortAnswer: `Website maintenance typically costs $0–$50 a month for a simple modern site that rarely changes, $50–$300 a month for a business site with regular updates, and more for e-commerce stores and web apps that need monitoring. Ad-hoc work is usually billed hourly — Genikode charges ${P.hourly}.`,
    sections: [
      {
        heading: "Typical maintenance costs by site type",
        table: {
          head: ["Site type", "Typical monthly cost", "Why"],
          rows: [
            ["Static or Next.js brochure site", "$0 – $50", "Few moving parts; little to patch"],
            ["WordPress business site", "$50 – $200", "Core, theme and plugin updates, backups, security"],
            ["Online store", "$100 – $500", "Payments, apps, stock and uptime matter daily"],
            ["Web application", "$200+", "Monitoring, bug fixes, dependency upgrades, small features"],
          ],
        },
      },
      {
        heading: "What a maintenance plan should include",
        bullets: [
          "Security and software updates.",
          "Automatic backups you can restore.",
          "Uptime monitoring with alerts.",
          "A set number of hours for small content or design changes.",
          "A monthly or quarterly report: speed, errors, and what was done.",
        ],
      },
      {
        heading: "Retainer or pay-as-you-go?",
        paragraphs: [
          "A monthly retainer makes sense when you change the site often or when downtime costs you sales. Pay-as-you-go is better for sites that rarely change — you pay only when you need something.",
          "Be wary of plans that charge a high fee for 'maintenance' on a site that has almost nothing to maintain. Ask what work was done each month.",
        ],
      },
      {
        heading: "How to keep maintenance costs low",
        bullets: [
          "Build on a modern framework with few third-party plugins.",
          "Use a CMS so your team can change text and images without a developer.",
          "Keep the domain, hosting and code in your own accounts so you can switch providers.",
        ],
      },
      {
        heading: "Maintenance at Genikode",
        paragraphs: [
          `Genikode websites are built with Next.js and very few plugins, so most clients don't need a monthly plan at all. When you need changes, I quote them at ${P.hourly} or as a small fixed price, and stores and web apps can have a monthly arrangement with monitoring.`,
        ],
      },
    ],
    faqs: [
      { question: "Do I need to pay for website maintenance?", answer: "Not always. Simple modern sites can run for long periods with minimal updates. Stores, WordPress sites and web apps need regular maintenance." },
      { question: "What happens if I don't maintain my website?", answer: "Outdated software can be hacked, features can break as browsers and services change, and stale content loses visitors' trust and search rankings." },
      { question: "Is hosting included in maintenance?", answer: "Sometimes. Ask whether hosting is in your name or the provider's — keeping it in your name makes switching easier." },
    ],
  },

  // ─────────────────────────────────────────────── How long to build
  {
    slug: "how-long-to-build-a-website",
    updated: "2026-12-12",
    category: "web",
    metaTitle: "How Long Does It Take to Build a Website? (2027)",
    metaDescription: `How long a website takes in 2027: ${P.webStarterTime} for a starter site, ${P.webBusinessTime} for a business site, ${P.webAppTime} for a web app.`,
    h1: "How long does it take to build a website?",
    keywords: ["how long to build a website", "website development timeline", "how long does web development take"],
    intro:
      "Most website delays aren't caused by coding. They come from waiting — for content, feedback, logins and decisions. Knowing the real timeline helps you plan a launch and spot a provider who is over-promising.",
    shortAnswer: `A professional starter website usually takes ${P.webStarterTime}, a 5–15 page business website ${P.webBusinessTime}, and a custom web application ${P.webAppTime}. Having your content ready and giving feedback within a few days is the fastest way to shorten any timeline.`,
    sections: [
      {
        heading: "Typical website timelines",
        table: {
          head: ["Project", "Typical timeline"],
          rows: [
            ["Landing page", "1–2 weeks"],
            ["Starter website (up to 5 pages)", P.webStarterTime],
            ["Business website with CMS", P.webBusinessTime],
            ["Online store", "3–8 weeks"],
            ["Custom web application", P.webAppTime],
          ],
        },
      },
      {
        heading: "Where the time goes",
        table: {
          head: ["Stage", "Share of a typical project"],
          rows: [
            ["Discovery and planning", "About 10%"],
            ["Design and approvals", "About 25–30%"],
            ["Development", "About 40%"],
            ["Content, testing and fixes", "About 15–20%"],
            ["Launch", "A day or two"],
          ],
        },
      },
      {
        heading: "What causes website delays",
        bullets: [
          "Text, photos or logos not ready when development starts.",
          "Feedback rounds that take weeks instead of days.",
          "Several decision-makers who disagree late in the project.",
          "New features added mid-project.",
          "Waiting for access to the domain, hosting or third-party accounts.",
        ],
      },
      {
        heading: "How to launch faster",
        bullets: [
          "Write or gather content while design is happening.",
          "Name one person to approve designs and content.",
          "Launch a focused first version, then add features.",
          "Send domain and account access in the first week.",
        ],
      },
      {
        heading: "Genikode's delivery approach",
        paragraphs: [
          "I agree a milestone plan before starting and show you working pages every week, so you always know where the project stands. If something on my side slips, I tell you early — not on the deadline day.",
        ],
      },
    ],
    faqs: [
      { question: "Can a website be built in a week?", answer: "A landing page or very simple site can be, if content is ready. Most custom business websites need two to six weeks to be done properly." },
      { question: "Why do some agencies quote months for a website?", answer: "Larger agencies have longer queues and more approval steps, and complex sites with many templates or integrations genuinely take longer." },
      { question: "Does a faster timeline cost more?", answer: "Rush deadlines usually cost more because your project has to take priority over other scheduled work." },
    ],
  },

  // ─────────────────────────────────────────────── Custom vs template
  {
    slug: "custom-website-vs-template",
    updated: "2026-12-12",
    category: "web",
    metaTitle: "Custom Website vs Template: Which Is Right for You?",
    metaDescription: "Custom website vs template in 2027: costs, speed, SEO, flexibility and when each option makes sense for a small business or startup.",
    h1: "Custom website vs template: which should you choose?",
    keywords: ["custom website vs template", "template website vs custom website", "is a custom website worth it"],
    intro:
      "Templates are cheap and fast. Custom websites cost more but fit your business exactly. Neither is always right — it depends on how much your website has to do for you. Here's a practical way to decide.",
    shortAnswer: `Use a template if you are testing an idea, have a tiny budget and need something online this week. Choose a custom website — from about ${P.webFrom} with Genikode — when the site has to win customers against competitors, load fast, rank on Google and grow with the business.`,
    sections: [
      {
        heading: "Side-by-side comparison",
        table: {
          head: ["", "Template", "Custom website"],
          rows: [
            ["Upfront cost", "Low (often under $200 plus your time)", `From ${P.webFrom}`],
            ["Time to launch", "Days", P.webStarterTime],
            ["Design", "Looks like thousands of other sites", "Built around your brand and customers"],
            ["Speed", "Often slowed by unused features", "Only what you need, so it loads fast"],
            ["SEO control", "Limited by the theme", "Full control of structure and markup"],
            ["Growth", "Hard to extend beyond the theme", "Add features as you grow"],
          ],
        },
      },
      {
        heading: "When a template is the right call",
        bullets: [
          "You are validating a business idea and may change direction soon.",
          "You need a simple online presence and almost no budget.",
          "You are comfortable doing setup and updates yourself.",
        ],
      },
      {
        heading: "When a custom website pays for itself",
        bullets: [
          "Your website is a main source of leads or sales.",
          "Competitors look more credible online than you do.",
          "You need booking, quoting, member areas or integrations.",
          "You want to rank on Google for competitive searches.",
        ],
      },
      {
        heading: "The middle ground",
        paragraphs: [
          "A custom design built on proven components gives you most of the benefit of custom work at a lower price. That's how Genikode keeps starter sites affordable: the design is yours, the underlying building blocks are battle-tested.",
        ],
      },
      {
        heading: "What you get from Genikode",
        paragraphs: [
          `A custom-designed, mobile-first website built with Next.js, on-page SEO set up, analytics connected, and the code and hosting in your name. Starter sites are ${P.webStarter} and launch in ${P.webStarterTime}.`,
        ],
      },
    ],
    faqs: [
      { question: "Is a custom website worth it for a small business?", answer: "If your website brings in customers, usually yes — better design, speed and SEO convert more visitors. If it's only a digital business card, a template can be enough." },
      { question: "Can I move from a template to a custom site later?", answer: "Yes. Your content carries over, and URLs can be redirected so you keep search rankings." },
      { question: "Are templates bad for SEO?", answer: "Not always, but many are heavy and slow, and limit control over page structure, which can hold rankings back." },
    ],
  },

  // ─────────────────────────────────────────────── WordPress vs Next.js
  {
    slug: "wordpress-vs-nextjs",
    updated: "2026-12-12",
    category: "web",
    metaTitle: "WordPress vs Next.js for a Business Website (2027)",
    metaDescription: "WordPress vs Next.js compared for business websites: speed, security, SEO, editing, maintenance and cost — and which one to choose in 2027.",
    h1: "WordPress vs Next.js: which is better for a business website?",
    keywords: ["wordpress vs nextjs", "next.js vs wordpress for business", "nextjs website", "is wordpress outdated"],
    intro:
      "WordPress powers a huge share of the web and is easy to edit. Next.js is a modern React framework that produces very fast sites and web apps. Both are good tools; they suit different needs. Here is an honest comparison.",
    shortAnswer: "Choose WordPress if non-technical staff need to publish lots of content and you want the largest plugin ecosystem. Choose Next.js if speed, security, SEO and future features (accounts, dashboards, apps) matter more — it can still use a friendly CMS for editing.",
    sections: [
      {
        heading: "Quick comparison",
        table: {
          head: ["", "WordPress", "Next.js"],
          rows: [
            ["Speed", "Depends heavily on theme and plugins", "Fast by default; pages are pre-rendered"],
            ["Security", "Popular target; needs regular plugin updates", "Small attack surface; no plugin sprawl"],
            ["Editing", "Built-in editor", "Add a headless CMS for editing"],
            ["Features", "Plugins for almost everything", "Custom features built cleanly in code"],
            ["Maintenance", "Ongoing updates required", "Low for content sites"],
            ["Growing into an app", "Difficult", "Natural — same framework"],
          ],
        },
      },
      {
        heading: "When WordPress makes sense",
        bullets: [
          "You publish many blog posts or news articles every week.",
          "You rely on a specific WordPress plugin with no good alternative.",
          "You already have a team trained on WordPress.",
        ],
      },
      {
        heading: "When Next.js makes sense",
        bullets: [
          "Page speed and Core Web Vitals affect your sales or rankings.",
          "You want fewer security worries and less maintenance.",
          "The website may later need logins, dashboards or a mobile app sharing the same backend.",
          "You want full control over design and structured data.",
        ],
      },
      {
        heading: "What about editing content?",
        paragraphs: [
          "The common worry about Next.js is that only developers can edit it. That isn't true when it's paired with a headless CMS: your team edits pages in a friendly dashboard, and the site updates automatically.",
        ],
      },
      {
        heading: "Why Genikode builds with Next.js",
        paragraphs: [
          "I build most sites with Next.js because it gives clients fast, secure websites that search engines and AI tools read easily, and it lets the site grow into a web app without starting over. If WordPress is genuinely the better fit for you, I'll say so on the first call.",
        ],
      },
    ],
    faqs: [
      { question: "Is Next.js better for SEO than WordPress?", answer: "Next.js makes it easier to achieve fast load times and clean markup, which help SEO. A well-optimised WordPress site can also rank well; the difference is how much work it takes." },
      { question: "Is Next.js more expensive than WordPress?", answer: "Initial builds are similar for custom work. Next.js sites often cost less to maintain because there are fewer plugins to update." },
      { question: "Can I move from WordPress to Next.js?", answer: "Yes. Content can be migrated and old URLs redirected so you keep your rankings." },
    ],
  },

  // ─────────────────────────────────────────────── Website vs web app
  {
    slug: "website-vs-web-app",
    updated: "2026-12-12",
    category: "web",
    metaTitle: "Website vs Web App: What's the Difference? (2027)",
    metaDescription: `The difference between a website and a web application, with examples, and why it matters for cost: websites from ${P.webFrom}, web apps ${P.webApp}.`,
    h1: "What is the difference between a website and a web app?",
    keywords: ["website vs web app", "web application vs website", "what is a web app", "web app development cost"],
    intro:
      "Many quotes go wrong because the buyer asks for 'a website' while describing a web application. The two are built differently, take different amounts of time and cost very different amounts. Here's how to tell which one you need.",
    shortAnswer: `A website mainly shows information — pages people read. A web app lets people do things: log in, manage data, book, pay or collaborate. Websites typically cost ${P.webStarter}–${P.webBusiness}; web applications typically cost ${P.webApp} because of accounts, databases and business logic.`,
    sections: [
      {
        heading: "The simple test",
        paragraphs: [
          "Ask: does each visitor see the same thing, or their own data? If everyone sees the same pages, it's a website. If people log in and see their own orders, bookings, documents or dashboards, it's a web app.",
        ],
      },
      {
        heading: "Examples",
        table: {
          head: ["Website", "Web app"],
          rows: [
            ["Company site with services and contact form", "Client portal where customers track their projects"],
            ["Restaurant site with menu and location", "Online ordering with kitchen dashboard"],
            ["Clinic site with doctor profiles", "Patient booking with reminders and records"],
            ["Blog or news site", "SaaS tool with subscriptions and teams"],
          ],
        },
      },
      {
        heading: "Why web apps cost more",
        bullets: [
          "User accounts, passwords, roles and permissions.",
          "A database and the logic that keeps it correct.",
          "Admin panels to manage users and data.",
          "Payments, notifications and integrations.",
          "More testing, because more can go wrong.",
        ],
      },
      {
        heading: "Start small, grow later",
        paragraphs: [
          "Many businesses start with a website and add web-app features over time — a booking form becomes a booking system, a contact form becomes a client portal. Building on a framework like Next.js makes that growth possible without a rebuild.",
        ],
      },
      {
        heading: "How Genikode can help",
        paragraphs: [
          `I build both. On a free call I'll tell you which one you actually need, and if it's a web app, I can help you define a smaller first version so you launch at the short end of the usual ${P.webAppTime} instead of waiting for everything at once.`,
        ],
      },
    ],
    faqs: [
      { question: "Is a web app the same as a mobile app?", answer: "No. A web app runs in the browser; a mobile app is installed from an app store. One backend can serve both." },
      { question: "How long does a web app take to build?", answer: `Typically ${P.webAppTime}, depending on features and integrations.` },
      { question: "Can a website become a web app later?", answer: "Yes, especially if it's built on a framework designed for both, such as Next.js." },
    ],
  },

  // ─────────────────────────────────────────────── SaaS cost
  {
    slug: "saas-development-cost",
    category: "web",
    updated: "2026-12-12",
    metaTitle: "How Much Does It Cost to Build a SaaS Product in 2027?",
    metaDescription: `SaaS development cost in 2027: MVP vs full product, features that drive price, ongoing costs, and real ranges from ${P.webApp} for a custom SaaS web app.`,
    h1: "How much does it cost to build a SaaS product?",
    keywords: ["how much does it cost to build a saas product", "saas development cost", "cost to build saas", "saas mvp cost", "build a saas product"],
    intro:
      "A SaaS product is a web application people pay for monthly. Building one means accounts, subscriptions, a reliable backend and an admin side — plus the core feature that makes people pay. The good news: you don't need to build everything before your first customer.",
    shortAnswer: `A focused SaaS MVP with sign-up, billing and one core workflow typically costs at the lower end of ${P.webApp} with an offshore studio like Genikode. A more complete product with teams, roles, integrations and reporting sits higher in that range or above. Plan for hosting, email and payment fees from day one.`,
    sections: [
      {
        heading: "What every SaaS needs",
        bullets: [
          "Sign-up, login, password reset and account settings.",
          "Subscriptions and billing through a payment provider.",
          "The core feature — the thing customers pay for.",
          "An admin panel to see users, subscriptions and problems.",
          "Transactional emails: welcome, receipts, alerts.",
          "Analytics so you know what people actually use.",
        ],
      },
      {
        heading: "MVP versus full product",
        table: {
          head: ["", "SaaS MVP", "Growth-stage SaaS"],
          rows: [
            ["Scope", "One core workflow, one user type", "Teams, roles, integrations, reporting"],
            ["Price guide", `Lower end of ${P.webApp}`, `Upper end of ${P.webApp} and beyond`],
            ["Timeline", "6–10 weeks", "3–6 months, then ongoing"],
          ],
        },
      },
      {
        heading: "Features that add the most cost",
        bullets: [
          "Team accounts with roles and permissions.",
          "Real-time collaboration or chat.",
          "Integrations with other tools (CRMs, calendars, accounting).",
          "Usage-based billing.",
          "AI features that call external models.",
          "Compliance needs such as audit logs or data residency.",
        ],
      },
      {
        heading: "How many customers do you need to break even?",
        paragraphs: [
          "Divide the build cost by what one customer pays you in a year. If version one costs $6,000 and customers pay $25 per month, each brings in $300 a year, so 20 customers cover the build in the first year, before hosting, payment fees and marketing.",
          "If that number looks impossible, change the price or cut the first version before you start building. It is the cheapest decision you will make.",
        ],
      },
      {
        heading: "What to build first, and what to fake",
        bullets: [
          "Build the one feature people will pay for, plus sign-up and billing.",
          "Do onboarding by hand, on a call, for your first customers.",
          "Send reports by email before you build a reporting screen.",
          "Skip team accounts until a customer asks to pay for them.",
        ],
        after: ["Not sure people want it? [Validate the idea](/blog/validate-app-idea) first."],
      },
      {
        heading: "Ongoing costs",
        bullets: [
          "Hosting and database — small at launch, growing with users.",
          "Email sending and file storage.",
          "Payment processing fees on each subscription.",
          "Continued development: most SaaS products keep shipping every month.",
        ],
      },
      {
        heading: "Building your SaaS with Genikode",
        paragraphs: [
          `I help founders cut the first version down to what proves the idea, build it in milestones with Next.js and Node.js, and keep billing, data and code in the founder's own accounts. If you need ongoing work after launch, you can continue on a fixed-scope basis or with a dedicated developer at ${P.dedicated}.`,
        ],
      },
    ],
    faqs: [
      { question: "Can I build a SaaS for under $5,000?", answer: "A tightly scoped MVP with one core workflow can be, with an offshore studio. More features or user types push the price up." },
      { question: "Should I use no-code tools for my SaaS?", answer: "No-code can validate demand cheaply. Many founders move to custom code once they have paying users and need performance, control or integrations." },
      { question: "Who owns my SaaS code?", answer: "You should. Make sure your contract assigns all IP to you and the code lives in your own repository." },
    ],
  },

  // ─────────────────────────────────────────────── Landing page cost
  {
    slug: "landing-page-cost",
    category: "web",
    updated: "2026-12-12",
    metaTitle: "How Much Does a Landing Page Cost in 2027?",
    metaDescription: `Landing page cost in 2027: template vs custom, what affects price, and what makes a landing page convert. Custom landing pages start from ${P.webFrom}.`,
    h1: "How much does a landing page cost?",
    keywords: ["how much does a landing page cost", "how much is a landing page", "how much does it cost to build a landing page", "landing page cost", "landing page design price", "custom landing page", "high converting landing page"],
    intro:
      "A landing page has one job: get a visitor to take one action — book, sign up, buy or call. Because it's a single page, it's one of the cheapest things to build. Because it carries your marketing spend, it's also one of the most important to get right.",
    shortAnswer: `A template landing page can cost under $200 plus your time. A custom-designed, fast landing page built by a studio typically starts from ${P.webFrom}, rising with copywriting, animations, A/B variants and integrations with your CRM or booking tool.`,
    sections: [
      {
        heading: "Landing page cost by option",
        table: {
          head: ["How you build it", "Typical cost", "Best for"],
          rows: [
            ["Template, done yourself", "Under $200, plus your time", "Testing an idea quickly"],
            ["Custom page by a studio (Genikode)", `From ${P.webFrom}`, "Paid ads and serious launches"],
            ["Small website with several pages (Genikode)", P.webStarter, "More than one service or audience"],
          ],
        },
        after: ["Advertising, paid photos and a domain name are separate in every option."],
      },
      {
        heading: "How to know what a landing page is worth to you",
        paragraphs: [
          "Work backwards from one customer. Say you spend $500 on ads, 500 people visit, and 10 of them contact you. Each lead costs $50. If a clearer, faster page turns 20 of the same visitors into leads, each one costs $25, and the page pays for itself within a few campaigns.",
          "These numbers are an example. Put in your own ad spend and the value of one customer before you decide what to pay.",
        ],
      },
      {
        heading: "What drives landing page cost",
        bullets: [
          "Custom design versus an adapted template.",
          "Copywriting — persuasive writing is often worth paying for.",
          "Forms connected to your CRM, email list or booking calendar.",
          "Animations, video or interactive elements.",
          "Multiple versions for testing different headlines or offers.",
        ],
      },
      {
        heading: "What every high-converting landing page needs",
        bullets: [
          "A headline that says exactly what you offer and for whom.",
          "One clear call to action, repeated down the page.",
          "Proof: real results, real logos, real reviews — never invented ones.",
          "Answers to the top objections (price, time, risk).",
          "Fast loading on a phone; slow pages waste ad spend.",
        ],
      },
      {
        heading: "Landing page or full website?",
        paragraphs: [
          "If you're running a campaign for one offer, start with a landing page. If people need to explore several services, compare options or learn about your company, you need a website — and landing pages can be added to it for each campaign.",
        ],
      },
      {
        heading: "Mistakes that waste money",
        bullets: [
          "Sending ad traffic to your home page instead of a focused page.",
          "Too many links and choices.",
          "Forms that ask for more than you need.",
          "No tracking, so you can't tell what works.",
        ],
      },
      {
        heading: "Landing pages by Genikode",
        paragraphs: [
          "I design landing pages around a single action, build them to load fast on mobile, connect the form to the tools you already use and set up analytics so you can see conversions from day one. You get a fixed price before I start.",
        ],
      },
    ],
    faqs: [
      { question: "What is a good cost per landing page?", answer: `Under $200 is reasonable for a template you set up yourself while testing an offer. For a custom page built to convert, expect to start from ${P.webFrom}. Judge it by cost per lead: a page that converts twice as well halves what you pay for each enquiry.` },
      { question: "How much should I pay for a landing page?", answer: `Use a template under $200 while you are testing an idea. Once you pay for traffic, a custom page from ${P.webFrom} is usually worth it, because every visitor costs you money.` },
      { question: "How long does a landing page take?", answer: "Usually one to two weeks, including design, copy and revisions, if the offer is clear." },
      { question: "Can a landing page rank on Google?", answer: "It can, but landing pages are usually built for paid or social traffic. For organic search, a fuller page with more content often performs better." },
      { question: "Should my landing page be on my main domain?", answer: "Usually yes — it builds trust and keeps analytics simple." },
    ],
  },
];
