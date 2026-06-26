'use client';

import { useState } from 'react';
import { PageHero, GlassPanel, NoteCard } from '@/components/ui';
import { TrendLine, SERIES } from '@/components/charts';

const TEAM_COLOR: Record<string, string> = {
  'Red Bull': '#3B82F6', Mercedes: '#00D2BE', Ferrari: '#FF1801', McLaren: '#FF8000',
  'Aston Martin': '#00665E', Alpine: '#0090FF', AlphaTauri: '#2B4562', Williams: '#37BEDD',
  Haas: '#B6BABD', 'Alfa Romeo': '#900000',
};

export default function SeasonClient({
  driverLabels, consLabels, rbrDrivers, rbrCons, h2h, teamH2H,
}: {
  driverLabels: string[]; consLabels: string[];
  rbrDrivers: Record<string, number | string | null>[];
  rbrCons: Record<string, number | string | null>[];
  h2h: Record<string, number>[]; teamH2H: Record<string, number>[];
}) {
  const [topOnly, setTopOnly] = useState(true);
  const driverKeys = topOnly ? driverLabels.slice(0, 8) : driverLabels;
  const driverLines = driverKeys.map((k, i) => ({ key: k, name: k, color: SERIES[i % SERIES.length] }));
  const consLines = consLabels.map((k) => ({ key: k, name: k, color: TEAM_COLOR[k] || '#888' }));

  return (
    <div>
      <PageHero code="05" eyebrow="2023 CHAMPIONSHIP" title={<>RACE BY<br />RACE</>}
        lead="The 2023 season told through cumulative points — how every driver and constructor built their campaign across 22 rounds, plus two of the sport's defining multi-season rivalries." />

      <div className="container body">
        {/* DRIVER POINTS */}
        <div className="head-flex">
          <div className="sec-head" style={{ marginBottom: 0 }}><span className="eyebrow">01 · DRIVER POINTS</span><h2>The title march.</h2></div>
          <div className="seg">
            <button className={topOnly ? 'on' : ''} onClick={() => setTopOnly(true)}>Top 8</button>
            <button className={!topOnly ? 'on' : ''} onClick={() => setTopOnly(false)}>All 20</button>
          </div>
        </div>
        <GlassPanel kicker="2023 · CUMULATIVE" title="Driver points, round by round" accent="var(--red)">
          <TrendLine data={rbrDrivers as any} nameKey="race" lines={driverLines} height={460} unit=" pts" angle={60} />
          <p className="cap mono">Verstappen's line separates from the field by Round 4 and never looks back — 575 points, the highest single-season total in F1 history at the time.</p>
        </GlassPanel>

        {/* CONSTRUCTOR POINTS */}
        <div className="sec-head mt"><span className="eyebrow">02 · CONSTRUCTOR POINTS</span><h2>The team battle.</h2></div>
        <GlassPanel kicker="2023 · CUMULATIVE" title="Constructor points, round by round" accent="var(--cyan)">
          <TrendLine data={rbrCons as any} nameKey="race" lines={consLines} height={440} unit=" pts" angle={60} />
          <p className="cap mono">Red Bull's 860 points nearly doubled second-placed Mercedes. The midfield fight between Ferrari, McLaren and Aston Martin is where the real season-long drama lived.</p>
        </GlassPanel>

        {/* RIVALRIES */}
        <div className="sec-head mt"><span className="eyebrow">03 · DEFINING RIVALRIES</span><h2>Era-defining battles.</h2></div>
        <div className="grid-2">
          <GlassPanel kicker="2015 — 2023" title="Hamilton vs Verstappen" accent="var(--amber)">
            <TrendLine data={h2h} nameKey="year" height={340} unit=" pts" lines={[
              { key: 'Lewis Hamilton', name: 'Hamilton', color: '#00D2BE' },
              { key: 'Max Verstappen', name: 'Verstappen', color: '#3B82F6' },
            ]} />
            <p className="cap mono">The torch passes: Hamilton's dominance through 2020, the razor-thin 2021 duel, then Verstappen's surge as the cars and eras turned over.</p>
          </GlassPanel>
          <GlassPanel kicker="2018 — 2023" title="Red Bull vs Mercedes vs Ferrari" accent="var(--lime)">
            <TrendLine data={teamH2H} nameKey="year" height={340} unit=" pts" lines={[
              { key: 'Red Bull', name: 'Red Bull', color: '#3B82F6' },
              { key: 'Mercedes', name: 'Mercedes', color: '#00D2BE' },
              { key: 'Ferrari', name: 'Ferrari', color: '#FF1801' },
            ]} />
            <p className="cap mono">Mercedes' hybrid-era reign gives way to Red Bull's ground-effect mastery — while Ferrari's rollercoaster shows the cost of inconsistency.</p>
          </GlassPanel>
        </div>

        <div style={{ marginTop: 28 }}>
          <NoteCard kind="info">Every line is the running championship total after each round. Hover any race to read the full grid's standing at that moment in the season — exactly the interactive exploration the original Plotly charts offered, rebuilt for clarity.</NoteCard>
        </div>
      </div>

      <style jsx>{`
        .body { padding: 44px 28px 0; }
        .head-flex { display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 16px; margin-bottom: 22px; }
        .sec-head.mt { margin-top: 64px; }
        .cap { font-size: 0.72rem; color: var(--text-2); margin-top: 14px; line-height: 1.5; }
      `}</style>
    </div>
  );
}
