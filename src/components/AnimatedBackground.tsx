'use client'

import { Code, FlaskConical } from 'lucide-react';
import React from 'react';

export function AnimatedBackground() {
  const icons = [
    { Icon: Code, style: { top: '10%', left: '5%', animationDuration: '15s' } },
    { Icon: FlaskConical, style: { top: '20%', left: '80%', animationDuration: '18s' } },
    { Icon: Code, style: { top: '70%', left: '90%', animationDuration: '12s', animationDelay: '3s' } },
    { Icon: FlaskConical, style: { top: '80%', left: '10%', animationDuration: '20s' } },
    { Icon: Code, style: { top: '40%', left: '20%', animationDuration: '17s', animationDelay: '5s' } },
    { Icon: FlaskConical, style: { top: '50%', left: '60%', animationDuration: '14s' } },
    { Icon: Code, style: { top: '90%', left: '45%', animationDuration: '19s', animationDelay: '2s' } },
    { Icon: FlaskConical, style: { top: '5%', left: '40%', animationDuration: '16s' } },
  ];

  return (
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
      <style jsx>{`
        @keyframes float {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          25% { opacity: 1; }
          50% { transform: translateY(-20vh) rotate(180deg); }
          75% { opacity: 1; }
          100% { transform: translateY(0) rotate(360deg); opacity: 0; }
        }
        .floating-icon {
          position: absolute;
          animation-name: float;
          animation-iteration-count: infinite;
          animation-timing-function: ease-in-out;
        }
      `}</style>
      {icons.map((item, index) => (
        <item.Icon key={index} className="floating-icon text-primary/10 dark:text-primary-foreground/10" style={item.style} size={48} />
      ))}
    </div>
  );
}
