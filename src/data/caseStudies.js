/**
 * Case study content. The shape is intentionally repetitive so the detail
 * template can render every study the same way — content edits here, not
 * across nine JSX files.
 *
 * Copy is written for *prospects*, not recruiters: every page is a sales
 * argument for hiring me to build something similar.
 */

export const APP_STUDIES = [
  {
    slug: 'miles',
    type: 'apps',
    kicker: 'Enterprise SaaS · Automotive',
    title: 'MILES',
    subtitle: 'A real-time offer engine that replaced a generation of dealership spreadsheets.',
    role: 'Co-founder & lead developer',
    client: 'Dealer Transparency',
    href: 'https://miles.dealertransparency.com',
    accentClass: 'text-warm',
    tint: 'warm',
    hireFor: 'Multi-tenant SaaS · Real-time data pipelines · Financial calculations',
    pitch:
      'A penny-perfect, real-time SaaS replacing the most expensive spreadsheet in the dealership — the one that decides what every customer pays.',
    metaDescription:
      'MILES — a real-time, multi-tenant offer engine I co-founded and built for automotive dealerships. 99.9% uptime, five active rooftops, sub-24-hour hotfix cycle.',
    stats: [
      { label: 'Active rooftops', value: '5' },
      { label: 'Uptime', value: '99.9%' },
      { label: 'Hotfix cycle', value: '< 24h' },
      { label: 'Calculation accuracy', value: 'Penny-perfect' },
    ],
    situation: {
      heading: 'The situation',
      body: [
        'Dealerships run on a spreadsheet — the one that holds every car\'s price, every incentive, every regional tax, and every lender quirk. When the math is wrong, customers walk. When the math is right but slow, customers still walk.',
        'The category was full of legacy tools that were either too slow to use at the desk or too rigid to handle real-world deal structures. Dealer Transparency hired me to build the alternative — and to co-found the company around it.',
      ],
    },
    approach: {
      heading: 'What I built',
      body: [
        'A reactive offer engine in Laravel and React with WebSocket pipelines that keep inventory, pricing, and incentives current across every connected desk. The calculation core uses the Strategy pattern so regional rules, lender programs, and dealer-specific overrides can be composed instead of forked.',
        'Every change a desk manager makes propagates to the deal screen in milliseconds — and to every other connected desk through Laravel Reverb broadcasting. That removes the entire class of "stale spreadsheet" mistakes that used to cost dealerships real money.',
        'Multi-rooftop dealers get tenant-isolated configuration with per-store overrides, role-based access, and audit logs. The corporate office and the floor staff each see exactly what they should — and nothing they shouldn\'t.',
      ],
    },
    outcomes: {
      heading: 'What it does',
      body: [
        'Live at five active dealerships with 99.9% uptime since launch. Sub-24-hour hotfix cycle on the rare day something breaks.',
        'Penny-perfect financial calculations across every tax jurisdiction and incentive stack we\'ve thrown at it. No more "the spreadsheet said $X but the contract says $Y."',
        'Desk-to-deal time measured in seconds instead of minutes — which compounds into more deals closed per day per desk.',
      ],
    },
    pages: [
      {
        name: 'Inventory dashboard',
        screenshotLabel: 'MILES · Inventory dashboard',
        copy: 'A live read on what\'s in stock, what\'s in motion, and what needs attention — pulled fresh from the DMS without a manual export in sight.',
      },
      {
        name: 'Offer builder',
        screenshotLabel: 'MILES · Offer builder',
        copy: 'Walk a customer from interest to paperwork without leaving the screen. Strategy-pattern calculations handle every regional tax, lender quirk, and incentive stack.',
      },
      {
        name: 'Live sync engine',
        screenshotLabel: 'MILES · Sync engine',
        copy: 'WebSocket pipelines and scheduled syncs keep DMS data current without anyone clicking refresh. Reverb broadcasting keeps every desk in agreement.',
      },
      {
        name: 'Multi-rooftop admin',
        screenshotLabel: 'MILES · Rooftop admin',
        copy: 'Tenant-isolated configuration, per-store overrides, and role-based access — corporate sees corporate, the floor sees the floor.',
      },
    ],
    stack: ['Laravel 12', 'React 18', 'TypeScript', 'Zustand', 'MySQL', 'Laravel Reverb', 'Laravel Cloud'],
    cta: {
      heading: 'Building something like this?',
      body: 'If you\'re sitting on a category-defining SaaS idea — especially one with hard data correctness requirements — this is the kind of work I take on.',
    },
  },
  {
    slug: 'cropaide',
    type: 'apps',
    kicker: 'Multi-tenant SaaS · Agriculture',
    title: 'CropAide',
    subtitle: 'A three-sided agricultural platform taken from zero to public beta.',
    role: 'Co-founder & lead architect',
    client: 'CropAide',
    href: 'https://cropaide.com',
    accentClass: 'text-sage',
    tint: 'sage',
    hireFor: 'Multi-tenant SaaS · Row-level authorization · CDN-scale media',
    pitch:
      'Growers, advisors, and dealers — three audiences with different permissions on the same data. Built from a blank schema to public beta without a permission bug shipped to production.',
    metaDescription:
      'CropAide — a multi-tenant agricultural SaaS I co-founded and architected. Row-level policy authorization, CDN-offloaded media, Stripe-billed tiers.',
    stats: [
      { label: 'Tenant isolation', value: '100%' },
      { label: 'Permission tiers', value: '3' },
      { label: 'Media', value: 'CDN-offloaded' },
      { label: 'Status', value: 'Public beta' },
    ],
    situation: {
      heading: 'The situation',
      body: [
        'Agriculture is a three-sided business: growers run the fields, advisors recommend treatments, dealers sell the inputs. The existing tools all picked one side and treated the other two as second-class — which meant nobody actually used them together.',
        'CropAide needed a single platform where the same field could be viewed by all three roles, with each role seeing exactly what they\'re allowed to and nothing else. No leaks. No "oops, the dealer saw the advisor\'s private notes."',
      ],
    },
    approach: {
      heading: 'What I built',
      body: [
        'Row-level policy-based authorization built into the data model from day one. Every query carries the user\'s role and tenant; the database enforces what the application code requests. No "check the permission in the controller" leaks possible.',
        'Media — the scouting photos, the field maps, the high-res aerials — gets offloaded to Cloudflare R2 so the app stays fast no matter how many seasons of data accumulate. Growers don\'t pay for storage they\'re not using.',
        'End-to-end Stripe billing handles trials, upgrades, and proration with per-tenant invoicing. Finance can stop chasing receipts; each tenant has a clean dashboard of their own usage.',
      ],
    },
    outcomes: {
      heading: 'What it does',
      body: [
        'Public beta with zero permission bugs shipped to production — because the permission model is enforced at the database, not the UI.',
        'Three-role workflows that actually work as one product: a grower\'s field, an advisor\'s recommendation, a dealer\'s order — all stitched together without any party seeing what they shouldn\'t.',
        'A media pipeline that handles thousands of high-res scouting photos per tenant per season without making the app slow.',
      ],
    },
    pages: [
      {
        name: 'Field overview',
        screenshotLabel: 'CropAide · Field overview',
        copy: 'A grower-first map and list view that puts last week\'s scouting notes, this week\'s recommendations, and next week\'s plan side-by-side.',
      },
      {
        name: 'Advisor recommendations',
        screenshotLabel: 'CropAide · Advisor view',
        copy: 'Advisors push recommendations directly into a grower\'s field context — not a PDF, not an email. Growers see the why next to the what.',
      },
      {
        name: 'In-field scouting',
        screenshotLabel: 'CropAide · Scouting',
        copy: 'Mobile-first scouting captures notes, photos, and pest pressure tied to GPS — uploaded direct to Cloudflare R2 to keep the app fast.',
      },
      {
        name: 'Billing & tenancy',
        screenshotLabel: 'CropAide · Billing',
        copy: 'Stripe-powered trials, upgrades, and proration with tenant-isolated invoicing. No spreadsheets, no shared accounts, no surprises.',
      },
    ],
    stack: ['Laravel 11', 'PHP 8.2', 'MySQL', 'Cloudflare R2', 'Stripe'],
    cta: {
      heading: 'Building a multi-sided platform?',
      body: 'If your product has more than one type of user looking at the same data with different permissions, get the authorization model right from day one. That\'s what this kind of work is for.',
    },
  },
  {
    slug: 'projectaire',
    type: 'apps',
    kicker: 'Construction SaaS · Real-time collaboration',
    title: 'ProjectAire',
    subtitle: 'A construction-management SaaS with live plan markup and three-tier plan gating.',
    role: 'Co-founder & lead engineer',
    client: 'ProjectAire',
    href: 'https://projectaire.app',
    accentClass: 'text-accent',
    tint: 'paper',
    hireFor: 'Real-time collaboration · Document/PDF tooling · Plan-gated SaaS',
    pitch:
      'A construction PM platform where the plan viewer is the product — multi-user XFDF annotations broadcast in real time, three pricing tiers gated at the middleware, fourteen-day trial with no credit card.',
    metaDescription:
      'ProjectAire — a construction project-management SaaS I co-founded. Real-time plan markup via Apryse + Reverb, middleware-enforced plan gating, pre-aggregated metrics.',
    stats: [
      { label: 'Pricing tiers', value: '3 + trial' },
      { label: 'Collaboration', value: 'Real-time WS' },
      { label: 'Annotations', value: 'XFDF · multi-user' },
      { label: 'Trial', value: '14d · no card' },
    ],
    situation: {
      heading: 'The situation',
      body: [
        'Construction project management has a hundred tools and most of them email PDFs back and forth. The plans become "plans v7 FINAL FINAL.pdf" within a week of any project starting.',
        'ProjectAire needed to be the place where the plans actually live — markups, revisions, RFIs, and tasks all tied to the same drawing, all visible to everyone with permission, all in real time.',
      ],
    },
    approach: {
      heading: 'What I built',
      body: [
        'Apryse WebViewer integrated end-to-end in three weeks, including multi-user annotation sync via Laravel Reverb broadcasting XFDF deltas. A superintendent in the field and a PM at the desk see each other\'s markups as they happen.',
        'A pre-aggregated metrics engine surfaces real numbers — open RFIs, late tasks, plan revisions — without forcing a PM to chase status updates from five inboxes.',
        'Three pricing tiers enforced by middleware, not by hiding UI. A trial user gets the full product for fourteen days with no credit card — and the upgrade path is honest about what each tier unlocks.',
      ],
    },
    outcomes: {
      heading: 'What it does',
      body: [
        'A live plan viewer that has finally killed "plans v7 FINAL FINAL.pdf" for the teams using it.',
        'A trial flow that converts because the product is real — fourteen days, full features, no upgrade prompts mid-task.',
        'A metrics dashboard that surfaces project bottlenecks the day they happen instead of the week after.',
      ],
    },
    pages: [
      {
        name: 'Project dashboard',
        screenshotLabel: 'ProjectAire · Dashboard',
        copy: 'Pre-aggregated metrics show open RFIs, late tasks, and plan revisions in one view — no chasing status from five inboxes.',
      },
      {
        name: 'Live plan viewer',
        screenshotLabel: 'ProjectAire · Plan viewer',
        copy: 'Apryse WebViewer with Reverb-broadcast annotations means field markups and desk markups merge in real time.',
      },
      {
        name: 'Tasks & schedule',
        screenshotLabel: 'ProjectAire · Tasks',
        copy: 'Tasks tied to drawings, drawings tied to phases, phases tied to schedule. The data model holds it together.',
      },
      {
        name: 'Trial & pricing',
        screenshotLabel: 'ProjectAire · Pricing',
        copy: 'Middleware-enforced tiers. Fourteen-day trial. No card. No dark-pattern paywalls mid-task.',
      },
    ],
    stack: ['Laravel', 'React', 'MySQL', 'Stripe', 'Apryse WebViewer', 'Laravel Reverb'],
    cta: {
      heading: 'Need real-time collaboration done right?',
      body: 'If your product depends on multiple people working on the same document at the same time, the architecture has to be right before the UI gets pretty. This is that kind of work.',
    },
  },
];

