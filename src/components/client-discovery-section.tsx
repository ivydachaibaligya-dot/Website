"use client";

import type { CSSProperties, PointerEvent } from "react";

const questions = [
  {
    number: "01",
    question: "What industry is your business in?",
    answer: "Tell me what field you work in and what kind of products or services your company provides.",
  },
  {
    number: "02",
    question: "Tell me about your business.",
    answer: "What does your team do, who do you serve, and what would be helpful for me to know about how your business operates?",
  },
  {
    number: "03",
    question: "How can I help your team?",
    answer: "Which tasks take up too much of your time, or where would you like more support? Feel free to share the challenges you want to solve.",
  },
  {
    number: "04",
    question: "What tools do you currently use?",
    answer: "Let me know which apps, platforms, or systems your team uses to manage projects, customers, communication, and daily operations.",
  },
  {
    number: "05",
    question: "What kind of support are you looking for?",
    answer: "Are you looking for ongoing assistance, help with a specific project, or someone to take care of recurring tasks? Tell me what you have in mind.",
  },
];

export default function ClientDiscoverySection() {
  function trackPointer(event: PointerEvent<HTMLElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
  }

  return (
    <section className="ivy-section ivy-services ivy-client-discovery" id="faq">
      <div className="ivy-section-heading">
        <div>
          <div className="ivy-section-kicker">06 — LET&apos;S GET TO KNOW YOUR BUSINESS</div>
          <h2>Good to know<br /><em>before we connect.</em></h2>
        </div>
        <p>A few questions to help me understand your business, your workflow, and where you could use an extra pair of hands.</p>
      </div>
      <div className="ivy-discovery-grid">
        {questions.map((item, index) => (
          <article
            className="ivy-discovery-card"
            key={item.number}
            onPointerMove={trackPointer}
            onPointerLeave={(event) => {
              event.currentTarget.style.setProperty("--pointer-x", "50%");
              event.currentTarget.style.setProperty("--pointer-y", "50%");
            }}
            style={{ "--card-index": index } as CSSProperties}
          >
            <div className="ivy-discovery-card-inner">
              <div className="ivy-discovery-top">
                <span>{item.number}</span>
                <span className="ivy-discovery-arrow" aria-hidden="true">↗</span>
              </div>
              <div className="ivy-discovery-copy">
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
