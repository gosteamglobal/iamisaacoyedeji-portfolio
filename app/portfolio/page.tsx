import type { Metadata } from "next";
import { PortfolioHeader, PortfolioFooter } from "@/components/PortfolioChrome";
import { Motion } from "@/components/home/Motion";
import { Case } from "@/components/portfolio/Case";
import { Everything } from "@/components/portfolio/Everything";
import { Notes } from "@/components/portfolio/Notes";
import { Walk } from "@/components/portfolio/Walk";
import { profile } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Portfolio · Walk through what I've built",
  description:
    "Production software built and shipped by Isaac Oyedeji: a multi-role learning platform, browser coding and robotics studios, 3D websites, AI agents, Instagram and WhatsApp automation, and client business systems.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <div className="pf">
      <PortfolioHeader />
      <main>
        <Walk />
        <Everything />
        <Case />
        <section id="skills" className="skills">
          <div className="skills-in">
            <h2>What I work with</h2>
            <dl>{Object.entries(profile.skills).map(([group, items]) => <div key={group}><dt>{group}</dt><dd>{items.join(", ")}</dd></div>)}</dl>
          </div>
        </section>
      </main>
      <PortfolioFooter />
      <Notes />
      <Motion />
    </div>
  );
}
