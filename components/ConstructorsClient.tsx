'use client';

import { useState, useMemo } from 'react';
import { PageHero, GlassPanel, SmartImage } from '@/components/ui';
import { RankBar, TrendLine, DonutChart, C } from '@/components/charts';
import type { ConYear, Title } from '@/lib/data';
import { teamFallback } from '@/lib/content';
import type { ConstructorCard } from '@/lib/content';

const TEAM_COLOR: Record<string, string> = {
  'Red Bull': '#3B82F6', Mercedes: '#00D2BE', Ferrari: '#FF1801', McLaren: '#FF8000',
  'Aston Martin': '#00665E', Alpine: '#0090FF', Williams: '#37BEDD', AlphaTauri: '#2B4562',
  'Alfa Romeo': '#900000', Hass: '#B6BABD', Haas: '#B6BABD', 'Racing Bulls': '#6692FF', 'Kick Sauber': '#00E700',
};

export default function ConstructorsClient({
  byYear, titles, cards,
}: { byYear: Record<string, ConYear[]>; titles: Title[]; cards: ConstructorCard[] }) {
  const [year, setYear] = useState('2023');
  const [metric, setMetric] = useState<'points' | 'wins' | 'podium'>('points');

  const data = useMemo(() => {
    const arr = (byYear[year] || []).map((c) => ({ ...c }));
    return arr.sort((a, b) => (b as any)[metric] - (a as any)[metric]);
  }, [byYear, year, metric]);

  const trend = useMemo(() => {
    const teams = ['Red Bull', 'Ferrari', 'Mercedes', 'McLaren'];
    return ['2021', '2022', '2023'].map((y) => {
      const row: any = { year: y };
      teams.forEach((t) => { const r = (byYear[y] || []).find((c) => c.name === t); row[t] = r ? r.points : 0; });
      return row;
    });
  }, [byYear]);

  const titleDonut = titles.map((t) => ({ name: t.name, value: t.titles }));

  // pie data for each season + metric
  const pieFor = (yr: string, key: 'podium' | 'wins') =>
    (byYear[yr] || []).filter((c) => (c as any)[key] > 0).map((c) => ({ name: c.name, value: (c as any)[key] }));

  return (
    <div>
      <PageHero code="03" eyebrow="TEAM INTELLIGENCE" title={<>THE<br />CONSTRUCTORS</>}
        lead="Ten teams, one trophy. Detailed profiles for the entire grid, a three-season breakdown of points, podiums and wins, and the championship titles that define F1 history." />

      <div className="container body">
        {/* TEAM CARDS */}
        <div className="sec-head"><span className="eyebrow">01 · THE GRID</span><h2>Constructor dossiers.</h2><p className="sub">Every team on the 2024 grid — founding year, power unit, tyre supplier, race wins and championships.</p></div>
        <div className="team-grid">
          {cards.map((c) => (
            <article key={c.name} className="team glass" style={{ ['--tc' as any]: TEAM_COLOR[c.name] || 'var(--red)' }}>
              <div className="team-media">
                <SmartImage src={c.img} fallback={teamFallback(c.name)} alt={c.name} ratio="16/9" />
                <span className="team-bar" />
              </div>
              <div className="team-body">
                <h3 className="team-name">{c.name}</h3>
                <div className="team-stats">
                  <Cell l="Founded" v={c.founded} />
                  <Cell l="Engine" v={c.engine} />
                  <Cell l="Tyres" v={c.tyres} />
                  <Cell l="Wins" v={c.wins} hot />
                  <Cell l="Titles" v={c.championships} hot />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* STANDINGS */}
        <div className="head-flex mt">
          <div className="sec-head" style={{ marginBottom: 0 }}><span className="eyebrow">02 · SEASON STANDINGS</span><h2>Compare the field.</h2></div>
          <div className="ctrls">
            <div className="seg">{['2021', '2022', '2023'].map((y) => <button key={y} className={y === year ? 'on' : ''} onClick={() => setYear(y)}>{y}</button>)}</div>
            <div className="seg">{(['points', 'wins', 'podium'] as const).map((m) => <button key={m} className={m === metric ? 'on' : ''} onClick={() => setMetric(m)}>{m}</button>)}</div>
          </div>
        </div>
        <GlassPanel kicker={`${year} · BY ${metric.toUpperCase()}`} title="Constructor ranking" accent="var(--red)">
          <RankBar data={data} dataKey={metric} nameKey="name" height={400} highlight={(d) => TEAM_COLOR[d.name] || C.red} />
        </GlassPanel>

        {/* PIES: podium + wins for 3 seasons */}
        <div className="sec-head mt"><span className="eyebrow">03 · DISTRIBUTION</span><h2>Podiums &amp; wins, 2021—2023.</h2></div>
        <div className="grid-3">
          {['2023', '2022', '2021'].map((yr) => (
            <GlassPanel key={`pod-${yr}`} kicker={`${yr} SEASON`} title="Podium share" accent="var(--cyan)">
              <DonutChart data={pieFor(yr, 'podium')} height={280} unit=" podiums" />
            </GlassPanel>
          ))}
        </div>
        <div className="grid-3" style={{ marginTop: 22 }}>
          {['2023', '2022', '2021'].map((yr) => (
            <GlassPanel key={`win-${yr}`} kicker={`${yr} SEASON`} title="Race wins share" accent="var(--amber)">
              <DonutChart data={pieFor(yr, 'wins')} height={280} unit=" wins" />
            </GlassPanel>
          ))}
        </div>

        {/* TREND */}
        <div className="sec-head mt"><span className="eyebrow">04 · POWER SHIFT</span><h2>Three-season trajectory.</h2></div>
        <GlassPanel kicker="2021 → 2023" title="Points trajectory — top four teams" accent="var(--lime)">
          <TrendLine data={trend} nameKey="year" unit=" pts" lines={[
            { key: 'Red Bull', name: 'Red Bull', color: TEAM_COLOR['Red Bull'] },
            { key: 'Ferrari', name: 'Ferrari', color: TEAM_COLOR['Ferrari'] },
            { key: 'Mercedes', name: 'Mercedes', color: TEAM_COLOR['Mercedes'] },
            { key: 'McLaren', name: 'McLaren', color: TEAM_COLOR['McLaren'] },
          ]} height={360} />
          <p className="cap mono">Red Bull's near-vertical climb to 820 points in 2023 is the steepest dominance curve of the modern era. Notice McLaren bottoming out in 2022 before its rebuild.</p>
        </GlassPanel>

        {/* TITLES */}
        <div className="sec-head mt"><span className="eyebrow">05 · ALL-TIME</span><h2>Most successful constructors.</h2></div>
        <div className="grid-2">
          <GlassPanel kicker="CHAMPIONSHIP TITLES" title="Constructors' titles won (all-time)" accent="var(--violet)">
            <DonutChart data={titleDonut} height={360} unit=" titles" />
          </GlassPanel>
          <GlassPanel kicker="LEADERBOARD" title="Title count" accent="var(--red)" pad={false}>
            <div className="tbl-wrap">
              <table className="data-table">
                <thead><tr><th>#</th><th>Constructor</th><th>Titles</th></tr></thead>
                <tbody>
                  {titles.map((t, i) => (
                    <tr key={t.name}>
                      <td className="mono" style={{ color: 'var(--red)', fontWeight: 700 }}>{String(i + 1).padStart(2, '0')}</td>
                      <td style={{ color: 'var(--text-0)', fontWeight: 600 }}>{t.name}</td>
                      <td className="mono">{t.titles}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassPanel>
        </div>
      </div>

      <style jsx>{`
        .body { padding: 44px 28px 0; }
        .team-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 20px; }
        .team { overflow: hidden; transition: transform 0.16s ease, box-shadow 0.16s ease; }
        .team:hover { transform: translateY(-4px); box-shadow: 0 24px 50px -20px rgba(0,0,0,0.7), 0 0 0 1px var(--tc); }
        .team-media { position: relative; }
        .team-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 4px; background: var(--tc); }
        .team-body { padding: 18px; }
        .team-name { font-size: 1.2rem; margin-bottom: 14px; }
        .team-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px 8px; }
        .head-flex { display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 16px; margin-bottom: 22px; }
        .head-flex.mt { margin-top: 64px; }
        .sec-head.mt { margin-top: 64px; }
        .ctrls { display: flex; gap: 12px; flex-wrap: wrap; }
        .cap { font-size: 0.72rem; color: var(--text-2); margin-top: 14px; line-height: 1.5; }
        .tbl-wrap { overflow-x: auto; }
      `}</style>
    </div>
  );
}

function Cell({ l, v, hot }: { l: string; v: string; hot?: boolean }) {
  return (
    <div className="cell">
      <span className="cl mono">{l}</span>
      <span className="cv" style={{ color: hot ? 'var(--tc)' : 'var(--text-0)' }}>{v}</span>
      <style jsx>{`
        .cell { display: flex; flex-direction: column; gap: 2px; }
        .cl { font-size: 0.6rem; color: var(--text-3); letter-spacing: 0.08em; text-transform: uppercase; }
        .cv { font-family: var(--font-display); font-weight: 700; font-size: 1.05rem; }
      `}</style>
    </div>
  );
}
