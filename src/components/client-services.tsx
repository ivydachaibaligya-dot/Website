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
  "1-month social media content calendar": "▦",
  "20 custom graphics": "✎", "SEO-friendly captions": "✧",
  "$399 per month": "$"
};

function ServiceTags({ tags }: { tags: string[] }) {
  return <div className="ivy-tags">{tags.map((tag) => (
    <span className="ivy-service-tag" key={tag}><i aria-hidden="true">{tagIcons[tag] || "✦"}</i><span>{tag}</span></span>
  ))}</div>;
}

export default function ClientServices({ services }: { services: Service[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [packageOpen, setPackageOpen] = useState(false);
  const active = services[activeIndex];

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || services.length < 2) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % services.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [services.length]);

  return (
    <div className="ivy-orbit-showcase">
      <div className="ivy-orbit-stage">
        <div className="ivy-orbit-halo" aria-hidden="true" />
        <div className="ivy-orbit-ring" aria-hidden="true" />
        <div className="ivy-orbit-nodes">
          {services.map((service, index) => (
            <button
              className={`ivy-orbit-node${activeIndex === index ? " is-active" : ""}`}
              style={{ "--orbit-angle": `${index * (360 / services.length)}deg` } as React.CSSProperties}
              type="button"
              key={service.number}
              onClick={() => setActiveIndex(index)}
              aria-pressed={activeIndex === index}
              aria-label={`Show ${service.title}`}
            >
              <span className="ivy-orbit-node-number">{service.number}</span>
              <span className="ivy-orbit-node-title">{service.number === "06" ? "Social Media" : service.title.replace(" & ", " + ")}</span>
              <span className="ivy-orbit-node-glow" aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="ivy-orbit-core">
          <span className="ivy-orbit-core-kicker">YOUR REMOTE SUPPORT PARTNER</span>
          <strong>Support that<br /><em>keeps business</em><br />moving.</strong>
          <span className="ivy-orbit-core-caption">One steady approach. Six ways to help.</span>
          <span className="ivy-orbit-core-pulse" aria-hidden="true" />
        </div>
      </div>

      <article className="ivy-orbit-detail" aria-live="polite" aria-atomic="true">
        <div className="ivy-orbit-detail-top"><span>{active.number} / 0{services.length}</span><span>WHAT I CAN HELP WITH</span></div>
        <h3 key={active.number}>{active.number === "06" ? "Monthly Social Media Package" : active.title}</h3>
        {active.number === "06" ? (
          <>
            <p>Consistent, ready-to-publish social media content to help your business stay visible.</p>
            <div className="ivy-orbit-package-price">$399 <small>/ month</small></div>
            <ServiceTags tags={["1-month social media content calendar", "20 custom graphics", "SEO-friendly captions"]} />
          </>
        ) : (
          <>
            <p>{active.description}</p>
            <ServiceTags tags={active.tags} />
          </>
        )}
        <div className="ivy-orbit-controls">
          <button type="button" onClick={() => setActiveIndex((activeIndex - 1 + services.length) % services.length)} aria-label="Previous service">←</button>
          <div className="ivy-orbit-progress" aria-label={`Service ${activeIndex + 1} of ${services.length}`}>
            {services.map((service, index) => <button key={service.number} type="button" className={index === activeIndex ? "is-active" : ""} onClick={() => setActiveIndex(index)} aria-label={`Go to service ${index + 1}`} />)}
          </div>
          <button type="button" onClick={() => setActiveIndex((activeIndex + 1) % services.length)} aria-label="Next service">→</button>
        </div>
      </article>
      <p className="ivy-orbit-hint">Select any orbiting service to explore it</p>
    </div>
  );
}
