'use client';

import { useState } from 'react';
import { PageHero, SmartImage, NoteCard } from '@/components/ui';
import { techFallback } from '@/lib/about';
import type { TechSection } from '@/lib/about';

export default function TechClient({ sections }: { sections: TechSection[] }) {
  const [open, setOpen] = useState<string>(sections[0]?.id || '');

  return (
    <div>
      <PageHero code="09" eyebrow="HOW THE MACHINE WORKS" title={<>F1 TECH</>}
        lead="A Formula 1 car is the most sophisticated racing machine on earth — around 300 sensors, 12 tonnes of cockpit protection, and a steering wheel worth more than most road cars. Here's the engineering behind the spectacle." />

      <div className="container body">
        <div className="tech-list">
          {sections.map((s, i) => {
            const isOpen = open === s.id;
            return (
              <article key={s.id} className={`tsec glass ${isOpen ? 'open' : ''}`}>
                <button className="tsec-head" onClick={() => setOpen(isOpen ? '' : s.id)} aria-expanded={isOpen}>
                  <span className="tsec-icon">{s.icon}</span>
                  <span className="tsec-titles">
                    <span className="tsec-num mono">0{i + 1}</span>
                    <span className="tsec-title">{s.title}</span>
                    <span className="tsec-tag">{s.tagline}</span>
                  </span>
                  <span className={`tsec-chev ${isOpen ? 'up' : ''}`}>⌄</span>
                </button>
                {isOpen && (
                  <div className="tsec-body fade-up">
                    <div className="tsec-media">
                      <SmartImage src={s.img} fallback={techFallback(s.id)} alt={s.imgCaption} ratio="16/9" />
                      <span className="tsec-cap mono">{s.imgCaption}</span>
                    </div>
                    <div className="tsec-content">
                      {s.blocks.map((b) => (
                        <div key={b.heading} className="block">
                          <h4 className="block-h">{b.heading}</h4>
                          <p className="block-b">{b.body}</p>
                        </div>
                      ))}
                      {s.callout && (
                        <div style={{ marginTop: 16 }}>
                          <NoteCard kind={s.callout.kind === 'success' ? 'success' : 'info'}>{s.callout.text}</NoteCard>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .body { padding: 44px 28px 0; }
        .tech-list { display: flex; flex-direction: column; gap: 16px; }
        .tsec { overflow: hidden; transition: box-shadow 0.16s ease; }
        .tsec.open { box-shadow: 0 24px 50px -22px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,24,1,0.3); }
        .tsec-head { width: 100%; display: flex; align-items: center; gap: 18px; padding: 20px 22px;
          background: none; border: none; cursor: pointer; text-align: left; color: inherit; }
        .tsec-icon { font-size: 1.6rem; color: var(--red); width: 40px; height: 40px; display: flex; align-items: center;
          justify-content: center; background: rgba(255,24,1,0.1); border: 1px solid rgba(255,24,1,0.3); border-radius: 10px; flex-shrink: 0; }
        .tsec-titles { flex: 1; display: grid; grid-template-columns: auto 1fr; grid-template-rows: auto auto;
          column-gap: 12px; align-items: center; }
        .tsec-num { grid-row: 1 / 3; font-family: var(--font-display); font-weight: 700; font-size: 1.4rem; color: var(--text-3); align-self: center; }
        .tsec-title { font-family: var(--font-display); font-weight: 700; font-size: 1.25rem; }
        .tsec-tag { font-size: 0.78rem; color: var(--text-2); }
        .tsec-chev { font-size: 1.4rem; color: var(--text-2); transition: transform 0.2s; }
        .tsec-chev.up { transform: rotate(180deg); color: var(--red); }
        .tsec-body { display: grid; grid-template-columns: 1fr 1.2fr; gap: 24px; padding: 0 22px 24px; }
        .tsec-media { display: flex; flex-direction: column; gap: 8px; }
        .tsec-cap { font-size: 0.66rem; color: var(--text-3); letter-spacing: 0.06em; }
        .tsec-content { display: flex; flex-direction: column; gap: 18px; }
        .block-h { font-family: var(--font-display); font-weight: 600; font-size: 1rem; color: var(--cyan); margin-bottom: 6px; }
        .block-b { font-size: 0.92rem; color: var(--text-1); line-height: 1.6; }
        @media (max-width: 760px) { .tsec-body { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
