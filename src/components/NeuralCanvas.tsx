import React, { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../utils";

// Feed-forward network whose input nodes are projects.
// While training, signals flow from the active input to the single "release" output.
const HIDDEN = [5, 6, 5];

type Node = { x: number; y: number; act: number };
type Edge = { a: number; b: number };
type Pulse = { e: number; t: number; speed: number };

type Props = {
  inputs: number;
  active: number;
  released: boolean;
  running?: boolean;
  rowH: number;
  outPad?: number; // right padding: where the output node sits
  hideOutput?: boolean; // let an HTML element (the orb) stand in for the output node
  labelWires?: boolean; // draw wires in from the labels on the left (off when labels live elsewhere)
  onSelect?: (i: number) => void;
};

const dist = (a: { x: number; y: number }, b: { x: number; y: number }) =>
  Math.hypot(a.x - b.x, a.y - b.y);

function NeuralCanvas({
  inputs,
  active,
  released,
  running = true,
  rowH,
  outPad = 16,
  hideOutput = false,
  labelWires = true,
  onSelect,
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const state = useRef({ active, released, running, labelWires, onSelect });
  state.current = { active, released, running, labelWires, onSelect };

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const css = getComputedStyle(document.documentElement);
    const A = css.getPropertyValue("--accent-rgb").trim() || "139, 120, 255";
    const F = css.getPropertyValue("--fg-rgb").trim() || "236, 236, 244";
    const OK = css.getPropertyValue("--ok-rgb").trim() || "63, 182, 122";
    const NODE_BG = css.getPropertyValue("--panel-2").trim() || "#19191f";

    const LAYERS = [inputs, ...HIDDEN, 1];
    const reduce = prefersReducedMotion();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    let spawnAt = 0;
    let clock = 0;
    let visible = true;
    let lastActive = -1;
    let nodes: Node[] = [];
    let edges: Edge[] = [];
    let outgoing: number[][] = [];
    let pulses: Pulse[] = [];
    const layerStart: number[] = [];
    const mouse = { x: -1e4, y: -1e4 };
    const outIdx = () => nodes.length - 1;

    const layout = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes = [];
      edges = [];
      outgoing = [];
      pulses = [];
      layerStart.length = 0;

      const padL = 18; // room for the active input's glow
      const padR = outPad;
      const padY = 16;
      LAYERS.forEach((count, li) => {
        layerStart.push(nodes.length);
        const x = padL + (w - padL - padR) * (li / (LAYERS.length - 1));
        // input rows line up with the HTML labels beside the canvas
        const span = li === 0 ? count * rowH : Math.min(h - 2 * padY, count * Math.max(30, rowH * 0.85));
        for (let i = 0; i < count; i++) {
          nodes.push({ x, y: h / 2 - span / 2 + span * ((i + 0.5) / count), act: 0 });
          outgoing.push([]);
        }
      });
      for (let li = 0; li < LAYERS.length - 1; li++) {
        for (let a = 0; a < LAYERS[li]; a++) {
          for (let b = 0; b < LAYERS[li + 1]; b++) {
            const ai = layerStart[li] + a;
            outgoing[ai].push(edges.length);
            edges.push({ a: ai, b: layerStart[li + 1] + b });
          }
        }
      }
    };

    const fire = (idx: number, strength: number) => {
      nodes[idx].act = Math.min(1, nodes[idx].act + strength);
      const outs = outgoing[idx];
      if (!outs.length) return;
      const k = Math.random() < 0.45 ? 2 : 1;
      for (let i = 0; i < k; i++) {
        pulses.push({
          e: outs[Math.floor(Math.random() * outs.length)],
          t: 0,
          speed: 1 / (420 + Math.random() * 300),
        });
      }
    };

    const hoveredInput = () => {
      for (let i = 0; i < inputs; i++) if (dist(nodes[i], mouse) < 14) return i;
      return -1;
    };

    const draw = () => {
      const { active: act, released: rel, labelWires: wires } = state.current;
      ctx.clearRect(0, 0, w, h);

      // input wires coming in from the labels
      for (let i = 0; wires && i < inputs; i++) {
        const n = nodes[i];
        ctx.strokeStyle = i === act ? `rgba(${A},0.75)` : `rgba(${F},0.1)`;
        ctx.lineWidth = i === act ? 1.4 : 1;
        ctx.beginPath();
        ctx.moveTo(0, n.y);
        ctx.lineTo(n.x, n.y);
        ctx.stroke();
      }

      ctx.lineWidth = 1;
      for (const e of edges) {
        const P = nodes[e.a];
        const Q = nodes[e.b];
        const fromActive = e.a === act;
        const near = Math.min(dist(P, mouse), dist(Q, mouse)) < 36;
        ctx.strokeStyle =
          fromActive || near
            ? `rgba(${A},${fromActive ? 0.3 : 0.4})`
            : e.a < inputs
            ? `rgba(${F},0.05)`
            : `rgba(${F},0.09)`;
        ctx.beginPath();
        ctx.moveTo(P.x, P.y);
        ctx.lineTo(Q.x, Q.y);
        ctx.stroke();
      }

      for (const p of pulses) {
        const { a, b } = edges[p.e];
        const P = nodes[a];
        const Q = nodes[b];
        const t0 = Math.max(0, p.t - 0.3);
        ctx.strokeStyle = `rgba(${A},0.6)`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(P.x + (Q.x - P.x) * t0, P.y + (Q.y - P.y) * t0);
        ctx.lineTo(P.x + (Q.x - P.x) * p.t, P.y + (Q.y - P.y) * p.t);
        ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(P.x + (Q.x - P.x) * p.t, P.y + (Q.y - P.y) * p.t, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      nodes.forEach((n, i) => {
        const isOut = i === outIdx();
        if (isOut && hideOutput) return;
        const isActiveInput = i === act;
        let a = Math.max(n.act, dist(n, mouse) < 14 ? 1 : 0, isActiveInput ? 1 : 0);
        let rgb = A;
        let r = 4;
        if (isOut) {
          r = 6;
          if (rel) {
            rgb = OK;
            a = 1;
            // breathing halo on the released output
            const halo = 12 + Math.sin(clock / 380) * 3;
            ctx.strokeStyle = `rgba(${OK},0.35)`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(n.x, n.y, halo, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
        if (a > 0.03) {
          ctx.fillStyle = `rgba(${rgb},${0.18 * a})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, r + 1 + 9 * a, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = a > 0.05 ? `rgba(${rgb},${0.35 + 0.65 * a})` : NODE_BG;
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = a > 0.05 ? `rgba(${rgb},1)` : `rgba(${F},0.3)`;
        ctx.stroke();
      });
    };

    const frame = (time: number) => {
      const dt = Math.min(48, last ? time - last : 16);
      last = time;
      clock += dt;
      const { active: act, released: rel, running: run } = state.current;

      if (act !== lastActive) {
        lastActive = act;
        pulses = [];
        nodes.forEach((n) => (n.act = 0));
      }

      if (run) {
        if (!rel && time - spawnAt > 230) {
          spawnAt = time;
          fire(act, 1);
        }
        const arrived: Pulse[] = [];
        for (const p of pulses) {
          p.t += dt * p.speed;
          if (p.t >= 1) arrived.push(p);
        }
        pulses = pulses.filter((p) => p.t < 1).slice(-90);
        if (!rel) arrived.forEach((p) => fire(edges[p.e].b, 0.75));
        const decay = Math.pow(0.94, dt / 16);
        nodes.forEach((n, i) => {
          if (i !== act) n.act *= decay;
        });
      }
      draw();
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      last = 0;
      if (!reduce && visible) raf = requestAnimationFrame(frame);
    };

    layout();
    draw();
    start();

    let resizeRaf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        layout();
        draw();
      });
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else cancelAnimationFrame(raf);
    });
    io.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      canvas.style.cursor = hoveredInput() >= 0 ? "pointer" : "default";
      if (reduce) draw();
    };
    const onLeave = () => {
      mouse.x = mouse.y = -1e4;
      if (reduce) draw();
    };
    const onDown = () => {
      const i = hoveredInput();
      if (i >= 0) state.current.onSelect?.(i);
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointerdown", onDown);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(resizeRaf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerdown", onDown);
    };
  }, [inputs, rowH, outPad, hideOutput]);

  // With reduced motion there is no animation loop; the parent remounts this (via key) on change.
  return <canvas ref={ref} className="neural-canvas" aria-hidden="true" />;
}

export default NeuralCanvas;
