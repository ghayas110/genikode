// Project Database
export const projectsData: Record<string, any> = {
    // Real clients added 2026-12. Facts come from the projects themselves: don't add
    // outcomes or numbers unless the client has confirmed them.
    cartonxpert: {
        title: "CartonXpert",
        category: "Factory Website & ERP",
        image: "/images/work/cartonxpert.jpg",
        focus: "object-bottom",
        liveUrl: "https://cartonxpert.com",
        // productAbout's first sentence alone is too short for a meta description.
        metaDescription: "CartonXpert case study: Genikode built the carton maker's public website and private staff portal, so quote requests and orders live in one system.",
        technology: ["Next.js", "TypeScript", "MySQL", "Framer Motion"],
        year: "2026",
        productAbout:
            "CartonXpert manufactures corrugated cartons, printed boxes, rolls and paper reels. We built its public website and the private staff portal behind it, so a quote request and the order that follows live in one system.",
        sections: [
            {
                heading: "The website",
                text: "Buyers can see the product range, browse past packaging projects by industry, and follow how an order is made. Every page leads to a quote form that asks for the details needed to price a carton.",
            },
            {
                heading: "Quotes and production",
                text: "Quote requests arrive in the portal as leads. Staff cost a carton, send the quotation, and turn it into a work order, with print-ready PDFs for the office, the factory floor and suppliers.",
            },
            {
                heading: "Staff and payroll",
                text: "Attendance is marked by exception: everyone is present unless the admin says otherwise. Overtime, advances, loans and monthly salary slips are then calculated from the same records.",
            },
            {
                heading: "Accounts",
                text: "Receivables, supplier bills, bank accounts, petty cash and monthly statements sit alongside the orders they belong to.",
            },
        ],
    },
    // Internal system with no public site. Never add screenshots showing real customers,
    // rates or balances.
    "makkah-food-factory": {
        title: "Makkah Food Factory",
        category: "Sales & Accounts System",
        cover: "Quotations, invoices, ledgers and petty cash in one place.",
        technology: ["Next.js", "TypeScript", "MySQL", "PWA"],
        year: "2026",
        productAbout:
            "Makkah Food Factory is a food production and catering business. We built its sales and accounts system: quotations, invoices, menu rates, petty cash and a full set of books, installable on a phone like an app.",
        sections: [
            {
                heading: "Quotations and invoices",
                text: "Each dish can carry a retail and a wholesale rate. Choosing the quotation type fills in the right one, and an accepted quotation becomes an invoice without retyping.",
            },
            {
                heading: "Proper books",
                text: "Every receipt, payment and discount is posted as a double-entry voucher. Each customer and vendor has a ledger, and cash book, bank reports and trial balance all read from the same entries.",
            },
            {
                heading: "The right access for each person",
                text: "Owners, managers, accountants and viewers see different things. A manager can prepare quotations and enter petty cash without opening the ledgers.",
            },
            {
                heading: "Printing",
                text: "Quotations, invoices, vouchers, customer statements and outstanding balances all print on clean, branded pages.",
            },
        ],
    },
    // Real client — Sarah Palace, a wedding & event banquet hall in Karachi
    // (sarahpalace.com). Photo is from the client's own site.
    "sarah-palace": {
        title: "Sarah Palace",
        category: "Banquet Hall Management System",
        image: "/images/work/sarah-palace.jpg",
        technology: ["Next.js", "Node.js", "PostgreSQL"],
        year: "2025",
        productAbout:
            "Sarah Palace is a wedding and event banquet hall in Karachi. We built its booking and hall-management platform — a fast, mobile-friendly site where couples and families explore the halls, lawns, and gardens, check date availability, and request packages, while the venue manages every booking from a single dashboard.",
        howWeStarted:
            "Sarah Palace was handling enquiries over phone calls and WhatsApp, with dates and packages tracked by hand. Double-bookings and missed follow-ups were a constant risk, and there was no online presence to capture couples researching venues.",
        mission:
            "To give the venue a professional online presence that turns enquiries into bookings, and a simple back office that keeps every event, date, and payment organised in one place.",
        clientProblem:
            "Bookings, availability, and customer follow-ups lived across phone notes, WhatsApp chats, and paper — hard to track, easy to lose, and impossible to see at a glance.",
        challenges:
            "Presenting multiple event spaces, packages, and available dates clearly to families planning weddings, while giving the venue team a fast, no-training-needed way to manage enquiries and confirmed events.",
        solution:
            "We designed and built a fast Next.js website showcasing the halls, lawns, and gardens with real photography, an enquiry and availability flow, and a Node.js and PostgreSQL back office where the team manages bookings, dates, packages, and follow-ups from one dashboard.",
    },
    // Real client. The slug keeps the old misspelling ("skyline") so existing links still work.
    "skyline-ballroom": {
        title: "Skylight Ballroom",
        category: "Ballroom & Catering Management",
        image: "/images/work/skylight-ballroom.jpg",
        liveUrl: "https://www.skylightballroom.com",
        technology: ["Next.js", "TypeScript", "MySQL"],
        year: "2025",
        // Last date this case study's content changed (emitted as dateModified).
        updated: "2026-12-12",
        productAbout:
            "Skylight Ballroom is an event venue with an in-house catering operation. We built a combined ballroom and catering management system that handles event bookings, hall availability, menu and package selection, guest counts, and kitchen coordination in one platform.",
        howWeStarted:
            "The venue was running two businesses at once — the ballroom and the catering — on separate, manual processes. Event details agreed with a client often didn't reach the kitchen cleanly, and availability was hard to keep straight across both.",
        mission:
            "To run the venue and its catering as one connected operation, so a booking, its menu, and its guest count flow straight to the team without re-keying or lost details.",
        clientProblem:
            "Ballroom bookings and catering orders were tracked separately, so menus, headcounts, and event dates fell out of sync — leading to last-minute scrambles and miscommunication with the kitchen.",
        challenges:
            "Modelling an event as a single booking that carries the hall, the date, the package, the guest count, and the catering menu together, and presenting it clearly to both the sales team and the kitchen.",
        solution:
            "We built a Next.js management system with a MySQL backend where each event is one record — hall, date, package, guest count, and catering menu in one place. The sales team books and quotes, and the kitchen sees confirmed menus and headcounts for every upcoming event.",
    },
    // ⚠️ PLACEHOLDER PROJECT NAME ("ServeOS"). Rename to the real product/client.
    // Demo metrics were removed (2026-11) — only add metrics back with verified
    // numbers, since they flow into CreativeWork schema.
    // Images are royalty-free Unsplash photos (commercial use OK), NOT copied from
    // any third-party site. Swap for real product screenshots when available.
    "restaurant-management-system": {
        title: "ServeOS",
        category: "Restaurant Management System",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2400&auto=format&fit=crop",
        gallery: [
            "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?q=80&w=1600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1600&auto=format&fit=crop",
        ],
        technology: ["React Native", "Next.js", "Node.js", "PostgreSQL"],
        year: "2025",
        demo: true,
        productAbout:
            "ServeOS is a demo project, not a client build. It shows how one restaurant system can bring together the till, tables, kitchen screen, online orders, stock and loyalty, so nothing is retyped between tools.",
        sections: [
            { heading: "What the demo covers", text: "Point of sale, table and floor management, a kitchen display, online ordering, stock tracking and customer loyalty, all reading from the same orders." },
            { heading: "How a real one is built", text: "Waiter tablets that keep working on weak Wi-Fi, a kitchen screen that updates as orders come in, and a back office for menus, stock, staff and reports. The stack is React Native, Next.js, Node.js and PostgreSQL." },
            { heading: "Building one for your restaurant", text: "I start with one branch and the part that hurts most, usually orders and the kitchen, then add stock, loyalty and more branches once staff are using it." },
        ],
    },
    "pos-system": {
        title: "Smart Mini Mart",
        category: "Point of Sale System",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1600&auto=format&fit=crop",
        technology: ["React", "Electron", "Node.js", "PostgreSQL"],
        year: "2025",
        demo: true,
        productAbout:
            "Smart Mini Mart is a demo project, not a client build. It shows a point-of-sale system for a small shop that keeps billing when the internet drops: barcode scanning, stock updates on every sale, and sales reports.",
        sections: [
            { heading: "What the demo covers", text: "Fast billing with barcode scanning, cash and card payments, receipts and refunds, stock that updates on every sale, and daily sales reports." },
            { heading: "How a real one is built", text: "A till app with its own local database, so sales continue offline, syncing to a Node.js and PostgreSQL backend when the connection returns. Branches share stock and reports." },
            { heading: "Building one for your shop", text: "I start with one location, connect your existing scanners and printers where possible, and add branches once the first one runs smoothly." },
        ],
    },
    "textile-erp": {
        title: "AJ Textiles",
        category: "Textile Industry ERP",
        image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1600&auto=format&fit=crop",
        technology: ["Next.js", "Node.js", "PostgreSQL", "GraphQL"],
        year: "2024",
        demo: true,
        productAbout:
            "AJ Textiles is a demo project, not a client build. It shows how an ERP for a textile mill can follow every stage, from yarn to dyed fabric to shipped order, in one system.",
        sections: [
            { heading: "What the demo covers", text: "Spinning, weaving, dyeing and finishing stages, stock at each stage, production planning, purchasing and order tracking, with dashboards for each role." },
            { heading: "How a real one is built", text: "Each production stage, stock point and order is mapped into one data model, so a batch can be traced end to end. The stack is Next.js, Node.js and PostgreSQL." },
            { heading: "Building one for your factory", text: "I start with the module causing the most trouble, often stock or production tracking, and add the rest in phases. For a real factory system I have built, see the CartonXpert case study." },
        ],
    },
    "clinic-management-system": {
        title: "MediClinic",
        category: "Clinic Management System",
        image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1600&auto=format&fit=crop",
        technology: ["Next.js", "Node.js", "PostgreSQL"],
        year: "2024",
        demo: true,
        productAbout:
            "MediClinic is a demo project, not a client build. It shows a clinic system that brings appointments, patient records, billing, prescriptions and follow-ups into one place.",
        sections: [
            { heading: "What the demo covers", text: "An appointment calendar with reminders, patient records, prescriptions, billing and follow-up lists, with different access for doctors and front-desk staff." },
            { heading: "How a real one is built", text: "Role-based access and audit logs from the start, records that open quickly at the desk, and hosting with a reputable cloud provider. The stack is Next.js, Node.js and PostgreSQL." },
            { heading: "Building one for your clinic", text: "I start with appointments and records, design the screens with your reception and doctors, and agree any data-protection requirements in writing before building." },
        ],
    },
    digitalbank: {
        title: "Bliq",
        category: "Fintech App",
        image: "/images/bliq.png",
        technology: ["React Native", "Node.js", "AWS", "GraphQL"],
        year: "2025",
        productAbout: "Bliq is a revolutionary digital banking platform designed to provide seamless financial management for the modern user. It integrates advanced analytics with intuitive money tracking, breaking the barriers of traditional banking.",
        howWeStarted: "The journey began with a bold observation: modern users are overwhelmed by their financial data but lack actionable insights. We set out to redefine what a banking app feels like—shifting from a mere utility to a personal financial advisor.",
        mission: "To simplify personal finance and empower individuals to make smarter monetary decisions through real-time data, beautiful interfaces, and uncompromising security.",
        clientProblem: "The client needed a scalable app capable of handling millions of simultaneous transactions while providing a personalized, zero-latency user experience. Existing solutions were clunky and alienating.",
        challenges: "Building a secure backend infrastructure that complied with strict international financial regulations while maintaining a blazing-fast front-end architecture, all within a tight go-to-market timeline.",
        solution: "We engineered a robust microservices architecture using Node.js and AWS, coupled with a highly optimized React Native frontend. We implemented end-to-end encryption protocols and a custom caching layer to ensure immediate data retrieval."
    },
    // Facts below come from welab.health (checked 2026-12-30). Add the exact parts and stack once confirmed.
    welab: {
        title: "Welab Health",
        category: "Healthcare Logistics Platform",
        image: "/images/welab.png",
        liveUrl: "https://www.welab.health",
        year: "2024",
        metaDescription:
            "Welab Health case study: a healthcare logistics platform with a patient booking app, a health professional app, automated scheduling and routing, and admin and partner portals.",
        productAbout:
            "Welab Health is a logistics platform for healthcare. Patients book lab tests and home services in an app, the system schedules and routes a health professional to them, and samples reach the lab on time. Clinics and labs run the whole operation from one admin portal.",
        gallery: ["/images/work/welab-health.jpg"],
        sections: [
            {
                heading: "A patient app for booking",
                text: "Patients browse test packages, book, reschedule and check in with a few taps, and get live updates as their visit gets closer. Home sample pickup and other services sit in the same app.",
            },
            {
                heading: "An app for health professionals",
                text: "Each health professional receives an automatically dispatched schedule with the route for the day, so the time goes on patients rather than on planning and driving.",
            },
            {
                heading: "Scheduling and routing",
                text: "The scheduling engine weighs locations, priorities and timings, then plans routes and stops. It adjusts as the day changes and plans sample drop offs at the lab.",
            },
            {
                heading: "Admin and partner portals",
                text: "Operators manage patients, health professionals, requisitions and every job from booking to completion in one place. Partners get their own portal, and an API lets clinics connect their existing systems.",
            },
        ],
    },
    papersdock: {
        title: "Papersdock",
        category: "LMS Platform",
        image: "/images/papersdock.jpg",
        liveUrl: "https://papersdock.com",
        technology: ["React", "Firebase", "TailwindCSS"],
        year: "2023",
        productAbout: "Papersdock is an innovative Learning Management System tailored for creative professionals and universities, emphasizing portfolio-based learning and peer reviews.",
        howWeStarted: "Traditional LMS systems were rigid and text-heavy. We wanted to build a visual-first platform where design students could seamlessly upload, annotate, and critique visual work.",
        mission: "To transform digital education from a passive viewing experience into an active, collaborative studio environment.",
        clientProblem: "Educational institutions needed a platform that supported ultra-high-resolution image annotation and real-time collaborative whiteboarding for design critiques.",
        challenges: "Managing state across dozens of concurrent users modifying the same visual canvas, ensuring performance didn't degrade with heavy asset loads.",
        solution: "We implemented an edge-rendered architecture using React and Firebase Realtime Database, with a custom canvas engine optimized for smooth panning and zooming on heavy files."
    },
    xpertva: {
        title: "Xpertva",
        category: "Corporate Website",
        image: "/images/xpertva.jpg",
        technology: ["Next.js", "Framer Motion", "Sanity CMS"],
        year: "2025",
        productAbout: "Xpertva is a premier corporate web presence for a global consulting agency, designed to project authority, innovation, and trust through enterprise-grade digital aesthetics.",
        howWeStarted: "Xpertva's legacy site was outdated and failed to reflect their market position. They needed a complete digital transformation that served as a powerful lead-generation engine.",
        mission: "To craft a digital headquarters that acts not just as a brochure, but as an interactive testament to the firm's strategic capabilities and modern approach.",
        clientProblem: "The client struggled with low engagement on their case studies and a disjointed user journey that caused high bounce rates on key service pages.",
        challenges: "Balancing high-end, immersive animations with stringent accessibility standards and rapid page load speeds required for global SEO rankings.",
        solution: "We built a statically generated Next.js site powered by a headless Sanity CMS. We used advanced Framer Motion techniques for scroll-jacking and parallax effects without sacrificing performance."
    }
};
