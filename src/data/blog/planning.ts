import type { PostInput } from "./types";
import { P } from "./prices";

// Posts about planning, designing and rescuing software projects.
// Figures from outside sources are quoted as published and listed in `sources`.
const DATE = "2026-12-12";

const PRICING = { title: "Services & pricing (USD)", href: "/services" };
const STRATEGY = { title: "Product strategy and discovery", href: "/service/strategy" };
const UIUX = { title: "UI/UX design service", href: "/service/ui-ux" };
const COSTS = { title: "Software cost questions, answered", href: "/software-cost" };

const DOJ = {
  title: "US Department of Justice, Office of the Inspector General: audit of the FBI's Trilogy project",
  href: "https://oig.justice.gov/archives/reports/FBI/a0507/findings.htm",
};
const GAO = {
  title: "US Government Accountability Office: Healthcare.gov report GAO-14-694",
  href: "https://www.gao.gov/products/gao-14-694",
};
const PMI_REQ = {
  title: "Project Management Institute: Requirements Management, a core competency",
  href: "https://www.pmi.org/learning/thought-leadership/pulse/core-competency-project-program-success",
};
const PMI_SCOPE = {
  title: "Project Management Institute: Scope Patrol, on rising scope creep",
  href: "https://www.pmi.org/learning/library/scope-creep-rising-11308",
};
const NNG = {
  title: "Nielsen Norman Group: Why you only need to test with 5 users",
  href: "https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/",
};

