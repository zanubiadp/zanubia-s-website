import { useEffect, useMemo, useRef, useState } from 'react';
import { forceSimulation, forceLink, forceManyBody, forceCenter, forceCollide, forceX, forceY } from 'd3-force';

/**
 * Interactive force-directed graph of interests, projects and posts.
 * Nodes and links are computed at build time and passed in as props.
 * Drag nodes, hover to highlight neighbours, click a project/post to open it.
 * Colours come from CSS variables, so it follows light/dark mode automatically.
 */
const RADIUS = { interest: 9, project: 7, post: 5 };

export default function KnowledgeGraph({ nodes: inputNodes, links: inputLinks, height: fixedHeight = 560, fill = false }) {
  // fill: take the height of the parent box instead of a fixed height
  const wrapRef = useRef(null);
  const simRef = useRef(null);
  const [width, setWidth] = useState(900);
  const [measuredHeight, setMeasuredHeight] = useState(fixedHeight);
  const height = fill ? measuredHeight : fixedHeight;
  const [, setTick] = useState(0);
  const [hover, setHover] = useState(null);

  // Copy props so d3 can mutate positions freely
  const { nodes, links } = useMemo(
    () => ({ nodes: inputNodes.map((n) => ({ ...n })), links: inputLinks.map((l) => ({ ...l })) }),
    [inputNodes, inputLinks],
  );

  const neighbours = useMemo(() => {
    const m = new Map(nodes.map((n) => [n.id, new Set([n.id])]));
    for (const l of inputLinks) {
      m.get(l.source)?.add(l.target);
      m.get(l.target)?.add(l.source);
    }
    return m;
  }, [nodes, inputLinks]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      setWidth(Math.max(320, e.contentRect.width));
      if (fill) setMeasuredHeight(Math.max(220, e.contentRect.height));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [fill]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sim = forceSimulation(nodes)
      .force('link', forceLink(links).id((d) => d.id).distance((l) => (l.source.kind === 'interest' && l.target.kind === 'interest' ? 170 : 95)).strength(0.5))
      .force('charge', forceManyBody().strength(-380))
      .force('center', forceCenter(width / 2, height / 2))
      .force('x', forceX(width / 2).strength(0.04))
      .force('y', forceY(height / 2).strength(0.06))
      .force('collide', forceCollide().radius((d) => RADIUS[d.kind] + 18))
      .on('tick', () => setTick((t) => t + 1));
    if (reduced) {
      sim.stop();
      for (let i = 0; i < 300; i++) sim.tick();
      setTick((t) => t + 1);
    }
    simRef.current = sim;
    return () => sim.stop();
  }, [nodes, links, width, height]);

  // Dragging with pointer events (works for mouse and touch)
  function startDrag(e, node) {
    e.preventDefault();
    const svg = e.currentTarget.ownerSVGElement;
    const sim = simRef.current;
    const pt = (ev) => {
      const r = svg.getBoundingClientRect();
      return [((ev.clientX - r.left) / r.width) * width, ((ev.clientY - r.top) / r.height) * height];
    };
    let moved = false;
    sim.alphaTarget(0.3).restart();
    const move = (ev) => {
      moved = true;
      [node.fx, node.fy] = pt(ev);
    };
    const up = () => {
      sim.alphaTarget(0);
      node.fx = node.fy = null;
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      if (!moved && node.href) window.location.href = node.href;
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  }

  const active = hover ? neighbours.get(hover) : null;
  const dim = (id) => (active && !active.has(id) ? 0.15 : 1);

  return (
    <div style={fill ? { width: '100%', height: '100%', display: 'flex', flexDirection: 'column' } : { width: '100%' }}>
      <div ref={wrapRef} style={fill ? { flex: 1, minHeight: 0 } : undefined}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height={height}
        role="img"
        aria-label="Graph connecting my interests, projects and posts"
        style={{ touchAction: 'none', userSelect: 'none', overflow: 'visible' }}
      >
        <g>
          {links.map((l, i) => (
            <line
              key={i}
              x1={l.source.x} y1={l.source.y} x2={l.target.x} y2={l.target.y}
              stroke="var(--text-3)"
              strokeOpacity={active ? (active.has(l.source.id) && active.has(l.target.id) ? 0.7 : 0.06) : 0.28}
              strokeWidth={1}
            />
          ))}
        </g>
        <g>
          {nodes.map((n) => (
            <g
              key={n.id}
              transform={`translate(${n.x ?? 0},${n.y ?? 0})`}
              style={{ cursor: n.href ? 'pointer' : 'grab', opacity: dim(n.id), transition: 'opacity 0.2s' }}
              onPointerDown={(e) => startDrag(e, n)}
              onPointerEnter={() => setHover(n.id)}
              onPointerLeave={() => setHover(null)}
            >
              <circle
                r={RADIUS[n.kind] + (hover === n.id ? 3 : 0)}
                fill={n.kind === 'interest' ? 'var(--accent)' : n.kind === 'project' ? 'var(--fresh)' : 'var(--surface)'}
                stroke={n.kind === 'post' ? 'var(--text-2)' : 'none'}
                strokeWidth={1.5}
                style={{ transition: 'r 0.2s' }}
              />
              {(n.kind !== 'post' || hover === n.id || (active && active.has(n.id))) && (
                <text
                  y={-(RADIUS[n.kind] + 8)}
                  textAnchor="middle"
                  fill="var(--text)"
                  fontSize={n.kind === 'interest' ? 13 : 11.5}
                  fontWeight={n.kind === 'interest' ? 600 : 400}
                  style={{ pointerEvents: 'none', paintOrder: 'stroke', stroke: 'var(--bg)', strokeWidth: 4 }}
                >
                  {n.label}
                </text>
              )}
            </g>
          ))}
        </g>
      </svg>
      </div>
      <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', fontSize: '0.8rem', color: 'var(--text-2)', marginTop: '0.75rem' }}>
        <Legend color="var(--accent)" label="Interest" />
        <Legend color="var(--fresh)" label="Project" />
        <Legend color="var(--surface)" stroke="var(--text-2)" label="Post" />
        <span>Drag to play, click a project or post to open it.</span>
      </div>
    </div>
  );
}

function Legend({ color, stroke, label }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
      <span style={{ width: 10, height: 10, borderRadius: '50%', background: color, border: stroke ? `1.5px solid ${stroke}` : 'none' }} />
      {label}
    </span>
  );
}
