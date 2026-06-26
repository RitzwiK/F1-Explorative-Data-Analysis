'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Reveal from '@/components/Reveal';
import Counter from '@/components/Counter';
import { TEAM_COLORS_2026, type Standing2026, type RaceEvent } from '@/lib/standings2026';
import {
  AreaChart, Area, LineChart, Line, XAxis, YAxis, ResponsiveContainer,
  Tooltip, CartesianGrid, ReferenceLine,
} from 'recharts';

const HeroScene = dynamic(() => import('@/components/HeroScene'), { ssr: false });

interface LapBucket { t: number; n: number }
interface PacePoint { lap: number; pace: number }
interface Corpus { lapSamples: number; pitStops: number; races: number; results: number; qualifying: number }

// Floating telemetry HUD labels positioned around the globe (decorative chrome,
// styled like the concept — these are illustrative readouts, not live data).
const HUD = [
  // positioned ON the globe's edge ring, spread around the visible right-hand arc.
  { id: 'tyre', label: 'TYRE WEAR', value: 'MEDIUM', top: '4%', right: '17%', dot: true },         // top-right edge
  { id: 'track', label: 'TRACK TEMP', value: '31.2°C', top: '20%', right: '3%', icon: 'temp' },    // right edge
  { id: 'aero', label: 'AERO EFFICIENCY', value: '92.5%', top: '67%', right: '3%', dot: true },     // lower-right edge
  { id: 'fuel', label: 'FUEL LOAD', value: '68.4 KG', top: '59%', right: '46%', icon: 'fuel' },     // bottom edge
  { id: 'weather', label: 'WEATHER', value: '23°C · DRY', top: '15%', right: '44%', icon: 'cloud' }, // bottom-left edge
];

