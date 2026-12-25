import type { PostInput } from "./types";
import { P } from "./prices";

// Posts written for questions people already search and find Genikode for
// (Google Search Console, December 2026). Outside figures are quoted as
// published and listed in `sources`.
const DATE = "2026-12-25";

const PRICING = { title: "Services & pricing (USD)", href: "/services" };
const COSTS = { title: "Software cost questions, answered", href: "/software-cost" };
const POS = { title: "Custom POS software development", href: "/industries/pos-software-development" };
const STRATEGY = { title: "Product strategy and discovery", href: "/service/strategy" };

const SQUARE = { title: "Square: point of sale pricing", href: "https://squareup.com/us/en/point-of-sale/software/pricing" };
const NERDWALLET = { title: "NerdWallet: Square fees and hardware", href: "https://www.nerdwallet.com/business/software/learn/square-fees" };

export const queryPosts: PostInput[] = [
  // ─────────────────────────────────────────────── Fixed price, defined
  {
    slug: "fixed-price-software-development",
    category: "hiring",
    published: DATE,
    metaTitle: "What Does Fixed Price Software Development Mean?",
    metaDescription:
      "Fixed price software development means one agreed price for a written scope. What is included, what is not, how changes work, and how to avoid a bad fixed quote.",
    h1: "What does fixed price software development actually mean?",
    keywords: [
      "what does fixed price software development actually mean",
      "fixed price software development",
      "fixed price contract software",
      "fixed bid software project",
    ],
    intro:
      "A fixed price sounds simple: you know the total before work starts. In practice it is only as good as the scope written next to it. Here is what it covers, what it does not, and how to read a fixed quote.",
    shortAnswer:
      "Fixed price software development means you and the developer agree one total price for a written scope before any work starts. The developer carries the risk if the work takes longer than planned. You pay by milestone as agreed parts are delivered and accepted. Anything outside the written scope is a change, priced and approved separately before it is built.",
    sections: [
      {
        heading: "The three things a fixed price is tied to",
        bullets: [
          "A written scope: the screens, features, users and integrations that are included.",
          "Acceptance criteria: how you will both agree that each part works.",
          "Milestones: which parts are delivered when, and what is paid at each one.",
        ],
        after: [
          "If a quote has a price but no scope, it is not really fixed. When you disagree later about what was included, there is nothing to point to.",
        ],
      },
      {
        heading: "What a fixed price does not mean",
        bullets: [
          "Unlimited changes. New ideas during the build are changes, and changes have a price.",
          "Running costs are included. Hosting, app store fees, paid APIs and email services are usually billed by those providers to you.",
          "Support forever. A good quote states a warranty period for bugs, then a separate rate for new work.",
          "Content is written for you. Text, photos and product data are often your job unless the quote says otherwise.",
        ],
      },
      {
        heading: "How changes work on a fixed price project",
        paragraphs: [
          "Every change goes through the same short steps: you describe it, the developer prices it in money and days, you approve it in writing, and only then is it built. Small changes can sometimes be swapped for something of equal size that you no longer need.",
          "This is the main way fixed price projects stay fixed. Without it, scope grows quietly and the relationship goes bad. More on that in [how to prevent scope creep](/blog/how-to-prevent-scope-creep).",
        ],
      },
      {
        heading: "Who carries the risk",
        table: {
          head: ["Risk", "Fixed price", "Hourly"],
          rows: [
            ["The work takes longer than estimated", "Developer", "Client"],
            ["You change your mind during the build", "Client, through priced changes", "Client"],
            ["The scope was vague from the start", "Both, and it causes arguments", "Client"],
          ],
        },
        after: [
          "Because the developer carries the overrun risk, a fixed quote can be a little higher than an hourly estimate for the same scope. You are paying for certainty. For a full comparison see [fixed price vs hourly development](/blog/fixed-price-vs-hourly-development).",
        ],
      },
      {
        heading: "When fixed price is the right choice",
        bullets: [
          "Websites, landing pages and online stores with a clear page list.",
          "A first app or MVP with one main workflow.",
          "A business system replacing a process you can describe step by step.",
        ],
        after: [
          "When the scope is still unclear, a short [discovery phase](/blog/software-discovery-phase) comes first. It turns the idea into a scope that can be priced honestly.",
        ],
      },
      {
        heading: "Red flags in a fixed quote",
        bullets: [
          "One line with a price and no list of features.",
          "Most of the money due before anything is delivered.",
          "No mention of who owns the code, the domain and the hosting accounts.",
          "No process for changes, or a promise that changes are free.",
          "A price far below every other quote for the same scope.",
        ],
      },
      {
        heading: "How I quote fixed prices",
        paragraphs: [
          `After a free call, defined projects get a fixed USD quote with a written scope, milestones and acceptance criteria. Websites start from ${P.webFrom}, apps from ${P.appFrom} and business systems from ${P.swFrom}. Changes are priced before they are built, and the code and accounts are in your name from day one.`,
        ],
      },
    ],
    faqs: [
      { question: "Is fixed price software development more expensive?", answer: "Sometimes a little, because the developer prices in the risk of overruns. In return you know the total before you start." },
      { question: "Can a fixed price change during the project?", answer: "Only through changes you approve. The original scope keeps its original price." },
      { question: "What is the difference between fixed price and fixed bid?", answer: "None in practice. Both mean one agreed price for a defined scope." },
      { question: "How are fixed price projects paid?", answer: "Usually by milestone: a deposit to start, then payments as agreed parts are delivered and accepted." },
    ],
    related: [
      { title: "Fixed price vs hourly development", href: "/blog/fixed-price-vs-hourly-development" },
      { title: "How to prevent scope creep", href: "/blog/how-to-prevent-scope-creep" },
      { title: "Who owns the code?", href: "/blog/who-owns-the-code" },
      PRICING,
    ],
  },

  // ─────────────────────────────────────────────── Discovery session offer
  {
    slug: "discovery-session-before-development",
    category: "hiring",
    published: DATE,
    metaTitle: "Need a Discovery Session Before Software Development?",
    metaDescription: `Who offers a discovery phase before software development, what a good session includes, how long it takes and what it costs (${P.discovery} at Genikode).`,
    h1: "Need a discovery session before software development?",
    keywords: [
      "i need a discovery session before software development",
      "who offers a discovery phase before software development",
      "software discovery session",
      "discovery stage of planning",
      "discovery workshop software",
    ],
    intro:
      "If you have an idea or a messy process and quotes that make no sense, a discovery session is how you turn it into a plan someone can price. Here is who offers one, what you should get, and how mine works.",
    shortAnswer: `Software studios, agencies and some freelance developers offer a discovery phase before development. A good one takes one to two weeks and ends with written requirements, sketches of the main screens, a technical recommendation and a fixed estimate you can take to any developer. At Genikode the first call is free, and a full discovery workshop costs ${P.discovery} when a project needs one.`,
    sections: [
      {
        heading: "Who offers a discovery phase",
        table: {
          head: ["Provider", "What to expect"],
          rows: [
            ["Large agencies", "Formal workshops with several people, often priced in the thousands"],
            ["Small studios", "A shorter, practical session with the person who will build it"],
            ["Freelance developers", "Sometimes a free scoping call, rarely written documents"],
            ["Independent consultants", "Documents only, then you hire someone else to build"],
          ],
        },
        after: [
          "Whoever you choose, ask before you pay: what documents will I own at the end, and can I take them to another developer?",
        ],
      },
      {
        heading: "What happens in the discovery stage",
        bullets: [
          "Agree the business goal and how success will be measured.",
          "Walk through how the work is done today, including the spreadsheets and workarounds.",
          "List each type of user and the one task they most need to do.",
          "Split what the first version needs from what can wait.",
          "Check integrations, data that must move across, and legal requirements.",
          "Choose the technology and write a phased estimate.",
        ],
        after: [
          "For the full picture of the stage and when you can skip it, see [what a software discovery phase is](/blog/software-discovery-phase).",
        ],
      },
      {
        heading: "What you should have at the end",
        bullets: [
          "A requirements document in plain language.",
          "Sketches or wireframes of the main journeys.",
          "A technical recommendation with the reasons behind it.",
          "A roadmap with a fixed price and timeline for the first phase.",
          "A short list of risks and open questions.",
        ],
      },
      {
        heading: "Do you actually need one?",
        table: {
          head: ["Your situation", "Discovery?"],
          rows: [
            ["A small website with content ready", "No. A free call is enough"],
            ["A first app with one clear workflow", "A short scoping call usually covers it"],
            ["A system replacing spreadsheets across several teams", "Yes"],
            ["Payments, health data or several integrations", "Yes"],
            ["Quotes for the same idea that differ wildly", "Yes. The scope is unclear"],
          ],
        },
      },
      {
        heading: "How to prepare for the session",
        bullets: [
          "Write the problem in one or two sentences, without describing the solution.",
          "Collect the spreadsheets, forms and screenshots you use today.",
          "Name the people who will use the system and who signs off.",
          "Note your budget range and any deadline that cannot move.",
        ],
        after: ["A short brief makes discovery faster and cheaper. This [project brief template](/blog/website-project-brief) is a good start."],
      },
      {
        heading: "Discovery with Genikode",
        paragraphs: [
          `Book a free call first. If the project is clear, you get a fixed quote straight after it. If it needs discovery, I tell you why, what it costs and exactly what you will receive before you decide. The workshop costs ${P.discovery}, takes one to two weeks, and the documents are yours either way.`,
        ],
      },
    ],
    faqs: [
      { question: "How long does a discovery session take?", answer: "The first call takes about an hour. A full discovery phase takes one to two weeks for most small and mid-sized projects." },
      { question: "Is a discovery session free?", answer: `The first call is free. A full discovery workshop with written documents costs ${P.discovery} at Genikode.` },
      { question: "Can I use the discovery documents with another developer?", answer: "Yes. The documents belong to you, so you can get quotes from anyone." },
      { question: "Can discovery happen remotely?", answer: "Yes. Calls, shared documents and screen sharing work well for clients in any time zone." },
    ],
    related: [
      { title: "What is a software discovery phase?", href: "/blog/software-discovery-phase" },
      { title: "What happens in the software design phase?", href: "/blog/software-design-phase" },
      STRATEGY,
      PRICING,
    ],
  },

  // ─────────────────────────────────────────────── POS total cost of ownership
  {
    slug: "pos-total-cost-of-ownership",
    category: "software",
    published: DATE,
    metaTitle: "What Is the Total Cost of Owning a POS System?",
    metaDescription:
      "The total cost of owning a POS system over three years: software, hardware, card fees, setup and staff time, with a worked example, enterprise costs and SKU automation.",
    h1: "What is the total cost of owning a POS system?",
    keywords: [
      "what is the total cost of owning a pos system",
      "pos total cost of ownership",
      "what is the cost of implementing pos for enterprises",
      "retail pos system with automatic sku generation",
      "what is the average cost of a retail pos system",
    ],
    intro:
      "The monthly plan is the number everyone compares, and usually the smallest part of what a POS costs. Card fees, hardware, setup and staff time add up to far more over a few years.",
    shortAnswer: `The total cost of owning a POS system is the software plan, plus hardware, card processing fees, setup, training and support over the years you use it. Subscription software runs from $0 to about $149 a month per location (Square, checked December 2026), but card fees of around 2.6% of card sales are usually the biggest cost by far. A custom POS replaces the monthly plan with a one-time build of ${P.swSingle}, plus hosting. Card fees apply either way.`,
    sections: [
      {
        heading: "Every cost of a POS system",
        table: {
          head: ["Cost", "Paid", "What drives it"],
          rows: [
            ["Software plan", "Monthly, per location", "Plan level and add-ons such as loyalty or kitchen screens"],
            ["Hardware", "Up front, replaced every few years", "Number of tills, scanners, printers and card readers"],
            ["Card processing", "On every card sale", "Your card sales volume and the provider's rate"],
            ["Setup and data", "Once", "Product list, prices, stock levels and staff accounts"],
            ["Training", "Once, then for new staff", "How many people and how simple the screens are"],
            ["Support and changes", "Ongoing", "Who fixes problems and adds features"],
          ],
        },
        after: [
          "Square lists plans from $0 to $149 a month per location and in-person card fees of about 2.6% plus 15 cents. NerdWallet lists hardware from $59 for a card reader to over $1,000 for a full register kit. Other providers and countries differ.",
        ],
      },
      {
        heading: "Worked example: one shop over three years",
        paragraphs: [
          "Take a single shop on a $49 monthly plan with $20,000 of card sales a month. These numbers are an example to show the shape of the costs, not a quote.",
        ],
        table: {
          head: ["Cost", "Three years"],
          rows: [
            ["Software at $49 a month", "$1,764"],
            ["One register kit", "About $1,000"],
            ["Card fees at 2.6% of $20,000 a month", "About $18,720, plus 15 cents per sale"],
            ["Total before staff time", "About $21,500"],
          ],
        },
        after: [
          "Card fees are close to nine tenths of the total. That is why a cheaper software plan rarely changes much, while a better card rate does. Ask every provider for their rate at your volume before you compare monthly plans.",
        ],
      },
      {
        heading: "What implementing POS costs for an enterprise",
        paragraphs: [
          "For a business with many branches, the software plan matters even less. The real costs are rollout and integration: moving every product and price, connecting the POS to accounting, stock and online sales, training staff branch by branch, and keeping prices and promotions in sync from one place.",
          `Large-business plans from POS vendors are usually quoted on request, so get written prices for every branch and add-on. A custom multi-branch POS connected to inventory, purchasing and accounting is closer to ERP scope, at ${P.swErp}. Roll it out to one branch first, fix what staff find, then expand.`,
        ],
        bullets: [
          "Central control of products, prices and promotions for every branch.",
          "Stock transfers between branches and a central warehouse.",
          "Roles and permissions for cashiers, managers and head office.",
          "Reports that combine every branch, updated during the day.",
          "Offline mode so a branch keeps selling when the internet drops.",
        ],
      },
      {
        heading: "Retail POS with automatic SKU generation",
        paragraphs: [
          "A SKU is the code you use for each product and each variant, such as a shirt in one size and colour. Automatic SKU generation builds that code from the product's details when you add it, for example category, brand, size and colour, then prints a matching barcode label.",
          "It saves hours when you add many variants at once, and it stops two products sharing a code. In a custom POS it is a small feature: a rule for the code pattern, a counter, and a check for duplicates. In a subscription POS, check whether it builds codes for you or expects you to type or import them.",
        ],
      },
      {
        heading: "How to lower the total cost",
        bullets: [
          "Compare card rates first, monthly plans second.",
          "Reuse standard printers, scanners and cash drawers where the software supports them.",
          "Pay only for the add-ons staff will actually use.",
          "Clean your product list before you import it, not after.",
          "Keep your sales data exportable, so you can switch later without starting again.",
        ],
      },
      {
        heading: "Subscription or custom POS",
        paragraphs: [
          `If a standard plan covers how you sell, keep it. It is the cheaper option for most single shops. A custom POS makes sense when you pay for several branches and add-ons and staff still work around the system by hand. I build POS systems as web apps with offline mode, connected to stock and reports, with a fixed quote of ${P.swSingle} for a single location. More detail in [how much a POS system costs](/blog/pos-system-cost).`,
        ],
      },
    ],
    faqs: [
      { question: "What is the average cost of a retail POS system?", answer: "For one shop, from free software with a card reader up to about $149 a month per location, plus hardware from $59 to over $1,000 and card fees on every sale. A custom retail POS is a one-time build plus hosting." },
      { question: "How much is a point of sale system for a small business?", answer: "Many small shops start on a free plan and pay only card fees and a card reader. Paid plans add features for about $49 to $149 a month per location." },
      { question: "Does a custom POS remove card processing fees?", answer: "No. Card fees are charged by the payment provider whichever software you use. A custom POS lets you choose the provider." },
      { question: "How long does a POS implementation take?", answer: `A subscription POS for one shop can be set up in days. A custom POS for one location takes ${P.swSingleTime}, and multi-branch systems are rolled out branch by branch.` },
    ],
    related: [
      { title: "How much does a POS system cost?", href: "/blog/pos-system-cost" },
      POS,
      { title: "How much does inventory management software cost?", href: "/blog/inventory-management-software-cost" },
      COSTS,
    ],
    sources: [SQUARE, NERDWALLET],
  },
];
