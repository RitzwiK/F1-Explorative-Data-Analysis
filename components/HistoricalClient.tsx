'use client';

import { PageHero, GlassPanel, Stat } from '@/components/ui';
import { RankBarH, C } from '@/components/charts';
import type { AgeRow, NoWinRow, UnluckyRow } from '@/lib/data';

export default function HistoricalClient({
  youngest, oldest, noWin, unlucky,
}: { youngest: AgeRow[]; oldest: AgeRow[]; noWin: NoWinRow[]; unlucky: UnluckyRow[] }) {
  const unluckyData = unlucky.map((u) => ({ name: u.driver, pct: u.pct })).sort((a, b) => b.pct - a.pct);

  return (
    <div>
      <PageHero code="06" eyebrow="THE RECORD BOOKS" title={<>HISTORICAL<br />RECORDS</>}
        lead="Formula 1's extremes across 75 years — the prodigies who won impossibly young, the veterans who refused to quit, the nearly-men of the grid, and the drivers most often betrayed by their machinery." />

      <div className="container body">
        {/* AGE EXTREMES */}
        <div className="sec-head"><span className="eyebrow">01 · AGE EXTREMES</span><h2>Youngest &amp; oldest winners.</h2></div>
        <div className="stat-row">
          <Stat value="18y" label="Youngest winner" sub="VERSTAPPEN · 2016 SPAIN" accent="var(--lime)" />
          <Stat value="53y" label="Oldest winner" sub="FAGIOLI · 1951 FRANCE" accent="var(--amber)" />
          <Stat value="35yr" label="Age span" sub="ACROSS THE RECORD" accent="var(--cyan)" />
        </div>
        <div className="grid-2" style={{ marginTop: 22 }}>
          <GlassPanel kicker="PRODIGIES" title="Youngest drivers to win a race" accent="var(--lime)" pad={false}>
            <AgeTable rows={youngest} accent="var(--lime)" />
          </GlassPanel>
          <GlassPanel kicker="VETERANS" title="Oldest drivers to win a race" accent="var(--amber)" pad={false}>
            <AgeTable rows={oldest} accent="var(--amber)" />
          </GlassPanel>
        </div>

        {/* MOST WITHOUT WIN */}
        <div className="sec-head mt"><span className="eyebrow">02 · THE NEARLY-MEN</span><h2>Most races without a win.</h2></div>
        <div className="grid-2">
          <GlassPanel kicker="STARTS WITHOUT VICTORY" title="Most race entries, zero wins" accent="var(--red)" pad={false}>
            <div className="tbl-wrap">
              <table className="data-table">
                <thead><tr><th>#</th><th>Driver</th><th>Entries</th></tr></thead>
                <tbody>
                  {noWin.map((r, i) => (
                    <tr key={r.driver}>
                      <td className="mono" style={{ color: 'var(--red)', fontWeight: 700 }}>{String(i + 1).padStart(2, '0')}</td>
                      <td style={{ color: 'var(--text-0)', fontWeight: 600 }}>{r.driver}</td>
                      <td className="mono">{r.entries}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassPanel>
          <GlassPanel kicker="DISTRIBUTION" title="Entries without a win" accent="var(--violet)">
            <RankBarH data={noWin.map((r) => ({ name: r.driver, entries: r.entries }))} dataKey="entries" nameKey="name" color={C.violet} />
            <p className="cap mono">Andrea de Cesaris leads an unwanted record — 214 starts, never a win. Several names here (Hülkenberg, Magnussen, Stroll) are still racing.</p>
          </GlassPanel>
        </div>

        {/* UNLUCKY */}
        <div className="sec-head mt"><span className="eyebrow">03 · RELIABILITY</span><h2>The unlucky drivers.</h2></div>
        <GlassPanel kicker="MECHANICAL FAILURE RATE" title="Share of races ended by car failure" accent="var(--cyan)">
          <RankBarH data={unluckyData} dataKey="pct" nameKey="name" unit="%" color={C.ice} height={620} />
          <p className="cap mono">Percentage of race entries that ended in a mechanical DNF. Alonso tops the list at 15.8% — a reminder that raw pace means nothing if the car doesn't make the flag.</p>
        </GlassPanel>
      </div>

      <style jsx>{`
        .body { padding: 44px 28px 0; }
        .stat-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; }
        .sec-head.mt { margin-top: 64px; }
        .tbl-wrap { overflow-x: auto; }
        .cap { font-size: 0.72rem; color: var(--text-2); margin-top: 14px; line-height: 1.5; }
      `}</style>
    </div>
  );
}

function AgeTable({ rows, accent }: { rows: AgeRow[]; accent: string }) {
  return (
    <div className="tbl-wrap">
      <table className="data-table">
        <thead><tr><th>Driver</th><th>Age</th><th>Race</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.driver + r.race}>
              <td style={{ color: 'var(--text-0)', fontWeight: 600 }}>{r.driver}</td>
              <td className="mono" style={{ color: accent }}>{r.age}</td>
              <td style={{ fontSize: '0.84rem' }}>{r.race}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <style jsx>{`.tbl-wrap { overflow-x: auto; }`}</style>
    </div>
  );
}
