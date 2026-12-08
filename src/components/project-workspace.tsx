"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type ProjectFile = {
  name: string;
  kind: string;
  summary: string;
  description: string;
  responsibilities: string[];
  tools: string[];
  image?: string;
  preview: string;
};

type ProjectFolder = {
  id: string;
  title: string;
  subtitle: string;
  count: string;
  accent: string;
  description: string;
  files: ProjectFile[];
};

const folders: ProjectFolder[] = [
  {
    id: "roofing", title: "Roofing & Home Services", subtitle: "FIELD OPERATIONS / MARKETING", count: "06 FILES", accent: "coral",
    description: "A collection of roofing and home-service support examples, from field documentation and estimates to marketing coordination and lead follow-up.",
    files: [
      { name: "Roofr measurement report", kind: "REPORT / ROOFR", summary: "Roof dimensions and square-footage support.", description: "Assisted with DIY roof measurements using Roofr, reviewing roof dimensions and square footage to support roofing estimates and project preparation.", responsibilities: ["Review roof dimensions and square footage", "Support estimate preparation", "Organize measurement information for the team"], tools: ["Roofr"], image: "/images/ChatGPT%20Image%20Nov%2019,%202026,%2008_29_09%20AM.png", preview: "measurement" },
      { name: "Social media graphics", kind: "CREATIVE / CANVA", summary: "Branded promotional content for roofing services.", description: "Examples of social content and promotional creative support for roofing and home-service businesses.", responsibilities: ["Prepare branded graphic concepts", "Coordinate content themes and captions", "Keep promotional messaging consistent"], tools: ["Canva", "CapCut"], preview: "creative" },
      { name: "Marketing campaign", kind: "CAMPAIGN / PROMOTION", summary: "Seasonal offers and service promotion coordination.", description: "Marketing support for roofing offers, free estimates, inspections, and seasonal home-protection messaging.", responsibilities: ["Organize campaign messaging", "Prepare promotional content", "Coordinate calls to action and campaign links"], tools: ["Canva", "Brevo", "GoHighLevel"], preview: "campaign" },
      { name: "Email newsletter", kind: "EMAIL / BREVO", summary: "Realtor and property-management outreach.", description: "Email marketing support including introductory outreach, newsletter content, subject lines, preview text, and follow-up planning.", responsibilities: ["Draft outreach and newsletter copy", "Prepare email layouts and links", "Organize audience and follow-up workflows"], tools: ["Brevo", "Google Workspace"], preview: "email" },
      { name: "CRM coordination", kind: "OPERATIONS / CRM", summary: "Customer records, tasks, and job follow-through.", description: "Administrative CRM support to keep customer information, project updates, tasks, and communication organized.", responsibilities: ["Update customer and job records", "Track tasks and follow-ups", "Coordinate project information across the team"], tools: ["GoHighLevel", "Zuper", "Trello", "CompanyCam"], preview: "crm" },
      { name: "Lead generation", kind: "RESEARCH / OUTREACH", summary: "Prospect research and organized outreach lists.", description: "Prospect research and outreach support for real-estate and home-service business development.", responsibilities: ["Research and organize prospects", "Build targeted lead lists", "Support personalized email outreach and tracking"], tools: ["Apollo", "Google Sheets", "Brevo"], preview: "leads" }
    ]
  },
  {
    id: "web", title: "Website Development", subtitle: "WEB / DIGITAL PRESENCE", count: "02 FILES", accent: "blue",
    description: "Website creation, responsive presentation, updates, and practical online presence support.",
    files: [
      { name: "Business website", kind: "WEB / RESPONSIVE", summary: "Website structure and responsive page design.", description: "Website development and management work focused on clear presentation, responsive layouts, and a helpful online presence.", responsibilities: ["Create and update website sections", "Maintain responsive layouts", "Organize page content and calls to action"], tools: ["Next.js", "React", "CSS", "Vercel"], preview: "website" },
      { name: "Website management", kind: "WEB / MAINTENANCE", summary: "Content updates and basic SEO support.", description: "Ongoing website support including page updates, metadata, content organization, and basic SEO tasks.", responsibilities: ["Update site content", "Maintain links and page structure", "Support metadata and indexing basics"], tools: ["Wix", "Google Search Console", "GitHub"], preview: "maintenance" }
    ]
  },
  {
    id: "social", title: "Social Media Management", subtitle: "CONTENT / COMMUNITY", count: "02 FILES", accent: "pink",
    description: "Content planning and creative coordination for consistent business communication.",
    files: [
      { name: "Monthly content calendar", kind: "PLANNING / CALENDAR", summary: "A structured month of planned social content.", description: "A monthly content plan organized around content pillars, publishing dates, captions, and campaign priorities.", responsibilities: ["Plan content themes and pillars", "Prepare captions and hashtags", "Organize publishing dates and assets"], tools: ["Metricool", "Google Sheets", "Canva"], preview: "calendar" },
      { name: "Branded social graphics", kind: "CREATIVE / GRAPHICS", summary: "Promotional visuals and social post concepts.", description: "Graphic design support for social posts and promotional materials while following the business's existing brand identity.", responsibilities: ["Create branded post concepts", "Prepare promotional layouts", "Adapt content for social formats"], tools: ["Canva", "CapCut"], preview: "creative" }
    ]
  },
  {
    id: "email", title: "Email Marketing", subtitle: "EMAIL / AUTOMATION", count: "02 FILES", accent: "gold",
    description: "Email copy, campaign setup, audience organization, and follow-up workflow support.",
    files: [
      { name: "Realtor introduction email", kind: "OUTREACH / EMAIL", summary: "Partnership introduction and lunch-and-learn invitation.", description: "A friendly introductory email offering to sponsor lunch and introduce roofing services to real-estate professionals.", responsibilities: ["Draft approachable outreach copy", "Clarify the partnership offer", "Prepare subject and preview text"], tools: ["Brevo", "Google Workspace"], preview: "email" },
      { name: "Campaign follow-up flow", kind: "AUTOMATION / FOLLOW-UP", summary: "Follow-up planning for campaign engagement.", description: "Email campaign follow-up planning, including audience segments and next-step messaging for contacts who have not engaged.", responsibilities: ["Plan follow-up messaging", "Organize audience segments", "Review campaign engagement"], tools: ["Brevo"], preview: "automation" }
    ]
  },
  {
    id: "crm", title: "CRM & Administrative Support", subtitle: "SYSTEMS / OPERATIONS", count: "02 FILES", accent: "mint",
    description: "Organized customer information, task coordination, documentation, and day-to-day business support.",
    files: [
      { name: "CRM pipeline support", kind: "CRM / PIPELINE", summary: "Contact records, pipeline visibility, and follow-ups.", description: "CRM assistance focused on keeping contact information, lead stages, tasks, and follow-up activity organized.", responsibilities: ["Maintain contact records", "Update pipeline and task status", "Track next steps and follow-ups"], tools: ["GoHighLevel", "Trello", "Zuper"], preview: "crm" },
      { name: "SOP & admin documentation", kind: "DOCUMENTATION / SOP", summary: "Clear process notes and internal documentation.", description: "Administrative documentation and SOP development to help teams follow consistent processes and keep operational details visible.", responsibilities: ["Organize process information", "Prepare step-by-step documentation", "Support consistent internal workflows"], tools: ["Google Workspace", "Notion"], preview: "documents" }
    ]
  },
  {
    id: "leads", title: "Lead Generation", subtitle: "RESEARCH / PROSPECTING", count: "02 FILES", accent: "violet",
    description: "Prospect research, targeted list building, personalized outreach, and pipeline tracking.",
    files: [
      { name: "Prospect research list", kind: "RESEARCH / DATA", summary: "Organized target contacts for outreach.", description: "Lead research and list building for business development, with attention to relevant roles and organized contact data.", responsibilities: ["Research target companies and contacts", "Build and clean prospect lists", "Organize lead data for outreach"], tools: ["Apollo", "ContactOut", "Google Sheets"], preview: "leads" },
      { name: "Cold email outreach", kind: "OUTREACH / SEQUENCES", summary: "Personalized outreach and follow-up tracking.", description: "Personalized cold email support and follow-up coordination, with engagement review and organized tracking.", responsibilities: ["Prepare personalized outreach", "Coordinate follow-up sequences", "Track engagement and pipeline status"], tools: ["Apollo", "Google Workspace"], preview: "email" }
    ]
  }
];

