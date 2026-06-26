'use client';

import { useState, useMemo } from 'react';
import { PageHero, SmartImage } from '@/components/ui';
import { circuitFallback, type Circuit } from '@/lib/content';

export default function TracksClient({ circuits }: { circuits: Circuit[] }) {
  const [q, setQ] = useState('');
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return circuits;
    return circuits.filter((c) => c.name.toLowerCase().includes(s) || c.country.toLowerCase().includes(s));
  }, [circuits, q]);

  return (
    <div>
      <PageHero code="08" eyebrow="THE CALENDAR" title={<>CIRCUIT<br />INTEL</>}
        lead="Every venue on the modern F1 calendar — official circuit maps, lengths, lap records, and the drivers and teams who've mastered each layout. From Monaco's barriers to Monza's slipstreams." />

      <div className="container body">
        <div className="search-row">
          <div className="search glass">
            <span className="s-ico mono">⌕</span>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search circuit or country…" aria-label="Search circuits" />
            {q && <button className="s-clear" onClick={() => setQ('')}>✕</button>}
          </div>
          <span className="count mono">{shown.length} / {circuits.length} CIRCUITS</span>
        </div>

        <div className="grid">
          {shown.map((c, i) => (
            <article key={c.name} className="tcard glass" style={{ animationDelay: `${i * 0.02}s` }}>
              <div className="tc-flag mono">{c.country}</div>
              <div className="tc-map">
                <SmartImage src={c.img} fallback={circuitFallback(c.svgKey)} alt={`${c.name} layout`} ratio="16/9" />
              </div>
              <div className="tc-body">
                <h3 className="tc-name">{c.name}</h3>
                <div className="tc-meta">
                  <M l="Length" v={c.length} />
                  <M l="Laps" v={c.laps} />
                  <M l="Since" v={c.first} />
                </div>
                <div className="tc-rec">
                  <span className="mono lbl">LAP RECORD</span>
                  <span className="val">{c.record || '—'}</span>
                </div>
                <div className="tc-wins">
                  <div className="w"><span className="mono wl">MOST WINS · DRIVER</span><span className="wv">{c.mostWinsDriver || '—'}</span></div>
                  <div className="w"><span className="mono wl">MOST WINS · TEAM</span><span className="wv">{c.mostWinsConstructor || '—'}</span></div>
                </div>
              </div>
            </article>
          ))}
        </div>
        {shown.length === 0 && <p className="empty mono">NO CIRCUITS MATCH "{q.toUpperCase()}"</p>}
      </div>

      <style jsx>{`
        .body { padding: 44px 28px 0; }
        .search-row { display: flex; align-items: center; gap: 18px; margin-bottom: 28px; flex-wrap: wrap; }
        .search { flex: 1; min-width: 240px; display: flex; align-items: center; gap: 10px; padding: 12px 16px; }
        .s-ico { color: var(--text-2); font-size: 1.1rem; }
        .search input { flex: 1; background: none; border: none; outline: none; color: var(--text-0);
          font-family: var(--font-body); font-size: 0.95rem; }
        .search input::placeholder { color: var(--text-3); }
        .s-clear { background: none; border: none; color: var(--text-2); cursor: pointer; font-size: 0.9rem; }
        .count { font-size: 0.7rem; color: var(--text-2); letter-spacing: 0.08em; }
        .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(310px, 1fr)); gap: 18px; }
        .tcard { overflow: hidden; position: relative; transition: transform 0.16s ease, box-shadow 0.16s ease; animation: fadeUp 0.5s both; }
        .tcard:hover { transform: translateY(-4px); box-shadow: 0 24px 48px -20px rgba(0,0,0,0.7), 0 0 0 1px var(--red); }
        .tc-flag { position: absolute; top: 12px; left: 12px; z-index: 2; font-size: 0.62rem; font-weight: 700;
          letter-spacing: 0.08em; padding: 4px 10px; border-radius: 4px; text-transform: uppercase;
          background: rgba(8,10,16,0.8); backdrop-filter: blur(8px); border: 1px solid var(--line-strong); color: var(--text-0); }
        .tc-map { background: linear-gradient(135deg, var(--bg-1), var(--bg-0)); border-bottom: 1px solid var(--line); }
        .tc-body { padding: 16px 18px 18px; }
        .tc-name { font-size: 1.18rem; line-height: 1.1; }
        .tc-meta { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 14px; }
        .tc-rec { margin-top: 14px; padding: 10px 12px; background: rgba(255,24,1,0.06); border-radius: 6px;
          display: flex; flex-direction: column; gap: 2px; border-left: 2px solid var(--red); }
        .tc-rec .lbl { font-size: 0.58rem; color: var(--red); letter-spacing: 0.1em; }
        .tc-rec .val { font-size: 0.84rem; color: var(--text-0); font-weight: 600; }
        .tc-wins { margin-top: 14px; display: flex; flex-direction: column; gap: 10px; }
        .w { display: flex; flex-direction: column; gap: 2px; }
        .wl { font-size: 0.56rem; color: var(--text-3); letter-spacing: 0.08em; }
        .wv { font-size: 0.82rem; color: var(--text-1); }
        .empty { text-align: center; color: var(--text-2); padding: 60px 0; letter-spacing: 0.08em; }
      `}</style>
    </div>
  );
}

function M({ l, v }: { l: string; v: string }) {
  return (
    <div className="m">
      <span className="ml mono">{l}</span>
      <span className="mv">{v}</span>
      <style jsx>{`
        .m { display: flex; flex-direction: column; gap: 1px; }
        .ml { font-size: 0.56rem; color: var(--text-3); letter-spacing: 0.08em; text-transform: uppercase; }
        .mv { font-family: var(--font-display); font-weight: 700; font-size: 0.95rem; color: var(--text-0); }
      `}</style>
    </div>
  );
}
