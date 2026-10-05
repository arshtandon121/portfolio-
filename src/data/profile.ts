export const profile = {
  name: "Arsh Deep",
  mark: "Arsh",
  role: "Software Development Engineer",
  headline: "Full-stack developer — Ruby on Rails and React",
  location: "Bengaluru, India",
  email: "arshtandon121@gmail.com",
  phone: "+91 6239339850",
  phoneHref: "tel:+916239339850",
  linkedin: "https://www.linkedin.com/in/arsh-deep-63157a221/",
  github: "https://github.com/arshtandon121",
  resume: {
    file: "/Arsh_Deep_Resume.pdf",
    drive: "https://drive.google.com/file/d/1m4dtrmuVIpJ_cJce7HYuFVzO5q-teE3w/view?usp=sharing",
    download: "https://drive.google.com/uc?export=download&id=1m4dtrmuVIpJ_cJce7HYuFVzO5q-teE3w",
  },
  summary:
    "Four-plus years building full-stack web applications in Ruby on Rails. Fifteen-plus production features across e-commerce logistics and ed-tech — REST API design, relational data modelling, background job pipelines, and OpenAI integrated into real product workflows.",
  education: {
    school: "Malout Institute of Management and Information Technology (MIMIT)",
    credential: "B.Tech, Computer Science and Engineering",
    years: "2019 — 2023",
    coursework: "Data Structures and Algorithms, Database Management Systems, Computer Networks, Machine Learning",
  },
} as const

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "studio", label: "Studio" },
  { id: "about", label: "About" },
  { id: "journal", label: "Journal" },
  { id: "reach", label: "Reach Us" },
] as const

export const lanes = ["All", "Rails", "Gems", "React", "Product", "Tools"] as const
export type Lane = (typeof lanes)[number]

export type Stack = "ruby" | "rails" | "react" | "python" | "typescript" | "javascript"

export const phrases = [
  {
    id: "dreams",
    word: "dreams",
    line: "The products I still want to build, without making them louder than they need to be.",
  },
  {
    id: "silence",
    word: "through the silence.",
    line: "Rails, React, and the quiet systems underneath a working product.",
  },
] as const

export const skillGroups = [
  { id: "languages", label: "Languages", items: ["Ruby", "JavaScript", "SQL", "HTML", "CSS"] },
  {
    id: "frameworks",
    label: "Frameworks & libraries",
    items: ["Ruby on Rails", "React.js", "RSpec", "Sidekiq", "Tailwind CSS", "Material UI", "Bootstrap", "jQuery"],
  },
  { id: "data", label: "Databases & caching", items: ["PostgreSQL", "MySQL", "Redis"] },
  {
    id: "apis",
    label: "APIs & AI",
    items: ["REST API design", "Webhooks", "Third-party integrations", "OpenAI API", "Cursor AI", "GitHub Copilot"],
  },
  {
    id: "tools",
    label: "Tools & monitoring",
    items: ["Git & GitHub", "Postman", "Sentry", "Scout APM", "Bullet", "Agile / Scrum"],
  },
] as const

export const skills = [
  {
    id: "rails",
    name: "Ruby on Rails",
    detail:
      "Four years of it: logistics services at Easyship, scheduling and course systems at PlanetSpark, and two published gems.",
  },
  {
    id: "react",
    name: "React",
    detail: "Storefronts and product interfaces that sit beside Rails APIs — Redux where state is shared.",
  },
  {
    id: "web",
    name: "JavaScript & TypeScript",
    detail: "SplitQR, PixelPlace, and the Ace Shipper site — small browser products shipped end to end.",
  },
  {
    id: "sql",
    name: "PostgreSQL & MySQL",
    detail: "Query tuning, indexing, and caching that cut average API response time by 35% at Easyship.",
  },
  {
    id: "jobs",
    name: "Redis & Sidekiq",
    detail: "Background job pipelines for the work that should never block a request.",
  },
  {
    id: "apis",
    name: "REST APIs",
    detail: "Twenty-plus endpoints built or optimised, plus webhooks and third-party integrations.",
  },
  {
    id: "ai",
    name: "OpenAI API",
    detail:
      "Auto-drafted support replies at Easyship (handling time down 30%) and lesson summaries at PlanetSpark (about 8 teacher-hours a week saved).",
  },
  {
    id: "monitoring",
    name: "Monitoring & testing",
    detail: "Sentry, Scout APM, Bullet for N+1 detection, and RSpec so the budget holds after the pull request merges.",
  },
] as const