export default function HomeClient({
  metrics, drivers2026, constructors2026, round, next,
  lapDist, pace, fastestLap, medianLap, corpus, nextRace,
}: {
  metrics: { r2: number; mae: number; rmse: number };
  drivers2026: Standing2026[]; constructors2026: Standing2026[];
  round: number; next: string;
  lapDist: LapBucket[]; pace: PacePoint[]; fastestLap: number; medianLap: number; corpus: Corpus;
  nextRace: RaceEvent;
}) {
  return (
    <div className="home">
      {/* ============ HERO ============ */}
      <section className="hero">
        <div className="hero-scene"><HeroScene /></div>

        {/* floating HUD labels around the globe */}
        <div className="hud-layer" aria-hidden>
          {HUD.map((hud) => (
            <div key={hud.id} className="hud" style={{ top: hud.top, right: hud.right }}>
              <span className="hud-ico">
                {hud.dot ? <span className="hud-dot" /> : <HudIcon kind={hud.icon!} />}
              </span>
              <span className="hud-text">
                <span className="hud-label mono">{hud.label}</span>
                <span className="hud-value mono">{hud.value}</span>
              </span>
            </div>
          ))}
        </div>

        <div className="hero-veil" />

        <div className="container hero-inner">
          <div className="hero-badge fade-in">
            <span className="dot" /> <span className="mono">EXPLORATORY DATA ANALYSIS · FORMULA 1 · 2018—2024</span>
          </div>

          <h1 className="wordmark fade-up" style={{ animationDelay: '0.06s' }}>SLIPSTREAM</h1>

          <p className="hero-lead fade-up" style={{ animationDelay: '0.2s' }}>
            An exploratory data analysis study of Formula 1 using historical telemetry, lap,
            pit-stop, constructor, driver and race datasets spanning six seasons. Every chart and
            statistic is computed directly from the source data.
          </p>

          <div className="hero-cta fade-up" style={{ animationDelay: '0.32s' }}>
            <Link href="/predictions" className="btn primary">View the analysis <span className="arr">→</span></Link>
            <Link href="/references" className="btn ghost">Data &amp; methodology <span className="arr">→</span></Link>
          </div>

          <div className="hero-metrics fade-up" style={{ animationDelay: '0.46s' }}>
            <div className="hm"><div className="hm-v"><Counter value={metrics.r2} decimals={2} /></div><div className="hm-l">Model R²</div><div className="hm-s mono">cross-validated</div></div>
            <div className="hm"><div className="hm-v"><Counter value={6} /></div><div className="hm-l">Seasons</div><div className="hm-s mono">2018 — 2024</div></div>
            <div className="hm"><div className="hm-v"><Counter value={11} /></div><div className="hm-l">Modules</div><div className="hm-s mono">analysis suite</div></div>
            <div className="hm"><div className="hm-v"><Counter value={24} /></div><div className="hm-l">Circuits</div><div className="hm-s mono">mapped</div></div>
          </div>

          <div className="next-race fade-up" style={{ animationDelay: '0.6s' }}>
            <NextRace race={nextRace} />
          </div>
        </div>
      </section>

      {/* ===== ANALYTICS ROW + STAT STRIP (own section, below hero) ===== */}
      <section className="container analytics-sec">
        <div className="analytics-row">
          <Reveal delay={0.04}><StandingsCard kind="driver" rows={drivers2026} /></Reveal>
          <Reveal delay={0.1}><StandingsCard kind="constructor" rows={constructors2026} /></Reveal>
          <Reveal delay={0.16}><LapDistCard data={lapDist} fastest={fastestLap} median={medianLap} /></Reveal>
          <Reveal delay={0.22}><PaceCard data={pace} /></Reveal>
        </div>
        <Reveal delay={0.05}>
          <div className="stat-strip">
            <StatCell icon="data" value={corpus.lapSamples} label="Lap Samples" fmt="compact" />
            <StatCell icon="laps" value={corpus.results} label="Race Results" />
            <StatCell icon="pit" value={corpus.pitStops} label="Pit Stops" />
            <StatCell icon="quali" value={corpus.qualifying} label="Qualifying Rows" />
            <StatCell icon="model" value={metrics.r2} label="Model R²" decimals={2} />
          </div>
        </Reveal>
      </section>

      {/* ============ INTERACTIVE CONSOLE ============ */}
      <Console />

      {/* ============ MODULES ============ */}
      <section className="container modules-sec">
        <Reveal as="div" className="sec-head">
          <span className="eyebrow">The suite</span>
          <h2>Eleven modules, one identity.</h2>
          <p className="sub">Every analysis from the original study, rebuilt as a cohesive system.</p>
        </Reveal>
        <div className="mod-grid">
          {MODULES.map((m, i) => (
            <Reveal key={m.href} delay={(i % 4) * 0.06}>
              <Link href={m.href} className="mod card">
                <div className="mod-inner">
                  <div className="mod-head">
                    <span className="mod-idx mono">{m.idx}</span>
                    <span className="mod-arrow">↗</span>
                  </div>
                  <div className="mod-glyph" aria-hidden>{m.glyph}</div>
                  <h3 className="mod-title">{m.title}</h3>
                  <p className="mod-desc">{m.desc}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ CLOSING ============ */}
      <section className="container closing-sec">
        <Reveal>
          <div className="closing card">
            <span className="eyebrow">Methodology</span>
            <h2 className="closing-h">Every figure is computed,<br />not assumed.</h2>
            <p className="closing-p">
              The prediction model is evaluated with leave-one-out cross validation, the honest
              measure of out-of-sample accuracy. The methodology, datasets and source references
              are documented in full.
            </p>
            <div className="closing-cta">
              <Link href="/predictions" className="btn primary">Read the methodology</Link>
              <Link href="/references" className="btn ghost">References →</Link>
            </div>
          </div>
        </Reveal>
      </section>

      <style jsx>{HOME_CSS}</style>
    </div>
  );
}

/* ---------------- HUD icons ---------------- */
function HudIcon({ kind }: { kind: string }) {
  const common = { width: 13, height: 13, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 } as const;
  if (kind === 'cloud') return <svg {...common} viewBox="0 0 24 24"><path d="M6 16a4 4 0 010-8 5 5 0 019.6-1.5A3.5 3.5 0 0118 16H6z" /></svg>;
  if (kind === 'fuel') return <svg {...common} viewBox="0 0 24 24"><rect x="4" y="3" width="9" height="18" rx="1" /><path d="M13 8h3l2 2v7a2 2 0 01-4 0" /></svg>;
  if (kind === 'temp') return <svg {...common} viewBox="0 0 24 24"><path d="M12 3v11a3 3 0 11-2 0V3a1 1 0 012 0z" /></svg>;
  return <span className="hud-dot" />;
}

/* ---------------- Next race widget ---------------- */
function NextRace({ race }: { race: RaceEvent }) {
  const [countdown, setCountdown] = useState<string>('');

  useEffect(() => {
    const target = new Date(`${race.start}T13:00:00Z`).getTime();
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) { setCountdown('Lights out'); return; }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      setCountdown(`${d}d ${h}h ${m}m`);
    };
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, [race.start]);

  return (
    <Link href="/season" className="nr">
      <div className="nr-top">
        <span className="nr-eyebrow mono"><span className="nr-pulse" /> NEXT RACE · ROUND {race.round}</span>
        <span className="nr-flag" aria-hidden>{race.flag}</span>
      </div>
      <div className="nr-name">{race.name}</div>
      <div className="nr-circuit mono">{race.circuit} · {race.country}</div>
      <div className="nr-foot">
        <span className="nr-dates mono">{race.dates}</span>
        <span className="nr-count mono">{countdown ? `${countdown} to go` : ''}</span>
      </div>
    </Link>
  );
}

/* ---------------- Standings cards ---------------- */
function StandingsCard({ kind, rows }: { kind: 'driver' | 'constructor'; rows: Standing2026[] }) {
  const shown = rows.slice(0, 5);
  return (
    <div className="acard card">
      <div className="ac-head">
        <span className="ac-title mono"><span className="ac-play">▸</span> 2026 {kind === 'driver' ? 'DRIVER' : 'CONSTRUCTOR'} STANDINGS</span>
      </div>
      <div className="ac-body">
        <div className="ac-cols mono">
          <span>POS</span>
          <span>{kind === 'driver' ? 'DRIVER' : 'TEAM'}</span>
          <span className="ac-team-h">{kind === 'driver' ? 'TEAM' : ''}</span>
          <span className="ac-pts-h">PTS</span>
        </div>
        {shown.map((r) => {
          const col = TEAM_COLORS_2026[r.team] || 'var(--red)';
          return (
            <div key={r.pos} className="ac-row">
              <span className="ac-pos mono">{r.pos}</span>
              <span className="ac-name">{kind === 'driver' ? abbrevName(r.name) : r.team}</span>
              <span className="ac-team">
                {kind === 'driver' && <span className="ac-chip" style={{ background: col }} />}
                {kind === 'driver' ? '' : ''}
              </span>
              <span className="ac-pts mono">{r.points}</span>
            </div>
          );
        })}
      </div>
      <Link href={kind === 'driver' ? '/predictions' : '/constructors'} className="ac-foot">
        <span>Full {kind === 'driver' ? 'Driver' : 'Constructor'} Standings</span>
        <span className="ac-foot-arr">→</span>
      </Link>
    </div>
  );
}

function LapDistCard({ data, fastest, median }: { data: LapBucket[]; fastest: number; median: number }) {
  const delta = (median - fastest).toFixed(3);
  return (
    <div className="acard card">
      <div className="ac-head">
        <span className="ac-title mono"><span className="ac-play">▸</span> LAP TIME DISTRIBUTION</span>
      </div>
      <div className="ac-chart">
        <ResponsiveContainer width="100%" height={168}>
          <AreaChart data={data} margin={{ top: 8, right: 6, bottom: 0, left: -8 }}>
            <defs>
              <linearGradient id="lapFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF2D2D" stopOpacity={0.55} />
                <stop offset="100%" stopColor="#FF2D2D" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="t" tick={{ fill: '#5b6070', fontSize: 9, fontFamily: 'var(--font-mono)' }} tickLine={false} axisLine={false} interval={6} tickFormatter={(v) => `${v}s`} />
            <YAxis tick={{ fill: '#5b6070', fontSize: 9, fontFamily: 'var(--font-mono)' }} tickLine={false} axisLine={false} width={26} />
            <Tooltip content={<ChartTip unit=" laps" xlabel="s" />} cursor={{ stroke: 'rgba(255,255,255,0.1)' }} />
            <Area type="monotone" dataKey="n" stroke="#FF4040" strokeWidth={2} fill="url(#lapFill)" animationDuration={1200} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="ac-foot static">
        <span className="mono dim">Median − fastest</span>
        <span className="mono ac-delta">+{delta}s</span>
      </div>
    </div>
  );
}

function PaceCard({ data }: { data: PacePoint[] }) {
  return (
    <div className="acard card">
      <div className="ac-head">
        <span className="ac-title mono"><span className="ac-play">▸</span> RACE PACE PROGRESSION</span>
      </div>
      <div className="ac-chart">
        <ResponsiveContainer width="100%" height={168}>
          <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -8 }}>
            <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="lap" tick={{ fill: '#5b6070', fontSize: 9, fontFamily: 'var(--font-mono)' }} tickLine={false} axisLine={false} interval={9} />
            <YAxis domain={[80, 100]} tick={{ fill: '#5b6070', fontSize: 9, fontFamily: 'var(--font-mono)' }} tickLine={false} axisLine={false} width={28} tickFormatter={(v) => `${v}%`} />
            <Tooltip content={<ChartTip unit="% pace" xlabel="lap " xprefix />} cursor={{ stroke: 'rgba(255,255,255,0.1)' }} />
            <Line type="monotone" dataKey="pace" stroke="#FF2D2D" strokeWidth={2} dot={false} animationDuration={1400} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="ac-foot static">
        <span className="mono dim">Lap pace vs session best</span>
        <span className="mono ac-legend"><span className="lg-dot" /> green-flag laps</span>
      </div>
    </div>
  );
}

