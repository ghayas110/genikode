import type { PostInput } from "./types";
import { P, regionalRates } from "./prices";

export const webPostsB: PostInput[] = [
  // ─────────────────────────────────────────────── Website speed
  {
    slug: "website-speed-and-sales",
    updated: "2026-12-12",
    category: "web",
    metaTitle: "Why Is My Website Slow? How Speed Affects Sales & SEO",
    metaDescription: "Why websites are slow, how page speed affects sales and Google rankings, what Core Web Vitals mean, and the fixes that make the biggest difference.",
    h1: "Why is my website slow, and how much is it costing me?",
    keywords: ["why is my website slow", "website speed seo", "core web vitals", "improve website speed"],
    intro:
      "Visitors don't wait. A slow page makes people leave before they've seen your offer, and Google measures loading experience as part of how it ranks pages. The causes are usually fixable — and some fixes take only hours.",
    shortAnswer: "Most slow websites are caused by oversized images, too many plugins and third-party scripts, cheap hosting, and pages that are built in the browser instead of on the server. Fixing images and scripts often gives the biggest quick win; rebuilding on a modern framework such as Next.js fixes speed at the root.",
    sections: [
      {
        heading: "How speed affects your business",
        bullets: [
          "More visitors leave before a slow page finishes loading, especially on mobile data.",
          "Paid ads cost the same per click whether the page loads fast or not — slow pages waste budget.",
          "Google uses page experience signals, including Core Web Vitals, when ranking pages.",
          "Slow sites feel less trustworthy, which hurts enquiries and sales.",
        ],
      },
      {
        heading: "Core Web Vitals in plain English",
        table: {
          head: ["Metric", "What it measures", "Good score"],
          rows: [
            ["LCP (Largest Contentful Paint)", "How quickly the main content appears", "2.5 seconds or less"],
            ["INP (Interaction to Next Paint)", "How quickly the page responds to taps and clicks", "200 milliseconds or less"],
            ["CLS (Cumulative Layout Shift)", "How much the layout jumps around while loading", "0.1 or less"],
          ],
        },
        after: ["You can check your own scores for free with Google PageSpeed Insights."],
      },
      {
        heading: "The most common causes",
        bullets: [
          "Huge images uploaded straight from a camera or phone.",
          "Dozens of plugins, each adding scripts and styles.",
          "Chat widgets, trackers and pop-ups loading before your content.",
          "Heavy page builders and themes with features you don't use.",
          "Slow or overcrowded shared hosting.",
        ],
      },
      {
        heading: "Fixes, from quickest to deepest",
        bullets: [
          "Compress and resize images, and serve modern formats like WebP or AVIF.",
          "Remove plugins and scripts you don't need; delay the rest.",
          "Move to better hosting or a content delivery network.",
          "Rebuild key pages with server rendering so content arrives ready to display.",
        ],
      },
      {
        heading: "How Genikode builds fast websites",
        paragraphs: [
          "My sites are built with Next.js, which renders pages on the server, optimises images automatically and ships only the code each page needs. I check Core Web Vitals before launch — speed is part of the build, not an add-on.",
        ],
      },
    ],
    faqs: [
      { question: "Does website speed affect SEO?", answer: "Yes. Page experience, including Core Web Vitals, is one of the signals Google uses. Content relevance still matters most, but speed can be the difference between similar pages." },
      { question: "How fast should my website load?", answer: "Aim for the main content to appear within about 2.5 seconds on a mobile connection." },
      { question: "Can a slow website be fixed without a rebuild?", answer: "Often partly. Image and script fixes help a lot; very heavy themes may need a rebuild for good scores." },
    ],
  },

  // ─────────────────────────────────────────────── SEO-friendly checklist
  {
    slug: "seo-friendly-website-checklist",
    updated: "2026-12-12",
    category: "web",
    metaTitle: "What Makes a Website SEO-Friendly? 2027 Checklist",
    metaDescription: "A practical checklist of what makes a website SEO-friendly in 2027: structure, speed, titles, schema, internal links, mobile and content — and what to ask your developer.",
    h1: "What makes a website SEO-friendly? A 2027 checklist",
    keywords: ["seo friendly website", "seo website checklist", "technical seo checklist", "seo website development"],
    intro:
      "Many websites are built to look good in a design review and then struggle to appear on Google. SEO-friendly development means search engines can find, read and understand every important page. Use this checklist when you brief a developer or review your current site.",
    shortAnswer: "An SEO-friendly website loads fast, works perfectly on mobile, has one clear topic per page with a unique title and description, uses proper headings, links pages together logically, includes structured data, has an XML sitemap, and doesn't hide content behind scripts that search engines struggle to render.",
    sections: [
      {
        heading: "Technical foundations",
        bullets: [
          "HTTPS everywhere and one canonical domain (with or without www, not both).",
          "An XML sitemap submitted in Google Search Console.",
          "A robots.txt that doesn't block important pages.",
          "Clean, readable URLs.",
          "Server-rendered content so pages are readable without running heavy JavaScript.",
          "No broken links or redirect chains.",
        ],
      },
      {
        heading: "On-page essentials",
        bullets: [
          "A unique title tag and meta description for every page.",
          "One H1 that states what the page is about, with logical H2s below it.",
          "Descriptive alt text on meaningful images.",
          "Content that answers the searcher's question directly and early.",
          "Internal links between related pages with descriptive anchor text.",
        ],
      },
      {
        heading: "Structured data",
        paragraphs: [
          "Schema markup tells search engines and AI tools exactly what a page is: an organisation, a service, an article, an FAQ, a product. It can make your listing eligible for rich results and makes your business easier for AI answers to describe accurately.",
        ],
      },
      {
        heading: "Mobile and speed",
        bullets: [
          "Readable text and tappable buttons on a phone without zooming.",
          "Good Core Web Vitals — fast loading, quick response and no layout jumps.",
          "Images sized for the device.",
        ],
      },
      {
        heading: "Questions to ask your developer",
        bullets: [
          "Will every page have its own editable title and description?",
          "Is the site server-rendered or statically generated?",
          "Will you add structured data and an XML sitemap?",
          "How will old URLs be redirected if we're replacing a site?",
        ],
        after: ["At Genikode, all of these are standard in every build — not extras on the invoice."],
      },
    ],
    faqs: [
      { question: "Does a new website rank on Google automatically?", answer: "No. Good technical foundations make ranking possible; useful content and links from other sites earn the rankings over time." },
      { question: "How long does SEO take to work?", answer: "New pages often take weeks to months to rank, depending on competition. Technical fixes can show results faster." },
      { question: "Is SEO included in web development?", answer: `Technical and on-page SEO should be. Ongoing content and link building is separate; Genikode's SEO retainers are ${P.seo}.` },
    ],
  },

  // ─────────────────────────────────────────────── Web dev process
  {
    slug: "web-development-process",
    category: "web",
    metaTitle: "The Web Development Process: 7 Stages Explained",
    metaDescription: "The 7 stages of the web development process explained — discovery, planning, design, development, content, testing and launch — and what you do at each step.",
    h1: "What are the stages of web development?",
    keywords: ["web development process", "stages of web development", "website development steps", "web development life cycle"],
    intro:
      "Knowing how a website project runs helps you plan your time, spot problems early and judge whether a provider has a real process. Here are the seven stages of a well-run web development project and what's expected from you at each one.",
    shortAnswer: "A professional web development project moves through seven stages: discovery, planning (sitemap and scope), design, development, content, testing, and launch — followed by support. Clear approvals at the end of each stage keep the project on time and on budget.",
    sections: [
      {
        heading: "1. Discovery",
        paragraphs: ["The developer learns your business, customers, competitors and goals. You share examples you like and what the site must achieve. Output: a clear brief."],
      },
      {
        heading: "2. Planning and scope",
        paragraphs: ["A sitemap of pages, a list of features and integrations, a timeline and a fixed quote with milestones. Agree this in writing — it's what protects both sides from scope creep."],
      },
      {
        heading: "3. Design",
        paragraphs: ["Wireframes show layout; high-fidelity designs show the final look on desktop and mobile. You review and approve each page template before coding starts, because design changes are cheapest now."],
      },
      {
        heading: "4. Development",
        paragraphs: ["Approved designs become a working site: front end, CMS, forms, integrations and SEO setup. Good teams share a staging link so you see progress every week."],
      },
      {
        heading: "5. Content",
        paragraphs: ["Text, images and video are added. This is the stage that most often delays launch, so start gathering content during design."],
      },
      {
        heading: "6. Testing",
        bullets: [
          "Different browsers and phone sizes.",
          "Forms, payments and integrations end to end.",
          "Speed and Core Web Vitals.",
          "Titles, descriptions, redirects and sitemap.",
          "Accessibility basics such as contrast and keyboard navigation.",
        ],
      },
      {
        heading: "7. Launch and support",
        paragraphs: [
          "The domain is pointed to the new site, analytics and Search Console are confirmed, and the site is monitored for the first days. A short support window catches anything missed.",
          "Genikode runs every project through these stages with a milestone payment at each major step — you only pay for work you've seen.",
        ],
      },
    ],
    faqs: [
      { question: "How involved do I need to be?", answer: "Most at discovery, design approval and content. Expect a few hours a week, mainly for reviews and feedback." },
      { question: "What is a staging site?", answer: "A private copy of your website where you can review progress before it goes live." },
      { question: "When do I pay?", answer: "With milestone payments, typically a deposit to start and further payments as stages are delivered and approved." },
    ],
  },

  // ─────────────────────────────────────────────── Project brief
  {
    slug: "website-project-brief",
    updated: "2026-12-12",
    category: "web",
    metaTitle: "How to Write a Website Brief (Free Template) | 2027",
    metaDescription: "How to write a website brief that gets accurate quotes: the 10 sections to include, with a free template you can copy before contacting web developers.",
    h1: "How to write a website brief that gets accurate quotes",
    keywords: ["website brief template", "web design brief", "website requirements document", "how to brief a web developer"],
    intro:
      "Vague briefs get vague quotes — and quotes that change later. A one- or two-page brief lets every developer price the same project, so you can compare like with like. Here is exactly what to include.",
    shortAnswer: "A good website brief covers: your business and goals, target customers, the pages you need, features and integrations, design references, content status, SEO needs, budget range, deadline and who approves decisions. One or two pages is enough.",
    sections: [
      {
        heading: "The 10 sections of a website brief",
        bullets: [
          "About the business — what you do, in two or three sentences.",
          "Goal — what the site must achieve: leads, bookings, sales, credibility.",
          "Audience — who your customers are and what they need to know.",
          "Pages — a simple list or sitemap.",
          "Features — forms, booking, payments, logins, multiple languages.",
          "Integrations — CRM, email marketing, calendars, accounting, ERP.",
          "Design references — two or three sites you like and why.",
          "Content — what's ready (text, photos, logo) and what needs creating.",
          "Budget range and deadline.",
          "Decision-maker — who approves designs and content.",
        ],
      },
      {
        heading: "A copy-and-paste template",
        bullets: [
          "Business: We are a [type of business] serving [customers] in [markets].",
          "Goal: The website should mainly [generate enquiries / take bookings / sell products].",
          "Pages: Home, About, Services (x pages), Pricing, Blog, Contact.",
          "Must-have features: …",
          "Nice-to-have features: …",
          "Sites we like: [link] because …",
          "Content ready: Yes / Partly / No.",
          "Budget: between $… and $…; launch by [date].",
        ],
      },
      {
        heading: "Separate must-haves from nice-to-haves",
        paragraphs: [
          "Splitting features into two lists is the single best way to control cost. A developer can quote the must-haves as phase one and price the rest separately, so you launch sooner and add features once the site is earning.",
        ],
      },
      {
        heading: "Should you share your budget?",
        paragraphs: [
          "Yes. A range doesn't mean you'll be charged the maximum — it lets providers propose a scope that fits instead of guessing. Without it, you'll get quotes for very different projects.",
        ],
      },
      {
        heading: "Not sure what to write?",
        paragraphs: [
          "Book a free call with Genikode and I'll ask the questions with you. You'll get a written scope and a fixed USD quote afterwards — you can use that document with any provider you choose.",
        ],
      },
    ],
    faqs: [
      { question: "How long should a website brief be?", answer: "One to two pages is enough for most websites. Larger web applications may need a more detailed requirements document." },
      { question: "Do I need a sitemap before contacting a developer?", answer: "A rough list of pages is enough. A good developer will help refine it." },
      { question: "What if I don't know which features I need?", answer: "Describe what customers should be able to do on the site; the developer can translate that into features." },
    ],
  },

  // ─────────────────────────────────────────────── Total cost of ownership
  {
    slug: "website-total-cost-of-ownership",
    category: "web",
    metaTitle: "What Does a Website Really Cost Over 3 Years?",
    metaDescription: "The true cost of owning a website over three years — build, hosting, maintenance, content and rebuilds — and why the cheapest quote is rarely the cheapest site.",
    h1: "What does a website really cost over three years?",
    keywords: ["website total cost of ownership", "true cost of a website", "cheap website vs professional website", "website long term cost"],
    intro:
      "Comparing build quotes alone is misleading. A website is something you own and run for years, and the cheapest build can be the most expensive site once fixes, plugins, lost leads and an early rebuild are counted. Here's how to compare properly.",
    shortAnswer: `Over three years, a website's total cost is the build price plus hosting, domain, maintenance, content and any rebuild. A professionally built small-business site (${P.webStarter}) on modern technology often costs less in total than a very cheap site that needs constant fixes and is replaced after a year or two.`,
    sections: [
      {
        heading: "A three-year cost comparison",
        table: {
          caption: "Illustrative three-year comparison for a small business site (USD, approximate)",
          head: ["Cost", "Very cheap build", "Professional build"],
          rows: [
            ["Initial build", "$200 – $400", P.webStarter],
            ["Paid themes and plugins (3 years)", "$150 – $600", "Usually $0"],
            ["Fixes and emergency help", "$300 – $1,500", "Low"],
            ["Rebuild within 3 years", "Likely", "Unlikely"],
            ["Hosting and domain (3 years)", "$100 – $400", "$30 – $400"],
          ],
        },
        after: ["These are illustrations, not quotes — but the pattern is common: low upfront cost moves spending to later, when it is less predictable."],
      },
      {
        heading: "Costs people forget",
        bullets: [
          "Annual plugin and theme licence renewals.",
          "Time your own staff spend fighting a hard-to-edit site.",
          "Leads lost to slow pages or broken forms nobody noticed.",
          "Rebuilding because the original can't add a feature you now need.",
          "Paying twice if a provider holds your domain or hosting hostage.",
        ],
      },
      {
        heading: "How to lower lifetime cost",
        bullets: [
          "Own your domain, hosting and code from day one.",
          "Choose technology with few dependencies and low maintenance.",
          "Get a CMS so routine edits don't need a developer.",
          "Build what you need now, on foundations that can grow.",
        ],
      },
      {
        heading: "The Genikode approach",
        paragraphs: [
          "I build websites to be cheap to own, not just cheap to buy: Next.js with minimal plugins, low-cost hosting, a CMS where you need one, and every account in your name. Many of my sites need little or no paid maintenance.",
        ],
      },
    ],
    faqs: [
      { question: "Is a cheap website a bad idea?", answer: "Not always. For a short-term test it can be fine. For a site your business relies on, the long-term costs usually outweigh the savings." },
      { question: "How much should I budget yearly for my website?", answer: "For a small business site, a few hundred dollars a year covers hosting, domain and small updates; stores and web apps need more." },
      { question: "When should I rebuild instead of fixing?", answer: "When fixes cost more each year, the site can't add features you need, or the technology is no longer supported." },
    ],
  },

  // ─────────────────────────────────────────────── Headless CMS
  {
    slug: "headless-cms-explained",
    category: "web",
    metaTitle: "What Is a Headless CMS and Do You Need One?",
    metaDescription: "A headless CMS explained in plain English: how it works, pros and cons versus WordPress, costs, and when a business website actually needs one.",
    h1: "What is a headless CMS, and does your business need one?",
    keywords: ["headless cms", "what is a headless cms", "headless cms vs wordpress", "cms for nextjs"],
    intro:
      "A content management system (CMS) lets your team edit a website without code. A headless CMS does the same job but keeps the editing tool separate from the website itself. That separation brings speed and flexibility — and is why many modern sites use one.",
    shortAnswer: "A headless CMS stores and edits your content in one place and sends it to your website (and app) through an API. You get a friendly editing dashboard plus a fast, secure front end built with a modern framework. It's worth it when speed, security, multiple channels or custom design matter; small static sites may not need any CMS.",
    sections: [
      {
        heading: "Traditional vs headless CMS",
        table: {
          head: ["", "Traditional CMS (e.g. WordPress)", "Headless CMS"],
          rows: [
            ["Editing", "Inside the website", "Separate dashboard"],
            ["Front end", "Themes", "Any framework (e.g. Next.js)"],
            ["Speed", "Depends on theme and plugins", "Typically very fast"],
            ["Security", "Public admin and plugins", "Smaller attack surface"],
            ["Multiple channels", "Mainly the website", "Website, app, kiosk and more from one source"],
          ],
        },
      },
      {
        heading: "Benefits",
        bullets: [
          "Your team edits text and images without touching code.",
          "The website stays fast because pages are pre-built.",
          "The same content can feed your website and mobile app.",
          "Designers aren't limited by a theme.",
        ],
      },
      {
        heading: "Drawbacks",
        bullets: [
          "Previews and page building need a little more setup.",
          "Some headless CMS platforms charge monthly fees as you grow.",
          "You need a developer for structural changes like new page types.",
        ],
      },
      {
        heading: "Do you need one?",
        paragraphs: [
          "If your site has five pages that change twice a year, a developer can update it on request and you may not need a CMS at all. If you publish blog posts, add case studies, change prices or run several languages, a headless CMS quickly pays for itself.",
        ],
      },
      {
        heading: "How Genikode sets up content editing",
        paragraphs: [
          `On business websites (${P.webBusiness}) I include a CMS so your team can manage pages, blogs and media, set up around the content you actually change — not a confusing dashboard of options you'll never use.`,
        ],
      },
    ],
    faqs: [
      { question: "Is a headless CMS expensive?", answer: "Many have free tiers for small sites. Costs grow with users, content volume and features." },
      { question: "Can I switch from WordPress to a headless CMS?", answer: "Yes. Content can be migrated, and WordPress itself can even be used headlessly." },
      { question: "Is headless good for SEO?", answer: "Yes, when paired with a server-rendered front end — it makes fast, well-structured pages easier to achieve." },
    ],
  },

  // ─────────────────────────────────────────────── AI search
  {
    slug: "website-for-ai-search",
    updated: "2026-12-12",
    category: "web",
    metaTitle: "How to Get Your Website Into AI Search Answers (2027)",
    metaDescription: "How to make your website show up in AI search — Google AI Overviews, ChatGPT, Perplexity and Gemini — with clear answers, structured data and crawlable pages.",
    h1: "How do you get your website into AI search answers?",
    keywords: ["ai search optimization", "generative engine optimization", "how to appear in chatgpt", "ai overviews seo", "what is the best way to get content indexed by ai search engines", "how to get my website used as a source for ai answers"],
    intro:
      "More people now ask AI tools which company to hire or how much something costs, and get an answer instead of a list of links. You can't buy your way into those answers, but you can make your website the clearest, most quotable source on your topic.",
    shortAnswer: "To appear in AI search answers, make your pages crawlable and server-rendered, answer common questions directly near the top of the page, use specific facts such as prices and timelines, add structured data (Organization, Service, FAQ, Article), keep your business details consistent everywhere, and earn mentions on other reputable sites.",
    sections: [
      {
        heading: "How AI search finds sources",
        paragraphs: [
          "AI answer engines use search indexes and their own crawlers to find pages, then quote or summarise the passages that answer the question best. Pages that state a clear answer in a self-contained sentence are easier to quote than pages that bury the answer in marketing copy.",
        ],
      },
      {
        heading: "What to change on your website",
        bullets: [
          "Put a short, direct answer at the top of key pages.",
          "Use real numbers: prices, timelines, locations, service areas.",
          "Write headings as the questions people actually ask.",
          "Add FAQ sections with honest, specific answers.",
          "Use structured data so your organisation, services and articles are unambiguous.",
          "Make sure content is visible in the HTML, not only after heavy JavaScript runs.",
        ],
      },
      {
        heading: "Off-site signals",
        bullets: [
          "Consistent name, address, phone and services across directories and profiles.",
          "Real reviews on independent platforms.",
          "Mentions and links from industry sites, partners and press.",
        ],
      },
      {
        heading: "What doesn't work",
        bullets: [
          "Stuffing pages with keywords or invented statistics.",
          "Blocking AI crawlers and then expecting to be cited.",
          "Publishing large volumes of thin, near-identical pages.",
        ],
      },
      {
        heading: "Built in at Genikode",
        paragraphs: [
          "Genikode sites are server-rendered with Next.js, ship with structured data and clear answer-first page structures, and can include an llms.txt summary for AI tools. This blog is built the same way — every post opens with a short answer you can quote.",
        ],
      },
    ],
    faqs: [
      { question: "What is the best way to get content or code indexed by AI search engines?", answer: "Make sure it is crawlable first: server-rendered pages, a sitemap, no accidental robots.txt blocks, and content in plain HTML rather than behind logins or scripts. For code, a public repository with a clear README and documentation pages works the same way. Then answer the exact question in the first lines of the page, so it can be quoted." },
      { question: "What steps increase the chance of my website being used as a source for AI answers?", answer: "Answer one question per page in plain words near the top, use headings that match how people ask, add structured data, show who wrote it and when it was updated, cite sources for figures, and get mentioned on other trusted sites." },
      { question: "Is AI search optimisation different from SEO?", answer: "It builds on SEO. The same foundations matter, with extra emphasis on clear, quotable answers and consistent facts about your business." },
      { question: "Can I pay to appear in ChatGPT answers?", answer: "Not in organic answers. You earn citations by being a clear, trustworthy source." },
      { question: "Should I block AI crawlers?", answer: "Only if you don't want your content used. Blocking them also reduces your chances of being cited." },
    ],
  },

  // ─────────────────────────────────────────────── Hourly rates
  {
    slug: "web-developer-hourly-rates",
    updated: "2026-12-12",
    category: "web",
    metaTitle: "Web Developer Hourly Rates by Country in 2027",
    metaDescription: `Web developer hourly rates by country in 2027 — US, UK, Europe, Latin America and South Asia — and how to compare hourly and fixed-price quotes. Genikode: ${P.hourly}.`,
    h1: "How much do web developers charge per hour in 2027?",
    keywords: ["web developer hourly rate", "web developer rates by country", "how much do web developers charge", "freelance web developer rates"],
    intro:
      "Hourly rate is the biggest reason two quotes for the same website differ. But a low rate isn't automatically good value, and a high rate isn't a guarantee of quality. Here's what developers charge around the world and how to compare fairly.",
    shortAnswer: `Agency web developer rates in 2027 typically range from about $100–$200 per hour in the US and Canada, $80–$150 in the UK and Western Europe, $40–$80 in Eastern Europe, $35–$70 in Latin America and $20–$50 in South Asia. Genikode charges ${P.hourly} and quotes fixed prices for defined projects.`,
    sections: [
      {
        heading: "Rates by region",
        table: regionalRates,
      },
      {
        heading: "Rates by experience",
        bullets: [
          "Junior developers cost less per hour but usually take longer and need supervision.",
          "Senior developers cost more per hour but finish faster, with fewer bugs to pay for later.",
          "Agencies add design, project management and continuity on top of development time.",
        ],
      },
      {
        heading: "Hourly vs fixed price",
        paragraphs: [
          "Hourly billing suits ongoing changes and unclear scopes. Fixed pricing suits defined projects: the provider takes on the risk of hours running over, and you know the total. Ask for both when you're unsure and compare.",
        ],
      },
      {
        heading: "How to compare quotes fairly",
        bullets: [
          "Convert everything to total project cost, not just the rate.",
          "Check the hours each provider estimated and what's included.",
          "Look at live work they've shipped, not just mock-ups.",
          "Ask who will actually write the code.",
        ],
      },
      {
        heading: "Genikode's rates",
        paragraphs: [
          `Hourly work is ${P.hourly}; a dedicated developer for ongoing work is ${P.dedicated}; defined projects get a fixed quote. You work directly with the engineer building your product, and my UTC+5 day overlaps with Gulf and European hours and US mornings.`,
        ],
      },
    ],
    faqs: [
      { question: "Why are US developers so expensive?", answer: "Mainly cost of living, salaries and overheads. The work itself can be similar in quality elsewhere." },
      { question: "Is it safe to hire a developer abroad?", answer: "Yes, with sensible safeguards: a written scope, milestone payments, code in your own repository and references from past clients." },
      { question: "What is a fair hourly rate for a freelancer?", answer: "It depends on region and experience; compare total project cost and track record, not the rate alone." },
    ],
  },

  // ─────────────────────────────────────────────── Questions to ask
  {
    slug: "questions-to-ask-a-web-development-company",
    category: "web",
    metaTitle: "15 Questions to Ask a Web Development Company",
    metaDescription: "15 questions to ask before hiring a web development company: pricing, ownership, process, SEO, support and red flags — with what good answers sound like.",
    h1: "15 questions to ask before hiring a web development company",
    keywords: ["questions to ask web developer", "how to choose a web development company", "hiring a web developer", "web agency red flags"],
    intro:
      "A good web partner will be happy to answer all of these. A provider who avoids them is telling you something. Use this list on your first calls and compare the answers side by side.",
    shortAnswer: "Before hiring a web development company, ask about fixed versus hourly pricing, what's included, who owns the code and accounts, who will build it, their process and timeline, SEO and speed standards, how changes are handled, payment milestones, support after launch, and examples of live work.",
    sections: [
      {
        heading: "Price and scope",
        bullets: [
          "1. Is this a fixed price or an estimate?",
          "2. Exactly which pages, features and revisions are included?",
          "3. How are changes outside the scope priced?",
          "4. What are the payment milestones?",
        ],
      },
      {
        heading: "Ownership",
        bullets: [
          "5. Will the domain, hosting and code be in my name?",
          "6. Do I get the source code and all design files at the end?",
          "7. Are there licences or subscriptions I'll have to keep paying?",
        ],
      },
      {
        heading: "People and process",
        bullets: [
          "8. Who will actually design and build the site?",
          "9. How often will I see progress?",
          "10. What do you need from me, and when?",
        ],
      },
      {
        heading: "Quality",
        bullets: [
          "11. How do you make sites fast? Can I see Core Web Vitals for a live site you built?",
          "12. What SEO work is included as standard?",
          "13. Can I speak to a past client or see live sites you've built?",
        ],
      },
      {
        heading: "After launch",
        bullets: [
          "14. What support is included after launch, and for how long?",
          "15. What does ongoing maintenance cost, and do I need it?",
        ],
      },
      {
        heading: "Red flags",
        bullets: [
          "A price with no written scope.",
          "Full payment upfront for a large project.",
          "Hosting or domain registered in the agency's name.",
          "Only mock-ups, no live sites.",
          "Guaranteed number-one Google rankings.",
        ],
        after: ["Genikode answers all fifteen in writing before you pay anything: fixed scope, milestone payments, everything in your name, and live work you can click through."],
      },
    ],
    faqs: [
      { question: "How many web development quotes should I get?", answer: "Two or three is usually enough, as long as each is quoting the same written brief." },
      { question: "Should I choose the cheapest quote?", answer: "Only if it includes the same scope and ownership terms and the provider has live work you trust." },
      { question: "Is a local agency better than a remote one?", answer: "Not necessarily. Process, communication and track record matter more than location." },
    ],
  },
];