export type SkillId = (typeof skills)[number]["id"]

export const experiences = [
  {
    id: "easyship",
    title: "Software Engineer",
    company: "Easyship",
    url: "https://www.easyship.com/",
    location: "Bengaluru, India",
    date: "July 2025 — Present",
    year: "2025",
    summary: "Rails services behind high-volume e-commerce logistics and shipping.",
    points: [
      "Design, develop, and maintain scalable Ruby on Rails services powering high-volume e-commerce logistics and shipping workflows.",
      "Built and optimised 20+ REST API endpoints, improving average response time by 35% through SQL query tuning, indexing, and caching.",
      "Integrated the OpenAI API to auto-draft customer support responses, reducing average handling time by 30%.",
      "Use AI coding assistants (Cursor, GitHub Copilot) to speed up feature delivery and cut boilerplate across the codebase.",
    ],
  },
  {
    id: "planetspark",
    title: "Ruby on Rails Developer",
    company: "PlanetSpark",
    url: "https://www.planetspark.in/",
    location: "Gurgaon, India",
    date: "August 2023 — July 2025",
    year: "2023",
    summary: "Scheduling, course management, and operations tooling for an ed-tech platform.",
    points: [
      "Implemented bulk class rescheduling for teachers, raising scheduling proficiency by 30% and saving roughly 20 operational hours a week.",
      "Delivered a course management module with progress tracking, recorded sessions, and assignments, improving learner retention by 18% across 5,000+ users.",
      "Automated lesson summaries and assignment feedback with the ChatGPT API, saving teachers about 8 hours a week.",
      "Built a centralised ticket dashboard that unified intake and assignment for a 30+ member operations team.",
      "Added keyword-based auto-tagging and priority rules for incoming tickets, cutting manual triage time by 40%.",
    ],
  },
  {
    id: "code-garage",
    title: "Software Engineer",
    company: "Code Garage Tech",
    url: "https://codegaragetech.com/",
    location: "Mohali, India",
    date: "October 2022 — August 2023",
    year: "2022",
    summary: "Rails and frontend delivery across client projects, plus automation.",
    points: [
      "Contributed to 8+ Ruby on Rails and frontend projects.",
      "Built automation scripts, including a rule-based chatbot, that cut manual data entry by 30%.",
    ],
  },
] as const

