'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/predictions', label: 'Predict' },
  { href: '/analysis', label: 'Pit & Lap' },
  { href: '/constructors', label: 'Teams' },
  { href: '/drivers', label: 'Drivers' },
  { href: '/season', label: '2023' },
  { href: '/historical', label: 'Records' },
  { href: '/tableau', label: 'Tableau' },
  { href: '/tracks', label: 'Circuits' },
  { href: '/tech', label: 'Tech' },
  { href: '/references', label: 'Refs' },
];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 240 && y > last);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) => (href === '/' ? path === '/' : path.startsWith(href));

  return (
    <div className={`nav-shell ${hidden ? 'hide' : ''}`}>
      <nav className="nav glass">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="mark" aria-hidden>
            <span className="b b1" /><span className="b b2" /><span className="b b3" />
          </span>
          <span className="bname">Slipstream</span>
        </Link>

        <div className="divv" />

        <div className="links">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={`link ${isActive(l.href) ? 'on' : ''}`}>
              {isActive(l.href) && <span className="pill" aria-hidden />}
              <span className="lt">{l.label}</span>
            </Link>
          ))}
        </div>

        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span className={open ? 'x1' : ''} /><span className={open ? 'x2' : ''} /><span className={open ? 'x3' : ''} />
        </button>
      </nav>

      {open && (
        <div className="sheet glass">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={`s-link ${isActive(l.href) ? 'on' : ''}`} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </div>
      )}

      <style jsx>{`
        .nav-shell {
          position: fixed; top: 18px; left: 0; right: 0; z-index: 200;
          display: flex; justify-content: center; padding: 0 20px;
          transition: transform 0.4s var(--ease), opacity 0.4s var(--ease);
        }
        .nav-shell.hide { transform: translateY(-130%); opacity: 0; }

        .nav {
          display: flex; align-items: center; gap: 10px;
          padding: 9px 12px 9px 20px; border-radius: 100px;
          box-shadow: var(--shadow-float);
          max-width: 100%;
        }
        .brand { display: flex; align-items: center; gap: 10px; padding-right: 4px; }
        .mark { display: flex; gap: 3px; transform: skewX(-12deg); }
        .b { width: 4px; height: 17px; border-radius: 1px; display: block; }
        .b1 { background: var(--red); }
        .b2 { background: var(--text-0); height: 13px; align-self: flex-end; }
        .b3 { background: var(--ember); height: 9px; align-self: flex-end; }
        .bname { font-family: var(--font-display); font-weight: 600; font-size: 1.06rem; letter-spacing: -0.01em; }

        .divv { width: 1px; height: 22px; background: var(--line-2); }

        /* .links / .link / .lt / .pill styles are global (see globals.css)
           because styled-jsx does not reliably scope to mapped <Link>s. */

        .burger { display: none; flex-direction: column; gap: 4px; padding: 11px 10px;
          background: transparent; border: none; cursor: pointer; }
        .burger span { width: 19px; height: 1.5px; background: var(--text-0); display: block; transition: all 0.3s var(--ease); border-radius: 2px; }
        .burger .x1 { transform: translateY(5.5px) rotate(45deg); }
        .burger .x2 { opacity: 0; }
        .burger .x3 { transform: translateY(-5.5px) rotate(-45deg); }

        .sheet { position: absolute; top: 72px; left: 20px; right: 20px; display: none;
          flex-direction: column; gap: 2px; padding: 12px; border-radius: var(--r-lg); }
        .s-link { padding: 13px 16px; border-radius: 12px; font-size: 0.95rem; font-weight: 500; color: var(--text-1); }
        .s-link:hover, .s-link.on { background: rgba(255,255,255,0.05); color: var(--text-0); }

        @media (max-width: 1120px) {
          .links { display: none; }
          .burger { display: flex; }
          .divv { display: none; }
          .sheet { display: flex; }
        }
      `}</style>
    </div>
  );
}
