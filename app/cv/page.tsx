import type { Metadata } from "next";
import { Mark } from "@/components/Logo";

export const metadata: Metadata = {
  title: "CV",
  description: "CV of Isaac Oyedeji, full-stack software engineer and AI & automation builder.",
  alternates: { canonical: "/cv" },
};

// One printable A4 page, printed to PDF for applications (job-agent).
// Clean by design (Isaac, 2026-12-18): one column, white space, few strong points.
// Single column also keeps it readable for applicant tracking systems.
// No photo: UK, US and Canadian recruiters expect CVs without one.

const experience = [
  {
    role: "Founder & Lead Software Engineer",
    org: "GO STEAM Tech Limited",
    when: "2019 – Present",
    points: [
      "Architected and run GO STEAM OS, the production platform behind the whole company, serving admins, instructors, parents, students and partner schools.",
      "Built seven browser-based studios (robotics, Python, block coding, 3D design, AI, web, science) with a shared kernel for progress and licensing; the robotics lab works fully offline.",
      "Shipped AI in production: an AI agent system with human approval (5 agents working, 10 more planned), AI learning reports for parents, and research agents for learning and funding opportunities.",
    ],
  },
  {
    role: "Independent Software & Automation Engineer",
    org: "Client and product work",
    when: "Ongoing",
    points: [
      "Airmark Dynamics Limited: engineering management system from quote to invoice, receipt and waybill, with secure links instead of customer logins.",
      "Built and sell automation products: InstaFlow (Instagram DM automation) and WhatsApp Lead Catcher (Android app + cloud backend).",
    ],
  },
];

const work = [
  { name: "GO STEAM OS", line: "Multi-role learning platform with row-level security on every table." },
  { name: "Founder Intelligence", line: "AI learning system that curates video and audio into a personal curriculum." },
  { name: "EdTech Radar", line: "AI agent that finds grants, fellowships and competitions and briefs on fit." },
  { name: "Publishing Worker", line: "Approve-once publishing to Instagram, Facebook, LinkedIn and YouTube." },
];

const skills = [
  ["Engineering", "TypeScript, JavaScript, Python, SQL, Kotlin"],
  ["Web", "React, Next.js, Node.js, Tailwind CSS, Three.js"],
  ["Data & cloud", "PostgreSQL, Supabase, Vercel, Cloudflare Workers"],
  ["AI & automation", "LLM apps and agents, APIs and webhooks, Meta Graph API"],
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-[8mm]">
      <h2 className="text-[8pt] font-bold uppercase tracking-[0.24em] text-gold-deep">{title}</h2>
      <div className="mt-[3mm]">{children}</div>
    </section>
  );
}

/* The CV is one A4 sheet. A phone shows the whole sheet, and a pinch zooms in. */
export const viewport = { width: 794, themeColor: "#1b1340" };

export default function CvPage() {
  return (
    <main className="mx-auto flex h-[297mm] w-[210mm] flex-col overflow-hidden bg-white text-[9.8pt] leading-[1.55] text-ink">
      <style>{`@page { size: A4; margin: 0 } html, body { background: #e9e4da } @media print { html, body { background: #fff !important } }`}</style>

      <header className="relative bg-ink px-[18mm] pb-[9mm] pt-[12mm] text-cream">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-[30pt] leading-none">Isaac Oyedeji</h1>
            <p className="mt-[3mm] text-[11pt] tracking-wide text-gold">Full-Stack Software Engineer · AI &amp; Automation</p>
          </div>
          <Mark id="cv" className="h-[17mm] w-auto" />
        </div>
        <p className="mt-[5mm] text-[8.8pt] text-cream/75">
          isaac@iamisaacoyedeji.com <span className="mx-2 text-gold">·</span> iamisaacoyedeji.com/portfolio
          <span className="mx-2 text-gold">·</span> Remote, UTC+1
        </p>
        <div className="absolute inset-x-0 bottom-0 h-[1.4mm] bg-gold" />
      </header>

      <div className="flex-1 px-[18mm] pt-[2mm]">
        <Section title="Profile">
          <p className="text-[10.4pt] leading-[1.6]">
            I build software that businesses run on, and I stay with it in production. For seven years I have designed, shipped and
            maintained the platforms, studios and AI agents behind an education company, as its lead engineer. I care about the
            details users never see: security, reliability and cost.
          </p>
        </Section>

        <Section title="Experience">
          <div className="space-y-[5mm]">
            {experience.map((e) => (
              <div key={e.role}>
                <div className="flex items-baseline justify-between">
                  <p className="text-[11pt] font-semibold">{e.role}</p>
                  <p className="text-[9pt] text-muted">{e.when}</p>
                </div>
                <p className="text-[9.4pt] text-purple">{e.org}</p>
                <ul className="mt-[2mm] space-y-[1.5mm]">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-[0.65em] h-[1.3mm] w-[1.3mm] shrink-0 rounded-full bg-gold" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Selected work">
          <div className="grid grid-cols-2 gap-x-[8mm] gap-y-[3.5mm]">
            {work.map((w) => (
              <div key={w.name} className="border-l-2 border-gold pl-[3.5mm]">
                <p className="font-semibold">{w.name}</p>
                <p className="text-[9pt] leading-snug text-muted">{w.line}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Skills">
          <dl className="grid grid-cols-[34mm_1fr] gap-y-[1.5mm]">
            {skills.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="font-semibold">{k}</dt>
                <dd className="text-ink/85">{v}</dd>
              </div>
            ))}
          </dl>
        </Section>
      </div>

      <footer className="mx-[18mm] mb-[10mm] flex items-center justify-between border-t border-line pt-[3.5mm] text-[8.6pt] text-muted">
        <span>Every project with details and live links</span>
        <span className="font-semibold text-gold-deep">iamisaacoyedeji.com/portfolio</span>
      </footer>
    </main>
  );
}