function ChartTip({ active, payload, label, unit, xlabel, xprefix }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'rgba(12,13,16,0.95)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 10, padding: '8px 11px', fontSize: 11, fontFamily: 'var(--font-mono)' }}>
      <div style={{ color: '#777b87', marginBottom: 3 }}>{xprefix ? `${xlabel}${label}` : `${label}${xlabel || ''}`}</div>
      <div style={{ color: '#f4f5f7', fontWeight: 600 }}>{payload[0].value}{unit}</div>
    </div>
  );
}

/* ---------------- bottom stat strip ---------------- */
function StatCell({ icon, value, label, fmt, decimals = 0 }: { icon: string; value: number; label: string; fmt?: string; decimals?: number }) {
  return (
    <div className="sc-cell">
      <span className="sc-ico"><StatIcon kind={icon} /></span>
      <span className="sc-meta">
        <span className="sc-val">
          {fmt === 'compact'
            ? <CompactCounter value={value} />
            : <Counter value={value} decimals={decimals} />}
        </span>
        <span className="sc-lab mono">{label}</span>
      </span>
    </div>
  );
}
function CompactCounter({ value }: { value: number }) {
  // show e.g. 551,742 -> "551K+"
  const k = Math.floor(value / 1000);
  return <span><Counter value={k} />K+</span>;
}
function StatIcon({ kind }: { kind: string }) {
  const c = { width: 18, height: 18, fill: 'none', stroke: 'currentColor', strokeWidth: 1.4 } as const;
  switch (kind) {
    case 'data': return <svg {...c} viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" /></svg>;
    case 'laps': return <svg {...c} viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></svg>;
    case 'pit': return <svg {...c} viewBox="0 0 24 24"><path d="M4 20V8l8-4 8 4v12" /><path d="M9 20v-6h6v6" /></svg>;
    case 'quali': return <svg {...c} viewBox="0 0 24 24"><path d="M4 18L9 8l4 5 3-4 4 9z" /></svg>;
    default: return <svg {...c} viewBox="0 0 24 24"><path d="M4 14l4-4 4 3 5-6 3 3" /><circle cx="20" cy="10" r="1.5" /></svg>;
  }
}

