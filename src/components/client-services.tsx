"use client";

import { useEffect, useState } from "react";

type Service = {
  number: string;
  title: string;
  description: string;
  tags: string[];
};

const tagIcons: Record<string, string> = {
  "Email & documents": "✉", "Data entry": "▦", "Scheduling": "◷",
  "Executive assistance": "✦", "Team coordination": "↗",
  "Roof measurements": "⌁", "Estimates & proposals": "▤",
  "Claim documentation": "✓", "Job photos": "▧", "Material orders": "◇",
  "Crew dispatching": "⇄", "CRM management": "◎", "Lead tracking": "⌖",
  "Company SOPs": "▤", "Process documentation": "≡",
  "Workflow automation": "⟳", "Reporting": "▥",
  "Website creation": "⌘", "Responsive design": "▣",
  "Website updates": "↻", "Site maintenance": "⚙", "Basic SEO": "⌕",
  "Graphic design": "✎", "Canva graphics": "▧",
  "Social media content": "◉", "SEO captions": "✧",
  "Promotional materials": "◇",
  "1-month calendar": "▦", "20 custom graphics": "✎",
  "SEO-friendly captions": "✧", "$399 / month": "$"
};

function ServiceTags({ tags }: { tags: string[] }) {
  return (
    <div className="ivy-orbit-detail-tags">
      {tags.map((tag) => (
        <span key={tag}><i aria-hidden="true">{tagIcons[tag] || "✦"}</i>{tag}</span>
      ))}
    </div>
  );
}

export default function ClientServices({ services }: { services: Service[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const active = services[activeIndex];

  useEffect(() => {
    if (isPaused || services.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % services.length);
    }, 6000);

    return () => window.clearInterval(interval);
  }, [isPaused, services.length]);

  if (!active) return null;

  return (
    <div className="ivy-service-orbit" aria-label="Explore my services">
      <div
        className={`ivy-orbit-stage${isPaused ? " is-paused" : ""}`}
        onPointerEnter={() => setIsPaused(true)}
        onPointerLeave={() => setIsPaused(false)}
      >
        <div className="ivy-orbit-ring ivy-orbit-ring-outer" />
        <div className="ivy-orbit-ring ivy-orbit-ring-inner" />
        <div className="ivy-orbit-sweep" />
        <div className="ivy-orbit-core">
          <span className="ivy-orbit-core-kicker">YOUR BUSINESS SUPPORT</span>
          <strong>Support that<br /><em>keeps business</em><br />moving.</strong>
          <span className="ivy-orbit-core-caption">One steady approach. Six ways to help.</span>
          <span className="ivy-orbit-core-glow" />
        </div>

        {services.map((service, index) => (
          <div className={`ivy-orbit-position ivy-orbit-position-${index}`} key={service.number}>
            <button
              className={`ivy-orbit-node${activeIndex === index ? " is-active" : ""}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-pressed={activeIndex === index}
              aria-label={`Show ${service.title}`}
            >
              <span className="ivy-orbit-node-number">{service.number}</span>
              <span className="ivy-orbit-node-title">{service.number === "06" ? "Monthly Social Media" : service.title}</span>
              <span className="ivy-orbit-node-indicator">{activeIndex === index ? "SELECTED" : "EXPLORE"} <b>↗</b></span>
            </button>
          </div>
        ))}
      </div>

      <div className="ivy-orbit-detail" aria-live="polite">
        <div className="ivy-orbit-detail-heading">
          <span>{active.number} / 06 — SERVICE SPOTLIGHT</span>
          <h3>{active.title}</h3>
        </div>
        <p>{active.description}</p>
        <ServiceTags tags={active.tags} />
        {active.number === "06" && <div className="ivy-orbit-package-price">$399 <span>/ month</span></div>}
        <div className="ivy-orbit-detail-controls">
          <span>Pause on a service or select a glowing point to explore</span>
          <div>
            <button type="button" aria-label="Previous service" onClick={() => setActiveIndex((activeIndex + services.length - 1) % services.length)}>←</button>
            <button type="button" aria-label="Next service" onClick={() => setActiveIndex((activeIndex + 1) % services.length)}>→</button>
          </div>
        </div>
      </div>
    </div>
  );
}
