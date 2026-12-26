import type { PostInput } from "./types";
import { P, regionalRates, usd } from "./prices";

// Cost questions people ask in search that had no page of their own.
// Outside prices were checked in December 2026 and are listed in `sources`.
const DATE = "2026-12-12";

const PRICING = { title: "Services & pricing (USD)", href: "/services" };
const HIRE = { title: "Hire a dedicated developer", href: "/hire-developers" };
const COSTS = { title: "Software cost questions, answered", href: "/software-cost" };

const BLS_SW = {
  title: "US Bureau of Labor Statistics: Software Developers, pay",
  href: "https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm",
};
const BLS_WEB = {
  title: "US Bureau of Labor Statistics: Web Developers and Digital Designers, pay",
  href: "https://www.bls.gov/ooh/computer-and-information-technology/web-developers.htm",
};
const BLS_COMP = {
  title: "US Bureau of Labor Statistics: Employer Costs for Employee Compensation",
  href: "https://www.bls.gov/news.release/ecec.nr0.htm",
};
const UPWORK = { title: "Upwork: cost to hire React developers", href: "https://www.upwork.com/hire/react-developers/cost/" };
const HUBSPOT = { title: "HubSpot: Sales Hub pricing", href: "https://www.hubspot.com/pricing/sales" };
const SALESFORCE = { title: "Salesforce: Sales pricing", href: "https://www.salesforce.com/sales/pricing/" };

// US median pay (May 2025). Benefits are about 30% of what a private employer spends
// on an employee, so the full cost is roughly salary / 0.7.
const US_SOFTWARE_SALARY = 135_980;
const US_WEB_SALARY = 92_650;
const WAGE_SHARE = 0.7;
const round = (n: number, to: number) => Math.round(n / to) * to;
const swYear = round(US_SOFTWARE_SALARY / WAGE_SHARE, 1000);
const webYear = round(US_WEB_SALARY / WAGE_SHARE, 1000);
const swMonth = round(swYear / 12, 100);

// HubSpot Sales Hub Professional: $90 per seat per month billed yearly, $1,500 one-time onboarding.
const SEATS = 10;
const hubspotYear = SEATS * 90 * 12;
const hubspotOnboarding = 1500;