function PreviewArtwork({ type }: { type: string }) {
  return (
    <div className={`pw-art pw-art-${type}`} aria-hidden="true">
      {type === "calendar" ? <><div className="pw-art-topline">CONTENT PLAN / MONTH VIEW</div><div className="pw-calendar-grid">{Array.from({ length: 21 }, (_, i) => <i key={i}>{i + 1}</i>)}</div><b>PLAN · CREATE · PUBLISH</b></> :
      type === "email" || type === "automation" ? <><div className="pw-mail-head"><span>✉</span><i>CAMPAIGN PREVIEW</i></div><div className="pw-mail-line wide"/><div className="pw-mail-line"/><div className="pw-mail-line short"/><div className="pw-mail-cta">LET&apos;S CONNECT ↗</div></> :
      type === "crm" || type === "leads" ? <><div className="pw-board-head">PIPELINE OVERVIEW <span>•••</span></div><div className="pw-board-columns"><i/><i/><i/></div><div className="pw-board-cards"><b/><b/><b/><b/><b/></div></> :
      type === "website" || type === "maintenance" ? <><div className="pw-browser"><span/><span/><span/></div><div className="pw-web-hero"/><div className="pw-web-lines"><i/><i/><i/></div><div className="pw-web-tiles"><b/><b/><b/></div></> :
      type === "documents" ? <><div className="pw-doc-title">STANDARD OPERATING PROCEDURE</div><div className="pw-doc-lines"><i/><i/><i/><i/><i/></div><div className="pw-doc-sign">PROCESS / GUIDE / NOTES</div></> :
      <><div className="pw-creative-label">CREATIVE STUDIO</div><div className="pw-creative-shapes"><i/><b/><em/></div><div className="pw-creative-caption">BRAND · MESSAGE · DESIGN</div></>}
    </div>
  );
}

