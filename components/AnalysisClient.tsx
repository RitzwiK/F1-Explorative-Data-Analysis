'use client';

import { useState, useMemo } from 'react';
import { PageHero, GlassPanel, Stat, NoteCard } from '@/components/ui';
import { RankBar, RankBarH, C } from '@/components/charts';
import type { PitEntry, DHL } from '@/lib/data';

const YEARS = ['2018', '2019', '2020', '2021', '2022'];
const TYRES = [
  { name: 'Soft', col: '#FF1801', desc: 'Fastest grip, shortest life.' },
  { name: 'Medium', col: '#FFB800', desc: 'The balanced all-rounder.' },
  { name: 'Hard', col: '#E8E8E8', desc: 'Slowest but lasts longest.' },
  { name: 'Intermediate', col: '#6EFF3B', desc: 'For a damp, drying track.' },
  { name: 'Wet', col: '#00E5FF', desc: 'Clears standing water.' },
];

export default function AnalysisClient({
  pit, lap, dhl,
}: { pit: Record<string, PitEntry[]>; lap: Record<string, PitEntry[]>; dhl: DHL[] }) {
  const [pitYear, setPitYear] = useState('2022');
  const [lapYear, setLapYear] = useState('2022');

  const pitData = useMemo(() => (pit[pitYear] || []).map((d) => ({ ...d })), [pit, pitYear]);
  const lapData = useMemo(() => (lap[lapYear] || []).slice(0, 16).map((d) => ({ ...d })), [lap, lapYear]);
  const fastestPit = pitData[0];
  const fastestLap = lapData[0];

  const dhlData = useMemo(() => {
    const agg: Record<string, number> = {};
    dhl.forEach((d) => { agg[d.constructor] = (agg[d.constructor] || 0) + d.wins; });
    return Object.entries(agg).map(([name, wins]) => ({ name, wins })).sort((a, b) => b.wins - a.wins);
  }, [dhl]);

  return (
    <div>
      <PageHero code="02" eyebrow="RACE OPERATIONS" title={<>PIT &amp; PACE</>}
        lead="Where races are won and lost off the racing line. Average pit-lane times and lap pace by driver, season by season across 2018–2022 — plus the constructors that have owned the DHL Fastest Pit Stop award." />

      <div className="container body">
        {/* PIT */}
        <div className="head-flex">
          <div className="sec-head" style={{ marginBottom: 0 }}><span className="eyebrow">01 · PIT-LANE TIME</span><h2>The undercut window.</h2></div>
          <YearSeg years={YEARS} value={pitYear} onChange={setPitYear} />
        </div>
        <div className="stat-mini">
          {fastestPit && <Stat value={`${fastestPit.sec}s`} label="Quickest avg" sub={fastestPit.driver.toUpperCase()} accent="var(--red)" />}
          <Stat value={pitData.length.toString()} label="Drivers" sub={`SEASON ${pitYear}`} accent="var(--cyan)" />
          <Stat value={`${(pitData.reduce((s, d) => s + d.sec, 0) / (pitData.length || 1)).toFixed(1)}s`} label="Field average" accent="var(--amber)" />
        </div>
        <GlassPanel kicker={`SEASON ${pitYear}`} title="Average total pit-lane time" accent="var(--red)">
          <RankBar data={pitData} dataKey="sec" nameKey="driver" unit="s" color={C.red} height={420}
            highlight={(d) => d.driver === fastestPit?.driver ? C.amber : null} />
          <p className="cap mono">Measured entry-to-exit of the pit lane (includes the speed-limited drive-through), not just the stationary stop. Lower is better.</p>
        </GlassPanel>

        {/* LAP */}
        <div className="head-flex mt">
          <div className="sec-head" style={{ marginBottom: 0 }}><span className="eyebrow">02 · LAP PACE</span><h2>Raw race rhythm.</h2></div>
          <YearSeg years={YEARS} value={lapYear} onChange={setLapYear} />
        </div>
        <div className="stat-mini">
          {fastestLap && <Stat value={`${fastestLap.sec}s`} label="Fastest avg lap" sub={fastestLap.driver.toUpperCase()} accent="var(--cyan)" />}
          <Stat value={lapData.length.toString()} label="Drivers shown" sub="TOP 16 BY PACE" accent="var(--lime)" />
        </div>
        <GlassPanel kicker={`SEASON ${lapYear}`} title="Average race lap time" accent="var(--cyan)">
          <RankBar data={lapData} dataKey="sec" nameKey="driver" unit="s" color={C.ice} height={420}
            highlight={(d) => d.driver === fastestLap?.driver ? C.mint : null} />
          <p className="cap mono">Averaged across green-flag race laps (60–120s filtered to remove safety-car and in/out laps). Track length varies, so this is a season aggregate, not a per-circuit comparison.</p>
        </GlassPanel>

        {/* DHL */}
        <div className="sec-head mt"><span className="eyebrow">03 · DHL FASTEST PIT STOP</span><h2>The pit-wall dynasty.</h2></div>
        <div className="grid-2">
          <GlassPanel kicker="2015 — 2023" title="Total awards by constructor" accent="var(--amber)">
            <RankBarH data={dhlData} dataKey="wins" nameKey="name" color={C.red} />
          </GlassPanel>
          <GlassPanel kicker="RECORD" title="Red Bull's six-year reign" accent="var(--red)">
            <p className="prose">Since taking the award in 2018, Red Bull Racing has not let go — six straight years of the fastest crews in the pit lane, routinely turning cars around in under two seconds.</p>
            <div className="big-stat">
              <span className="bs-num">6×</span>
              <span className="bs-lbl mono">CONSECUTIVE DHL TITLES · 2018—2023</span>
            </div>
            <p className="cap mono">The DHL Fastest Pit Stop Award has been running since 2015. Earlier winners: Ferrari (2015), Williams (2016), Mercedes (2017).</p>
          </GlassPanel>
        </div>

        {/* TYRES */}
        <div className="sec-head mt"><span className="eyebrow">04 · TYRE COMPOUNDS</span><h2>The strategy layer.</h2></div>
        <div className="tyres">
          {TYRES.map((t) => (
            <div key={t.name} className="tyre glass">
              <span className="tyre-dot" style={{ background: t.col, boxShadow: `0 0 16px ${t.col}66` }} />
              <span className="tyre-name">{t.name}</span>
              <span className="tyre-desc">{t.desc}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16 }}>
          <NoteCard kind="info">A pit stop swaps these rubber compounds mid-race. The trade-off between grip and durability is the single biggest strategic lever a team controls — and a slow stop can undo a whole afternoon's pace.</NoteCard>
        </div>
      </div>

      <style jsx>{`
        .body { padding: 44px 28px 0; }
        .head-flex { display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 16px; margin-bottom: 22px; }
        .head-flex.mt { margin-top: 64px; }
        .sec-head.mt { margin-top: 64px; }
        .stat-mini { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 14px; margin-bottom: 22px; }
        .cap { font-size: 0.72rem; color: var(--text-2); margin-top: 14px; line-height: 1.5; }
        .prose { font-size: 0.95rem; color: var(--text-1); line-height: 1.6; }
        .big-stat { margin: 22px 0; padding: 18px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
        .bs-num { font-family: var(--font-display); font-weight: 700; font-size: 3rem; color: var(--red); text-shadow: 0 0 30px var(--red-glow); line-height: 1; }
        .bs-lbl { display: block; font-size: 0.68rem; color: var(--text-2); letter-spacing: 0.1em; margin-top: 8px; }
        .tyres { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; }
        .tyre { padding: 20px; display: flex; flex-direction: column; gap: 8px; }
        .tyre-dot { width: 30px; height: 30px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.2); }
        .tyre-name { font-family: var(--font-display); font-weight: 600; text-transform: uppercase; font-size: 1.05rem; margin-top: 4px; }
        .tyre-desc { font-size: 0.82rem; color: var(--text-2); }
      `}</style>
    </div>
  );
}

function YearSeg({ years, value, onChange }: { years: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="seg">
      {years.map((y) => <button key={y} className={y === value ? 'on' : ''} onClick={() => onChange(y)}>{y}</button>)}
    </div>
  );
}
