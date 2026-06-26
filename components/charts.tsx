'use client';

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Cell, LineChart, Line, Legend, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, PieChart, Pie, AreaChart, Area,
} from 'recharts';

export const C = {
  ink: '#08090B', text: '#777B87', grid: 'rgba(255,255,255,0.05)',
  red: '#FF2D2D', ember: '#FF6B3D', amber: '#E0A030', mint: '#6FE3C0',
  ice: '#8FB8FF', violet: '#A98BFF', steel: '#9AA0AD', blue: '#5B8DEF',
};

export const SERIES = ['#FF2D2D', '#8FB8FF', '#6FE3C0', '#E0A030', '#A98BFF', '#FF6B3D', '#5B8DEF', '#5FC6E5', '#C5CBD6', '#E8806B', '#7FD4B5', '#B6BABD', '#9AA0AD', '#D4A5FF', '#88C9A8', '#E5B85F', '#6FA8DC', '#D98880', '#A0C4D6', '#C9B3E8'];

const axis = { fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fill: C.text };

function Tip({ active, payload, label, unit = '' }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'rgba(12,15,22,0.94)', backdropFilter: 'blur(12px)',
      border: '1px solid rgba(255,255,255,0.14)', borderRadius: 8,
      padding: '10px 13px', fontFamily: 'JetBrains Mono, monospace', fontSize: 11.5,
      boxShadow: '0 12px 30px -10px rgba(0,0,0,0.8)', maxWidth: 280,
    }}>
      <div style={{ fontWeight: 700, marginBottom: 6, color: '#F2F4FF', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{label}</div>
      {payload.slice(0, 24).map((p: any, i: number) => (
        <div key={i} style={{ color: C.text, display: 'flex', alignItems: 'center', gap: 7, lineHeight: 1.7 }}>
          <span style={{ width: 9, height: 9, background: p.color || p.fill, borderRadius: 2, flexShrink: 0 }} />
          <span style={{ flex: 1 }}>{p.name}</span>
          <strong style={{ color: '#F2F4FF' }}>{typeof p.value === 'number' ? p.value.toLocaleString() : p.value}{unit}</strong>
        </div>
      ))}
    </div>
  );
}