/* ---------------- interactive console ---------------- */
function Console() {
  return (
    <section className="container console-sec">
      <Reveal as="div" className="sec-head">
        <span className="eyebrow">What the study covers</span>
        <h2>Pick a query.</h2>
        <p className="sub">Each module computes its results from the historical dataset. Select one to preview the output.</p>
      </Reveal>
      <Reveal delay={0.08}><ConsoleInner /></Reveal>
    </section>
  );
}

/* ---------------- interactive console ---------------- */
const WORKFLOWS = [
  { id: 'predict', label: 'Championship prediction model', href: '/predictions', cmd: 'model.predict(season=2024)', tag: 'REGRESSION', out: ['ridge regressor · 6 engineered features', 'leave-one-out CV · R2 = 0.831 · MAE 36.8', 'ranks 20 drivers and 10 constructors'] },
  { id: 'pit', label: 'Pit-stop and lap-time study', href: '/analysis', cmd: 'analyze.pitstops(2018, 2022)', tag: 'AGGREGATION', out: ['entry-to-exit pit duration per driver', 'green-flag race lap pace per season', 'DHL fastest pit stop award history'] },
  { id: 'season', label: 'Season progression analysis', href: '/season', cmd: 'trace.points(year=2023)', tag: 'TIME SERIES', out: ['cumulative points across 22 rounds', 'driver and constructor trajectories', 'multi-season head-to-head comparison'] },
  { id: 'circuits', label: 'Circuit reference dataset', href: '/tracks', cmd: 'load.circuits(calendar=2024)', tag: 'GEOSPATIAL', out: ['24 venues with layout and length', 'lap records and race history', 'most successful driver and team'] },
];
function ConsoleInner() {
  const [active, setActive] = useState(0);
  const wf = WORKFLOWS[active];
  return (
    <div className="console card">
      <div className="con-rail">
        {WORKFLOWS.map((w, i) => (
          <button key={w.id} className={`rail-item ${i === active ? 'on' : ''}`}
            onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
            <span className="ri-idx mono">0{i + 1}</span>
            <span className="ri-label">{w.label}</span>
            <span className="ri-tag mono">{w.tag}</span>
          </button>
        ))}
      </div>
      <div className="con-screen">
        <div className="screen-bar">
          <span className="sb-dots"><i /><i /><i /></span>
          <span className="sb-title mono">slipstream · {wf.id}</span>
        </div>
        <div className="screen-body" key={wf.id}>
          <div className="cmd-line"><span className="prompt mono">›</span><span className="cmd mono">{wf.cmd}</span><span className="cursor" /></div>
          <div className="cmd-out">
            {wf.out.map((o, i) => (
              <div key={i} className="out-line mono" style={{ animationDelay: `${0.12 + i * 0.09}s` }}><span className="out-arrow">→</span> {o}</div>
            ))}
          </div>
          <Link href={wf.href} className="screen-go">Open module →</Link>
        </div>
      </div>
    </div>
  );
}

