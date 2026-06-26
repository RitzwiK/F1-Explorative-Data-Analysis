'use client';

import { useState, useMemo } from 'react';
import { PageHero, SmartImage } from '@/components/ui';
import { driverFallback } from '@/lib/content';
import type { DriverCard } from '@/lib/content';

const TEAM_COLOR: Record<string, string> = {
  'Red Bull': '#3B82F6', Mercedes: '#00D2BE', Ferrari: '#FF1801', McLaren: '#FF8000',
  'Aston Martin': '#00665E', RB: '#6692FF', 'Kick Sauber': '#00E700', Williams: '#37BEDD',
  Alpine: '#0090FF', Haas: '#B6BABD',
};

export default function DriversClient({ drivers }: { drivers: DriverCard[] }) {
  const [team, setTeam] = useState('All');
  const teams = useMemo(() => ['All', ...Array.from(new Set(drivers.map((d) => d.team)))], [drivers]);
  const shown = useMemo(() => team === 'All' ? drivers : drivers.filter((d) => d.team === team), [drivers, team]);

  return (
    <div>
      <PageHero code="04" eyebrow="THE GRID" title={<>DRIVERS</>}
        lead="Twenty drivers, ten teams, one grid. Nationality, current team, age, debut, race wins and world championships for every driver lining up on the 2024 grid." />

      <div className="container body">
        <div className="filter-row">
          <span className="eyebrow">FILTER BY TEAM</span>
          <div className="chips">
            {teams.map((t) => (
              <button key={t} className={`tchip ${t === team ? 'on' : ''}`}
                onClick={() => setTeam(t)}
                style={{ ['--tc' as any]: t === 'All' ? 'var(--red)' : (TEAM_COLOR[t] || 'var(--red)') }}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid">
          {shown.map((d, i) => {
            const col = TEAM_COLOR[d.team] || 'var(--red)';
            return (
              <article key={d.name} className="dcard glass" style={{ ['--tc' as any]: col, animationDelay: `${i * 0.03}s` }}>
                <div className="dc-media">
                  <SmartImage src={d.img} fallback={driverFallback(d.name)} alt={d.name} ratio="4/3" />
                  <span className="dc-team mono" style={{ background: col }}>{d.team}</span>
                  <span className="dc-num mono">{d.championships !== '0' ? `★${d.championships}` : ''}</span>
                </div>
                <div className="dc-body">
                  <h3 className="dc-name">{d.name}</h3>
                  <div className="dc-nat mono">{d.nationality.toUpperCase()}</div>
                  <div className="dc-stats">
                    <S l="Age" v={d.age} />
                    <S l="Wins" v={d.wins} hot />
                    <S l="Titles" v={d.championships} hot />
                  </div>
                  <div className="dc-debut">
                    <span className="mono lbl">DEBUT</span>
                    <span className="val">{d.firstRace}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .body { padding: 44px 28px 0; }
        .filter-row { margin-bottom: 28px; }
        .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
        .tchip { font-family: var(--font-mono); font-size: 0.74rem; font-weight: 600; letter-spacing: 0.04em;
          padding: 7px 13px; border-radius: 100px; cursor: pointer; transition: all 0.14s;
          background: var(--bg-1); border: 1px solid var(--line); color: var(--text-2); }
        .tchip:hover { color: var(--text-0); border-color: var(--tc); }
        .tchip.on { background: var(--tc); color: #fff; border-color: var(--tc); }
        .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 18px; }
        .dcard { overflow: hidden; transition: transform 0.16s ease, box-shadow 0.16s ease; animation: fadeUp 0.5s both; }
        .dcard:hover { transform: translateY(-5px); box-shadow: 0 26px 50px -22px rgba(0,0,0,0.75), 0 0 0 1px var(--tc); }
        .dc-media { position: relative; }
        .dc-team { position: absolute; left: 12px; bottom: 12px; font-size: 0.62rem; font-weight: 700; letter-spacing: 0.08em;
          padding: 4px 10px; border-radius: 4px; color: #fff; text-transform: uppercase; }
        .dc-num { position: absolute; right: 12px; top: 12px; font-size: 0.78rem; font-weight: 700; color: var(--amber);
          background: rgba(0,0,0,0.6); padding: 3px 9px; border-radius: 100px; backdrop-filter: blur(8px); }
        .dc-body { padding: 16px 18px 18px; }
        .dc-name { font-size: 1.25rem; }
        .dc-nat { font-size: 0.66rem; color: var(--tc); letter-spacing: 0.1em; margin-top: 4px; }
        .dc-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 16px; }
        .dc-debut { margin-top: 16px; padding-top: 14px; border-top: 1px solid var(--line); display: flex; flex-direction: column; gap: 3px; }
        .dc-debut .lbl { font-size: 0.6rem; color: var(--text-3); letter-spacing: 0.1em; }
        .dc-debut .val { font-size: 0.82rem; color: var(--text-1); }
      `}</style>
    </div>
  );
}

function S({ l, v, hot }: { l: string; v: string; hot?: boolean }) {
  return (
    <div className="s">
      <span className="sl mono">{l}</span>
      <span className="sv" style={{ color: hot && v !== '0' ? 'var(--tc)' : 'var(--text-0)' }}>{v}</span>
      <style jsx>{`
        .s { display: flex; flex-direction: column; gap: 1px; }
        .sl { font-size: 0.58rem; color: var(--text-3); letter-spacing: 0.08em; text-transform: uppercase; }
        .sv { font-family: var(--font-display); font-weight: 700; font-size: 1.15rem; }
      `}</style>
    </div>
  );
}
