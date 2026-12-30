// Isaac's professional profile. One source of truth for /portfolio, /cv and the
// job agent's emails. The AI is told to use ONLY facts written here, so keep it
// true: anything marked `confirm` should be checked by Isaac before it is used.

export const profile = {
  name: "Isaac Oyedeji",
  headline: "Full-Stack Software Engineer · AI & Automation Builder",
  location: "Remote (UTC+1, full overlap with UK/EU working hours)",
  email: "isaac@iamisaacoyedeji.com",
  site: "https://iamisaacoyedeji.com",
  portfolio: "https://iamisaacoyedeji.com/portfolio",
  cv: "https://iamisaacoyedeji.com/cv",
  linkedin: "https://www.linkedin.com/in/isaac-oyedeji-2a84b4222/",
  github: "https://github.com/gosteamglobal",
  summary:
    "Founder and lead engineer of GO STEAM Tech Limited. I design, build and run production software end to end: a multi-role learning platform used by students, parents, instructors and schools, browser-based coding and robotics studios, AI agents, and automation tools for businesses. I work across Next.js, React, TypeScript, Node, PostgreSQL/Supabase and LLM APIs, and I ship to production myself.",
  /** Shown as the availability line on /portfolio. */
  availability:
    "Available now for contract and part-time work, with flexible hours that overlap UK and EU working days. The systems I built already run my company day to day (classes, attendance, school billing, marketing and lead capture), so I have time free each week for client projects.",
  skills: {
    Languages: ["TypeScript", "JavaScript", "Python", "SQL", "HTML/CSS", "C++ (Arduino)", "Kotlin (Android)", "Google Apps Script"],
    Frontend: ["React 19", "Next.js (App Router)", "Tailwind CSS", "Framer Motion", "Three.js / React Three Fiber", "Blockly"],
    Backend: ["Node.js", "Supabase (Postgres, Auth, RLS, Storage)", "REST & webhooks", "Cloudflare Workers", "Vercel serverless", "pg_cron"],
    "AI & automation": ["AI assistants and agents that a person approves", "Instagram and WhatsApp automation", "Lead capture and follow-up", "Voice typing", "Python that runs in the browser"],
    "Video & motion": ["Motion graphics", "3D scenes", "AI video and lip sync", "Automatic video editing"],
    Practices: ["Data privacy and secure sign-in", "Apps that work offline", "Online payments", "Email systems", "Automated builds and releases"],
  },
  roleTracks: [
    "Full-stack engineer (React / Next.js / Node / TypeScript)",
    "AI / automation engineer (LLM agents, integrations, workflow tools)",
    "EdTech / product engineer",
    "Freelance or contract web & automation work",
  ],
} as const;

export type Project = {
  slug: string;
  name: string;
  kind: string;
  oneLine: string;
  problem: string;
  built: string[];
  stack: string[];
  link?: string;
  linkLabel?: string;
  /** Shown under the links, e.g. how to get access to a private platform. */
  note?: string;
  /** Real screenshots (no children's faces or names). First one is shown large. */
  images?: { src: string; alt: string }[];
  /** Short silent screen recording of the real system, played on the card. */
  video?: string;
  status: "Live" | "In use" | "In progress" | "Prototype";
  /** Top three projects, shown large at the top of /portfolio. */
  featured?: boolean;
  /** Short proof numbers shown as stat chips: [number, label]. `confirm` with Isaac. */
  impact?: [string, string][];
};

