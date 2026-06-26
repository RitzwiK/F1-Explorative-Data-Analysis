'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Cinematic telemetry hero scene (visual-polish pass).
 *  - a large, bright node-globe on the RIGHT: an outer wireframe shell of glowing
 *    nodes plus a denser inner "dot-map" shell for readable depth
 *  - dense connections with many travelling data pulses
 *  - layered atmospheric bloom (cool rim + warm core) for volumetric light
 *  - drifting ambient particles through the whole hero
 *  - a strong red racing line of several layered glowing curves sweeping across the
 *    lower-right, with a bright car light, soft bloom and a long fading trail
 *  - smooth, Apple-like eased parallax and a gentle cinematic entrance
 */
export default function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = ref.current;
    if (!mount) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const w = () => mount.clientWidth;
    const h = () => mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, w() / h(), 0.1, 100);
    camera.position.set(0, 0, 11);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(w(), h());
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const radialTex = (inner: string, mid: string, midStop = 0.4) => {
      const c = document.createElement('canvas'); c.width = c.height = 128;
      const ctx = c.getContext('2d')!;
      const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, inner); g.addColorStop(midStop, mid); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(c);
    };
    const dotTex = radialTex('rgba(255,255,255,1)', 'rgba(210,220,235,0.55)');
    const glowTex = radialTex('rgba(255,90,70,0.95)', 'rgba(255,45,45,0.3)');
    const carTex = radialTex('rgba(255,245,240,1)', 'rgba(255,120,80,0.7)');
    const haloTex = radialTex('rgba(255,255,255,0.55)', 'rgba(120,140,200,0.14)', 0.45);
    const softGlowTex = radialTex('rgba(255,255,255,0.6)', 'rgba(255,255,255,0.10)', 0.35);

    // root group used for a gentle cinematic entrance
    const root = new THREE.Group();
    scene.add(root);

    // ============ GLOBE (right side) ============
    const globe = new THREE.Group();
    globe.position.set(3.6, 0.55, 0);
    root.add(globe);

    const R = 3.7;

    // -- outer shell: evenly distributed glowing nodes --
    const NODE_COUNT = 2600;
    const nodePositions: THREE.Vector3[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < NODE_COUNT; i++) {
      const y = 1 - (i / (NODE_COUNT - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const theta = golden * i;
      nodePositions.push(new THREE.Vector3(Math.cos(theta) * rad * R, y * R, Math.sin(theta) * rad * R));
    }
    const nodeArr = new Float32Array(NODE_COUNT * 3);
    const nodeColor = new Float32Array(NODE_COUNT * 3);
    const nodeSize = new Float32Array(NODE_COUNT);
    nodePositions.forEach((p, i) => {
      nodeArr[i * 3] = p.x; nodeArr[i * 3 + 1] = p.y; nodeArr[i * 3 + 2] = p.z;
      const r = Math.random();
      if (r < 0.12) { nodeColor[i * 3] = 1.0; nodeColor[i * 3 + 1] = 0.25; nodeColor[i * 3 + 2] = 0.2; }
      else { const v = 0.62 + Math.random() * 0.38; nodeColor[i * 3] = v * 0.9; nodeColor[i * 3 + 1] = v * 0.95; nodeColor[i * 3 + 2] = v; }
      nodeSize[i] = 0.5 + Math.random() * 0.8;
    });
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodeArr, 3));
    nodeGeo.setAttribute('color', new THREE.BufferAttribute(nodeColor, 3));
    const nodeMat = new THREE.PointsMaterial({
      size: 0.075, map: dotTex, vertexColors: true, transparent: true, opacity: 0.95,
      depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
    });
    // Fade points out toward the screen edges (right + bottom) so the globe
    // dissolves smoothly into the page instead of ending in a hard edge/line.
    const addBottomFade = (mat: THREE.PointsMaterial | THREE.LineBasicMaterial, lo: number, hi: number) => {
      mat.onBeforeCompile = (shader) => {
        shader.vertexShader = 'varying float vFade;\n' + shader.vertexShader.replace(
          '#include <project_vertex>',
          `#include <project_vertex>
           // NDC coords in [-1,1]
           float ndcX = gl_Position.x / gl_Position.w;
           float ndcY = gl_Position.y / gl_Position.w;
           // fade in toward the bottom band
           float fadeY = smoothstep(${lo.toFixed(2)}, ${hi.toFixed(2)}, ndcY);
           // fade in toward the right edge (dissolve before the hard canvas edge)
           float fadeX = smoothstep(0.98, 0.66, ndcX);
           vFade = fadeY * fadeX;`
        );
        shader.fragmentShader = 'varying float vFade;\n' + shader.fragmentShader.replace(
          '#include <premultiplied_alpha_fragment>',
          `gl_FragColor.a *= vFade;
           #include <premultiplied_alpha_fragment>`
        );
      };
      mat.needsUpdate = true;
    };
    addBottomFade(nodeMat, -0.95, -0.2);
    const nodes = new THREE.Points(nodeGeo, nodeMat);
    globe.add(nodes);

    // -- inner shell: denser, smaller "dot-map" for readable surface depth --
    const INNER_COUNT = 3200;
    const innerArr = new Float32Array(INNER_COUNT * 3);
    const innerR = R * 0.985;
    for (let i = 0; i < INNER_COUNT; i++) {
      const y = 1 - (i / (INNER_COUNT - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const theta = golden * i * 1.0001;
      innerArr[i * 3] = Math.cos(theta) * rad * innerR;
      innerArr[i * 3 + 1] = y * innerR;
      innerArr[i * 3 + 2] = Math.sin(theta) * rad * innerR;
    }
    const innerGeo = new THREE.BufferGeometry();
    innerGeo.setAttribute('position', new THREE.BufferAttribute(innerArr, 3));
    const innerMat = new THREE.PointsMaterial({
      size: 0.03, map: dotTex, color: 0x8fa0c4, transparent: true, opacity: 0.45,
      depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
    });
    addBottomFade(innerMat, -0.95, -0.2);
    const innerNodes = new THREE.Points(innerGeo, innerMat);
    globe.add(innerNodes);

    // -- connections between nearby outer nodes --
    const segPos: number[] = [];
    const edges: [number, number][] = [];
    const maxDist = 0.72;
    for (let i = 0; i < NODE_COUNT; i += 1) {
      let links = 0;
      for (let j = i + 1; j < NODE_COUNT && links < 2; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < maxDist) {
          const a = nodePositions[i], b = nodePositions[j];
          segPos.push(a.x, a.y, a.z, b.x, b.y, b.z);
          edges.push([i, j]);
          links++;
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(segPos, 3));
    const lineMat = new THREE.LineBasicMaterial({ color: 0x6678b0, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false });
    addBottomFade(lineMat, -0.95, -0.2);
    const connections = new THREE.LineSegments(lineGeo, lineMat);
    globe.add(connections);

    // -- travelling data pulses --
    const PULSE_COUNT = 130;
    const pulseArr = new Float32Array(PULSE_COUNT * 3);
    const pulseState = Array.from({ length: PULSE_COUNT }, () => ({
      edge: Math.floor(Math.random() * Math.max(1, edges.length)),
      t: Math.random(),
      speed: 0.18 + Math.random() * 0.6,
    }));
    const pulseGeo = new THREE.BufferGeometry();
    pulseGeo.setAttribute('position', new THREE.BufferAttribute(pulseArr, 3));
    const pulseMat = new THREE.PointsMaterial({
      size: 0.14, map: glowTex, color: 0xff5038, transparent: true, opacity: 0.95,
      depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
    });
    const pulses = new THREE.Points(pulseGeo, pulseMat);
    globe.add(pulses);

    // -- layered atmospheric bloom (cool rim + warm core + soft outer) --
    const glowSprite = (size: number, opacity: number, color: number, tex: THREE.Texture = haloTex) => {
      const m = new THREE.SpriteMaterial({ map: tex, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false });
      const s = new THREE.Sprite(m); s.scale.set(size, size, 1); return s;
    };
    const haloOuter = glowSprite(R * 4.0, 0.18, 0x2c3e74, softGlowTex);
    const haloRim = glowSprite(R * 2.9, 0.26, 0x3a4f8c);
    const haloCore = glowSprite(R * 2.1, 0.24, 0x7a2a3a);
    globe.add(haloOuter); globe.add(haloRim); globe.add(haloCore);

    // a small bright "terminator" highlight that sits to one side of the globe
    const rimLight = glowSprite(R * 1.5, 0.35, 0xff6a4a);
    rimLight.position.set(-R * 0.7, -R * 0.2, R * 0.4);
    globe.add(rimLight);

    // ============ AMBIENT PARTICLES ============
    const PCOUNT = 520;
    const pArr = new Float32Array(PCOUNT * 3);
    const pSpeed = new Float32Array(PCOUNT);
    const pBase = new Float32Array(PCOUNT);
    for (let i = 0; i < PCOUNT; i++) {
      pArr[i * 3] = (Math.random() - 0.5) * 28;
      pArr[i * 3 + 1] = (Math.random() - 0.5) * 17;
      pArr[i * 3 + 2] = (Math.random() - 0.5) * 11 - 2;
      pSpeed[i] = 0.18 + Math.random() * 0.6;
      pBase[i] = 0.3 + Math.random() * 0.5;
    }
    const partGeo = new THREE.BufferGeometry();
    partGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
    const partMat = new THREE.PointsMaterial({
      size: 0.05, map: dotTex, color: 0xa3adc6, transparent: true, opacity: 0.55,
      depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
    });
    const particles = new THREE.Points(partGeo, partMat);
    root.add(particles);

    // ============ RACING LINE ============
    const racing = new THREE.Group();
    racing.position.set(0.2, 0.1, 3.8);
    racing.rotation.x = -0.5;
    racing.rotation.z = -0.09;
    root.add(racing);

    const pathPoints: THREE.Vector3[] = [];
    const N = 14;
    for (let i = 0; i <= N; i++) {
      const x = -12 + (i / N) * 26;
      const z = Math.sin(i * 0.9) * 2.1 + Math.cos(i * 0.5) * 0.9;
      const y = Math.sin(i * 0.7) * 0.7 - (i / N) * 0.6;
      pathPoints.push(new THREE.Vector3(x, y, z));
    }
    const racingCurve = new THREE.CatmullRomCurve3(pathPoints, false, 'catmullrom', 0.5);
    const curvePts = racingCurve.getPoints(700);
    const makeLine = (opacity: number, color: number, yOff: number, zOff = 0) => {
      const g = new THREE.BufferGeometry().setFromPoints(curvePts.map((p) => new THREE.Vector3(p.x, p.y + yOff, p.z + zOff)));
      const m = new THREE.LineBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false });
      return new THREE.Line(g, m);
    };
    // core bright line + layered bloom halos above/below for a thick glowing ribbon
    racing.add(makeLine(1.0, 0xffffff, 0));            // hot white core
    racing.add(makeLine(1.0, 0xff3a2a, 0.025));
    racing.add(makeLine(1.0, 0xff3a2a, -0.025));
    racing.add(makeLine(0.7, 0xff4a30, 0.08));
    racing.add(makeLine(0.7, 0xff4a30, -0.08));
    racing.add(makeLine(0.42, 0xff6a40, 0.16));
    racing.add(makeLine(0.42, 0xff6a40, -0.16));
    racing.add(makeLine(0.22, 0xff8050, 0.28));
    racing.add(makeLine(0.22, 0xff8050, -0.28));
    racing.add(makeLine(0.12, 0xff9060, 0.42));
    racing.add(makeLine(0.12, 0xff9060, -0.42));

    // secondary parallel curve for richness
    const path2 = pathPoints.map((p, i) => new THREE.Vector3(p.x, p.y - 0.5, p.z + 1.4 + Math.sin(i) * 0.3));
    const curve2 = new THREE.CatmullRomCurve3(path2, false, 'catmullrom', 0.5);
    const c2pts = curve2.getPoints(700);
    const mkLine2 = (op: number, col: number, yOff: number) => {
      const g = new THREE.BufferGeometry().setFromPoints(c2pts.map((p) => new THREE.Vector3(p.x, p.y + yOff, p.z)));
      return new THREE.Line(g, new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false }));
    };
    racing.add(mkLine2(0.4, 0xff2d2d, 0));
    racing.add(mkLine2(0.18, 0xff5a3d, 0.08));

    // soft ground glow sprites scattered along the racing line for volumetric light
    const lineGlows: THREE.Sprite[] = [];
    for (let i = 0; i < 9; i++) {
      const sp = glowSprite(4.0, 0.16, 0xff3322, softGlowTex);
      const p = racingCurve.getPointAt(i / 9);
      sp.position.copy(p);
      racing.add(sp); lineGlows.push(sp);
    }

    // -- car light + long fading trail --
    const TRAIL = 150;
    const trailArr = new Float32Array(TRAIL * 3);
    const trailCol = new Float32Array(TRAIL * 3);
    const trailGeo = new THREE.BufferGeometry();
    trailGeo.setAttribute('position', new THREE.BufferAttribute(trailArr, 3));
    trailGeo.setAttribute('color', new THREE.BufferAttribute(trailCol, 3));
    const trailMat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
    const trail = new THREE.Line(trailGeo, trailMat);
    racing.add(trail);
    // a second, slightly offset trail for thickness
    const trail2Arr = new Float32Array(TRAIL * 3);
    const trail2Geo = new THREE.BufferGeometry();
    trail2Geo.setAttribute('position', new THREE.BufferAttribute(trail2Arr, 3));
    trail2Geo.setAttribute('color', new THREE.BufferAttribute(trailCol, 3));
    const trail2 = new THREE.Line(trail2Geo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
    racing.add(trail2);
    const trailHist: THREE.Vector3[] = [];

    const car = new THREE.Sprite(new THREE.SpriteMaterial({ map: carTex, color: 0xfff2ec, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false }));
    car.scale.set(0.95, 0.95, 1);
    racing.add(car);
    const carGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xff4a30, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
    carGlow.scale.set(3.2, 3.2, 1);
    racing.add(carGlow);
    const carGlow2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: softGlowTex, color: 0xff5530, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false }));
    carGlow2.scale.set(5.6, 5.6, 1);
    racing.add(carGlow2);

    // ============ interaction + motion ============
    let mx = 0, my = 0, tx = 0, ty = 0;
    const onMove = (e: MouseEvent) => { mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5; };
    window.addEventListener('mousemove', onMove);

    const clock = new THREE.Clock();
    let raf = 0;
    const tmp = new THREE.Vector3();
    const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);

    const animate = () => {
      const t = clock.getElapsedTime();

      // gentle cinematic entrance (first ~1.6s): fade + settle
      const intro = Math.min(1, t / 1.6);
      const introE = easeOutCubic(intro);
      root.scale.setScalar(0.96 + 0.04 * introE);
      (scene as any).overrideOpacity = introE;

      // globe slow rotation
      globe.rotation.y = t * 0.04;
      innerNodes.rotation.y = -t * 0.015;
      nodeMat.opacity = (0.82 + Math.sin(t * 1.3) * 0.1) * introE;
      innerMat.opacity = (0.42 + Math.sin(t * 1.1 + 1) * 0.08) * introE;
      lineMat.opacity = 0.16 * introE;

      // halos breathe subtly
      haloCore.material.opacity = (0.22 + Math.sin(t * 0.8) * 0.05) * introE;
      haloRim.material.opacity = (0.26 + Math.sin(t * 0.6 + 1) * 0.04) * introE;
      rimLight.material.opacity = (0.34 + Math.sin(t * 1.2) * 0.06) * introE;

      // pulses travel along edges
      if (edges.length) {
        for (let i = 0; i < PULSE_COUNT; i++) {
          const ps = pulseState[i];
          ps.t += ps.speed * 0.016;
          if (ps.t >= 1) { ps.t = 0; ps.edge = Math.floor(Math.random() * edges.length); }
          const [a, b] = edges[ps.edge];
          tmp.lerpVectors(nodePositions[a], nodePositions[b], ps.t);
          pulseArr[i * 3] = tmp.x; pulseArr[i * 3 + 1] = tmp.y; pulseArr[i * 3 + 2] = tmp.z;
        }
        pulseGeo.attributes.position.needsUpdate = true;
      }
      pulseMat.opacity = 0.95 * introE;

      // ambient particles drift up + gentle twinkle
      for (let i = 0; i < PCOUNT; i++) {
        pArr[i * 3 + 1] += pSpeed[i] * 0.009;
        if (pArr[i * 3 + 1] > 8.5) pArr[i * 3 + 1] = -8.5;
      }
      partGeo.attributes.position.needsUpdate = true;
      particles.rotation.y = t * 0.008;
      partMat.opacity = (0.5 + Math.sin(t * 0.7) * 0.08) * introE;

      // car along racing line
      const u = (t * 0.065) % 1;
      const pos = racingCurve.getPointAt(u);
      car.position.copy(pos); carGlow.position.copy(pos); carGlow2.position.copy(pos);
      const flick = 0.85 + Math.sin(t * 9) * 0.15;
      car.material.opacity = flick * introE;
      carGlow.material.opacity = 0.8 * flick * introE;
      carGlow2.material.opacity = 0.35 * introE;
      lineGlows.forEach((sp, i) => { sp.material.opacity = (0.08 + 0.05 * Math.sin(t * 1.5 + i)) * introE; });

      trailHist.unshift(pos.clone());
      if (trailHist.length > TRAIL) trailHist.pop();
      for (let i = 0; i < TRAIL; i++) {
        const p = trailHist[i] || trailHist[trailHist.length - 1] || pos;
        trailArr[i * 3] = p.x; trailArr[i * 3 + 1] = p.y; trailArr[i * 3 + 2] = p.z;
        trail2Arr[i * 3] = p.x; trail2Arr[i * 3 + 1] = p.y + 0.05; trail2Arr[i * 3 + 2] = p.z;
        const fade = Math.pow(1 - i / TRAIL, 1.4);
        trailCol[i * 3] = fade; trailCol[i * 3 + 1] = 0.18 * fade; trailCol[i * 3 + 2] = 0.12 * fade;
      }
      trailGeo.attributes.position.needsUpdate = true;
      trailGeo.attributes.color.needsUpdate = true;
      trail2Geo.attributes.position.needsUpdate = true;
      trail2Geo.attributes.color.needsUpdate = true;
      trailMat.opacity = 0.95 * introE;
      (trail2.material as THREE.LineBasicMaterial).opacity = 0.5 * introE;

      // smooth, Apple-like eased parallax (low lerp factor = gentle settle)
      tx += (mx * 0.45 - tx) * 0.03;
      ty += (my * 0.45 - ty) * 0.03;
      globe.rotation.x = ty * 0.5;
      root.position.x = -tx * 0.7;
      root.position.y = ty * 0.4;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => { camera.aspect = w() / h(); camera.updateProjectionMatrix(); renderer.setSize(w(), h()); };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      nodeGeo.dispose(); innerGeo.dispose(); lineGeo.dispose(); pulseGeo.dispose(); partGeo.dispose();
      trailGeo.dispose(); trail2Geo.dispose();
      dotTex.dispose(); glowTex.dispose(); carTex.dispose(); haloTex.dispose(); softGlowTex.dispose();
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={ref} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} aria-hidden />;
}