/* ---------------- helpers ---------------- */
function abbrevName(full: string) {
  const parts = full.split(' ');
  if (parts.length < 2) return full;
  return `${parts[0][0]}. ${parts.slice(1).join(' ')}`;
}

const MODULES = [
  { idx: '01', glyph: '◇', title: 'Predictions', href: '/predictions', desc: 'Ridge regression championship model, evaluated with cross validation.' },
  { idx: '02', glyph: '◷', title: 'Pit & Lap', href: '/analysis', desc: 'Pit-stop duration and lap pace by driver across the 2018 to 2022 seasons.' },
  { idx: '03', glyph: '◈', title: 'Constructors', href: '/constructors', desc: 'Team profiles with points, podium and win distributions and title history.' },
  { idx: '04', glyph: '◉', title: 'Drivers', href: '/drivers', desc: 'Reference grid covering wins, championships and debut races.' },
  { idx: '05', glyph: '◌', title: '2023 Season', href: '/season', desc: 'Round by round points progression and historic rivalries.' },
  { idx: '06', glyph: '◍', title: 'Records', href: '/historical', desc: 'Age extremes, races without a win and mechanical reliability.' },
  { idx: '07', glyph: '◎', title: 'Tableau', href: '/tableau', desc: 'Interactive constructor and driver dashboards embedded from Tableau.' },
  { idx: '08', glyph: '⬡', title: 'Circuits', href: '/tracks', desc: 'All 24 calendar venues with layouts, lap records and history.' },
];

