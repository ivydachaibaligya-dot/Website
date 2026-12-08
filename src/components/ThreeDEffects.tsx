'use client';

import { useEffect } from 'react';

export default function ThreeDEffects() {
  useEffect(() => {
    const cards = document.querySelectorAll(
      '.ivy-service-card, .ivy-project-card, .ivy-testimonial-card, .ivy-discovery-card, .card-premium, .ivy-art-card'
    );

    const handleMove = (e: MouseEvent) => {
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const rotateY = (x / rect.width) * 12;
        const rotateX = -(y / rect.height) * 12;
        (card as HTMLElement).style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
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