export const projects: Project[] = [
  {
    slug: "gosteam-os",
    name: "GO STEAM OS",
    kind: "Learning platform",
    oneLine: "The operating system of an education company: one platform for admins, instructors, parents, students and schools.",
    problem: "A growing coding school was running classes, attendance, payments and reports by hand across WhatsApp and spreadsheets.",
    built: [
      "Four-role portal (admin, instructor, parent, student) with Supabase Auth and row-level security on every table",
      "Timetables, attendance, class recordings with Zoom sync, weekly AI learning stories for parents, awards and certificates",
      "Classroom Edition for schools: children sign in with a class code, seat number and PIN, with no email needed",
      "Security hardening that closed a real data leak and moved every table to explicit grants",
    ],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind", "Vercel"],
    note: "Private platform with real children's data. Ask me and I'll send a 24-hour live demo pass.",
    featured: true,
    impact: [["2,100+", "children on attendance registers"], ["49", "partner schools"], ["15", "staff run their work in it"], ["4", "roles, one database"]],
    video: "/portfolio/gs-portals.mp4",
    images: [
      { src: "/portfolio/gs-today.webp", alt: "GO STEAM OS, the admin page: classes today and who is waiting for an answer. Made-up names" },
      { src: "/portfolio/gs-students.webp", alt: "The student list: course, level, parent and payment. Made-up names" },
      { src: "/portfolio/gs-instructor.webp", alt: "An instructor's students and their points. Made-up names" },
      { src: "/portfolio/gs-student.webp", alt: "A pupil's own page: next class, points, badges and attendance. Made-up names" },
    ],
    status: "Live",
  },
  {
    slug: "studios",
    name: "GO STEAM Studios",
    kind: "Browser IDEs",
    oneLine: "Coding, robotics and 3D design studios that run in the browser, built on one shared studio kernel.",
    problem: "Children in schools with weak internet needed real coding and robotics practice without installing anything or buying kits.",
    built: [
      "Robotics Studio: 30 builds with real Arduino parts. Children fit the pieces, lay every wire by hand, program it in blocks or Arduino C++, then find and repair a fault. Runs fully offline and in Electron",
      "Python Lab and Data Analysis studio running Python in the browser with Pyodide (pandas, numpy, matplotlib)",
      "Block Studio (Scratch-style) and a Tinkercad-style 3D & Product Design Studio that marks work automatically",
      "One kernel for curriculum, progress, projects, licensing and capabilities shared by every studio",
    ],
    stack: ["TypeScript", "React", "Blockly", "Pyodide", "Three.js", "Electron"],
    featured: true,
    impact: [["7", "studios in the browser"], ["30", "robotics missions"], ["0", "installs needed"], ["Offline", "tests and certificates"]],
    video: "/portfolio/gs-studios.mp4",
    images: [
      { src: "/portfolio/gs-home-robotics.webp", alt: "Robotics Studio: the home page" },
      { src: "/portfolio/gs-robotics.webp", alt: "Robotics Studio: a smart dustbin that opens when a hand comes near, programmed with blocks or Arduino C++" },
      { src: "/portfolio/gs-wiring.webp", alt: "Robotics Studio: pulling a red wire from the Arduino to the breadboard by hand. Made-up name" },
      { src: "/portfolio/gs-fix.webp", alt: "Robotics Studio: finding and repairing a doorbell with a wire in the wrong hole. Made-up name" },
      { src: "/portfolio/gs-home-block.webp", alt: "Block Studio: the home page" },
      { src: "/portfolio/gs-block.webp", alt: "Block Studio: building a Block Breaker game with blocks" },
      { src: "/portfolio/gs-home-python.webp", alt: "Python Lab: the home page" },
      { src: "/portfolio/gs-python.webp", alt: "Python Lab: a real Python program that works out change" },
      { src: "/portfolio/gs-home-design.webp", alt: "3D Design Studio: the home page" },
      { src: "/portfolio/gs-design.webp", alt: "3D Design Studio: a hospital, a car and a street light" },
      { src: "/portfolio/gs-home-ai.webp", alt: "AI Studio: the home page" },
      { src: "/portfolio/gs-ai.webp", alt: "AI Studio: teaching a machine to know drawings" },
      { src: "/portfolio/gs-home-web.webp", alt: "Web App Studio: the home page" },
      { src: "/portfolio/gs-web.webp", alt: "Web App Studio: a bakery website changing as the code is typed" },
      { src: "/portfolio/gs-home-science.webp", alt: "Science Studio: the home page" },
      { src: "/portfolio/gs-science.webp", alt: "Science Studio: pushing a trolley and reading its speed and distance" },
    ],
    status: "Live",
  },
  {
    slug: "gosteam-site",
    name: "GO STEAM website",
    kind: "3D website",
    oneLine: "A company website whose main pages open with 3D scenes you can play with.",
    problem: "Most school websites tell parents what children will learn. This one had to let them see it and try it.",
    built: [
      "Home: a robot assembles itself as you scroll, then obeys the commands you press",
      "Academy: a game is built in front of you, step by step, and then you play it",
      "Hub: a robot car is put together on a real-looking table, then you drive it",
      "Digital skills: a small shop grows as each skill is added to it",
      "Made for phones first, with the 3D prepared in the background so pages stay smooth",
    ],
    stack: ["Next.js", "React", "TypeScript", "Three.js", "React Three Fiber", "Tailwind"],
    video: "/portfolio/gs-site.mp4",
    images: [
      { src: "/portfolio/gs-site.webp", alt: "GO STEAM home page: a robot that obeys the commands you press" },
      { src: "/portfolio/gs-academy.webp", alt: "GO STEAM Academy page: a game you can play after watching it being made" },
      { src: "/portfolio/gs-hub.webp", alt: "GO STEAM Hub page: a robot car, a smart bin and a robot arm on a table" },
      { src: "/portfolio/gs-skills.webp", alt: "GO STEAM digital skills page: a fabric shop that grows with each skill" },
    ],
    status: "Live",
  },
  {
    slug: "instaflow",
    name: "InstaFlow",
    kind: "Automation SaaS",
    oneLine: "A self-hosted ManyChat: Instagram comment-to-DM automation with follow-gates.",
    problem: "Paying monthly for DM automation tools was too expensive for a small business running Instagram campaigns.",
    built: [
      "Webhook pipeline for Instagram comments that matches keywords and sends the right DM",
      "Follow-gate flows, contacts, execution logs and webhook logs",
      "Meta app setup with a never-expiring system-user token on the Instagram API",
    ],
    stack: ["Next.js", "Supabase", "Meta Graph API", "Vercel"],
    featured: true,
    impact: [["$0", "monthly, replaces a paid tool"], ["24/7", "comment-to-DM replies"], ["Live", "on GO STEAM's Instagram"]],
    images: [
      { src: "/portfolio/instaflow-flow.webp", alt: "InstaFlow simulator: a comment triggers a DM, the follow check fails, then passes and the reward is sent" },
      { src: "/portfolio/instaflow-rules.webp", alt: "InstaFlow automations: keyword rules with follow-gates" },
      { src: "/portfolio/instaflow-agent.webp", alt: "InstaFlow AI DM agent settings" },
      { src: "/portfolio/instaflow-how.webp", alt: "How InstaFlow works: comment, webhook, rule match, follow gate, reward" },
    ],
    video: "/portfolio/instaflow-demo.mp4",
    link: "mailto:isaac@iamisaacoyedeji.com?subject=InstaFlow%20walkthrough",
    linkLabel: "Ask me for a walkthrough",
    status: "Live",
  },
  {
    slug: "lead-catcher",
    name: "WhatsApp Lead Catcher",
    kind: "Android app + automation",
    oneLine: "Every new WhatsApp Business enquiry is saved as a contact and logged in a sheet, so no paying customer is lost in an unread chat.",
    problem: "Businesses running WhatsApp ads were losing paying customers in unread chats and unsaved numbers.",
    built: [
      "Native Android app: notification listener with an offline queue, WorkManager retries and a health heartbeat",
      "Google Apps Script backend that saves contacts through the People API and emails a daily follow-up list",
      "Follow-up texts sent from an admin page, one tap per lead, with STOP opt-outs; APK built by GitHub Actions",
      "Sold as a product with a landing page, lead scoring and a leads dashboard",
    ],
    stack: ["Kotlin", "Android", "Apps Script", "Next.js", "GitHub Actions"],
    video: "/portfolio/leadcatcher-demo.mp4",
    images: [
      { src: "/portfolio/leadcatcher-flow.webp", alt: "How WhatsApp Lead Catcher works: enquiry, Android app, Apps Script, saved to Contacts and Sheets, 8am email" },
      { src: "/portfolio/leadcatcher-sheet.webp", alt: "The leads Sheet filled automatically, with an Open chat link per lead (test numbers)" },
      { src: "/portfolio/leadcatcher-email.webp", alt: "The 8am follow-up email listing who to message today" },
      { src: "/portfolio/leadcatcher-contact.webp", alt: "A new lead saved automatically in Google Contacts" },
    ],
    status: "Live",
  },
  {
    slug: "agent-os",
    name: "GO STEAM Agent OS",
    kind: "Multi-agent AI",
    oneLine: "An AI business operating system with human approval gates: 5 agents working on marketing, 10 more coming for sales and operations.",
    problem: "A small team needed marketing, follow-ups and reporting done daily without hiring a department.",
    built: [
      "Agent framework with scheduling, run logs, cost tracking and a per-agent model switch",
      "Draft-first design: every outbound message waits in an approval queue",
      "ISAAC AI, a founder companion with long-term memory in Supabase",
    ],
    stack: ["TypeScript", "Supabase", "LLM APIs", "pg_cron"],
    video: "/portfolio/agent-os-demo.mp4",
    images: [{ src: "/portfolio/agent-os.webp", alt: "Agent OS mission control: 5 of 15 agents working, approval queue, daily budget and run history. Sample data" }],
    status: "In use",
  },
  {
    slug: "creator-apps",
    name: "Isaac Prompter & Isaac Screen",
    kind: "Mobile web apps",
    oneLine: "Two phone apps for making videos: a teleprompter that records scene by scene, and a screen-recording editor.",
    problem: "Recording a talking video on a phone meant forgetting lines, starting again after every mistake, then moving files to a laptop to edit.",
    built: [
      "Prompter: paste a script, read it beside the camera, retake any single scene, and the clips are joined into one MP4 on the phone",
      "Live face guide, silence removal, noise cleaning and colour looks, all processed on the device",
      "Screen: trim, tap-to-zoom, hide private numbers, add words and voice, then export for Reels, square or YouTube",
      "Nothing is uploaded; both apps sit behind a rate-limited password gate on Cloudflare Workers",
    ],
    stack: ["JavaScript", "MediaRecorder", "MediaPipe", "Web Audio", "Canvas", "Cloudflare Workers"],
    images: [
      { src: "/portfolio/prompter-app.webp", alt: "Isaac Prompter: pasting a script, recording a scene with the words beside the camera, and the start screen" },
      { src: "/portfolio/screen-app.webp", alt: "Isaac Screen: recording steps, the cut tool and the look settings" },
    ],
    note: "Private tools I use for my own videos. Ask me for a walkthrough.",
    status: "In use",
  },
  {
    slug: "phone-remote",
    name: "Phone Remote",
    kind: "Device control app",
    oneLine: "Turns a phone into a mouse, keyboard, clipboard and voice-typing pad for a Windows laptop over home Wi-Fi.",
    problem: "Working away from the desk needed control of the laptop without installing a phone app or opening the laptop to the internet.",
    built: [
      "Touch trackpad with scroll, drag, right click and shortcut keys, paired by QR code and a secret key",
      "Shared clipboard, screenshots sent to the phone, and file drop onto any upload box",
      "Voice typing using the phone's speech recognition, or a local Whisper model on the laptop",
      "Home-network-only address with automatic HTTPS certificates",
    ],
    stack: ["Node.js", "Python", "PowerShell", "Whisper", "Let's Encrypt"],
    images: [{ src: "/portfolio/phone-remote.webp", alt: "Phone Remote: trackpad, scroll mode and drag mode with shortcut keys" }],
    status: "In use",
  },
  {
    slug: "ai-film",
    name: "AI Film & Motion Studio",
    kind: "AI video & motion graphics",
    oneLine: "A code-driven video pipeline behind my music video “Not There Yet” and my short motion films.",
    problem: "Motion graphics and music videos normally need an editor, a studio and paid software for every single piece.",
    built: [
      "Music video made with AI-generated scenes, lip sync, filmed stock footage and lyric typography timed to the song",
      "Motion films written as code: animated in the browser, rendered frame by frame, then mixed with music and sound effects",
      "3D props and scenes made for each film",
    ],
    stack: ["Three.js", "Motion graphics", "3D rendering", "AI lip sync"],
    video: "/portfolio/film-demo.mp4",
    images: [
      { src: "/portfolio/film-stage.webp", alt: "Not There Yet music video: stage scene with lyric typography" },
      { src: "/portfolio/film-desk.webp", alt: "Not There Yet music video: desk scene with a drawn house in light" },
      { src: "/portfolio/film-star.webp", alt: "Not There Yet music video: lyric typography over a night sky" },
      { src: "/portfolio/film-motion.webp", alt: "Four frames from short vertical motion films made with the same pipeline" },
    ],
    link: "https://www.youtube.com/watch?v=ICJFuDtPlck",
    linkLabel: "Watch the full music video on YouTube",
    status: "Live",
  },
  {
    slug: "social-autopilot",
    name: "Content Publishing Worker",
    kind: "Automation",
    oneLine: "Approve-once publishing to Instagram, Facebook, LinkedIn and YouTube from a single queue.",
    problem: "Posting every day across five channels by hand took hours.",
    built: [
      "Cloudflare Worker with KV queue and cron that publishes approved posts at set times",
      "Multipart R2 uploads that survive slow mobile connections",
      "Starter comments, per-account routing and duplicate-post protection",
    ],
    stack: ["Cloudflare Workers", "KV", "R2", "Meta Graph API", "YouTube API", "Node"],
    images: [{ src: "/portfolio/publisher-flow.webp", alt: "How the Content Publishing Worker works: approve, upload to R2, queue in KV, cron, publish" }],
    status: "In use",
  },
  {
    slug: "founder-intelligence",
    name: "Founder Intelligence",
    kind: "AI research & learning",
    oneLine: "A private learning system that gathers the best videos and audio on leadership, business, technology and faith into a structured curriculum with an AI study companion.",
    problem: "Good talks on leadership, business, technology and faith are scattered across the internet, and finding them took hours every week.",
    built: [
      "Topic 'schools', each with target lesson counts, sources and progress tracking",
      "Collects videos and audio from across the web into each school, with AI summaries of every lesson",
      "An AI study companion that discusses the lesson I'm on, plus calendar listening sessions and habit tracking",
      "Google Drive folders per school and admin-only access with row-level security",
    ],
    stack: ["Next.js", "Supabase", "Groq (Llama 3.3)", "Google Drive API"],
    video: "/portfolio/founder-intelligence-demo.mp4",
    images: [{ src: "/portfolio/founder-intelligence.webp", alt: "Founder Intelligence: audio player, listening schedule, lesson progress and AI assistant" }],
    status: "In use",
  },
  {
    slug: "edtech-radar",
    name: "EdTech Radar",
    kind: "AI opportunity agent",
    oneLine: "An agent that searches for grants, fellowships, accelerators and competitions in my field and briefs me on the ones worth applying to.",
    problem: "Funding and recognition opportunities for African EdTech were missed because nobody had time to search for them.",
    built: [
      "Opportunity desk with type, region, deadlines and funding details",
      "AI briefs that explain fit and what an application needs",
      "Private to the founder: active-admin-only policies on every table",
    ],
    stack: ["Next.js", "Supabase", "Groq", "TypeScript"],
    video: "/portfolio/edtech-radar-demo.mp4",
    images: [{ src: "/portfolio/edtech-radar.webp", alt: "EdTech Radar: grants and competitions with an AI application assistant" }],
    status: "In use",
  },
  {
    slug: "iamisaacoyedeji",
    name: "iamisaacoyedeji.com",
    kind: "Product platform",
    oneLine: "My own site and digital-product funnel: landing pages, lead scoring, branded emails and a private leads dashboard.",
    problem: "Selling digital products needed a funnel that qualifies buyers before they reach checkout.",
    built: [
      "Two scroll films in live 3D, drawn in the browser on phones and laptops",
      "Lead forms that score each visitor and send branded HTML emails through Resend",
      "Google Sheets backend via Apps Script, passcode-protected leads dashboard with CSV export",
      "Meta Pixel events end to end, verified against live ad traffic",
    ],
    stack: ["Next.js 16", "React 19", "Three.js", "Tailwind 4", "Resend", "Apps Script"],
    video: "/portfolio/me-site.mp4",
    link: "https://github.com/gosteamglobal/iamisaacoyedeji-portfolio",
    linkLabel: "Read this portfolio's code on GitHub",
    note: "The public code covers the portfolio and CV. The sales funnel stays private.",
    images: [
      { src: "/portfolio/me-home.webp", alt: "Home page: name something and it builds itself in 3D" },
      { src: "/portfolio/me-lead.webp", alt: "Lead Catcher page: customer messages flying out of a phone" },
    ],
    status: "Live",
  },
  {
    slug: "airmark-ems",
    name: "Airmark EMS",
    kind: "Client business system",
    oneLine: "Engineering management system I am building for an air-compression company: quote to invoice to waybill.",
    problem: "A client was running quotes, approvals, invoices and service jobs on paper and email.",
    built: [
      "Quote → proforma → customer approval link → sales order → invoice → receipt → waybill flow",
      "No customer logins: secure token links and email one-time codes",
      "Branded PDF quotations, invoices, receipts and waybills with QR verification",
    ],
    stack: ["Next.js", "Supabase", "TypeScript", "React PDF"],
    images: [
      { src: "/portfolio/airmark-quote.webp", alt: "A proforma invoice being prepared, with the customer approval step beside it (sample customer)" },
      { src: "/portfolio/airmark-dashboard.webp", alt: "Airmark dashboard: collections, outstanding, sales confirmed and what needs attention" },
      { src: "/portfolio/airmark-invoice-pdf.webp", alt: "Generated official invoice PDF with seal and QR verification (sample customer, bank details hidden)" },
      { src: "/portfolio/airmark-receipt-pdf.webp", alt: "Generated receipt-book style receipt PDF (sample customer)" },
    ],
    video: "/portfolio/airmark-demo.mp4",
    note: "Client pilot running on sample data. The full system is still being built.",
    status: "In progress",
  },
  {
    slug: "world",
    name: "GO STEAM Studio Cities",
    kind: "3D learning worlds",
    oneLine: "3D city districts where students walk to real coding jobs: Python Port, Web Street, Makers' Yard and Garden City.",
    problem: "Lessons alone were not keeping students coming back between classes.",
    built: [
      "Each job is a real lesson task, judged by what the student's code actually does",
      "Coins, food and energy, a wardrobe, voiced characters and a showcase of each student's work",
      "A robot puppy hidden in the worlds: find a part a day and repair its program",
      "Jobs unlock as lessons are finished; the server re-checks every result before paying coins",
      "Touch controls so it runs on phones and tablets",
    ],
    stack: ["React Three Fiber", "Three.js", "Zustand", "Supabase"],
    video: "/portfolio/gs-cities.mp4",
    images: [
      { src: "/portfolio/gs-port.webp", alt: "Python Port: the harbour city where students take Python jobs" },
      { src: "/portfolio/gs-street.webp", alt: "Web Street: Computer Village, where students build web pages for shops" },
      { src: "/portfolio/gs-garden.webp", alt: "Garden City: the AI district, set in Port Harcourt" },
    ],
    status: "Live",
  },
];
