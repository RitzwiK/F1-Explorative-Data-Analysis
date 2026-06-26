'use client';

import { PageHero } from '@/components/ui';

interface RefItem { title: string; org: string; desc: string; href: string }
interface RefGroup { heading: string; items: RefItem[] }
interface RefData { intro: string; groups: RefGroup[] }

export default function ReferencesClient({ data }: { data: RefData }) {
  return (
    <div>
      <PageHero code="11" eyebrow="Sources & Methodology" title="References" lead={data.intro} />

      <div className="container body">
        {data.groups.map((g, gi) => (
          <section key={g.heading} className={`group ${gi > 0 ? 'mt' : ''}`}>
            <div className="g-head">
              <span className="g-idx mono">{String(gi + 1).padStart(2, '0')}</span>
              <h2 className="g-title">{g.heading}</h2>
              <span className="g-line" />
            </div>
            <div className="g-list">
              {g.items.map((it) => (
                <a key={it.title} href={it.href} target="_blank" rel="noopener noreferrer" className="ref card">
                  <div className="ref-main">
                    <h3 className="ref-title">{it.title}</h3>
                    <span className="ref-org mono">{it.org}</span>
                    <p className="ref-desc">{it.desc}</p>
                  </div>
                  <span className="ref-go" aria-hidden>↗</span>
                </a>
              ))}
            </div>
          </section>
        ))}

        <div className="disclaimer">
          <p>
            All race data, results and standings are used for educational and analytical purposes.
            Slipstream is an independent project and is not affiliated with, endorsed by, or associated
            with Formula 1, the FIA, or any team. F1, FORMULA 1 and related marks are trademarks of
            Formula One Licensing BV.
          </p>
        </div>
      </div>

      <style jsx>{`
        .body { padding: 8px 32px 0; }
        .group.mt { margin-top: 72px; }
        .g-head { display: flex; align-items: center; gap: 18px; margin-bottom: 28px; }
        .g-idx { font-size: 0.8rem; color: var(--red); letter-spacing: 0.1em; }
        .g-title { font-size: 1.5rem; letter-spacing: -0.02em; white-space: nowrap; }
        .g-line { flex: 1; height: 1px; background: var(--line); }
        .g-list { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .ref {
          display: flex; align-items: flex-start; justify-content: space-between; gap: 18px;
          padding: 26px; transition: all 0.25s var(--ease);
        }
        .ref:hover { transform: translateY(-3px); border-color: var(--line-3); box-shadow: var(--shadow-2); }
        .ref-title { font-size: 1.12rem; line-height: 1.25; margin-bottom: 8px; letter-spacing: -0.01em; }
        .ref-org { font-size: 0.68rem; color: var(--red); letter-spacing: 0.08em; text-transform: uppercase; }
        .ref-desc { font-size: 0.9rem; color: var(--text-1); line-height: 1.6; margin-top: 12px; }
        .ref-go { font-size: 1.2rem; color: var(--text-3); transition: all 0.25s var(--ease); flex-shrink: 0; }
        .ref:hover .ref-go { color: var(--red); transform: translate(2px, -2px); }
        .disclaimer { margin-top: 72px; padding: 28px 32px; border-top: 1px solid var(--line); }
        .disclaimer p { font-size: 0.84rem; color: var(--text-2); line-height: 1.7; max-width: 820px; }
        @media (max-width: 760px) { .g-list { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
