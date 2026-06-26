'use client';

import { useState } from 'react';
import { PageHero, GlassPanel, Stat, NoteCard } from '@/components/ui';
import { GroupedBar, RankBar, FeatureRadar, C } from '@/components/charts';
import type { DriverPred, ConPred, OrigComp } from '@/lib/data';

const FLABEL: Record<string, string> = {
  driverRating: 'Driver Skill', carRating: 'Car Pace', constructorStrategy: 'Strategy',
  '2021_points': "'21 Pts", '2022_points': "'22 Pts", '2023_points': "'23 Pts",
};

export default function PredictionsClient({
  drivers, constructors, metrics, coefs, comparison, origComparison,
}: {
  drivers: DriverPred[]; constructors: ConPred[];
  metrics: { r2: number; mae: number; rmse: number };
  coefs: Record<string, number>; comparison: Record<string, number>; origComparison: OrigComp[];
}) {
  const [view, setView] = useState<'drivers' | 'constructors'>('drivers');

  const driverChart = drivers.filter((d) => d.actual2024 > 0 || d.predicted > 0).slice(0, 14)
    .map((d) => ({ name: d.driver.split(' ').pop(), Predicted: d.predicted, Actual: d.actual2024 }));
  const conChart = constructors.map((c) => ({ name: c.name, Predicted: c.pred }));
  const radar = Object.entries(coefs).map(([k, v]) => ({ feature: FLABEL[k] || k, weight: Math.abs(v) }));
  const ranked = Object.entries(comparison).map(([model, r2]) => ({ model, r2 })).sort((a, b) => b.r2 - a.r2);

  return (
    <div>
      <PageHero code="01" eyebrow="MACHINE LEARNING"
        title={<>CHAMPIONSHIP<br />FORECAST</>}
        lead="A ridge regression model trained on driver skill, car pace, strategy and three seasons of points. It is evaluated with leave-one-out cross validation, so the reported accuracy reflects performance on unseen data." />

      <div className="container body">
        {/* SCORECARD */}
        <div className="sec-head"><span className="eyebrow">01 · MODEL SCORECARD</span><h2>Honest, cross-validated.</h2></div>
        <div className="stat-row">
          <Stat value={metrics.r2.toFixed(3)} label="R² Score" sub="VARIANCE EXPLAINED" accent="var(--red)" />
          <Stat value={`±${Math.round(metrics.mae)}`} label="Mean Abs Error" sub="POINTS / DRIVER" accent="var(--cyan)" />
          <Stat value={Math.round(metrics.rmse).toString()} label="RMSE" sub="ROOT MEAN SQ ERR" accent="var(--amber)" />
          <Stat value="20" label="LOOCV Folds" sub="LEAVE-ONE-OUT" accent="var(--lime)" />
        </div>
        <div style={{ marginTop: 18 }}>
          <NoteCard kind="info">
            The original build reported R² of about 0.96, but that figure was measured on the same data the model trained on.
            Evaluated honestly with leave-one-out cross-validation, switching from Lasso to a tuned Ridge model
            and clipping impossible negative point totals lifts <strong style={{ color: 'var(--text-0)' }}>real out-of-sample accuracy to R² = {metrics.r2.toFixed(2)}</strong>, the best of every model tested.
          </NoteCard>
        </div>

        {/* CHART TOGGLE */}
        <div className="head-flex">
          <div className="sec-head" style={{ marginBottom: 0 }}><span className="eyebrow">02 · PREDICTED VS ACTUAL</span><h2>2024 reality check.</h2></div>
          <div className="seg">
            <button className={view === 'drivers' ? 'on' : ''} onClick={() => setView('drivers')}>Drivers</button>
            <button className={view === 'constructors' ? 'on' : ''} onClick={() => setView('constructors')}>Constructors</button>
          </div>
        </div>
        <GlassPanel kicker={view === 'drivers' ? 'DRIVERS' : 'CONSTRUCTORS'}
          title={view === 'drivers' ? 'Points: model vs reality' : 'Predicted 2024 constructor points'} accent="var(--red)">
          {view === 'drivers'
            ? <GroupedBar data={driverChart} nameKey="name" unit=" pts"
                bars={[{ key: 'Predicted', name: 'Predicted', color: C.red }, { key: 'Actual', name: 'Actual', color: C.ice }]} />
            : <RankBar data={conChart} dataKey="Predicted" nameKey="name" unit=" pts" color={C.ice} />}
        </GlassPanel>

        {/* DRIVER TABLE */}
        <div className="sec-head mt"><span className="eyebrow">03 · FULL PREDICTION TABLE</span><h2>Every driver, 2021 → 2024.</h2></div>
        <GlassPanel pad={false}>
          <div className="tbl-wrap">
            <table className="data-table">
              <thead><tr><th>Driver</th><th>'21</th><th>'22</th><th>'23</th><th>Pred '24</th><th>Actual '24</th><th>Δ</th></tr></thead>
              <tbody>
                {drivers.map((d) => {
                  const delta = d.predicted - d.actual2024;
                  const cls = Math.abs(delta) <= 25 ? 'good' : Math.abs(delta) <= 60 ? 'ok' : 'bad';
                  return (
                    <tr key={d.ref}>
                      <td style={{ fontWeight: 600, color: 'var(--text-0)' }}>{d.driver}</td>
                      <td className="mono">{d.p2021}</td><td className="mono">{d.p2022}</td><td className="mono">{d.p2023}</td>
                      <td className="mono" style={{ color: 'var(--red)', fontWeight: 700 }}>{d.predicted}</td>
                      <td className="mono">{d.actual2024}</td>
                      <td><span className={`delta ${cls}`}>{delta > 0 ? '+' : ''}{delta}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </GlassPanel>

        {/* CONSTRUCTOR TABLE */}
        <div style={{ marginTop: 24 }}>
          <GlassPanel kicker="CONSTRUCTORS" title="Predicted 2024 constructor points" accent="var(--cyan)" pad={false}>
            <div className="tbl-wrap">
              <table className="data-table">
                <thead><tr><th>Constructor</th><th>'21</th><th>'22</th><th>'23</th><th>Predicted '24</th></tr></thead>
                <tbody>
                  {constructors.map((c) => (
                    <tr key={c.name}>
                      <td style={{ fontWeight: 600, color: 'var(--text-0)' }}>{c.name}</td>
                      <td className="mono">{c.p2021}</td><td className="mono">{c.p2022}</td><td className="mono">{c.p2023}</td>
                      <td className="mono" style={{ color: 'var(--cyan)', fontWeight: 700 }}>{c.pred}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassPanel>
        </div>

        {/* FEATURE + COMPARISON */}
        <div className="sec-head mt"><span className="eyebrow">04 · UNDER THE HOOD</span><h2>What drives the model.</h2></div>
        <div className="grid-2">
          <GlassPanel kicker="FEATURE WEIGHTS" title="What moves the prediction" accent="var(--lime)">
            <FeatureRadar data={radar} />
            <p className="note-sm">Car pace dominates. A fast car turns a good driver into a points machine. Values are standardised ridge coefficients (absolute value).</p>
          </GlassPanel>
          <GlassPanel kicker="WHY RIDGE" title="Model bake-off — honest LOOCV" accent="var(--amber)">
            <div className="bake">
              {ranked.map((m, i) => (
                <div key={m.model} className="bake-row">
                  <span className="bake-rank mono">{i === 0 ? '★' : `0${i + 1}`}</span>
                  <span className="bake-name">{m.model}</span>
                  <div className="bake-track"><div style={{ width: `${Math.max(0, m.r2) * 100}%`, background: i === 0 ? 'var(--red)' : 'var(--text-2)' }} /></div>
                  <span className="bake-val mono">{m.r2.toFixed(3)}</span>
                </div>
              ))}
            </div>
            <p className="note-sm">Ridge wins because L2 regularisation tames the noisy, correlated points columns without zeroing useful signal the way Lasso does on a 20-row dataset.</p>
          </GlassPanel>
        </div>

        {/* ORIGINAL COMPARISON — preserved for transparency */}
        <div style={{ marginTop: 24 }}>
          <GlassPanel kicker="ORIGINAL REGRESSION COMPARISON" title="In-sample R² (from the original app)" accent="var(--violet)" pad={false}>
            <div className="tbl-wrap">
              <table className="data-table">
                <thead><tr><th>Model</th><th>R² Value (in-sample)</th></tr></thead>
                <tbody>
                  {origComparison.map((m) => (
                    <tr key={m.model}><td style={{ color: 'var(--text-0)' }}>{m.model}</td><td className="mono">{m.r2}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ padding: 16 }}>
              <p className="note-sm" style={{ margin: 0 }}>Preserved from the original <code>regression_comparison.csv</code>. These are in-sample fits — useful context, but the LOOCV figures above are the honest measure of real-world accuracy.</p>
            </div>
          </GlassPanel>
        </div>

        <div style={{ marginTop: 28 }}>
          <NoteCard kind="warn">
            Predicting sport is inherently uncertain. These forecasts use historical form and ratings only — they don't model crashes, penalties, upgrades or weather. The original 2024 driver prediction was wrong; Verstappen won the championship. For learning and exploration, not betting.
          </NoteCard>
        </div>
      </div>

      <style jsx>{`
        .body { padding: 44px 28px 0; }
        .stat-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 16px; }
        .head-flex { display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 16px; margin-top: 60px; margin-bottom: 22px; }
        .sec-head.mt { margin-top: 60px; }
        .tbl-wrap { overflow-x: auto; }
        .data-table { min-width: 620px; }
        .delta { font-family: var(--font-mono); font-weight: 700; font-size: 0.8rem; padding: 2px 8px; border-radius: 4px; display: inline-block; }
        .delta.good { background: rgba(110,255,59,0.15); color: var(--lime); border: 1px solid rgba(110,255,59,0.35); }
        .delta.ok { background: rgba(255,184,0,0.15); color: var(--amber); border: 1px solid rgba(255,184,0,0.35); }
        .delta.bad { background: rgba(255,24,1,0.16); color: var(--red); border: 1px solid rgba(255,24,1,0.4); }
        .note-sm { font-size: 0.84rem; color: var(--text-2); line-height: 1.55; margin-top: 14px; }
        .note-sm code { font-family: var(--font-mono); color: var(--cyan); }
        .bake { display: flex; flex-direction: column; gap: 13px; }
        .bake-row { display: grid; grid-template-columns: 28px 1fr 2fr auto; align-items: center; gap: 10px; }
        .bake-rank { font-weight: 700; color: var(--red); }
        .bake-name { font-size: 0.82rem; color: var(--text-1); }
        .bake-track { height: 14px; background: rgba(255,255,255,0.06); border-radius: 4px; overflow: hidden; }
        .bake-track div { height: 100%; border-radius: 4px; }
        .bake-val { font-size: 0.8rem; font-weight: 700; color: var(--text-0); }
      `}</style>
    </div>
  );
}
