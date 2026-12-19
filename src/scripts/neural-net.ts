/**
 * Full-screen animated neural network for the hero.
 * Signals enter at the input layer and travel forward layer by layer.
 * Hovering a neuron highlights its connections; clicking fires it.
 */

interface Node {
  x: number;
  y: number;
  layer: number;
  act: number;
  phase: number;
  last: boolean;
  out: Edge[];
}
interface Edge {
  a: Node;
  b: Node;
  w: number;
}
interface Pulse {
  e: Edge;
  p: number;
  v: number;
}

const MAX_PULSES = 70;
const FIRE_EVERY_MS = 900;

export function startNeuralNet(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  const hero = canvas.parentElement;
  if (!ctx || !hero) return;

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const colors = { node: '', pos: '', neg: '', pulse: '' };
  let nodes: Node[] = [];
  let edges: Edge[] = [];
  let pulses: Pulse[] = [];
  let W = 0;
  let H = 0;
  let mouse: { x: number; y: number } | null = null;
  let running = true;
  const t0 = performance.now();

  const readColors = () => {
    const css = getComputedStyle(document.documentElement);
    const v = (name: string) => css.getPropertyValue(name).trim();
    colors.node = v('--c-node');
    colors.pos = v('--c-edge-pos');
    colors.neg = v('--c-edge-neg');
    colors.pulse = v('--c-pulse');
    if (still && nodes.length) draw(performance.now());
  };

  const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

  const build = () => {
    const dpr = devicePixelRatio || 1;
    W = hero.clientWidth;
    H = hero.clientHeight;
    if (!W || !H) return;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const layers = Math.max(4, Math.min(9, Math.round(W / 170)));
    const perLayer = Math.max(5, Math.min(11, Math.round(H / 75)));
    nodes = [];
    edges = [];
    pulses = [];
    for (let l = 0; l < layers; l++) {
      const n = l === 0 || l === layers - 1 ? Math.max(3, perLayer - 4) : perLayer - (l % 2);
      for (let i = 0; i < n; i++) {
        nodes.push({
          x: W * (0.06 + (0.88 * l) / (layers - 1)) + (Math.random() - 0.5) * 20,
          y: H * (0.12 + 0.76 * (n === 1 ? 0.5 : i / (n - 1))) + (Math.random() - 0.5) * 18,
          layer: l,
          act: 0,
          phase: Math.random() * Math.PI * 2,
          last: l === layers - 1,
          out: [],
        });
      }
    }
    for (const a of nodes)
      for (const b of nodes)
        if (b.layer === a.layer + 1 && Math.random() < 0.7) edges.push({ a, b, w: Math.random() * 2 - 1 });
    // Every neuron gets at least one input and one output so signals can cross the whole net.
    for (const n of nodes) {
      const next = nodes.filter((b) => b.layer === n.layer + 1);
      const prev = nodes.filter((b) => b.layer === n.layer - 1);
      if (next.length && !edges.some((e) => e.a === n)) edges.push({ a: n, b: pick(next), w: 0.5 });
      if (prev.length && !edges.some((e) => e.b === n)) edges.push({ a: pick(prev), b: n, w: 0.5 });
    }
    for (const n of nodes) n.out = edges.filter((e) => e.a === n);
    if (still) draw(performance.now());
  };

  const send = (n: Node) => {
    if (!n.out.length) return;
    const k = Math.random() < 0.15 ? 2 : 1;
    for (let i = 0; i < k; i++) pulses.push({ e: pick(n.out), p: 0, v: 0.01 + Math.random() * 0.008 });
  };

  const fire = (n?: Node) => {
    const node = n ?? pick(nodes.filter((k) => k.layer === 0));
    if (!node) return;
    node.act = 1;
    send(node);
  };

  const nearest = (radius: number) => {
    if (!mouse) return null;
    let best: Node | null = null;
    let bestD = radius;
    for (const n of nodes) {
      const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
      if (d < bestD) {
        best = n;
        bestD = d;
      }
    }
    return best;
  };

  function draw(now: number) {
    const t = (now - t0) / 1000;
    ctx!.clearRect(0, 0, W, H);
    const near = nearest(90);

    for (const e of edges) {
      const hl = near && (e.a === near || e.b === near);
      ctx!.strokeStyle = hl ? colors.pulse : e.w > 0 ? colors.pos : colors.neg;
      ctx!.globalAlpha = hl ? 0.85 : 0.06 + Math.abs(e.w) * 0.1;
      ctx!.lineWidth = hl ? 1.6 : 1;
      ctx!.beginPath();
      ctx!.moveTo(e.a.x, e.a.y);
      ctx!.lineTo(e.b.x, e.b.y);
      ctx!.stroke();
    }

    ctx!.globalAlpha = 1;
    ctx!.fillStyle = colors.pulse;
    ctx!.shadowColor = colors.pulse;
    ctx!.shadowBlur = 12;
    const arrived: Node[] = [];
    pulses = pulses.filter((q) => {
      q.p += q.v;
      if (q.p >= 1) {
        arrived.push(q.e.b);
        return false;
      }
      ctx!.beginPath();
      ctx!.arc(q.e.a.x + (q.e.b.x - q.e.a.x) * q.p, q.e.a.y + (q.e.b.y - q.e.a.y) * q.p, 2.2, 0, Math.PI * 2);
      ctx!.fill();
      return true;
    });
    ctx!.shadowBlur = 0;
    for (const n of arrived) {
      if (!n.last && n.act < 0.6) send(n);
      n.act = 1;
    }
    if (pulses.length > MAX_PULSES) pulses.splice(0, pulses.length - MAX_PULSES);

    for (const n of nodes) {
      const r = 3.5 + Math.sin(t * 1.4 + n.phase) * 0.8 + n.act * 4;
      if (n.act > 0.05) {
        ctx!.globalAlpha = n.act * 0.35;
        ctx!.fillStyle = colors.pulse;
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, r * 3, 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.globalAlpha = 0.55 + n.act * 0.45;
      ctx!.fillStyle = n.act > 0.05 ? colors.pulse : colors.node;
      ctx!.beginPath();
      ctx!.arc(n.x, n.y, r, 0, Math.PI * 2);
      ctx!.fill();
      n.act *= 0.955;
    }
    ctx!.globalAlpha = 1;
    if (!still && running) requestAnimationFrame(draw);
  }

  readColors();
  new ResizeObserver(build).observe(hero);
  new MutationObserver(readColors).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  hero.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
  });
  hero.addEventListener('pointerleave', () => (mouse = null));
  hero.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a,button')) return;
    const n = nearest(Infinity);
    if (n && !still) fire(n);
  });

  // Pause the animation while the hero is off screen.
  new IntersectionObserver(([entry]) => {
    const was = running;
    running = entry.isIntersecting;
    if (running && !was && !still) requestAnimationFrame(draw);
  }).observe(hero);

  if (!still) {
    setInterval(() => running && fire(), FIRE_EVERY_MS);
    requestAnimationFrame(draw);
  }
}