const HOME_CSS = `
  .hero { position: relative; min-height: 92vh; display: flex; align-items: center; padding-bottom: 40px; overflow: hidden; }
  .hero-scene { position: absolute; inset: 0; z-index: 0; }
  .hero-veil { position: absolute; inset: 0; z-index: 1; pointer-events: none;
    background:
      radial-gradient(40% 50% at 66% 80%, rgba(255,45,45,0.13) 0%, transparent 62%),
      radial-gradient(45% 42% at 86% 92%, rgba(8,9,11,0.7) 0%, rgba(8,9,11,0.3) 42%, transparent 72%),
      radial-gradient(60% 55% at 80% 34%, transparent 0%, rgba(8,9,11,0.12) 60%, var(--bg-0) 97%),
      linear-gradient(180deg, rgba(8,9,11,0.5) 0%, transparent 24%, transparent 70%, rgba(8,9,11,0.55) 88%, var(--bg-0) 100%),
      linear-gradient(90deg, var(--bg-0) 1%, rgba(8,9,11,0.32) 27%, transparent 54%);
    mix-blend-mode: normal; }
  .hero-veil::after { content: ''; position: absolute; inset: 0;
    background: radial-gradient(120% 120% at 50% 50%, transparent 64%, rgba(0,0,0,0.42) 100%); }

  .hero-inner { position: relative; z-index: 3; padding-top: 130px; }
  .hero-badge { display: inline-flex; align-items: center; gap: 9px; padding: 8px 16px; border-radius: 100px;
    border: 1px solid var(--line-2); background: rgba(13,14,17,0.5); backdrop-filter: blur(10px);
    margin-bottom: 30px; font-size: 0.66rem; letter-spacing: 0.14em; color: var(--text-1); }
  .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--red); box-shadow: 0 0 10px var(--red-glow); animation: pulse 2.4s infinite; }
  @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.3; } }

  .wordmark { font-family: var(--font-mark); font-weight: 800;
    font-size: clamp(3.4rem, 12vw, 10.5rem); line-height: 0.84; letter-spacing: -0.04em;
    color: #fff; margin: 0 0 4px -0.02em;
    text-shadow: 0 8px 60px rgba(0,0,0,0.55), 0 2px 30px rgba(255,60,45,0.06);
    background: linear-gradient(176deg, #ffffff 28%, #c2c6d0 78%, #aeb2bd 100%);
    -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
  .hero-lead { max-width: 480px; margin-top: 20px; font-size: 1.04rem; line-height: 1.62; color: var(--text-1); }
  .hero-cta { display: flex; gap: 14px; margin-top: 32px; flex-wrap: wrap; }
  .arr { transition: transform 0.25s var(--ease); display: inline-block; }
  .btn:hover .arr { transform: translateX(3px); }

  .hero-metrics { display: grid; grid-template-columns: repeat(4, auto); gap: 38px; margin-top: 52px; width: fit-content; }
  .hm-v { font-family: var(--font-display); font-weight: 600; font-size: 2rem; line-height: 1; letter-spacing: -0.02em; color: var(--text-0); }
  .hm-l { font-size: 0.82rem; color: var(--text-1); font-weight: 500; margin-top: 8px; }
  .hm-s { font-size: 0.6rem; color: var(--text-3); letter-spacing: 0.06em; margin-top: 3px; }

  .next-race { margin-top: 40px; }
  .nr { display: block; width: 100%; max-width: 340px; padding: 18px 20px; border-radius: 16px;
    background: linear-gradient(180deg, rgba(21,22,28,0.66), rgba(13,14,17,0.78));
    border: 1px solid var(--line-2); backdrop-filter: blur(16px) saturate(130%);
    box-shadow: 0 20px 50px -28px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.05);
    transition: transform 0.4s var(--ease), border-color 0.4s var(--ease), box-shadow 0.4s var(--ease); }
  .nr:hover { transform: translateY(-3px); border-color: rgba(255,45,45,0.35);
    box-shadow: 0 28px 60px -30px rgba(0,0,0,0.95), inset 0 0 0 1px rgba(255,45,45,0.08); }
  .nr-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
  .nr-eyebrow { display: inline-flex; align-items: center; gap: 8px; font-size: 0.6rem; letter-spacing: 0.16em; color: var(--red); }
  .nr-pulse { width: 6px; height: 6px; border-radius: 50%; background: var(--red); box-shadow: 0 0 10px var(--red-glow); animation: pulse 2s infinite; }
  .nr-flag { font-size: 1.2rem; line-height: 1; }
  .nr-name { font-family: var(--font-display); font-weight: 600; font-size: 1.32rem; letter-spacing: -0.02em; color: var(--text-0); }
  .nr-circuit { font-size: 0.7rem; color: var(--text-2); letter-spacing: 0.04em; margin-top: 5px; }
  .nr-foot { display: flex; align-items: center; justify-content: space-between; margin-top: 16px; padding-top: 13px; border-top: 1px solid var(--line); }
  .nr-dates { font-size: 0.72rem; color: var(--text-1); letter-spacing: 0.08em; }
  .nr-count { font-size: 0.68rem; color: var(--red); letter-spacing: 0.04em; }

  /* HUD labels */
  .hud-layer { position: absolute; inset: 0; z-index: 2; pointer-events: none; }
  .hud { position: absolute; display: flex; align-items: center; gap: 10px;
    animation: hudFloat 1.4s cubic-bezier(0.22,1,0.36,1) both; }
  @keyframes hudFloat { from { opacity: 0; transform: translateY(10px) scale(0.96); filter: blur(4px); } to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); } }
  .hud-ico { width: 32px; height: 32px; border-radius: 9px; display: grid; place-items: center;
    background: linear-gradient(180deg, rgba(22,24,29,0.72), rgba(13,14,17,0.66));
    border: 1px solid rgba(255,255,255,0.1); backdrop-filter: blur(14px) saturate(140%);
    color: var(--text-1); box-shadow: 0 8px 24px -10px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.08); }
  .hud-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--red); box-shadow: 0 0 10px var(--red-glow); display: block; }
  .hud-label { font-size: 0.56rem; letter-spacing: 0.16em; color: var(--text-2); display: block; }
  .hud-value { font-size: 0.72rem; letter-spacing: 0.04em; color: var(--text-0); font-weight: 500; display: block; margin-top: 2px;
    text-shadow: 0 1px 8px rgba(0,0,0,0.6); }
  @media (max-width: 1100px) { .hud-layer { display: none; } }

  /* analytics row */
  .analytics-sec { margin-top: -40px; position: relative; z-index: 5; }
  .analytics-row { position: relative; z-index: 3; display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
  .acard { display: flex; flex-direction: column; overflow: hidden; min-height: 340px;
    background: linear-gradient(180deg, rgba(21,22,28,0.78), rgba(13,14,17,0.88)); backdrop-filter: blur(16px) saturate(130%);
    box-shadow: 0 24px 60px -32px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.05);
    transition: transform 0.4s var(--ease), border-color 0.4s var(--ease), box-shadow 0.4s var(--ease); }
  .acard:hover { transform: translateY(-4px); border-color: var(--line-3); box-shadow: 0 36px 70px -34px rgba(0,0,0,0.95), inset 0 1px 0 rgba(255,255,255,0.07); }
  .ac-head { padding: 16px 18px 12px; }
  .ac-title { font-size: 0.64rem; letter-spacing: 0.12em; color: var(--text-1); display: flex; align-items: center; gap: 7px; }
  .ac-play { color: var(--red); font-size: 0.6rem; }
  .ac-body { padding: 4px 18px 8px; flex: 1; }
  .ac-cols { display: grid; grid-template-columns: 28px 1fr 30px 38px; gap: 8px; font-size: 0.54rem; letter-spacing: 0.1em; color: var(--text-3); padding: 6px 0 10px; border-bottom: 1px solid var(--line); }
  .ac-pts-h { text-align: right; }
  .ac-team-h { text-align: center; }
  .ac-row { display: grid; grid-template-columns: 28px 1fr 30px 38px; gap: 8px; align-items: center; padding: 8px 0; border-bottom: 1px solid var(--line); }
  .ac-row:last-child { border-bottom: none; }
  .ac-pos { font-size: 0.82rem; color: var(--text-2); font-weight: 600; }
  .ac-name { font-size: 0.82rem; color: var(--text-0); font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .ac-team { display: flex; justify-content: center; }
  .ac-chip { width: 14px; height: 14px; border-radius: 4px; display: block; }
  .ac-pts { text-align: right; font-size: 0.86rem; font-weight: 700; color: var(--text-0); }
  .ac-chart { height: 176px; padding: 8px 10px 4px; }
  .ac-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px;
    margin: 12px 16px 16px; padding: 11px 15px; border: 1px solid var(--line-2); border-radius: 10px;
    font-size: 0.74rem; color: var(--text-1); transition: all 0.25s var(--ease); background: rgba(255,255,255,0.015); }
  a.ac-foot:hover { border-color: var(--line-3); background: rgba(255,255,255,0.04); color: var(--text-0); }
  .ac-foot-arr { transition: transform 0.25s var(--ease); }
  a.ac-foot:hover .ac-foot-arr { transform: translateX(3px); }
  .ac-foot.static { background: transparent; border-color: transparent; border-top: 1px solid var(--line); border-radius: 0; margin: auto 18px 0; padding: 13px 0; }
  .ac-delta { color: var(--red); font-weight: 600; }
  .dim { color: var(--text-3); font-size: 0.66rem; letter-spacing: 0.04em; }
  .ac-legend { color: var(--text-2); font-size: 0.66rem; display: flex; align-items: center; gap: 6px; }
  .lg-dot { width: 7px; height: 2px; background: var(--red); display: inline-block; }

  /* stat strip */
  .stat-strip { position: relative; z-index: 3; display: grid; grid-template-columns: repeat(5, 1fr); gap: 0; margin-top: 18px;
    border: 1px solid var(--line-2); border-radius: var(--r-md); overflow: hidden;
    background: linear-gradient(180deg, rgba(19,20,25,0.6), rgba(13,14,17,0.75)); backdrop-filter: blur(10px); }
  .sc-cell { display: flex; align-items: center; gap: 13px; padding: 20px 24px; border-right: 1px solid var(--line); }
  .sc-cell:last-child { border-right: none; }
  .sc-ico { width: 34px; height: 34px; border-radius: 9px; display: grid; place-items: center; background: rgba(255,255,255,0.03); border: 1px solid var(--line-2); color: var(--text-2); flex-shrink: 0; }
  .sc-val { font-family: var(--font-display); font-weight: 600; font-size: 1.3rem; letter-spacing: -0.02em; color: var(--text-0); display: block; }
  .sc-lab { font-size: 0.6rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-3); margin-top: 3px; display: block; }

  /* console */
  .console-sec { padding-top: 150px; }
  .console { display: grid; grid-template-columns: 0.85fr 1.15fr; overflow: hidden; }
  .con-rail { padding: 18px; display: flex; flex-direction: column; gap: 6px; border-right: 1px solid var(--line); }
  .rail-item { display: grid; grid-template-columns: auto 1fr; grid-template-rows: auto auto; column-gap: 14px;
    text-align: left; padding: 18px 20px; border-radius: 16px; background: transparent; border: 1px solid transparent; cursor: pointer; transition: all 0.3s var(--ease); }
  .rail-item:hover { background: rgba(255,255,255,0.025); }
  .rail-item.on { background: rgba(255,255,255,0.045); border-color: var(--line-2); }
  .ri-idx { grid-row: 1 / 3; align-self: center; font-size: 0.9rem; color: var(--text-3); font-weight: 600; }
  .rail-item.on .ri-idx { color: var(--red); }
  .ri-label { font-family: var(--font-display); font-weight: 500; font-size: 1.04rem; color: var(--text-1); }
  .rail-item.on .ri-label { color: var(--text-0); }
  .ri-tag { font-size: 0.6rem; letter-spacing: 0.14em; color: var(--text-3); margin-top: 4px; }
  .con-screen { background: var(--bg-0); margin: 18px; border-radius: 18px; border: 1px solid var(--line-2); overflow: hidden; }
  .screen-bar { display: flex; align-items: center; gap: 12px; padding: 14px 18px; border-bottom: 1px solid var(--line); }
  .sb-dots { display: flex; gap: 6px; }
  .sb-dots i { width: 9px; height: 9px; border-radius: 50%; background: var(--bg-3); display: block; }
  .sb-dots i:first-child { background: #3a2424; }
  .sb-title { font-size: 0.7rem; color: var(--text-3); }
  .screen-body { padding: 30px 28px; animation: fadeIn 0.5s var(--ease); }
  .cmd-line { display: flex; align-items: center; gap: 10px; }
  .prompt { color: var(--red); font-size: 1rem; }
  .cmd { font-size: 0.96rem; color: var(--text-0); }
  .cursor { width: 8px; height: 17px; background: var(--text-2); display: inline-block; animation: blink 1.1s steps(1) infinite; }
  @keyframes blink { 50% { opacity: 0; } }
  .cmd-out { margin: 24px 0 28px; display: flex; flex-direction: column; gap: 13px; padding-left: 22px; border-left: 1px solid var(--line-2); }
  .out-line { font-size: 0.88rem; color: var(--text-1); animation: fadeUp 0.5s var(--ease) both; }
  .out-arrow { color: var(--red); margin-right: 4px; }
  .screen-go { display: inline-block; font-family: var(--font-display); font-size: 0.95rem; font-weight: 500; color: var(--text-0); padding-bottom: 3px; border-bottom: 1px solid var(--red); transition: color 0.2s; }
  .screen-go:hover { color: var(--red); }

  /* modules */
  .modules-sec { padding-top: 150px; }
  .mod-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
  .mod { display: block; transition: transform 0.35s var(--ease), border-color 0.35s var(--ease), box-shadow 0.35s var(--ease); }
  .mod-inner { padding: 30px; min-height: 230px; display: flex; flex-direction: column; }
  .mod:hover { transform: translateY(-6px); border-color: var(--line-3); box-shadow: var(--shadow-2); }
  .mod-head { display: flex; align-items: center; justify-content: space-between; }
  .mod-idx { font-size: 0.7rem; color: var(--text-3); letter-spacing: 0.1em; }
  .mod-arrow { color: var(--text-3); font-size: 1.1rem; transition: all 0.35s var(--ease); }
  .mod:hover .mod-arrow { color: var(--red); transform: translate(3px, -3px); }
  .mod-glyph { font-size: 1.8rem; margin: 22px 0 18px; opacity: 0.85; }
  .mod-title { font-size: 1.2rem; margin-bottom: 10px; }
  .mod-desc { font-size: 0.88rem; color: var(--text-2); line-height: 1.6; margin-top: auto; }

  /* closing */
  .closing-sec { padding-top: 150px; }
  .closing { padding: 80px 64px; text-align: center; display: flex; flex-direction: column; align-items: center; }
  .closing-h { font-size: clamp(2rem, 5vw, 3.4rem); margin: 20px 0; letter-spacing: -0.03em; }
  .closing-p { max-width: 580px; color: var(--text-1); font-size: 1.05rem; line-height: 1.7; }
  .closing-cta { display: flex; gap: 14px; margin-top: 34px; flex-wrap: wrap; justify-content: center; }

  @media (max-width: 1100px) {
    .analytics-row { grid-template-columns: repeat(2, 1fr); }
    .stat-strip { grid-template-columns: repeat(3, 1fr); }
    .sc-cell:nth-child(3) { border-right: none; }
  }
  @media (max-width: 1000px) {
    .console { grid-template-columns: 1fr; }
    .con-rail { border-right: none; border-bottom: 1px solid var(--line); }
    .mod-grid { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 600px) {
    .hero-metrics { grid-template-columns: repeat(2, auto); gap: 24px 32px; }
    .analytics-row { grid-template-columns: 1fr; }
    .stat-strip { grid-template-columns: 1fr 1fr; }
    .sc-cell { border-right: none; }
    .mod-grid { grid-template-columns: 1fr; }
    .closing { padding: 48px 24px; }
  }
`;