export function RankBar({ data, dataKey, nameKey, unit = '', color = C.red, height = 380, highlight }: {
  data: any[]; dataKey: string; nameKey: string; unit?: string; color?: string; height?: number;
  highlight?: (d: any) => string | null;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 8, right: 12, left: -8, bottom: 56 }}>
        <defs>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={1} />
            <stop offset="100%" stopColor={color} stopOpacity={0.55} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke={C.grid} vertical={false} />
        <XAxis dataKey={nameKey} angle={-48} textAnchor="end" interval={0} height={70} tick={axis} stroke="rgba(255,255,255,0.15)" />
        <YAxis tick={axis} stroke="rgba(255,255,255,0.15)" />
        <Tooltip content={<Tip unit={unit} />} cursor={{ fill: 'rgba(255,24,1,0.07)' }} />
        <Bar dataKey={dataKey} radius={[3, 3, 0, 0]} isAnimationActive={true} animationDuration={600}>
          {data.map((d, i) => <Cell key={i} fill={highlight ? (highlight(d) ?? 'url(#barGrad)') : 'url(#barGrad)'} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function RankBarH({ data, dataKey, nameKey, unit = '', color = C.red, height }: {
  data: any[]; dataKey: string; nameKey: string; unit?: string; color?: string; height?: number;
}) {
  const h = height ?? Math.max(220, data.length * 34 + 30);
  return (
    <ResponsiveContainer width="100%" height={h}>
      <BarChart data={data} layout="vertical" margin={{ top: 6, right: 20, left: 8, bottom: 6 }}>
        <CartesianGrid stroke={C.grid} horizontal={false} />
        <XAxis type="number" tick={axis} stroke="rgba(255,255,255,0.15)" />
        <YAxis type="category" dataKey={nameKey} tick={axis} stroke="rgba(255,255,255,0.15)" width={120} />
        <Tooltip content={<Tip unit={unit} />} cursor={{ fill: 'rgba(255,24,1,0.07)' }} />
        <Bar dataKey={dataKey} fill={color} radius={[0, 3, 3, 0]} isAnimationActive animationDuration={600} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function GroupedBar({ data, nameKey, bars, height = 380, unit = '' }: {
  data: any[]; nameKey: string; bars: { key: string; name: string; color: string }[]; height?: number; unit?: string;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 8, right: 12, left: -8, bottom: 56 }} barGap={2}>
        <CartesianGrid stroke={C.grid} vertical={false} />
        <XAxis dataKey={nameKey} angle={-48} textAnchor="end" interval={0} height={70} tick={axis} stroke="rgba(255,255,255,0.15)" />
        <YAxis tick={axis} stroke="rgba(255,255,255,0.15)" />
        <Tooltip content={<Tip unit={unit} />} cursor={{ fill: 'rgba(255,24,1,0.05)' }} />
        <Legend wrapperStyle={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, paddingTop: 10 }} />
        {bars.map((b) => <Bar key={b.key} dataKey={b.key} name={b.name} fill={b.color} radius={[3, 3, 0, 0]} isAnimationActive animationDuration={600} />)}
      </BarChart>
    </ResponsiveContainer>
  );
}

export function TrendLine({ data, nameKey, lines, height = 420, unit = '', angle = 0 }: {
  data: any[]; nameKey: string; lines: { key: string; name: string; color: string }[]; height?: number; unit?: string; angle?: number;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 8, right: 20, left: -8, bottom: angle ? 60 : 12 }}>
        <CartesianGrid stroke={C.grid} />
        <XAxis dataKey={nameKey} tick={axis} stroke="rgba(255,255,255,0.15)" angle={angle ? -angle : 0}
          textAnchor={angle ? 'end' : 'middle'} height={angle ? 70 : 30} interval={0} />
        <YAxis tick={axis} stroke="rgba(255,255,255,0.15)" />
        <Tooltip content={<Tip unit={unit} />} />
        <Legend wrapperStyle={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10.5, paddingTop: 8 }} />
        {lines.map((l) => (
          <Line key={l.key} dataKey={l.key} name={l.name} stroke={l.color} strokeWidth={2.4}
            dot={{ r: 2.5, fill: l.color, strokeWidth: 0 }} activeDot={{ r: 5, stroke: C.ink, strokeWidth: 2 }}
            isAnimationActive animationDuration={700} connectNulls />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

export function AreaTrend({ data, nameKey, areas, height = 360, unit = '' }: {
  data: any[]; nameKey: string; areas: { key: string; name: string; color: string }[]; height?: number; unit?: string;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 20, left: -8, bottom: 12 }}>
        <defs>
          {areas.map((a) => (
            <linearGradient key={a.key} id={`area-${a.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={a.color} stopOpacity={0.5} />
              <stop offset="100%" stopColor={a.color} stopOpacity={0.02} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid stroke={C.grid} />
        <XAxis dataKey={nameKey} tick={axis} stroke="rgba(255,255,255,0.15)" />
        <YAxis tick={axis} stroke="rgba(255,255,255,0.15)" />
        <Tooltip content={<Tip unit={unit} />} />
        <Legend wrapperStyle={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, paddingTop: 8 }} />
        {areas.map((a) => (
          <Area key={a.key} dataKey={a.key} name={a.name} stroke={a.color} strokeWidth={2.4}
            fill={`url(#area-${a.key})`} isAnimationActive animationDuration={700} />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function FeatureRadar({ data, height = 340 }: { data: any[]; height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RadarChart data={data} margin={{ top: 10, right: 36, bottom: 10, left: 36 }}>
        <PolarGrid stroke="rgba(255,255,255,0.12)" />
        <PolarAngleAxis dataKey="feature" tick={{ ...axis, fontSize: 10 }} />
        <PolarRadiusAxis tick={{ ...axis, fontSize: 9 }} stroke="rgba(255,255,255,0.1)" />
        <Radar dataKey="weight" stroke={C.red} strokeWidth={2} fill={C.red} fillOpacity={0.35} isAnimationActive animationDuration={700} />
        <Tooltip content={<Tip />} />
      </RadarChart>
    </ResponsiveContainer>
  );
}

export function DonutChart({ data, height = 320, unit = '' }: {
  data: { name: string; value: number }[]; height?: number; unit?: string;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%"
          innerRadius="52%" outerRadius="82%" paddingAngle={2} stroke={C.ink} strokeWidth={2}
          isAnimationActive animationDuration={650}>
          {data.map((_, i) => <Cell key={i} fill={SERIES[i % SERIES.length]} />)}
        </Pie>
        <Tooltip content={<Tip unit={unit} />} />
        <Legend wrapperStyle={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10.5 }} />
      </PieChart>
    </ResponsiveContainer>
  );
}