export const SITE_STUDIES = [
  {
    slug: 'suburban-cm',
    type: 'websites',
    kicker: 'Commercial construction',
    title: 'Suburban Construction Management',
    subtitle: 'A construction-management firm\'s public face — built to win commercial, industrial, and institutional work.',
    role: 'Design & build',
    client: 'Suburban Construction Management',
    href: 'https://suburbancm.com/',
    accentClass: 'text-accent',
    tint: 'ink',
    hireFor: 'Construction & CM firm sites · Project portfolios · Bid & lead funnels',
    pitch:
      'A construction manager and general contractor working commercial, industrial, and institutional projects needed a site that reads as credible to owners and developers — and turns the completed-project portfolio into the sales argument.',
    metaDescription:
      'Suburban Construction Management — a construction-management and general-contracting firm site built to convey credibility to project owners and turn a completed-project portfolio into new work.',
    stats: [
      { label: 'Focus', value: 'Commercial CM' },
      { label: 'Built for', value: 'Owners & developers' },
      { label: 'Type', value: 'Custom WordPress' },
    ],
    situation: {
      heading: 'The situation',
      body: [
        'An owner or developer choosing a construction manager is betting a large budget on the firm delivering on time and to spec. Before they call, they spend time on the website deciding whether this firm looks like the safe, capable choice — and a generic template site quietly says "maybe not."',
        'Suburban CM does concept-to-completion work — pre-construction, in-house architectural design, general contracting, and on-site supervision — across commercial, industrial, and institutional projects. The site had to carry all of that without feeling like a brochure.',
      ],
    },
    approach: {
      heading: 'What I built',
      body: [
        'A custom WordPress site organized around the work: a filterable project portfolio that lets owners see completed builds in their own sector, a clear breakdown of the full concept-to-completion service offering, and testimonials placed where a hesitant prospect needs the reassurance.',
        'Beyond the sales side, the site does real operational work — a bidding path for subcontractors, a safety reporting portal, and a consultation-request flow that turns an interested owner into a scheduled conversation.',
      ],
    },
    outcomes: {
      heading: 'What it does',
      body: [
        'A site that does the credibility-building before the first call — so owners arrive already convinced Suburban CM can manage the whole project, and subs have a clear way to bid the work.',
      ],
    },
    pages: [
      {
        name: 'Hero & positioning',
        screenshotLabel: 'Suburban CM · Hero',
        copy: '"Building Your Vision, Managing Every Detail" — the promise up front, backed by the concept-to-completion offering.',
      },
      {
        name: 'Project portfolio',
        screenshotLabel: 'Suburban CM · Projects',
        copy: 'Completed builds filtered by sector, so an owner sees proof in their own category.',
      },
      {
        name: 'Services & pre-construction',
        screenshotLabel: 'Suburban CM · Services',
        copy: 'Pre-construction, in-house design, general contracting, and supervision — the full delivery, laid out plainly.',
      },
      {
        name: 'Request a consultation',
        screenshotLabel: 'Suburban CM · Contact',
        copy: 'One clear next step for owners, plus dedicated paths for subcontractor bids and safety reporting.',
      },
    ],
    stack: ['WordPress', 'Custom theme', 'PHP'],
    cta: {
      heading: 'Construction, CM, or contracting firm?',
      body: 'If your work is worth millions to your clients and your website looks like a $500 template, that gap is costing you jobs. This is the kind of build that closes it.',
    },
  },
  {
    slug: 'heart-of-jerome',
    type: 'websites',
    kicker: 'Civic initiative · Community',
    title: 'The Heart of Jerome',
    subtitle: 'A community kindness campaign with a live, public counter — designed from the logo up.',
    role: 'Logo, design & build',
    client: 'The Heart of Jerome',
    href: 'https://heartofjerome.com/',
    accentClass: 'text-warm',
    tint: 'warm',
    hireFor: 'Civic & nonprofit sites · Campaign microsites · Logo & brand identity',
    pitch:
      'Jerome, Idaho\'s part of the America250 celebration — a campaign to log 2,500 acts of kindness across the Magic Valley by July 4, 2026. Built from a blank page and a new logo into a live site where every act gets counted in public.',
    metaDescription:
      'The Heart of Jerome — a civic kindness campaign site I branded and built for Idaho\'s America250 / HCR 22 initiative. Custom logo, a public acts-of-kindness counter, and a one-minute logging flow.',
    stats: [
      { label: 'Goal', value: '2,500 acts' },
      { label: 'Counter', value: 'Live · public' },
      { label: 'Type', value: 'React + brand identity' },
    ],
    situation: {
      heading: 'The situation',
      body: [
        'Jerome signed on to America250 and Idaho\'s HCR 22 resolution with a goal that\'s easy to say and hard to make real: foster 2,500 acts of kindness across the Magic Valley by July 4, 2026. A goal like that dies on a flyer — it needed a home where the community could actually see itself making progress.',
        'There was no brand and no site to build on. The campaign needed an identity people would recognize on a yard sign and a website that turned a civic resolution into something a neighbor could join in under a minute.',
      ],
    },
    approach: {
      heading: 'What I built',
      body: [
        'I designed the logo and brand first — a warm, heart-led mark that reads at a glance and carries the same dignity on a website header as it does on print. Everything downstream inherits that identity.',
        'Then a campaign site built around a single, living number: a public counter that ticks up every time someone logs an act of kindness. The whole point of the campaign is momentum, so the progress toward 2,500 is the loudest thing on the page.',
        'The logging flow is three steps and takes less than a minute — notice a moment of kindness, fill a short form, watch the counter grow. There\'s a "get ideas" path for people who want to participate but don\'t know where to start, and a clear way to reach the campaign\'s team leaders.',
      ],
    },
    outcomes: {
      heading: 'What it does',
      body: [
        'A campaign that has a face — one logo, one number, one obvious next step — instead of a resolution buried in meeting minutes.',
        'A public counter that turns 2,500 from an abstract target into a shared scoreboard the whole Magic Valley can watch climb toward July 4, 2026.',
        'A participation path so low-friction that "I should do something kind" becomes a logged act before the impulse fades.',
      ],
    },
    pages: [
      {
        name: 'Hero & live counter',
        screenshotLabel: 'Heart of Jerome · Hero',
        copy: 'The mission and the running tally in the first screen — every visitor sees how close the community is to 2,500.',
      },
      {
        name: 'Log an act',
        screenshotLabel: 'Heart of Jerome · Log an act',
        copy: 'Three steps, under a minute: notice a moment, fill a short form, watch the counter grow.',
      },
      {
        name: 'Connect',
        screenshotLabel: 'Heart of Jerome · Connect',
        copy: 'A direct line to the campaign\'s team leaders for anyone who wants to get more involved.',
      },
    ],
    stack: ['React', 'Tailwind', 'Vite', 'Brand identity'],
    cta: {
      heading: 'Civic campaign, nonprofit, or community initiative?',
      body: 'If you\'ve got a mission and need it to feel real — a brand people recognize and a site that turns good intentions into action — this is the kind of work I do.',
    },
  },
  {
    slug: 'dustin-edwards-fine-art',
    type: 'websites',
    kicker: 'Fine art portfolio',
    title: 'Dustin Edwards Fine Art',
    subtitle: 'A quiet, monochromatic showcase built so the brushwork arrives first.',
    role: 'Design & build',
    client: 'Dustin Edwards',
    href: 'https://dustinedwardsfineart.com/',
    accentClass: 'text-accent',
    tint: 'paper',
    hireFor: 'Artist portfolios · Editorial gallery sites · Collector inquiry flows',
    pitch:
      'A working fine artist needed a portfolio that lets the work do the talking — and a low-friction path for collectors to reach out without ever feeling sold to.',
    metaDescription:
      'Dustin Edwards Fine Art — a custom artist portfolio site built around the work itself. Editorial gallery, collection grouping, and a quiet collector inquiry flow.',
    stats: [
      { label: 'Focus', value: 'Editorial gallery' },
      { label: 'Built for', value: 'Collectors' },
      { label: 'Type', value: 'Custom WordPress' },
    ],
    situation: {
      heading: 'The situation',
      body: [
        'Most artist portfolio sites are either drag-and-drop template sites that look like everyone else\'s, or custom builds so heavy the artist can\'t update them without calling someone. Dustin needed something in the middle — bespoke design, easy upkeep.',
      ],
    },
    approach: {
      heading: 'What I built',
      body: [
        'A custom WordPress theme designed around the work — typography-led, monochromatic, every page composed so the painting is the loudest thing on it. Collections, individual works, and a collector inquiry path that feels like a conversation, not a checkout.',
      ],
    },
    outcomes: {
      heading: 'What it does',
      body: [
        'A portfolio Dustin can update himself, that looks like nobody else\'s, and that gives collectors a quiet, dignified path to reach out.',
      ],
    },
    pages: [
      {
        name: 'Home / hero',
        screenshotLabel: 'Dustin Edwards · Home',
        copy: 'The first thing a visitor sees is the painting. Everything else is in service to that.',
      },
      {
        name: 'Gallery',
        screenshotLabel: 'Dustin Edwards · Gallery',
        copy: 'Collections grouped by series, with deliberate pacing — no infinite scroll, no aggressive grids.',
      },
      {
        name: 'Inquiry',
        screenshotLabel: 'Dustin Edwards · Inquiry',
        copy: 'A collector inquiry path that feels like a conversation, not a transaction.',
      },
    ],
    stack: ['WordPress', 'Custom theme', 'PHP'],
    cta: {
      heading: 'Working artist? Studio?',
      body: 'A portfolio site shouldn\'t look like the painting\'s frame — it should disappear. If that\'s the kind of site you need, this is the kind of work I do.',
    },
  },
  {
    slug: 'sculpting-time',
    type: 'websites',
    kicker: 'Artisan · Kinetic clocks',
    title: 'Sculpting Time',
    subtitle: 'A showcase for one-of-a-kind kinetic clocks built by a master finish carpenter.',
    role: 'Design & build',
    client: 'Sculpting Time',
    href: 'https://sculpting-time.com/',
    accentClass: 'text-warm',
    tint: 'warm',
    hireFor: 'Artisan & maker sites · Craft brand showcases · Provenance-led storytelling',
    pitch:
      'Forty-plus years of finish carpentry behind every clock — and a website that finally honors the craft. A gallery-first site where the work, the wood, and the maker’s hand are the loudest things on the page.',
    metaDescription:
      'Sculpting Time — a portfolio site for a master finish carpenter turned kinetic-clock maker. Gallery-first design, deliberate pacing, and a maker’s story.',
    stats: [
      { label: 'Focus', value: 'Kinetic clocks' },
      { label: 'Built for', value: 'Collectors' },
      { label: 'Type', value: 'Custom WordPress' },
    ],
    situation: {
      heading: 'The situation',
      body: [
        'A craftsman with four decades of finish carpentry experience, now building one-of-a-kind kinetic clocks. The work was extraordinary; the existing online presence was treating each piece like a product listing instead of a sculpture.',
      ],
    },
    approach: {
      heading: 'What I built',
      body: [
        'A gallery-first site with editorial typography, deliberate pacing, and room for each piece to breathe. The maker’s story — the carpentry roots, the moving parts, the patience of the craft — is woven into the structure, not buried in an "About" tab.',
      ],
    },
    outcomes: {
      heading: 'What it does',
      body: [
        'A site that presents each clock as a sculpture, not a SKU — and gives serious collectors a quiet, dignified path to make contact.',
      ],
    },
    pages: [
      {
        name: 'Gallery',
        screenshotLabel: 'Sculpting Time · Gallery',
        copy: 'Each piece presented like a sculpture, not a product card.',
      },
      {
        name: 'Maker’s story',
        screenshotLabel: 'Sculpting Time · About',
        copy: 'Forty years of finish carpentry, woven into the brand — not buried in About.',
      },
      {
        name: 'Inquiry',
        screenshotLabel: 'Sculpting Time · Inquiry',
        copy: 'A quiet path for serious collectors to start a conversation.',
      },
    ],
    stack: ['WordPress', 'Custom theme', 'PHP'],
    cta: {
      heading: 'Maker, artisan, craftsperson?',
      body: 'If your work deserves a website that treats it as work — not inventory — this is the kind of build that does.',
    },
  },
  {
    slug: 'dealer-transparency',
    type: 'websites',
    kicker: 'B2B SaaS marketing',
    title: 'Dealer Transparency',
    subtitle: 'The public face of an automotive SaaS company — credibility on every page.',
    role: 'Design & build',
    client: 'Dealer Transparency',
    href: 'https://dealertransparency.com/',
    accentClass: 'text-accent',
    tint: 'ink',
    hireFor: 'B2B marketing sites · SaaS positioning · Lead conversion',
    pitch:
      'A SaaS company\'s marketing site has one job: get the right dealership on the phone with sales. Built to convert, designed to look like the people behind it actually care.',
    metaDescription:
      'Dealer Transparency — a B2B SaaS marketing site built to convert qualified dealerships into sales conversations.',
    stats: [
      { label: 'Focus', value: 'B2B credibility' },
      { label: 'Built for', value: 'Sales conversion' },
      { label: 'Type', value: 'React SPA' },
    ],
    situation: {
      heading: 'The situation',
      body: [
        'When a dealership operator is evaluating SaaS, they\'re ten minutes on the website before they decide whether to book the demo. That site has to do a lot in those ten minutes — explain the product, prove the team is credible, and make the next step obvious.',
      ],
    },
    approach: {
      heading: 'What I built',
      body: [
        'A React + Tailwind marketing site with a sharp positioning hero, a product walkthrough that mirrors how the buyer evaluates, social proof in the right places, and a single, well-placed CTA. No dark patterns, no fake countdowns, no "limited time" nonsense — that\'s not how enterprise dealerships buy.',
      ],
    },
    outcomes: {
      heading: 'What it does',
      body: [
        'A site that does the qualifying work before the sales call — so the calls that do happen are with the right dealerships, ready to move.',
      ],
    },
    pages: [
      {
        name: 'Hero & positioning',
        screenshotLabel: 'Dealer Transparency · Hero',
        copy: 'The product\'s value proposition in the first 200 pixels.',
      },
      {
        name: 'Product walkthrough',
        screenshotLabel: 'Dealer Transparency · Product',
        copy: 'A walkthrough that mirrors how the buyer evaluates the category.',
      },
      {
        name: 'Demo request',
        screenshotLabel: 'Dealer Transparency · Demo',
        copy: 'A single, well-placed CTA. No dark patterns.',
      },
    ],
    stack: ['React', 'Tailwind', 'Vite'],
    cta: {
      heading: 'B2B SaaS positioning?',
      body: 'If your marketing site looks like a template and your conversion rate shows it, this is the kind of redesign I do.',
    },
  },
  {
    slug: 'conley-auto',
    type: 'websites',
    kicker: 'Automotive marketing',
    title: 'Conley Auto',
    subtitle: 'A national automotive-marketing name, relaunched around two sharp, productized offers.',
    role: 'Design & build',
    client: 'Conley Auto',
    href: 'https://conleyauto.com/',
    accentClass: 'text-accent',
    tint: 'ink',
    hireFor: 'High-energy marketing sites · Productized-offer positioning · Lead conversion',
    pitch:
      'Four decades as a national name in automotive marketing, evolved past "full-service ad agency" into two sharp offers — a 90-day billing program for radio and TV stations, and Mike Conley\'s consulting for dealers and media. Built to hit hard in the first screen and route each audience to the right door.',
    metaDescription:
      'Conley Auto — a bold, video-led automotive-marketing site built around two productized offers: MoreAutoBilling for radio and TV stations, and Mike Conley Consulting for dealerships and media companies.',
    stats: [
      { label: 'Focus', value: 'Automotive marketing' },
      { label: 'Built for', value: 'Booking calls' },
      { label: 'Type', value: 'Custom build' },
    ],
    situation: {
      heading: 'The situation',
      body: [
        'The Conley name has been a national name in automotive marketing since 1982 — but the business had evolved past "full-service ad agency" into two sharp, productized offers. The old positioning didn\'t say that, and a prospect landing on the site couldn\'t tell which door was theirs.',
        'It needed a site that hits hard in the first screen, separates the two audiences — radio and TV stations on one side, dealerships and media companies on the other — and routes each to the right offer without making anyone read a wall of text to find it.',
      ],
    },
    approach: {
      heading: 'What I built',
      body: [
        'A bold, video-led marketing site with a red-and-black identity that matches the energy of the pitch. The hero leads with the four-decade credibility and the "now there\'s so much more" turn, then immediately forks the two audiences into their own tracks.',
        'MoreAutoBilling — the 90-day program for radio and TV stations — gets a full breakdown: the ROI numbers, the weekly cadence, and the "guaranteed or you don\'t pay" promise, laid out so a station manager can see exactly what they\'re buying. Mike Conley Consulting gets its own clear path for dealers and media companies.',
        'Every section drives to the same low-pressure next step: a short call. The guarantee is stated plainly, the pitch is confident without being pushy, and there\'s nothing between "interested" and "on the phone."',
      ],
    },
    outcomes: {
      heading: 'What it does',
      body: [
        'A site that does the positioning work up front — a prospect knows within one screen which offer is theirs, and why a forty-year name is worth a five-minute call.',
      ],
    },
    pages: [
      {
        name: 'Hero & positioning',
        screenshotLabel: 'Conley Auto · Hero',
        copy: 'A video-led hero — "now there\'s so much more" — with four decades of credibility and the two offers one tap away.',
      },
      {
        name: 'The two offers',
        screenshotLabel: 'Conley Auto · Offers',
        copy: 'MoreAutoBilling for stations, Mike Conley Consulting for dealers and media — each audience routed to its own track.',
      },
      {
        name: 'MoreAutoBilling program',
        screenshotLabel: 'Conley Auto · Program',
        copy: 'The 90-day program in full: ROI numbers, the weekly cadence, and a "guaranteed or you don\'t pay" promise.',
      },
      {
        name: 'Let’s talk',
        screenshotLabel: 'Conley Auto · Contact',
        copy: 'Every section drives to one low-pressure next step — a five-minute call, no fancy pitch.',
      },
    ],
    stack: ['React', 'Tailwind', 'Vite'],
    cta: {
      heading: 'Repositioning a legacy brand?',
      body: 'If your business has evolved past what your website says — and you need a site that hits hard and routes the right prospect to the right offer — this is the kind of build that does it.',
    },
  },
  {
    slug: 'tbone-construction',
    type: 'websites',
    kicker: 'Trades business',
    title: 'T-Bone Construction',
    subtitle: 'A trades site that does the three things trades sites actually need to do.',
    role: 'Design & build',
    client: 'T-Bone Construction',
    href: 'https://markw1124.sg-host.com/',
    status: 'Pre-launch · tboneconstruction.org',
    accentClass: 'text-sage',
    tint: 'sage',
    hireFor: 'Trades & contractor sites · Quote-request funnels · Mobile-first builds',
    pitch:
      'Trades sites don\'t need to be clever — they need to show the work, explain the services, and make calling for a quote take one tap. Built one that does exactly that, with nothing else in the way.',
    metaDescription:
      'T-Bone Construction — a trades business website built around the three jobs trades sites actually have: show the work, explain the services, make quote requests easy.',
    stats: [
      { label: 'Focus', value: 'Trade services' },
      { label: 'Built for', value: 'Quote requests' },
      { label: 'Type', value: 'Custom WordPress' },
    ],
    situation: {
      heading: 'The situation',
      body: [
        'A construction business with great work and a website that didn\'t show it. The competitors all had the same drag-and-drop template; the differentiator had to come from the work itself.',
      ],
    },
    approach: {
      heading: 'What I built',
      body: [
        'A focused trades site: a project gallery that lets the work speak, a clear service breakdown for the homeowner who doesn\'t know construction jargon, and a quote request flow that takes one tap on mobile.',
      ],
    },
    outcomes: {
      heading: 'What it does',
      body: [
        'A site that turns visitors into quote requests — without making them work to do it.',
      ],
    },
    pages: [
      {
        name: 'Home',
        screenshotLabel: 'T-Bone · Home',
        copy: 'Work, services, quote. Nothing else competing for attention.',
      },
      {
        name: 'Project gallery',
        screenshotLabel: 'T-Bone · Projects',
        copy: 'Every project a proof point.',
      },
      {
        name: 'Quote request',
        screenshotLabel: 'T-Bone · Quote',
        copy: 'One tap on mobile from "interested" to "in your inbox."',
      },
    ],
    stack: ['WordPress', 'Custom theme'],
    cta: {
      heading: 'Trades, contractor, service business?',
      body: 'If your site doesn\'t turn visitors into quote requests, that\'s the only metric that matters. This is the build that fixes it.',
    },
  },
];

export const ALL_STUDIES = [...APP_STUDIES, ...SITE_STUDIES];

export const getStudy = (type, slug) =>
  ALL_STUDIES.find((s) => s.type === type && s.slug === slug);

export const getNeighbors = (type, slug) => {
  const list = type === 'apps' ? APP_STUDIES : SITE_STUDIES;
  const idx = list.findIndex((s) => s.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  const prev = idx > 0 ? list[idx - 1] : list[list.length - 1];
  const next = idx < list.length - 1 ? list[idx + 1] : list[0];
  return { prev, next };
};
