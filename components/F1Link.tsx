'use client';

import { useState, useEffect } from 'react';

export default function F1Link() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href="https://www.formula1.com/"
      target="_blank"
      rel="noopener noreferrer"
      className={`f1link ${show ? 'show' : ''}`}
      aria-label="Visit the official Formula 1 website"
    >
      <span className="ring" aria-hidden />
      <span className="lbl">
        <span className="lbl-top mono">OFFICIAL</span>
        <span className="lbl-main">Formula 1 ↗</span>
      </span>
      <style jsx>{`
        .f1link {
          position: fixed; bottom: 26px; right: 26px; z-index: 180;
          display: flex; align-items: center; gap: 12px;
          padding: 12px 18px 12px 14px; border-radius: 100px;
          background: var(--bg-glass); backdrop-filter: blur(20px) saturate(160%);
          -webkit-backdrop-filter: blur(20px) saturate(160%);
          border: 1px solid var(--glass-bord); box-shadow: var(--shadow-float);
          opacity: 0; transform: translateY(20px) scale(0.96); pointer-events: none;
          transition: all 0.45s var(--ease);
        }
        .f1link.show { opacity: 1; transform: translateY(0) scale(1); pointer-events: auto; }
        .f1link:hover { border-color: rgba(255,45,45,0.4); transform: translateY(-2px); }
        .ring {
          width: 26px; height: 26px; border-radius: 50%; flex-shrink: 0; position: relative;
          background: var(--red); box-shadow: 0 0 16px var(--red-glow);
        }
        .ring::after {
          content: ''; position: absolute; inset: 6px; border-radius: 50%;
          border: 2px solid #fff; border-right-color: transparent; border-bottom-color: transparent;
          transform: rotate(45deg);
        }
        .lbl { display: flex; flex-direction: column; line-height: 1.1; }
        .lbl-top { font-size: 0.56rem; letter-spacing: 0.18em; color: var(--text-2); }
        .lbl-main { font-family: var(--font-display); font-weight: 600; font-size: 0.9rem; color: var(--text-0); }
        @media (max-width: 560px) {
          .f1link { bottom: 18px; right: 18px; padding: 11px; }
          .lbl { display: none; }
        }
      `}</style>
    </a>
  );
}
