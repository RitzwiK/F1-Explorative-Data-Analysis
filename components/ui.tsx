'use client';

import React, { useState, useRef, useEffect } from 'react';

/** Lightweight in-view hook for scroll-reveal across all panels. */
function useInView<T extends HTMLElement>(once = true) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true); return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { setInView(true); if (once) io.unobserve(e.target); }
        else if (!once) setInView(false);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [once]);
  return { ref, inView };
}

export function PageHero({
  code, eyebrow, title, lead, children,
}: { code: string; eyebrow: string; title: React.ReactNode; lead: string; children?: React.ReactNode }) {
  return (
    <header className="page-hero">
      <div className="container">
        <div className="ph-row">
          <span className="eyebrow">{eyebrow}</span>
          <span className="ph-code">{String(code).padStart(2, '0')} / 11</span>
        </div>
        <h1 className="ph-title fade-up">{title}</h1>
        <p className="ph-lead fade-up">{lead}</p>
        {children}
      </div>
    </header>
  );
}

export function GlassPanel({
  title, kicker, accent = 'var(--red)', children, right, pad = true,
}: {
  title?: string; kicker?: string; accent?: string; children: React.ReactNode;
  right?: React.ReactNode; pad?: boolean;
}) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <section ref={ref} className="gp card" style={{
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : 'translateY(22px)',
      filter: inView ? 'blur(0)' : 'blur(6px)',
      transition: 'opacity 0.8s cubic-bezier(0.22,1,0.36,1), transform 0.8s cubic-bezier(0.22,1,0.36,1), filter 0.8s cubic-bezier(0.22,1,0.36,1)',
    }}>
      {(title || kicker) && (
        <header className="gp-head">
          <div className="gp-titles">
            {kicker && <span className="gp-kicker mono">{kicker}</span>}
            {title && <h3 className="gp-title">{title}</h3>}
          </div>
          {right}
        </header>
      )}
      <div className="gp-body" style={{ padding: pad ? undefined : 0 }}>{children}</div>
      <style jsx>{`
        .gp { overflow: hidden; }
        .gp-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px;
          padding: 22px 26px; border-bottom: 1px solid var(--line); }
        .gp-kicker { display: block; font-size: 0.66rem; font-weight: 500; letter-spacing: 0.14em;
          text-transform: uppercase; color: var(--text-2); margin-bottom: 7px; }
        .gp-title { font-size: 1.18rem; letter-spacing: -0.01em; }
        .gp-body { padding: 26px; }
      `}</style>
    </section>
  );
}

export function Stat({
  value, label, sub, accent = 'var(--text-0)',
}: { value: string; label: string; sub?: string; accent?: string }) {
  return (
    <div className="stat card">
      <div className="stat-value" style={{ color: accent }}>{value}</div>
      <div className="stat-label">{label}</div>
      {sub && <div className="stat-sub mono">{sub}</div>}
      <style jsx>{`
        .stat { padding: 24px; }
        .stat-value { font-family: var(--font-display); font-weight: 600; font-size: 2.2rem; line-height: 1; letter-spacing: -0.025em; }
        .stat-label { font-size: 0.82rem; font-weight: 500; margin-top: 12px; color: var(--text-0); }
        .stat-sub { font-size: 0.64rem; color: var(--text-2); margin-top: 5px; letter-spacing: 0.06em; text-transform: uppercase; }
      `}</style>
    </div>
  );
}

export function SmartImage({
  src, fallback, alt, className, style, ratio,
}: {
  src: string; fallback?: string; alt: string;
  className?: string; style?: React.CSSProperties; ratio?: string;
}) {
  const [err, setErr] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const showFallback = err && fallback;
  return (
    <div className={`simg ${className || ''}`} style={{ aspectRatio: ratio, ...style }}>
      {!err && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} loading="lazy" className={loaded ? 'on' : ''}
          onLoad={() => setLoaded(true)} onError={() => setErr(true)} />
      )}
      {showFallback && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={fallback} alt={alt} className="on fb" />
      )}
      {err && !fallback && <div className="simg-broken"><span className="mono">NO IMAGE</span></div>}
      {!loaded && !err && <div className="simg-skel" />}
      <style jsx>{`
        .simg { position: relative; width: 100%; overflow: hidden; background: var(--bg-1); }
        .simg img { width: 100%; height: 100%; object-fit: cover; display: block; opacity: 0; transition: opacity 0.5s var(--ease); }
        .simg img.on { opacity: 1; }
        .simg img.fb { object-fit: cover; }
        .simg-skel { position: absolute; inset: 0; background:
          linear-gradient(100deg, var(--bg-1) 30%, var(--bg-2) 50%, var(--bg-1) 70%); background-size: 200% 100%; animation: shimmer 1.5s infinite; }
        .simg-broken { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: var(--text-3); font-size: 0.66rem; letter-spacing: 0.12em; }
        @keyframes shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
      `}</style>
    </div>
  );
}

export function NoteCard({ kind = 'info', children }: { kind?: 'info' | 'success' | 'warn'; children: React.ReactNode }) {
  const color = kind === 'success' ? 'var(--mint)' : kind === 'warn' ? 'var(--ember)' : 'var(--text-2)';
  return (
    <div className="note card" style={{ ['--nc' as any]: color }}>
      <span className="note-dot" />
      <div className="note-body">{children}</div>
      <style jsx>{`
        .note { display: flex; gap: 14px; padding: 18px 20px; align-items: flex-start; }
        .note-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--nc); margin-top: 8px; flex-shrink: 0; }
        .note-body { font-size: 0.92rem; color: var(--text-1); line-height: 1.6; }
        .note-body :global(strong) { color: var(--text-0); font-weight: 600; }
      `}</style>
    </div>
  );
}
