'use client';

import { useEffect } from 'react';

export default function ThreeDEffects() {
  useEffect(() => {
    const selector = '.ivy-discovery-card, .ivy-art-card, .ivy-art-card-main, .pw-folder-card, .ivy-service-card, .ivy-project-card, .ivy-testimonial-card';
    const cards = document.querySelectorAll<HTMLElement>(selector);

    let raf = 0;
    let currentTarget: HTMLElement | null = null;
    let mouseX = 0;
    let mouseY = 0;

    const applyTilt = () => {
      if (!currentTarget) return;
      const rect = currentTarget.getBoundingClientRect();
      const x = mouseX - rect.left - rect.width / 2;
      const y = mouseY - rect.top - rect.height / 2;
      const rotateY = Math.max(-8, Math.min(8, (x / rect.width) * 10));
      const rotateX = Math.max(-8, Math.min(8, -(y / rect.height) * 10));
      currentTarget.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(12px)`;
      raf = 0;
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(applyTilt);
    };

    const onEnter = (e: Event) => {
      currentTarget = e.currentTarget as HTMLElement;
      currentTarget.style.transition = 'transform 0.15s ease-out';
    };

    const onLeave = (e: Event) => {
      const el = e.currentTarget as HTMLElement;
      el.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
      el.style.transform = '';
      if (currentTarget === el) currentTarget = null;
    };

    cards.forEach((card) => {
      card.addEventListener('mouseenter', onEnter);
      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
    });

    return () => {
      cards.forEach((card) => {
        card.removeEventListener('mouseenter', onEnter);
        card.removeEventListener('mousemove', onMove);
        card.removeEventListener('mouseleave', onLeave);
      });
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