export const costPosts: PostInput[] = [
  // ─────────────────────────────────────────────── Hire a React developer
  {
    slug: "hire-react-developer-cost",
    category: "hiring",
    published: DATE,
    metaTitle: "How Much Does It Cost to Hire a React Developer? (2027)",
    metaDescription: `What it costs to hire a React developer in 2027: freelance rates, US salary plus benefits, agency rates, and dedicated developers from ${P.dedicated}.`,
    h1: "How much does it cost to hire a React developer?",
    keywords: ["how much does it cost to hire a react developer", "react developer hourly rate", "hire react developer", "react developer salary cost"],
    intro:
      "React is one of the most widely used tools for building websites and web apps, so there are many developers to choose from and the prices are far apart. The figure that matters is not the hourly rate. It is what you pay for finished, working software.",
    shortAnswer: `Freelance React developers on large marketplaces commonly charge about $51 to $75 per hour. A full-time US developer costs an employer roughly ${usd(webYear)} to ${usd(swYear)} a year once benefits are included. A dedicated developer from an offshore studio costs much less: Genikode charges ${P.hourly}, or ${P.dedicated} full time.`,
    sections: [
      {
        heading: "React developer cost by hiring option",
        table: {
          head: ["Option", "Typical cost", "Best for"],
          rows: [
            ["Freelancer on a marketplace", "About $51 to $75 per hour", "Small, well-defined tasks"],
            ["US full-time employee", `${usd(webYear)} to ${usd(swYear)} per year, benefits included`, "A product you will develop for years"],
            ["US or Canadian agency", "$100 to $200 per hour", "Large budgets, on-site meetings"],
            ["Dedicated developer (Genikode)", P.dedicated, "Steady work without hiring staff"],
            ["Fixed-price project (Genikode)", `From ${P.webFrom}`, "A clear scope and a set budget"],
          ],
        },
        after: [
          `The marketplace range is the one [Upwork publishes](${UPWORK.href}) for React developers. Senior specialists and US-based freelancers often charge more.`,
        ],
      },
      {
        heading: "What a US employee really costs",
        paragraphs: [
          `The US Bureau of Labor Statistics puts median pay at [$92,650 for web developers](${BLS_WEB.href}) and [$135,980 for software developers](${BLS_SW.href}), both for May 2025. React work falls across the two groups.`,
          `Salary is only part of it. In private companies, [benefits make up about 30%](${BLS_COMP.href}) of what an employer spends on each worker. Adding that share brings the yearly cost to about ${usd(webYear)} and ${usd(swYear)}, before recruitment fees and equipment.`,
        ],
      },
      {
        heading: "Agency rates by region",
        table: regionalRates,
      },
      {
        heading: "React, Next.js or React Native?",
        bullets: [
          "React builds the interface of a website or web app.",
          "Next.js is built on React and adds fast loading and better support for Google. Choose it for public websites.",
          "React Native uses the same ideas to build iPhone and Android apps. See [the cost of a React Native developer](/blog/hire-react-native-developer-cost).",
        ],
        after: ["Say which one you need in your job post. It is the quickest way to filter applicants."],
      },
      {
        heading: "How to check a React developer before paying",
        bullets: [
          "Open two live sites they built and use them on your phone.",
          "Ask which parts they wrote themselves.",
          "Ask them to explain one technical decision in plain language.",
          "Start with a small paid task of a few days.",
          "Confirm the code goes into your own repository from day one.",
        ],
      },
      {
        heading: "When a cheaper rate costs more",
        paragraphs: [
          "A developer at $15 per hour who needs 200 hours costs $3,000. A developer at $30 per hour who needs 80 hours costs $2,400, and you launch weeks earlier. Compare quotes for the same finished result, with testing and handover included.",
        ],
      },
      {
        heading: "Hire a React developer through Genikode",
        paragraphs: [
          `You work directly with a senior React, Next.js and Node.js developer, with no account manager in between. Choose hourly work at ${P.hourly}, a [dedicated developer](/hire-developers) at ${P.dedicated}, or a fixed price for a clear project.`,
        ],
      },
    ],
    faqs: [
      { question: "Should you hire React developers nearshore or locally?", answer: "Locally if you need people in the office or the same working hours every day, at local salary rates. Nearshore or offshore if you want lower rates with some time-zone overlap. What matters most is a written scope, weekly working builds and the code in your own accounts, wherever the developer sits." },
      { question: "What is a fair hourly rate for a React developer?", answer: "About $51 to $75 per hour is common on large freelance marketplaces. Rates are higher for US-based senior developers and lower in South Asia, where $20 to $50 per hour is typical for agencies." },
      { question: "Is it cheaper to hire a React developer or an agency?", answer: "A freelancer is usually cheaper for a small task. For a whole product you also need design, backend work and testing, so compare the cost of the finished product." },
      { question: "Can one React developer build a full web app?", answer: "Yes, if they also work on the backend. Ask for a full-stack developer with React and Node.js experience, and ask to see an app they built alone." },
    ],
    related: [HIRE, { title: "Freelancer, agency or in-house developer?", href: "/blog/freelancer-vs-agency-vs-in-house" }, PRICING],
    sources: [UPWORK, BLS_WEB, BLS_SW, BLS_COMP],
  },

  // ─────────────────────────────────────────────── Build a CRM or dashboard in-house
  {
    slug: "build-crm-in-house-cost",
    category: "software",
    published: DATE,
    metaTitle: "Cost to Build a Custom CRM or Dashboard In-House (2027)",
    metaDescription: `What it costs to build a custom CRM or dashboard internally: staff time, hidden costs and upkeep, compared with hiring a studio (${P.swSingle}) or buying.`,
    h1: "How much does it cost to build a custom CRM or dashboard internally?",
    keywords: [
      "how much does it cost to build a custom crm or dashboard internally",
      "build crm in house cost",
      "internal dashboard development cost",
      "build vs buy crm",
    ],
    intro:
      "Building a CRM or dashboard with your own developers looks free, because their salaries are already paid. It is not. Every week they spend on it is a week they are not working on your product or your customers.",
    shortAnswer: `With US salaries, one in-house developer costs about ${usd(swMonth)} per month including benefits, so a focused CRM or dashboard that takes three months costs about ${usd(swMonth * 3)} in staff time, plus upkeep every year after. Hiring a studio for the same single-workflow system costs ${P.swSingle} at Genikode. Buying a ready-made CRM is cheapest to start, but charges per user every month.`,
    sections: [
      {
        heading: "The in-house calculation",
        paragraphs: [
          `US software developers earn a [median of $135,980 a year](${BLS_SW.href}) (May 2025), and benefits are [about 30% of an employer's total cost](${BLS_COMP.href}). That makes one developer about ${usd(swYear)} per year, or ${usd(swMonth)} per month.`,
        ],
        table: {
          caption: "Staff cost only, at US median pay. Replace it with your own salaries.",
          head: ["Project", "Example effort", "Staff cost"],
          rows: [
            ["Simple dashboard on existing data", "1 developer, 1 month", usd(swMonth)],
            ["Focused CRM: contacts, pipeline, tasks", "1 developer, 3 months", usd(swMonth * 3)],
            ["CRM linked to quotes, stock and invoices", "2 developers, 6 months", usd(swMonth * 12)],
          ],
        },
        after: ["The effort column is an example, not a promise. An experienced team with clear requirements can be faster, and unclear requirements can double it."],
      },
      {
        heading: "Costs teams forget",
        bullets: [
          "Design and testing time from other staff.",
          "Hours from the sales or operations manager who explains the process.",
          "Hosting, backups, email sending and security updates.",
          "Bug fixes and small requests, every month, for as long as you use it.",
          "The risk that the one person who understands it leaves.",
        ],
      },
      {
        heading: "In-house, studio or ready-made?",
        table: {
          head: ["", "In-house", "Studio", "Ready-made CRM"],
          rows: [
            ["Upfront cost", "Highest with US salaries", P.swSingle, "Low"],
            ["Ongoing cost", "Your developers' time", "Hosting, plus support when needed", "Per user, every month"],
            ["Fit to your process", "Exact", "Exact", "Standard"],
            ["Main risk", "Distracts your team", "Choosing the wrong partner", "Fees grow with headcount"],
          ],
        },
      },
      {
        heading: "When building in-house makes sense",
        bullets: [
          "The tool is part of what you sell, not only how you work.",
          "Your developers have free capacity for months, not days.",
          "Your data cannot leave your own team.",
          "You will keep changing it every week.",
        ],
      },
      {
        heading: "Do you need a CRM or only a dashboard?",
        paragraphs: [
          "If your data already lives in other tools and you only want to see it in one place, you need a dashboard. It reads information and does not manage it, so it is faster and cheaper to build. If people need to enter leads, update deals and assign tasks, you need a CRM.",
          "Many businesses should start with the dashboard. It shows which numbers people really use before you pay for anything larger.",
        ],
      },
      {
        heading: "How Genikode builds CRMs and dashboards",
        paragraphs: [
          `A single-workflow system costs ${P.swSingle} and takes ${P.swSingleTime}. You own the code, and your own developers can take it over later. If a ready-made CRM would do the job, you will be told that first. [Custom CRM cost](/blog/crm-development-cost) covers features in more detail.`,
        ],
      },
    ],
    faqs: [
      { question: "Is it cheaper to build or buy a CRM?", answer: "Buying is cheaper for a small team with a standard sales process. Building becomes competitive when you pay for many users, or when staff waste hours moving data between the CRM and other systems." },
      { question: "How long does it take to build an internal dashboard?", answer: "A simple dashboard on clean data can take two to four weeks. Most delays come from messy data spread across several tools." },
      { question: "Can I start with a spreadsheet?", answer: "Yes. A shared spreadsheet is a good first version. Move on when people overwrite each other's work, or when you need permissions and reminders." },
    ],
    related: [{ title: "How much does CRM implementation cost?", href: "/blog/crm-implementation-cost" }, COSTS, PRICING],
    sources: [BLS_SW, BLS_COMP],
  },

  // ─────────────────────────────────────────────── CRM implementation
  {
    slug: "crm-implementation-cost",
    category: "software",
    published: DATE,
    metaTitle: "How Much Does CRM Implementation Cost? (2027)",
    metaDescription:
      "CRM implementation cost in 2027: licences, onboarding fees, data migration and training, with a worked example for 10 users and ways to spend less.",
    h1: "How much does CRM implementation cost?",
    keywords: ["how much does a crm implementation cost", "crm implementation cost", "crm setup cost", "hubspot implementation cost", "crm migration cost"],
    intro:
      "The price on a CRM's website is the licence. Implementation is everything that makes it useful: setting it up around your sales process, moving your data in, connecting your other tools and teaching people to use it.",
    shortAnswer: `For a small team, CRM implementation ranges from a few days of your own time to several thousand dollars with outside help. As an example, 10 seats of HubSpot Sales Hub Professional cost about ${usd(hubspotYear)} a year plus a one-time ${usd(hubspotOnboarding)} onboarding fee, so roughly ${usd(hubspotYear + hubspotOnboarding)} in year one before migration, integrations or custom work.`,
    sections: [
      {
        heading: "What you pay for",
        table: {
          head: ["Part", "What it includes", "What drives the cost"],
          rows: [
            ["Licences", "Monthly fee per user", "Number of users and plan"],
            ["Setup", "Pipeline, fields, permissions, templates", "How unusual your process is"],
            ["Data migration", "Cleaning and importing old records", "Quality of your current data"],
            ["Integrations", "Website forms, email, accounting, WhatsApp", "Whether a ready connector exists"],
            ["Training", "Sessions, guides, follow-up", "Team size and habits"],
          ],
        },
      },
      {
        heading: "Example: 10 users, first year",
        paragraphs: [
          `[HubSpot lists](${HUBSPOT.href}) Sales Hub Professional at $90 per seat per month when billed yearly, with a required one-time onboarding fee of $1,500. Salesforce has a [Starter Suite at $25 per user per month](${SALESFORCE.href}) with fewer features.`,
        ],
        table: {
          caption: "List prices checked in December 2026. Vendors change prices often, so confirm before you buy.",
          head: ["Item", "HubSpot Professional", "Salesforce Starter"],
          rows: [
            ["Licences for 10 users, 12 months", usd(hubspotYear), usd(SEATS * 25 * 12)],
            ["Required onboarding fee", usd(hubspotOnboarding), "None listed"],
            ["Year one before extra work", usd(hubspotYear + hubspotOnboarding), usd(SEATS * 25 * 12)],
          ],
        },
        after: ["The two plans are not equal in features. The table shows how the sums work, not which product is better."],
      },
      {
        heading: "Where implementation budgets go wrong",
        bullets: [
          "Importing everything. Old duplicates make the new CRM useless on day one.",
          "Too many fields. If logging a call takes a minute, people stop doing it.",
          "Buying the plan for features you might use one day.",
          "Training once, at launch, and never again.",
          "Leaving the website form unconnected, so leads are still copied by hand.",
        ],
      },
      {
        heading: "How to spend less",
        bullets: [
          "Write down your sales stages before you choose a product.",
          "Clean the data in a spreadsheet first, and import only active customers.",
          "Start with one team and one pipeline.",
          "Use ready-made connectors before paying for custom ones.",
          "Review usage after 30 days, and remove the fields nobody fills in.",
        ],
      },
      {
        heading: "When a custom CRM is the better choice",
        paragraphs: [
          `Licence fees repeat every year and grow with each hire. If your process does not fit a standard CRM, or the CRM must show live stock, bookings or production, a custom system at ${P.swSingle} may cost less over a few years. Compare it with [building a CRM in-house](/blog/build-crm-in-house-cost) and the [cost of a custom CRM](/blog/crm-development-cost).`,
        ],
      },
      {
        heading: "Help from Genikode",
        paragraphs: [
          `Genikode can connect your website forms to the CRM you already use, move and clean your data, or build a CRM around your process. Small integration jobs are billed at ${P.hourly}. Larger ones get a fixed price.`,
        ],
      },
    ],
    faqs: [
      { question: "How long does CRM implementation take?", answer: "A small team with clean data can be running in one to three weeks. Several teams, old systems and custom integrations usually take two to three months." },
      { question: "Can I implement a CRM myself?", answer: "Yes, for a small team with a simple pipeline. Pay for help with data migration and integrations, because mistakes there are the hardest to undo." },
      { question: "Why do CRM implementations fail?", answer: "Mostly because people do not use the system. Keep data entry short, involve the sales team in the setup, and make sure managers use the CRM's reports themselves." },
    ],
    related: [{ title: "How much does it cost to build a custom CRM?", href: "/blog/crm-development-cost" }, COSTS, PRICING],
    sources: [HUBSPOT, SALESFORCE],
  },

  // ─────────────────────────────────────────────── Web app cost
  {
    slug: "web-app-development-cost",
    related: [
      { title: "Custom learning platforms (LMS)", href: "/industries/lms-development" },
      { title: "Web development services", href: "/web-development" },
      { title: "Services & pricing (USD)", href: "/services" },
    ],
    category: "web",
    published: DATE,
    metaTitle: "How Much Does It Cost to Build a Web App in 2027?",
    metaDescription: `Web app development cost in 2027: ${P.webApp} for a custom web application, with examples by type, the features that raise the price, and monthly costs.`,
    h1: "How much does it cost to build a web app?",
    keywords: ["web app development cost", "how much does it cost to build a web app", "web application development cost", "customer portal development cost"],
    intro:
      "A web app is software people use in a browser: a booking portal, a client dashboard, an internal tool. It costs more than a website because it stores data, has user accounts and must be right every time.",
    shortAnswer: `A custom web app costs ${P.webApp} at Genikode and takes ${P.webAppTime}. A simple tool with one type of user sits at the lower end. Portals with several user types, payments and integrations sit at the upper end or above. Agencies in the US and Western Europe usually charge several times more for the same scope.`,
    sections: [
      {
        heading: "Web app cost by type",
        table: {
          head: ["Type of web app", "Where it sits in the range"],
          rows: [
            ["Internal tool or dashboard", "Lower end"],
            ["Booking or appointment system", "Lower to middle"],
            ["Customer portal with documents and payments", "Middle"],
            ["SaaS product with subscriptions", "Middle to upper"],
            ["Marketplace with buyers, sellers and payouts", "Upper end and above"],
          ],
        },
        after: [`The full range is ${P.webApp}. For two of these there is a separate guide: [SaaS product cost](/blog/saas-development-cost) and [marketplace app cost](/blog/marketplace-app-cost).`],
      },
      {
        heading: "Features that raise the price",
        bullets: [
          "Each extra type of user, such as customer, staff and admin.",
          "Online payments, refunds and invoices.",
          "Connections to other systems, especially old ones.",
          "Live updates, such as chat or tracking.",
          "Reports that people can filter and export.",
          "Importing data from a system you are leaving.",
        ],
      },
      {
        heading: "What should be in the price",
        bullets: [
          "Design of every screen, including errors and empty states.",
          "Login, password reset and permissions.",
          "An admin area, so you do not need a developer for daily changes.",
          "Testing on phones as well as computers.",
          "Going live, backups and handover of the code.",
        ],
        after: ["If a quote does not mention one of these, ask whether it costs extra."],
      },
      {
        heading: "Monthly costs after launch",
        paragraphs: [
          "Expect to pay for hosting, a database, email sending and a domain name. A small web app usually runs for tens of dollars a month, and the cost grows with usage. Also keep a budget for updates and improvements.",
        ],
      },
      {
        heading: "How to lower the cost",
        bullets: [
          "Build one workflow first and launch it.",
          "Use a trusted service for payments, login and email instead of building your own.",
          "Test a [clickable prototype](/service/prototyping) before development.",
          "Bring real examples of your data on day one.",
        ],
      },
      {
        heading: "Web apps by Genikode",
        paragraphs: [
          "Genikode builds web apps with Next.js, Node.js and PostgreSQL. You get a fixed USD quote by milestone, regular demos, and the code in your own repository. Not sure if you need an app at all? Read [website vs web app](/blog/website-vs-web-app).",
        ],
      },
    ],
    faqs: [
      { question: "How long does it take to build a web app?", answer: `Typically ${P.webAppTime}, depending on the number of user types and integrations.` },
      { question: "Is a web app cheaper than a mobile app?", answer: "Often, because one version works on every device and there is no app store process. If you need push notifications on every phone or heavy offline use, a mobile app can be the better choice." },
      { question: "Can I build a web app with no-code tools?", answer: "Yes, for testing an idea or a simple internal tool. Monthly fees, limits and moving away later are the trade-offs." },
    ],
  },

  // ─────────────────────────────────────────────── UI/UX design cost
  {
    slug: "ui-ux-design-cost",
    category: "web",
    published: DATE,
    metaTitle: "How Much Does UI/UX Design Cost in 2027?",
    metaDescription: `UI/UX design cost in 2027: UX audits ${P.uxAudit}, product design ${P.uiDesign}, prototypes ${P.prototype}, and when to pay for design separately.`,
    h1: "How much does UI/UX design cost?",
    keywords: ["ui ux design cost", "how much does ui ux design cost", "app design cost", "website design cost", "prototype cost"],
    intro:
      "Design is the cheapest place to fix a product. Moving a button in a prototype takes a minute. Moving it after launch means new code, new testing and confused customers.",
    shortAnswer: `At Genikode, a UX audit of an existing product costs ${P.uxAudit}, full UI/UX design for a website or app costs ${P.uiDesign}, and a clickable prototype costs ${P.prototype}. The number of unique screens and user types is the main reason the price changes.`,
    sections: [
      {
        heading: "UI/UX design prices",
        table: {
          head: ["Service", "Price", "What you get"],
          rows: [
            ["UX audit", P.uxAudit, "A prioritised list of fixes with marked-up screens"],
            ["Product UI design", P.uiDesign, "User flows, wireframes, final screens, design system"],
            ["Clickable prototype", P.prototype, "The main journeys, ready to test with users"],
          ],
        },
      },
      {
        heading: "What changes the price",
        bullets: [
          "Unique screens. Ten similar pages cost less than ten different ones.",
          "User types, because each one needs its own journey.",
          "Platforms: web, phone or both.",
          "Research and user testing.",
          "Whether you already have a logo, colours and content.",
          "Custom illustration and animation.",
        ],
      },
      {
        heading: "Should you pay for design separately?",
        table: {
          head: ["Situation", "Best choice"],
          rows: [
            ["Small website, one developer", "Design inside the project price"],
            ["New app idea, not yet proven", "Prototype first, then decide"],
            ["Existing product losing customers", "UX audit first"],
            ["You have developers but no designer", "Separate design, with developer handover"],
          ],
        },
      },
      {
        heading: "Signs you are paying for decoration",
        bullets: [
          "The designer never asks who the users are.",
          "You only see the home screen.",
          "Phone layouts are “coming later”.",
          "There are no error, empty or loading screens.",
          "You cannot get the editable files.",
        ],
      },
      {
        heading: "How to get better design for less",
        bullets: [
          "Bring three products you like, and say why.",
          "Send real text and real photos, not placeholders.",
          "Give feedback about problems (“I could not find the price”) instead of solutions.",
          "Test with five real users before approving.",
        ],
      },
      {
        heading: "Design by Genikode",
        paragraphs: [
          "Screens are designed by the same studio that builds them, so you do not pay for a design that is too expensive to develop. See the [UI/UX design service](/service/ui-ux), or read [what happens in the software design phase](/blog/software-design-phase).",
        ],
      },
    ],
    faqs: [
      { question: "What is the difference between UI and UX design?", answer: "UX design decides how a task works and in what order. UI design decides how it looks on the screen. Most projects need both." },
      { question: "How long does UI/UX design take?", answer: "One to two weeks for an audit, two to four weeks for a prototype, and two to six weeks for full product design." },
      { question: "Is design included when Genikode builds my website?", answer: "Yes. Website packages include a responsive custom design. Separate design pricing is for products that need deeper design work, or that another team will build." },
    ],
    related: [{ title: "UI/UX design service", href: "/service/ui-ux" }, { title: "Rapid prototyping", href: "/service/prototyping" }, PRICING],
  },
];
