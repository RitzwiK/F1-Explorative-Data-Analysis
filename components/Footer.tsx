import Link from 'next/link';

const COLS = [
  { title: 'Analysis', links: [['Predictions', '/predictions'], ['Pit & Lap', '/analysis'], ['2023 Season', '/season'], ['Records', '/historical']] },
  { title: 'Reference', links: [['Drivers', '/drivers'], ['Constructors', '/constructors'], ['Circuits', '/tracks'], ['Technology', '/tech']] },
  { title: 'More', links: [['Tableau', '/tableau'], ['References', '/references']] },
];

export default function Footer() {
  return (
    <footer className="ft">
      <div className="container ft-inner">
        <div className="ft-brand">
          <div className="ft-mark">
            <span className="b b1" /><span className="b b2" /><span className="b b3" />
          </div>
          <div className="ft-name">Slipstream</div>
          <p className="ft-desc">
            An exploratory Formula 1 analytics platform spanning six seasons of race data.
            Cross-validated forecasts, pit and lap telemetry, and constructor intelligence.
          </p>
          <a href="https://www.formula1.com/" target="_blank" rel="noopener noreferrer" className="ft-f1">
            Official Formula 1 ↗
          </a>
        </div>
        {COLS.map((c) => (
          <div key={c.title} className="ft-col">
            <div className="ft-col-h mono">{c.title}</div>
            {c.links.map(([label, href]) => (
              <Link key={href} href={href} className="ft-link">{label}</Link>
            ))}
          </div>
        ))}
      </div>
      <div className="container ft-base">
        <span className="ft-by mono">DESIGNED & BUILT BY RITWIK</span>
        <div className="ft-social">
          <a href="https://www.linkedin.com/in/ritwikk03/" target="_blank" rel="noopener noreferrer" className="ft-soc">LinkedIn ↗</a>
          <a href="https://github.com/RitzwiK" target="_blank" rel="noopener noreferrer" className="ft-soc">GitHub ↗</a>
        </div>
      </div>
      <style>{`
        .ft { border-top: 1px solid var(--line); margin-top: 130px; }
        .ft-inner { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; padding: 64px 32px 40px; }
        .ft-mark { display: flex; gap: 3px; transform: skewX(-12deg); margin-bottom: 16px; }
        .ft-mark .b { width: 4px; height: 16px; border-radius: 1px; display: block; }
        .ft-mark .b1 { background: var(--red); }
        .ft-mark .b2 { background: var(--text-0); height: 12px; align-self: flex-end; }
        .ft-mark .b3 { background: var(--ember); height: 8px; align-self: flex-end; }
        .ft-name { font-family: var(--font-display); font-weight: 600; font-size: 1.5rem; letter-spacing: -0.01em; }
        .ft-desc { font-size: 0.9rem; color: var(--text-2); margin-top: 14px; max-width: 360px; line-height: 1.65; }
        .ft-f1 { display: inline-block; margin-top: 20px; font-size: 0.85rem; color: var(--text-1); padding-bottom: 2px; border-bottom: 1px solid var(--line-3); transition: color 0.2s; }
        .ft-f1:hover { color: var(--red); }
        .ft-col-h { font-size: 0.66rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--text-3); margin-bottom: 16px; }
        .ft-col { display: flex; flex-direction: column; gap: 12px; }
        .ft-link { font-size: 0.9rem; color: var(--text-1); transition: color 0.18s; width: fit-content; }
        .ft-link:hover { color: var(--text-0); }
        .ft-base { display: flex; justify-content: space-between; align-items: center; padding: 22px 32px 32px; border-top: 1px solid var(--line);
          flex-wrap: wrap; gap: 12px; }
        .ft-by { font-size: 0.68rem; color: var(--text-3); letter-spacing: 0.12em; }
        .ft-social { display: flex; gap: 20px; }
        .ft-soc { font-size: 0.82rem; color: var(--text-1); transition: color 0.2s; }
        .ft-soc:hover { color: var(--red); }
        @media (max-width: 900px) { .ft-inner { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 560px) { .ft-inner { grid-template-columns: 1fr; } }
      `}</style>
    </footer>
  );
}
