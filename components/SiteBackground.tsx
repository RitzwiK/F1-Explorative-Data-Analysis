'use client';

import { useEffect, useRef } from 'react';

/**
 * Site-wide ambient background rendered with a lightweight WebGL fragment shader.
 * A near-black base with a few slow-drifting red/ember glows bleeding through,
 * plus a fine grain to avoid banding. Inspired by dark, red-accented studio
 * sites. Fixed behind all content; pointer-events disabled; pauses when the tab
 * is hidden and respects reduced-motion.
 */
export default function SiteBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: false });
    if (!gl) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const vert = `
      attribute vec2 p;
      void main() { gl_Position = vec4(p, 0.0, 1.0); }
    `;

    // Black base + several animated radial red glows + subtle vignette + grain.
    const frag = `
      precision highp float;
      uniform vec2 u_res;
      uniform float u_time;

      // hash-based grain
      float hash(vec2 v){ return fract(sin(dot(v, vec2(12.9898, 78.233))) * 43758.5453); }

      // soft radial glow
      float glow(vec2 uv, vec2 c, float r){
        float d = length(uv - c);
        return smoothstep(r, 0.0, d);
      }

      void main(){
        vec2 uv = gl_FragCoord.xy / u_res.xy;
        // correct for aspect so glows stay circular
        vec2 auv = uv;
        auv.x *= u_res.x / u_res.y;

        float t = u_time * 0.04;

        // base near-black with a faint warm floor
        vec3 col = vec3(0.027, 0.030, 0.036);

        // drifting red / ember glows
        vec2 a = vec2(0.82 + sin(t * 0.7) * 0.06, 0.36 + cos(t * 0.5) * 0.05);
        a.x *= u_res.x / u_res.y;
        col += vec3(0.85, 0.13, 0.10) * glow(auv, a, 0.55) * 0.42;

        vec2 b = vec2(0.18 + cos(t * 0.6) * 0.05, 0.78 + sin(t * 0.45) * 0.05);
        b.x *= u_res.x / u_res.y;
        col += vec3(0.70, 0.16, 0.12) * glow(auv, b, 0.5) * 0.18;

        vec2 c = vec2(0.55 + sin(t * 0.3 + 2.0) * 0.10, 0.12 + cos(t * 0.4) * 0.04);
        c.x *= u_res.x / u_res.y;
        col += vec3(0.55, 0.10, 0.08) * glow(auv, c, 0.42) * 0.14;

        vec2 d = vec2(0.95 + sin(t * 0.5) * 0.04, 0.92 + cos(t * 0.35) * 0.04);
        d.x *= u_res.x / u_res.y;
        col += vec3(0.90, 0.20, 0.12) * glow(auv, d, 0.45) * 0.16;

        // vignette to keep edges deep
        float vig = smoothstep(1.25, 0.35, length(uv - 0.5));
        col *= mix(0.55, 1.0, vig);

        // subtle grain to prevent banding
        float g = hash(gl_FragCoord.xy + u_time);
        col += (g - 0.5) * 0.018;

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vert));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uTime = gl.getUniformLocation(prog, 'u_time');

    const dpr = () => Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      const w = window.innerWidth, h = window.innerHeight;
      canvas.width = Math.floor(w * dpr());
      canvas.height = Math.floor(h * dpr());
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    let raf = 0;
    const start = performance.now();
    let running = true;

    const render = (now: number) => {
      if (!running) return;
      const t = reduce ? 8 : (now - start) / 1000;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      // when reduced-motion, render a single static frame
      if (reduce) return;
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    const onVis = () => {
      if (document.hidden) { running = false; cancelAnimationFrame(raf); }
      else if (!reduce) { running = true; raf = requestAnimationFrame(render); }
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
      gl.deleteProgram(prog);
      gl.deleteBuffer(buf);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      style={{ position: 'fixed', inset: 0, zIndex: -1, pointerEvents: 'none', display: 'block' }}
    />
  );
}