export const projects = [
  {
    id: "route-tracker",
    name: "RouteTracker",
    summary: "A published Ruby gem: Rails middleware that logs and audits HTTP route access.",
    detail:
      "Built for monitoring and analytics, it records which routes are hit and how. Adopted across 3+ internal services.",
    tags: ["Ruby gem", "Rails", "Monitoring"],
    lane: "Gems",
    stack: "ruby",
    source: "https://rubygems.org/gems/route_tracker_arsh/versions/0.1.1",
    sourceLabel: "RubyGems",
    skillIds: ["rails", "monitoring"],
  },
  {
    id: "the-owl",
    name: "Audit::Ovl",
    summary: "A Ruby gem that counts SQL queries per request and flags N+1 patterns.",
    detail:
      "It can warn, or fail the request, when a page crosses a configurable query budget. The point is to catch a slow loop while it is still a pull request.",
    tags: ["Ruby gem", "Rails", "Performance"],
    lane: "Gems",
    stack: "ruby",
    source: "https://github.com/arshtandon121/the_owl_gem",
    live: "https://rubygems.org/gems/audit_ovl",
    liveLabel: "RubyGems",
    skillIds: ["rails", "sql", "monitoring"],
  },
  {
    id: "splitqr",
    name: "SplitQR",
    summary:
      "Splits a large UPI bill into QR codes that stay under the per-transaction limit.",
    detail:
      "A payment that would be rejected as one code can still be collected as several. The live app is the whole product: split, then pay.",
    tags: ["JavaScript", "Payments", "UPI"],
    lane: "Tools",
    stack: "javascript",
    source: "https://github.com/arshtandon121/SplitQR",
    live: "https://splitqr-lime.vercel.app",
    image: "/work/splitqr.jpg",
    skillIds: ["web", "apis"],
  },
  {
    id: "pixelplace",
    name: "PixelPlace",
    summary:
      "Rent a block on a public 50×50 canvas, upload a logo and a link, and go live after payment.",
    detail:
      "Listings run from one hour to one year. The dashboard is where a live listing changes its destination URL or renews the same pixels.",
    tags: ["TypeScript", "Payments"],
    lane: "Product",
    stack: "typescript",
    source: "https://github.com/arshtandon121/pixelplace",
    live: "https://pixelplace-gamma.vercel.app",
    image: "/work/pixelplace.jpg",
    skillIds: ["web", "apis"],
  },
  {
    id: "aceshipper",
    name: "Ace Shipper",
    summary:
      "A live marketing site for a tech-first fulfillment platform, from store connect to doorstep.",
    detail:
      "The page walks a four-step workflow — connect a store, receive stock, pick and pack, hand off to carriers — and closes on an early-access waitlist.",
    tags: ["JavaScript", "Fulfillment"],
    lane: "Product",
    stack: "javascript",
    source: "https://github.com/arshtandon121/AceShipper",
    live: "https://ace-shipper.vercel.app",
    image: "/work/aceshipper.jpg",
    skillIds: ["web"],
  },
  {
    id: "travel",
    name: "Travel Booking Platform",
    summary: "A Rails and PostgreSQL booking app with payments and SMS confirmations.",
    detail:
      "Devise authentication, ActiveAdmin for operations, Razorpay payments, and Twilio SMS confirmations — browsing a trip and holding it are one flow.",
    tags: ["Rails", "PostgreSQL", "Razorpay", "Twilio"],
    lane: "Rails",
    stack: "rails",
    source: "https://github.com/arshtandon121/rails-travel-website",
    skillIds: ["rails", "sql", "apis"],
  },
  {
    id: "commerce",
    name: "E-Commerce Storefront",
    summary: "A React storefront with Redux for shared state and Stripe for checkout.",
    detail:
      "Catalog, cart, and payment stay in one flow. Redux holds the state that more than one screen needs to see.",
    tags: ["React", "Redux", "Stripe"],
    lane: "React",
    stack: "react",
    source: "https://github.com/arshtandon121/e-commerce",
    skillIds: ["react", "apis"],
  },
  {
    id: "blog",
    name: "Blog",
    summary: "A Ruby on Rails blog with Devise authentication and full post editing.",
    detail:
      "Sign-in, then create, edit, and delete. Small on purpose, so the auth and the writing surface stay obvious.",
    tags: ["Rails", "Devise"],
    lane: "Rails",
    stack: "rails",
    source: "https://github.com/arshtandon121/Blog",
    skillIds: ["rails"],
  },
  {
    id: "rag",
    name: "Basic RAG",
    summary: "A Python study of retrieval-augmented generation with LangChain.",
    detail:
      "Not a production search product — the repo is the experiment: load documents, retrieve, then answer.",
    tags: ["Python", "LangChain"],
    lane: "Tools",
    stack: "python",
    source: "https://github.com/arshtandon121/basic-RAG-Langchain",
    skillIds: ["ai"],
  },
] as const

export const topics = [
  "A full-stack role",
  "Rails or React work",
  "Just a hello",
] as const

export const signals = [
  { id: "years", value: 4, suffix: "+", label: "Years building in Rails", note: "2022 → today", href: "#journal" },
  { id: "features", value: 15, suffix: "+", label: "Production features shipped", note: "Logistics and ed-tech", href: "#journal" },
  { id: "endpoints", value: 20, suffix: "+", label: "REST endpoints built or tuned", note: "At Easyship", href: "#role-easyship" },
  { id: "speed", value: 35, suffix: "%", label: "Faster average API response", note: "Query tuning, indexing, caching", href: "#role-easyship" },
] as const

export const manifesto =
  "I build the quiet systems under loud products — Rails that holds under load, React that answers the moment you touch it, and small tools that remove one specific kind of friction."
