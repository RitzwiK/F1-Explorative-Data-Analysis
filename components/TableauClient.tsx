'use client';

import { PageHero, GlassPanel, NoteCard } from '@/components/ui';

interface Dash { title: string; desc: string; src: string; height: number }

export default function TableauClient({ dashboards }: { dashboards: Dash[] }) {
  return (
    <div>
      <PageHero code="07" eyebrow="BUSINESS INTELLIGENCE" title={<>TABLEAU<br />DASHBOARDS</>}
        lead="Two fully interactive Tableau Public dashboards — built separately and embedded live. Filter, hover and drill into decades of constructor and driver performance without leaving the page." />

      <div className="container body">
        <div style={{ marginBottom: 28 }}>
          <NoteCard kind="info">These are live Tableau Public embeds — the same dashboards from the original application. They load interactively from Tableau's servers, so they need an internet connection and may take a moment to render.</NoteCard>
        </div>

        {dashboards.map((d, i) => (
          <div key={d.title} className={i > 0 ? 'mt' : ''}>
            <div className="sec-head"><span className="eyebrow">0{i + 1} · {d.title.toUpperCase()}</span><h2>{d.title}</h2><p className="sub">{d.desc}</p></div>
            <GlassPanel kicker="LIVE EMBED" title={`Tableau · ${d.title}`} accent={i === 0 ? 'var(--red)' : 'var(--cyan)'} pad={false}>
              <div className="frame-wrap">
                <iframe
                  src={d.src}
                  title={d.title}
                  className="tab-frame"
                  style={{ height: d.height }}
                  loading="lazy"
                />
              </div>
              <div className="frame-foot mono">
                <span>◷ INTERACTIVE · TABLEAU PUBLIC</span>
                <a href={d.src.split('?')[0]} target="_blank" rel="noopener noreferrer">OPEN IN TABLEAU ↗</a>
              </div>
            </GlassPanel>
          </div>
        ))}
      </div>

      <style jsx>{`
        .body { padding: 44px 28px 0; }
        .mt { margin-top: 64px; }
        .frame-wrap { width: 100%; overflow: hidden; background: #fff; }
        .tab-frame { width: 100%; border: 0; display: block; }
        .frame-foot { display: flex; justify-content: space-between; align-items: center; padding: 13px 18px;
          border-top: 1px solid var(--line); font-size: 0.68rem; color: var(--text-2); letter-spacing: 0.06em; }
        .frame-foot a { color: var(--cyan); }
        .frame-foot a:hover { text-decoration: underline; }
      `}</style>
    </div>
  );
}