export const planningPosts: PostInput[] = [
  // ─────────────────────────────────────────────── Design-phase failure
  {
    slug: "why-software-projects-fail-design-phase",
    category: "hiring",
    published: DATE,
    metaTitle: "Why Do Software Projects Fail During the Design Phase?",
    metaDescription:
      "Nine reasons software projects fail in the design phase, two public failures explained, the warning signs, and a checklist to pass before coding starts.",
    h1: "Why do software projects fail during the design phase?",
    keywords: [
      "why do software projects fail during the design phase",
      "software design phase failure",
      "software project failure reasons",
      "software requirements mistakes",
      "software design phase checklist",
    ],
    intro:
      "A software project can be lost before anyone writes a line of code. The design phase is where people decide what to build, for whom, and how the parts fit together. A wrong decision here looks harmless on paper, then shows up months later as rework, delays and a product nobody uses.",
    shortAnswer:
      "Software projects fail during the design phase when the team designs a solution before agreeing on the problem. The usual causes are vague requirements, no contact with real users, too many decision-makers, missing technical checks, and no written sign-off. The fix is to agree on one goal, test a clickable prototype with real users, check the risky technical parts early, and approve a written scope before coding starts.",
    sections: [
      {
        heading: "What the design phase covers",
        paragraphs: [
          "Design is more than how the screens look. In a software project it covers the user journeys, the screens, the data the system stores, the connections to other tools, and the rules the software must follow. It sits between the first idea and development.",
          "If you want the full list of what should come out of it, read [what happens in the software design phase](/blog/software-design-phase).",
        ],
      },
      {
        heading: "9 reasons software projects fail in the design phase",
        bullets: [
          "The problem was never agreed. The owner wants more sales, the manager wants fewer phone calls, and the designer draws something that does neither.",
          "Requirements are vague. “The system should be easy to use” cannot be built, priced or tested. “A receptionist can book a visit in under a minute” can.",
          "Nobody spoke to the people who will use it. The design follows what managers think staff do, not what staff do.",
          "Too many people approve. Each one adds a request, and no one has the authority to say no.",
          "The design covers only the perfect day. Refunds, cancellations, lost internet, duplicate customers and wrong entries are left for later.",
          "The technical risk was not checked. A key integration turns out to have no API, or it costs more than the budget allows.",
          "The look was approved before the flow. Attractive screens hide missing steps, and the missing steps appear during development.",
          "Scope has no edge. Without a written list of what is not included, every idea becomes an assumption.",
          "Design never ends. Months go into perfect documents while the business changes around them.",
        ],
      },
      {
        heading: "Case study: the FBI's Virtual Case File",
        paragraphs: [
          "The FBI set out to replace its old case management system with a new one called the Virtual Case File. It was abandoned in 2005 after three years and $170 million.",
          `The Inspector General's [audit of the project](${DOJ.href}) listed poorly defined and slowly evolving design requirements first among the causes, ahead of contract, scheduling and management problems. The auditors described a lack of a firm understanding of the design requirements on both sides, the FBI and its contractors.`,
          "The lesson for a small business is the same at a smaller size. If you and your developer cannot both describe what “finished” means, the design phase is not over.",
        ],
      },
      {
        heading: "Case study: Healthcare.gov",
        paragraphs: [
          "The US health insurance marketplace launched in October 2013 with serious problems. The [Government Accountability Office](https://www.gao.gov/products/gao-14-694) found cost increases, delays and missing functions, due primarily to changing requirements made worse by gaps in oversight.",
          "Its report shows the estimated cost of the main marketplace system growing from $56 million to more than $209 million between September 2011 and February 2014. New requirements were still arriving in the months before launch, and it was unclear who had the authority to approve extra work.",
          "The lesson: change is normal, but someone must own each change, price it, and decide what moves out to make room.",
        ],
      },
      {
        heading: "What the research says",
        bullets: [
          `In a [Project Management Institute study](${PMI_REQ.href}), 47% of unsuccessful projects missed their goals because of inaccurate requirements management.`,
          `PMI's 2018 survey found that [52% of projects had scope creep](${PMI_SCOPE.href}) or uncontrolled changes, up from 43% five years earlier.`,
          `Nielsen Norman Group's well-known advice is to [test a design with about five users](${NNG.href}), fix what you find, and test again. Later studies show five people can miss problems, so repeat the test instead of relying on one round.`,
        ],
      },
      {
        heading: "Warning signs that your design phase is in trouble",
        table: {
          head: ["What you notice", "What it usually means", "What to do this week"],
          rows: [
            ["Each meeting reopens old decisions", "Nobody owns the final say", "Name one decision-maker in writing"],
            ["You have screens but no user journey", "The look came before the flow", "Walk one real task from start to finish"],
            ["The quote has one number and no list", "Scope was never written down", "Ask for included and not-included lists"],
            ["“We'll work that out in development”", "A risk is being postponed", "Test that part first with a small trial"],
            ["No future user has seen the design", "You are designing from assumptions", "Show a prototype to five people who will use it"],
          ],
        },
      },
      {
        heading: "Checklist: do not start coding until these are true",
        bullets: [
          "The goal fits in one sentence and has a number attached to it.",
          "Each type of user is named, with their most important task.",
          "The main journeys work in a clickable prototype, including what happens when something goes wrong.",
          "At least five real users have tried the prototype.",
          "Every outside service has been checked for access, limits and monthly cost.",
          "There is a written list of what the first version will not include.",
          "One person can approve changes, and everyone knows who it is.",
          "The quote is split into milestones you can see and test.",
        ],
      },
      {
        heading: "How much design is enough?",
        paragraphs: [
          "Enough to remove the expensive surprises, and no more. A five-page website may need a few days: a page list, a draft layout and the content. An app with payments needs journeys, a prototype and a technical check. A multi-department system needs all of that for the first module, not for every module at once.",
          "A useful test is to ask what would be costly to change after launch. Spend your design time there, and leave the cheap decisions for later.",
        ],
      },
      {
        heading: "How Genikode handles the design phase",
        paragraphs: [
          `You work directly with the person who will build the product, so nothing is lost between a sales call and the code. Larger projects start with a [discovery workshop](/service/strategy) (${P.discovery}), and a clickable prototype (${P.prototype}) when the idea needs testing with users. You then get a written scope and a fixed USD quote by milestone.`,
          "If a project is already off track, read [how to rescue a failing software project](/blog/rescue-failing-software-project).",
        ],
      },
    ],
    faqs: [
      { question: "What is a major factor contributing to software design flaws?", answer: "Unclear or unchecked requirements. When the team designs before agreeing what problem it is solving, and nobody tests the design with real users, the flaws are built into the product and cost far more to fix later." },
      { question: "What is the most common reason software projects fail in the design phase?", answer: "Unclear requirements. When the people paying, building and using the software each picture something different, the design cannot satisfy all of them, and the disagreement appears during development when it costs more to fix." },
      { question: "Can a project fail in design even if the screens look good?", answer: "Yes. Good-looking screens can hide missing steps, missing data and integrations that do not work. Test the journey, not the look." },
      { question: "How long should the design phase take?", answer: "As a rough guide, a few days for a small website, one to three weeks for a first app, and two to six weeks for the first module of a business system. If it runs much longer, the scope is probably too large for one release." },
      { question: "Should I skip design to save money?", answer: "No. Changing a prototype takes hours, while changing finished software means redoing code, data and testing. Keep the design phase short instead of skipping it." },
      { question: "Who should be involved in the design phase?", answer: "One decision-maker, one or two people who will use the software every day, and the developer who will build it. Others can comment, but they should not all approve." },
    ],
    related: [
      { title: "Why do software projects fail?", href: "/blog/why-software-projects-fail" },
      { title: "How to prevent scope creep", href: "/blog/how-to-prevent-scope-creep" },
      STRATEGY,
      PRICING,
    ],
    sources: [DOJ, GAO, PMI_REQ, PMI_SCOPE, NNG],
  },

  // ─────────────────────────────────────────────── What the design phase is
  {
    slug: "software-design-phase",
    category: "hiring",
    published: DATE,
    metaTitle: "What Happens in the Software Design Phase?",
    metaDescription:
      "The software design phase in plain English: the 7 things you should receive, how long it takes, who does what, and how to know the design is ready to build.",
    h1: "What happens in the design phase of software development?",
    keywords: ["software design phase", "design phase of software development", "sdlc design phase", "software design deliverables"],
    intro:
      "Between “here is my idea” and “here is the working software” there is a stage many buyers never see. It decides most of the cost. This is what happens in it, and what you should have in your hands at the end.",
    shortAnswer:
      "In the design phase, an agreed idea becomes a plan that can be built. You should receive user journeys, wireframes, final screen designs or a clickable prototype, a data model, a list of integrations, a technical approach, and a written scope with milestones. Small projects finish this in days. Business systems usually take a few weeks.",
    sections: [
      {
        heading: "Where design sits in the process",
        paragraphs: [
          "A typical project moves through discovery, design, development, testing, launch and support. Discovery answers whether and why to build. Design answers what exactly, and how. [The web development process](/blog/web-development-process) covers the other stages.",
        ],
      },
      {
        heading: "What you should receive",
        table: {
          head: ["Deliverable", "The question it answers"],
          rows: [
            ["User journeys", "What does each person do, step by step?"],
            ["Wireframes", "What is on each screen, before colours and styling?"],
            ["Screen designs or prototype", "How will it look and feel to use?"],
            ["Data model", "What does the system store, and how is it connected?"],
            ["Integration list", "Which outside services are needed, and what do they cost?"],
            ["Technical approach", "Which technology, where is it hosted, how is it secured?"],
            ["Scope and milestones", "What is included, what is not, and what is paid when?"],
          ],
        },
        after: ["You do not need a thick document. For a small project, all of this can fit on a few pages and one prototype link."],
      },
      {
        heading: "UI design, UX design and system design",
        bullets: [
          "UX design decides how the task works: the steps, the order, and what happens when something goes wrong.",
          "UI design decides how it looks: layout, type, colour and buttons.",
          "System design decides how it works underneath: data, security, speed and connections.",
        ],
        after: ["A project needs all three. Many quotes include only the second, so ask."],
      },
      {
        heading: "How long the design phase takes",
        table: {
          caption: "Rough planning guide. Your scope decides the real figure.",
          head: ["Project", "Typical design time"],
          rows: [
            ["Landing page or small website", "2 to 5 days"],
            ["Business website", "1 to 2 weeks"],
            ["First version of an app", "1 to 3 weeks"],
            ["First module of a business system", "2 to 6 weeks"],
          ],
        },
      },
      {
        heading: "Your job during design",
        bullets: [
          "Give real examples: current forms, spreadsheets, invoices and messages.",
          "Introduce the developer to the people who do the work today.",
          "Make decisions within a day or two, through one person.",
          "Click through the prototype on your own phone and try to break it.",
        ],
      },
      {
        heading: "How to know the design is ready to build",
        bullets: [
          "A new person can read the scope and describe the product correctly.",
          "Every screen has a way in and a way out.",
          "Errors, empty screens and permissions are covered.",
          "You know what version one leaves out.",
        ],
        after: ["If any of these is missing, see [why software projects fail during the design phase](/blog/why-software-projects-fail-design-phase)."],
      },
      {
        heading: "Design at Genikode",
        paragraphs: [
          `Product UI design costs ${P.uiDesign} and a clickable prototype ${P.prototype}, depending on the number of screens. For fixed-price builds, the design needed for the project is part of the written scope, so you see exactly what you are paying for.`,
        ],
      },
    ],
    faqs: [
      { question: "Is the design phase the same as UI design?", answer: "No. UI design is one part of it. The design phase also covers the user journeys, data, integrations, security and the written scope." },
      { question: "Can design and development overlap?", answer: "Yes. Once the main journeys and the data model are agreed, development can start on those parts while smaller screens are still being designed." },
      { question: "Do I own the design files?", answer: "You should. Ask for the editable design files as well as images, and have ownership written in the contract." },
    ],
    related: [UIUX, { title: "How much does UI/UX design cost?", href: "/blog/ui-ux-design-cost" }, PRICING],
  },

  // ─────────────────────────────────────────────── Discovery phase
  {
    slug: "software-discovery-phase",
    category: "hiring",
    published: DATE,
    metaTitle: "What Is a Software Discovery Phase? Cost & Steps",
    metaDescription: `What a software discovery phase is, what you get, how long it takes and what it costs (${P.discovery} at Genikode), plus when you can safely skip it.`,
    h1: "What is a discovery phase, and do you need to pay for one?",
    keywords: ["software discovery phase", "discovery phase cost", "project discovery workshop", "product discovery process"],
    intro:
      "Some developers offer a paid discovery phase before they quote. It can be money well spent or a way to bill for a meeting. The difference is in what you get at the end.",
    shortAnswer: `A discovery phase is a short, paid stage that turns an idea into a scope that can be priced. It usually takes one to two weeks and should leave you with written requirements, a technical recommendation, a roadmap and a fixed estimate you can take to any developer. At Genikode it costs ${P.discovery}. Small, clear projects can skip it.`,
    sections: [
      {
        heading: "What happens during discovery",
        bullets: [
          "Agree the business goal and how you will measure it.",
          "Map how the work is done today, including the workarounds.",
          "List the users and the main task of each one.",
          "Separate what the first version needs from what can wait.",
          "Check integrations, data and any legal requirements.",
          "Choose the technology and write the estimate.",
        ],
      },
      {
        heading: "What you should own at the end",
        bullets: [
          "A requirements document in plain language.",
          "Sketches or wireframes of the main journeys.",
          "A technical recommendation with reasons.",
          "A phased roadmap with a price and timeline for phase one.",
          "A list of risks and unanswered questions.",
        ],
        after: ["These should belong to you, even if you hire someone else to build it. If a provider will not agree to that, do not pay for discovery."],
      },
      {
        heading: "When discovery is worth paying for",
        table: {
          head: ["Your project", "Discovery?"],
          rows: [
            ["A five-page website with content ready", "No. A free call and a short brief are enough"],
            ["A landing page for one offer", "No"],
            ["A first app with a single clear workflow", "Usually a short scoping session"],
            ["A system replacing spreadsheets in several departments", "Yes"],
            ["Anything with payments, health data or several integrations", "Yes"],
            ["Quotes for the same idea that differ wildly", "Yes. The scope is unclear"],
          ],
        },
      },
      {
        heading: "Free call or paid discovery?",
        paragraphs: [
          "A free call tells you whether you and the developer are a good match, and gives a price range. It cannot produce a reliable fixed price for a complex system, because nobody has studied the details yet. Paid discovery does that study.",
          "If you want to prepare on your own first, use [this website brief template](/blog/website-project-brief). A good brief makes any discovery shorter and cheaper.",
        ],
      },
      {
        heading: "Discovery at Genikode",
        paragraphs: [
          "The first call is always free. If your project is clear, you get a fixed quote straight after it. If it needs discovery, you will hear why, what it costs and what you will receive before you decide. The documents are yours either way.",
        ],
      },
    ],
    faqs: [
      { question: "How long does a discovery phase take?", answer: "One to two weeks for most small and mid-sized projects. Larger systems with several departments can take longer." },
      { question: "Is the discovery fee deducted from the build?", answer: "That depends on the provider, so ask before you start and have the answer written in the quote." },
      { question: "Can I take the discovery documents to another developer?", answer: "You should be able to. Confirm in writing that the documents belong to you." },
    ],
    related: [
      { title: "Need a discovery session before development?", href: "/blog/discovery-session-before-development" },
      STRATEGY,
      { title: "What happens in the software design phase?", href: "/blog/software-design-phase" },
      PRICING,
    ],
  },

  // ─────────────────────────────────────────────── Scope creep
  {
    slug: "how-to-prevent-scope-creep",
    category: "hiring",
    published: DATE,
    metaTitle: "What Is Scope Creep and How Do You Prevent It?",
    metaDescription:
      "Scope creep explained with examples: why software projects grow, what it does to price and timeline, and a simple change request process you can copy.",
    h1: "What is scope creep, and how do you prevent it?",
    keywords: ["scope creep", "how to prevent scope creep", "scope creep examples", "change request process software"],
    intro:
      "Nobody decides to double a project. It happens one small request at a time, each of them reasonable. Scope creep is one of the most common reasons software runs late, and one of the easiest to control.",
    shortAnswer:
      "Scope creep is when a project grows without anyone adjusting the price or the deadline. Prevent it with a written scope that lists what is not included, one person who approves changes, and a short change request for every addition that states its cost, its effect on the timeline, and what it replaces.",
    sections: [
      {
        heading: "How common is it?",
        paragraphs: [
          `The Project Management Institute's 2018 survey found that [52% of projects](${PMI_SCOPE.href}) completed in the previous year had scope creep or uncontrolled changes, up from 43% five years earlier. It affects well-run companies too.`,
        ],
      },
      {
        heading: "What scope creep looks like",
        table: {
          head: ["The request", "What it really adds"],
          rows: [
            ["“Can customers also log in?”", "Accounts, password resets, privacy rules, support"],
            ["“Add a small chat”", "Live messaging, notifications, message history, moderation"],
            ["“Let's support Arabic too”", "Translation, right-to-left layouts, testing every screen again"],
            ["“Just connect it to our accounting”", "An integration, error handling, matching old records"],
          ],
        },
      },
      {
        heading: "Change is fine. Unmanaged change is the problem",
        paragraphs: [
          "You will learn things while the software is being built, and some of them should change the plan. The aim is not to refuse. It is to make each change a decision with a price on it.",
        ],
      },
      {
        heading: "A change request you can copy",
        bullets: [
          "What do we want to change, in one sentence?",
          "Which user or business problem does it solve?",
          "What does it cost, and how many days does it add?",
          "What do we remove or delay to make room?",
          "Who approved it, and on what date?",
        ],
        after: ["Five lines in an email are enough. The habit matters more than the form."],
      },
      {
        heading: "Seven ways to prevent scope creep",
        bullets: [
          "Write a “not included” list next to the scope.",
          "Describe each feature with a pass or fail test.",
          "Give one person the final say.",
          "Keep a “version two” list, so good ideas have somewhere to go.",
          "Work in milestones of two to four weeks.",
          "See working software every week or two.",
          "Test a prototype before development starts. Most big changes appear there.",
        ],
      },
      {
        heading: "How Genikode handles changes",
        paragraphs: [
          "Every project has a written scope and a fixed price per milestone. When you want something new, you get the cost and the effect on the timeline before any work starts, and you decide. See [fixed price or hourly](/blog/fixed-price-vs-hourly-development) for which contract suits a project that is likely to change.",
        ],
      },
    ],
    faqs: [
      { question: "What is an example of scope creep?", answer: "A booking website that gains customer accounts, then loyalty points, then a mobile app, while the price and launch date stay as first agreed." },
      { question: "Who is responsible for scope creep?", answer: "Usually both sides. The client asks without seeing the cost, and the developer agrees without stating it. A change request fixes both." },
      { question: "Is scope creep always bad?", answer: "No. A change that solves a real problem can be worth it. It becomes harmful when nobody prices it or decides what it replaces." },
    ],
    related: [
      { title: "Why do software projects fail during the design phase?", href: "/blog/why-software-projects-fail-design-phase" },
      { title: "Fixed price vs hourly development", href: "/blog/fixed-price-vs-hourly-development" },
      PRICING,
    ],
    sources: [PMI_SCOPE],
  },

  // ─────────────────────────────────────────────── Project rescue
  {
    slug: "rescue-failing-software-project",
    category: "hiring",
    published: DATE,
    metaTitle: "How to Rescue a Failing Software Project",
    metaDescription:
      "Your developer is late, silent or gone. How to secure your code and accounts, get an honest review, decide whether to fix or rebuild, and restart safely.",
    h1: "How do you rescue a failing software project?",
    keywords: ["rescue failing software project", "software project rescue", "developer disappeared", "take over software project", "fix or rebuild software"],
    intro:
      "The launch date has moved three times, updates have become vague, or your developer has stopped replying. Before you pay for another month or start again, take these steps in this order.",
    shortAnswer:
      "First secure your code, hosting, domain, store and database accounts. Then pause new features and get an independent code review. Use it to decide whether to continue, repair or rebuild, cut the plan down to the smallest version you can launch, and restart in short milestones where you pay for working software you have seen.",
    sections: [
      {
        heading: "Is it really failing?",
        bullets: [
          "Features have been “almost done” for weeks.",
          "You get reports but no demo.",
          "Fixing one thing breaks another.",
          "You do not have access to the code or the hosting.",
          "Nobody can tell you what is left.",
        ],
        after: ["One of these is a warning. Three or more means you should act now."],
      },
      {
        heading: "First, secure what you own",
        bullets: [
          "The source code, in a repository under your own account.",
          "The domain name and its DNS settings.",
          "Hosting, database and file storage, with a fresh backup.",
          "Apple and Google developer accounts.",
          "Payment, email and SMS accounts.",
          "Design files and any written documents.",
        ],
        after: ["Ask politely and in writing, before any argument about money. [Who owns the code](/blog/who-owns-the-code) explains what your contract should say."],
      },
      {
        heading: "Then get an independent review",
        paragraphs: [
          "Ask a developer who did not write the code to run it, read it, and answer four questions. Does it work today? Is it safe? Can another person continue it? What is missing for launch? The answer should be a short report in plain language, not a sales pitch for a rebuild.",
        ],
      },
      {
        heading: "Continue, repair or rebuild?",
        table: {
          head: ["What the review finds", "Best next step"],
          rows: [
            ["Code is sound, the plan was poor", "Continue with a smaller scope and milestones"],
            ["Core works, some parts are weak", "Repair the weak parts, launch, then improve"],
            ["Unsafe, or only the author understands it", "Rebuild the core, keep the data and designs"],
            ["The product solves the wrong problem", "Stop, and test the idea before spending more"],
          ],
        },
        after: ["Money already spent should not decide this. Compare only what each option costs from today."],
      },
      {
        heading: "Restart with a smaller plan",
        bullets: [
          "Pick the smallest version real users can use.",
          "Set a first milestone of two weeks, with something you can click.",
          "See a demo every week.",
          "Pay after each milestone works.",
        ],
      },
      {
        heading: "How Genikode takes over projects",
        paragraphs: [
          `It starts with a code review and an honest answer about what can be kept, billed at ${P.hourly} or as a fixed price if you prefer. The main stack is Next.js, React, React Native and Node.js. If your project uses something else and another developer would serve you better, you will be told.`,
        ],
      },
    ],
    faqs: [
      { question: "My developer disappeared. What should I do first?", answer: "Change the passwords on your domain, hosting, store and payment accounts, download a backup of the database, and make a copy of the code. Contact the developer in writing after that." },
      { question: "Can another developer take over the code?", answer: "Usually, if you have the full source code and access to the accounts. The quality of the code decides how long the handover takes, which is why a review comes first." },
      { question: "Is it cheaper to rebuild or to fix?", answer: "It depends on the review. Sound code with a weak plan is cheaper to continue. Unsafe code that nobody understands is often cheaper to rebuild in part." },
    ],
    related: [
      { title: "Why do software projects fail?", href: "/blog/why-software-projects-fail" },
      { title: "Hire a dedicated developer", href: "/hire-developers" },
      COSTS,
    ],
  },
];
