import type { PostInput } from "./types";
import { P } from "./prices";

export const appPostsB: PostInput[] = [
  // ─────────────────────────────────────────────── Publishing to stores
  {
    slug: "publish-app-app-store-google-play",
    updated: "2026-12-12",
    category: "apps",
    metaTitle: "How to Publish an App on the App Store & Google Play (2027)",
    metaDescription: "Step-by-step guide to publishing an app on the Apple App Store and Google Play in 2027: accounts, fees, review times, testing rules and common rejection reasons.",
    h1: "How do you publish an app on the App Store and Google Play?",
    keywords: ["publish app on app store", "how to publish app on google play", "app store submission", "app store rejection reasons"],
    intro:
      "Building the app is only part of launching it. Both stores have accounts to set up, policies to follow and reviews to pass. Planning these early avoids a stressful launch week.",
    shortAnswer: "To publish an app you need an Apple Developer Program membership ($99 a year) and a Google Play developer account ($25 one-time), store listings with screenshots and a privacy policy, and a build that passes review. Apple reviews most apps within a day or two; new personal Google Play accounts must currently run a closed test with at least 12 testers for 14 days before going public.",
    sections: [
      {
        heading: "Before you submit",
        bullets: [
          "Create developer accounts in your company's name (an organisation account needs a D-U-N-S number for Apple).",
          "Prepare an app name, icon, screenshots and description.",
          "Publish a privacy policy and fill in the data-safety and privacy questionnaires honestly.",
          "Provide a demo login so reviewers can test the app.",
          "Test on real devices, including older phones.",
        ],
      },
      {
        heading: "Apple App Store steps",
        bullets: [
          "Set up the app in App Store Connect.",
          "Upload a build and test it with TestFlight.",
          "Complete the listing, age rating and privacy details.",
          "Submit for review; respond quickly to any questions.",
        ],
      },
      {
        heading: "Google Play steps",
        bullets: [
          "Create the app in Play Console and complete the store listing.",
          "Fill in content rating, target audience and data-safety forms.",
          "Run internal and closed testing (required for new personal accounts).",
          "Promote the release to production.",
        ],
      },
      {
        heading: "Common rejection reasons",
        bullets: [
          "Crashes or broken features during review.",
          "Missing demo account or unclear instructions.",
          "Privacy disclosures that don't match what the app does.",
          "Apps that are just a website in a wrapper with no app-specific value.",
          "Digital purchases that bypass the stores' payment rules.",
        ],
      },
      {
        heading: "Genikode handles submission for you",
        paragraphs: [
          `Store submission is included in every Genikode app, from MVPs (${P.appMvp}) upward. We set up the listings in your accounts, handle reviewer questions and fix anything they flag.`,
        ],
      },
    ],
    faqs: [
      { question: "Can I publish under my company name?", answer: "Yes. Use an organisation developer account so the store shows your company as the seller." },
      { question: "How long does Google Play review take?", answer: "Reviews often take a few days, but the closed-testing period for new personal accounts adds at least two weeks." },
      { question: "Do I need a Mac to publish on the App Store?", answer: "Your developer handles builds; you only need access to App Store Connect in a browser." },
    ],
  },

  // ─────────────────────────────────────────────── Validate an idea
  {
    slug: "validate-app-idea",
    updated: "2026-12-12",
    category: "apps",
    metaTitle: "How to Validate an App Idea Before You Build (2027)",
    metaDescription: "Seven practical ways to validate an app idea before spending on development — interviews, landing pages, prototypes and pre-sales — and what counts as real validation.",
    h1: "How do you validate an app idea before building it?",
    keywords: ["validate app idea", "app idea validation", "test startup idea", "before building an app"],
    intro:
      "The most expensive app is one nobody uses. A few weeks of validation can tell you whether people want your idea, what they'd pay, and which features matter — before you spend thousands on development.",
    shortAnswer: `Validate an app idea by interviewing potential users about the problem, testing demand with a landing page and sign-ups, putting a clickable prototype in front of real users, and — the strongest signal — getting people to pay or pre-order. A clickable prototype costs ${P.prototype} and takes 2–4 weeks.`,
    sections: [
      {
        heading: "1. Talk to people with the problem",
        paragraphs: ["Interview 10–20 potential users. Ask how they solve the problem today, what it costs them and what they've tried. Don't pitch — listen. If nobody is actively trying to solve the problem, that's a warning."],
      },
      {
        heading: "2. Study the alternatives",
        paragraphs: ["Competitors are good news: they prove demand. Read their reviews to find what users complain about — that's your opening."],
      },
      {
        heading: "3. Build a landing page",
        paragraphs: ["Describe the app as if it exists, with a sign-up or waitlist form. Drive a small amount of targeted traffic and measure how many visitors sign up."],
      },
      {
        heading: "4. Test a clickable prototype",
        paragraphs: ["A prototype looks and feels like the app without code. Watching five users try it reveals confusing flows before they're expensive to change."],
      },
      {
        heading: "5. Ask for money",
        paragraphs: ["Pre-orders, deposits or a paid pilot are the strongest validation. Compliments are cheap; payment isn't."],
      },
      {
        heading: "6. Run the service manually",
        paragraphs: ["Deliver the outcome by hand — spreadsheets, messages, phone calls — for your first customers. You'll learn exactly what to automate."],
      },
      {
        heading: "7. Then build a focused MVP",
        paragraphs: [
          `Once you have evidence, build only the core workflow. Genikode can take you from prototype (${P.prototype}) to MVP (${P.appMvp}) with the same designs, so nothing is thrown away.`,
        ],
      },
    ],
    faqs: [
      { question: "How many interviews are enough?", answer: "Often 10–20, or until you keep hearing the same answers." },
      { question: "Is a waitlist real validation?", answer: "It's a useful signal, but payment or active usage is much stronger." },
      { question: "Should I protect my idea with an NDA?", answer: "Ideas are rarely stolen; execution matters more. Use NDAs for sensitive data, but don't let them slow down validation." },
    ],
  },

  // ─────────────────────────────────────────────── Monetization
  {
    slug: "app-monetization-models",
    updated: "2026-12-12",
    category: "apps",
    metaTitle: "How Do Apps Make Money? 7 Monetization Models (2027)",
    metaDescription: "The seven main ways apps make money — subscriptions, in-app purchases, ads, commissions, paid apps, freemium and B2B licensing — and how each affects your build.",
    h1: "How do apps make money? Choosing a monetization model",
    keywords: ["app monetization models", "how do apps make money", "subscription app", "in app purchases vs subscriptions"],
    intro:
      "How your app earns money affects its design, its features and even how app stores treat it. Decide early — retrofitting a business model is far more expensive than building for it from the start.",
    shortAnswer: "Apps mainly make money through subscriptions, one-time in-app purchases, advertising, commissions on transactions, paid downloads, freemium upgrades, or licensing to businesses. Subscriptions and transaction commissions are the most common models for business and marketplace apps.",
    sections: [
      {
        heading: "The seven models",
        table: {
          head: ["Model", "How it works", "Good for"],
          rows: [
            ["Subscription", "Recurring monthly or yearly fee", "Tools, content, fitness, SaaS"],
            ["In-app purchases", "Buy items, credits or upgrades", "Games, creative tools"],
            ["Advertising", "Show ads to free users", "High-volume consumer apps"],
            ["Commission", "Take a cut of each transaction", "Marketplaces, booking, delivery"],
            ["Paid app", "Pay once to download", "Niche professional tools"],
            ["Freemium", "Free core, paid premium features", "Productivity and SaaS"],
            ["B2B licensing", "Businesses pay per seat or location", "Workflow and management apps"],
          ],
        },
      },
      {
        heading: "Store payment rules",
        paragraphs: [
          "Apple and Google generally require digital goods and subscriptions sold inside the app to use their in-app payment systems, which take a commission. Physical goods and real-world services — food, rides, appointments — can use regular card payments. Rules differ by country and change over time, so check them for your market.",
        ],
      },
      {
        heading: "How the model shapes the build",
        bullets: [
          "Subscriptions need paywalls, trials, receipts and account management.",
          "Commissions need payment splitting and payouts.",
          "Ads need ad placements that don't ruin the experience.",
          "B2B licensing needs team accounts, roles and invoicing.",
        ],
      },
      {
        heading: "Choosing the right model",
        bullets: [
          "Charge where users get value — per booking, per month, per seat.",
          "Match what competitors have trained customers to expect.",
          "Start simple; add pricing tiers once you know who pays.",
        ],
      },
      {
        heading: "Building it in with Genikode",
        paragraphs: [
          `We design payments and subscriptions into the app from the first milestone, using store billing or a payment provider as the rules require. Business apps with payments and subscriptions typically sit at ${P.appBusiness}.`,
        ],
      },
    ],
    faqs: [
      { question: "Which monetization model makes the most money?", answer: "It depends on the app. Subscriptions give predictable revenue; commissions scale with transactions." },
      { question: "Can I avoid app store fees?", answer: "For physical goods and real-world services, yes. Digital goods sold in the app usually must use store billing." },
      { question: "Should my app be free?", answer: "Free downloads with paid upgrades or subscriptions are the most common approach for consumer apps." },
    ],
  },

  // ─────────────────────────────────────────────── PWA vs native
  {
    slug: "pwa-vs-native-app",
    updated: "2026-12-12",
    category: "apps",
    metaTitle: "PWA vs Native App: Which Should Your Business Build?",
    metaDescription: "Progressive web app vs mobile app in 2027: cost, features, app store presence, push notifications and offline use — and when a PWA is enough.",
    h1: "PWA vs mobile app: which does your business need?",
    keywords: ["pwa vs native app", "progressive web app vs mobile app", "pwa cost", "do i need a mobile app"],
    intro:
      "A progressive web app (PWA) is a website that behaves like an app: it can be added to the home screen, work offline and send notifications. It's cheaper than a store app — but it can't do everything an app can.",
    shortAnswer: `A PWA is enough when customers use your service occasionally, you don't need deep phone features, and you want one product for every device — it can be built for website or web-app prices. Choose a store app (from ${P.appFrom}) when you need App Store presence, reliable push notifications, background location, payments inside the app or frequent daily use.`,
    sections: [
      {
        heading: "Comparison",
        table: {
          head: ["", "PWA", "Mobile app (React Native)"],
          rows: [
            ["Install", "From the browser, no store", "App Store and Google Play"],
            ["Push notifications", "Supported, with more limits on iOS", "Full support"],
            ["Offline use", "Possible", "Full"],
            ["Phone features", "Limited (camera, basic location)", "Full (background location, Bluetooth, biometrics)"],
            ["Discoverability", "Search engines", "App stores + search"],
            ["Cost", "Lower", "Higher"],
          ],
        },
      },
      {
        heading: "When a PWA is the smart choice",
        bullets: [
          "Customers use it occasionally, such as ordering or booking now and then.",
          "Your budget covers one product, and it must work on every device.",
          "Search traffic matters more than app-store presence.",
        ],
      },
      {
        heading: "When you need a store app",
        bullets: [
          "Daily use, where the home-screen icon and notifications drive engagement.",
          "Background features: location tracking, fitness sensors, Bluetooth devices.",
          "Customers expect to find you in the app stores.",
        ],
      },
      {
        heading: "A common path",
        paragraphs: [
          "Many businesses start with a fast web app or PWA, learn how customers use it, then add React Native apps that share the same backend. Nothing built for the web version is wasted.",
        ],
      },
      {
        heading: "Genikode builds both",
        paragraphs: [
          "Because we work in Next.js and React Native, we can start with whichever fits your budget and add the other later on the same backend. We'll recommend the cheaper option if it genuinely does the job.",
        ],
      },
    ],
    faqs: [
      { question: "Do PWAs work on iPhone?", answer: "Yes. iPhones can install PWAs to the home screen, and home-screen web apps can receive push notifications on recent iOS versions." },
      { question: "Can a PWA be in the App Store?", answer: "Not directly. Apple expects store apps to offer app-specific value beyond a wrapped website." },
      { question: "Is a PWA cheaper to maintain?", answer: "Usually, because there's one codebase and no store releases." },
    ],
  },

  // ─────────────────────────────────────────────── AI in apps
  {
    slug: "add-ai-to-your-app-cost",
    updated: "2026-12-12",
    category: "apps",
    metaTitle: "How Much Does It Cost to Add AI to an App? (2027)",
    metaDescription: "What it costs to add AI features — chatbots, smart search, summaries, document reading — to an app or website in 2027: build cost, monthly AI usage costs and risks.",
    h1: "How much does it cost to add AI features to an app?",
    keywords: ["add ai to app cost", "ai chatbot development cost", "ai app development", "integrate ai into app"],
    intro:
      "Most businesses don't need to build their own AI model. They need to connect a proven model to their own data and workflows — answering customer questions, searching documents, summarising records or drafting messages. That's far cheaper than most people expect.",
    shortAnswer: `Adding a well-scoped AI feature to an existing app — such as a support chatbot, smart search or document summaries — is often days to a few weeks of work, priced at ${P.hourly} or as a fixed add-on. On top of that you pay the AI provider per use, which is usually small at low volume and grows with usage.`,
    sections: [
      {
        heading: "Common AI features",
        table: {
          head: ["Feature", "What it does", "Relative effort"],
          rows: [
            ["Support assistant", "Answers questions using your FAQs and documents", "Low to medium"],
            ["Smart search", "Finds results by meaning, not exact words", "Low to medium"],
            ["Summaries", "Condenses records, reports or conversations", "Low"],
            ["Document reading", "Extracts data from invoices, forms or PDFs", "Medium"],
            ["Workflow automation", "Drafts replies, classifies requests, routes tasks", "Medium to high"],
          ],
        },
      },
      {
        heading: "What drives the cost",
        bullets: [
          "How much of your own data the AI must use, and how clean it is.",
          "Accuracy requirements — anything customer-facing needs testing and guardrails.",
          "Whether the AI can take actions (book, refund, update records) or only answer.",
          "Privacy and data-handling needs.",
          "Usage volume, which drives monthly AI provider bills.",
        ],
      },
      {
        heading: "Risks to manage",
        bullets: [
          "AI can give confident wrong answers — limit it to your verified content and add a human hand-off.",
          "Don't send sensitive data to providers without checking their terms.",
          "Monitor costs, and cap usage per user.",
        ],
      },
      {
        heading: "Where AI adds most value",
        paragraphs: [
          "AI works best on top of clean, structured data. If your business still runs on scattered spreadsheets, a proper system comes first — then AI can summarise, search and automate on top of it.",
        ],
      },
      {
        heading: "AI features by Genikode",
        paragraphs: [
          "We add AI where it saves real time — support assistants trained on your own content, smart search, automatic reports — with a human check on anything that matters. We use AI ourselves to work faster, and every line we ship is reviewed by an engineer.",
        ],
      },
    ],
    faqs: [
      { question: "Do I need to train my own AI model?", answer: "Almost never. Most business features use existing models connected to your data." },
      { question: "How much do AI APIs cost per month?", answer: "It depends on usage. Small apps often spend little; high-volume features need cost monitoring and limits." },
      { question: "Can AI replace my support team?", answer: "It can handle common questions, but complex or sensitive cases should still reach a person." },
    ],
  },

  // ─────────────────────────────────────────────── Backend
  {
    slug: "does-my-app-need-a-backend",
    updated: "2026-12-12",
    category: "apps",
    metaTitle: "Does My App Need a Backend? Backend Explained Simply",
    metaDescription: "What an app backend is, when your mobile app needs one, the options (custom Node.js, BaaS), costs and why the admin panel matters as much as the app.",
    h1: "Does my app need a backend? A plain-English explanation",
    keywords: ["app backend", "does my app need a backend", "mobile app backend development", "backend vs frontend"],
    intro:
      "The app on the phone is only the visible part. Behind almost every useful app is a backend: the server, database and logic that store accounts, process orders and send notifications. Understanding it helps you read quotes and plan costs.",
    shortAnswer: "Your app needs a backend if users create accounts, data is shared between users or devices, you take payments, send notifications, or need an admin panel to manage content and customers. Only simple offline tools — like a calculator — can skip one.",
    sections: [
      {
        heading: "What the backend does",
        bullets: [
          "Stores user accounts and data in a database.",
          "Runs business rules: pricing, availability, permissions.",
          "Processes payments securely.",
          "Sends push notifications, emails and SMS.",
          "Connects to other services: maps, CRMs, accounting.",
          "Powers the admin panel your team uses.",
        ],
      },
      {
        heading: "Backend options",
        table: {
          head: ["Option", "Pros", "Cons"],
          rows: [
            ["Backend-as-a-service", "Fast to start; managed infrastructure", "Can get expensive or limiting as you grow"],
            ["Custom backend (e.g. Node.js + PostgreSQL)", "Full control; fits complex rules; portable", "More work upfront"],
            ["Hybrid", "Managed auth and storage with custom logic", "Two systems to understand"],
          ],
        },
      },
      {
        heading: "Don't forget the admin panel",
        paragraphs: [
          "Someone has to manage users, orders, content and refunds. Without an admin panel, every request becomes a developer task. Budget for it from the start — it's often what makes an app operable as a business.",
        ],
      },
      {
        heading: "Backend running costs",
        paragraphs: [
          "Small apps can run on hosting from around $20 a month. Costs rise with users, file storage, real-time features and third-party services — a good backend is designed so costs grow with revenue, not ahead of it.",
        ],
      },
      {
        heading: "How Genikode builds backends",
        paragraphs: [
          `Our apps come with a Node.js backend and admin panel as standard, deployed to cloud accounts in your name. MVP apps (${P.appMvp}) include a basic backend and authentication; business apps (${P.appBusiness}) add payments, notifications and a full admin panel.`,
        ],
      },
    ],
    faqs: [
      { question: "Can one backend serve my app and website?", answer: "Yes — and it should. One backend keeps data consistent across web and mobile." },
      { question: "Who owns the backend and database?", answer: "You should. Make sure hosting and databases are in your own cloud accounts." },
      { question: "Is Firebase enough for my app?", answer: "For many MVPs, yes. Complex business rules or cost concerns at scale may justify a custom backend." },
    ],
  },

  // ─────────────────────────────────────────────── Marketplace app
  {
    slug: "marketplace-app-cost",
    updated: "2026-12-12",
    category: "apps",
    metaTitle: "How Much Does a Marketplace App Cost to Build? (2027)",
    metaDescription: `Marketplace app development cost in 2027 — services, rentals or multi-vendor commerce: features, payments, trust and safety, timelines and prices from ${P.appComplex}.`,
    h1: "How much does it cost to build a marketplace app?",
    keywords: ["marketplace app cost", "multi vendor marketplace development", "two sided marketplace app", "build a marketplace like airbnb"],
    intro:
      "Marketplaces connect two groups — buyers and sellers, clients and providers, renters and owners. That means two sets of users, payments that flow through you, and trust features so strangers feel safe transacting. It's one of the more complex app types to build.",
    shortAnswer: `A full two-sided marketplace app with buyer and seller experiences, split payments, reviews, messaging and an admin panel is a complex platform, typically ${P.appComplex} and ${P.appComplexTime}. A tightly scoped marketplace MVP serving one niche can start in the business-app range (${P.appBusiness}).`,
    sections: [
      {
        heading: "Core marketplace features",
        bullets: [
          "Separate onboarding for buyers and sellers.",
          "Listings with search, filters and categories.",
          "Booking or checkout with split payments and payouts.",
          "Reviews and ratings.",
          "In-app messaging.",
          "Admin tools for disputes, refunds and moderation.",
        ],
      },
      {
        heading: "Trust and safety",
        bullets: [
          "Identity or business verification for sellers.",
          "Escrow-style payments released after delivery.",
          "Reporting and blocking.",
          "Clear cancellation and refund rules built into the system.",
        ],
      },
      {
        heading: "Start narrow",
        paragraphs: [
          "The hardest part of a marketplace isn't code — it's getting enough supply and demand at once. Start in one city, one category or one customer type, with only the features that complete a transaction. Expand once the first niche works.",
        ],
      },
      {
        heading: "Cost by phase",
        table: {
          head: ["Phase", "Scope", "Price guide"],
          rows: [
            ["Niche MVP", "One category, core transaction, basic admin", P.appBusiness],
            ["Full marketplace", "Messaging, reviews, payouts, disputes, analytics", P.appComplex],
          ],
        },
      },
      {
        heading: "Building a marketplace with Genikode",
        paragraphs: [
          "We help founders scope a launchable niche version first, then build buyer and seller apps with React Native and a Node.js backend that handles payments and payouts. You get a fixed quote per phase and own everything.",
        ],
      },
    ],
    faqs: [
      { question: "How do marketplaces handle payments?", answer: "Usually through a payment provider that supports split payments and payouts, so the platform takes its commission automatically." },
      { question: "Do I need separate apps for buyers and sellers?", answer: "Not always. One app with role-based screens is often enough at first." },
      { question: "How long does a marketplace take to build?", answer: `A full marketplace typically takes ${P.appComplexTime}; a niche MVP less.` },
    ],
  },
];
