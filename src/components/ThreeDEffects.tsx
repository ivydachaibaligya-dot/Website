'use client';

import { useEffect } from 'react';

export default function ThreeDEffects() {
  useEffect(() => {
    const selector = '.ivy-discovery-card, .ivy-art-card, .ivy-art-card-main, .pw-folder-card, .ivy-service-card, .ivy-project-card, .ivy-testimonial-card';
    const cards = document.querySelectorAll(selector);

    const handleMove = (e: MouseEvent) => {
      cards.forEach((card) => {
        const el = card as HTMLElement;
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const rotateY = (x / rect.width) * 18;
        const rotateX = -(y / rect.height) * 18;
        el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px) scale(1.03)`;
      });
    };

    const handleLeave = () => {
      cards.forEach((card) => {
        (card as HTMLElement).style.transform = '';
      });
    };

    document.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return null;
}