export default function ProjectWorkspace() {
  const [openFolder, setOpenFolder] = useState<string | null>(null);
  const [activeFile, setActiveFile] = useState<ProjectFile | null>(null);
  const selectedFolder = folders.find((folder) => folder.id === openFolder) ?? null;

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(".ivy-section, .ivy-experience, .ivy-tools, .ivy-contact, .ivy-workspace");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      targets.forEach((target) => target.classList.add("ivy-revealed"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("ivy-revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (activeFile) setActiveFile(null);
        else setOpenFolder(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeFile]);

  return (
    <section className="ivy-workspace" id="work">
      <div className="ivy-section-heading">
        <div><div className="ivy-section-kicker">05 — FEATURED WORK</div><h2>Step inside<br /><em>my project workspace.</em></h2></div>
        <p>Open a folder to explore the kinds of work I support. Select any file to view its details. Client information stays private; these are representative service examples.</p>
      </div>
      <div className="pw-toolbar"><span><i/> DIGITAL WORKSPACE / IVY EMBONE</span><span>{folders.length} FOLDERS <b>·</b> SELECT TO OPEN</span></div>
      {!selectedFolder ? (
        <div className="pw-folder-grid">
          {folders.map((folder, index) => (
            <button className={`pw-folder-card pw-${folder.accent}`} key={folder.id} onClick={() => setOpenFolder(folder.id)} aria-label={`Open ${folder.title} folder`}>
              <span className="pw-folder-index">0{index + 1} / PROJECT FOLDER</span>
              <span className="pw-folder-3d" aria-hidden="true"><i className="pw-folder-tab"/><i className="pw-folder-back"/><i className="pw-folder-paper pw-paper-one"/><i className="pw-folder-paper pw-paper-two"/><i className="pw-folder-front"><b>✳</b><small>{folder.subtitle}</small></i></span>
              <span className="pw-folder-meta"><strong>{folder.title}</strong><small>{folder.count} <i>↗ OPEN FOLDER</i></small></span>
            </button>
          ))}
        </div>
      ) : (
        <div className="pw-open-folder" key={selectedFolder.id}>
          <div className="pw-open-heading">
            <div><span className="pw-folder-index">PROJECT DIRECTORY / {selectedFolder.id.toUpperCase()}</span><h3>{selectedFolder.title}</h3><p>{selectedFolder.description}</p></div>
            <button className="pw-close-folder" onClick={() => { setActiveFile(null); setOpenFolder(null); }}><span>←</span> BACK TO FOLDERS</button>
          </div>
          <div className="pw-file-grid">
            {selectedFolder.files.map((file, index) => (
              <button className="pw-file-card" key={file.name} onClick={() => setActiveFile(file)} style={{ "--file-index": index } as React.CSSProperties}>
                <span className="pw-file-sheet"><span className="pw-file-corner"/>{file.image ? <Image src={file.image} alt="Roofr DIY measurement report preview" width={952} height={938}/> : <PreviewArtwork type={file.preview}/>}</span>
                <span className="pw-file-type">{file.kind}</span><strong>{file.name}</strong><small>{file.summary}</small><span className="pw-file-open">OPEN FILE ↗</span>
              </button>
            ))}
          </div>
        </div>
      )}
      {activeFile && (
        <div className="pw-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveFile(null); }}>
          <section className="pw-detail-modal" role="dialog" aria-modal="true" aria-labelledby="pw-detail-title">
            <button className="pw-modal-close" onClick={() => setActiveFile(null)} aria-label="Close project preview">×</button>
            <div className="pw-detail-preview">{activeFile.image ? <Image src={activeFile.image} alt="Roofr DIY roof measurement report" width={952} height={938}/> : <PreviewArtwork type={activeFile.preview}/>}</div>
            <div className="pw-detail-copy"><span className="pw-file-type">{activeFile.kind}</span><h3 id="pw-detail-title">{activeFile.name}</h3><p>{activeFile.description}</p><h4>RESPONSIBILITIES</h4><ul>{activeFile.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul><h4>TOOLS USED</h4><div className="pw-tool-tags">{activeFile.tools.map((tool) => <span key={tool}>{tool}</span>)}</div><div className="pw-detail-note">Representative work example · Confidential client details are not displayed.</div></div>
          </section>
        </div>
      )}
    </section>
  );
}
