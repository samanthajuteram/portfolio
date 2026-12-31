import {useMemo, useState} from 'react';
import {Slider} from '@astryxdesign/core/Slider';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import pga from './data/pga2018.json';
import map from './data/map.json';
import {stops} from './content';

/** Real decoded frames from the VAE, stepped with a slider. */
export function DoodleFilm() {
  const [f, setF] = useState(0), [r, setR] = useState('0');
  return <div className="film">
    <div className="screen"><div className="frame" role="img" aria-label={`Frame ${f + 1} of 10, ${f < 5 ? 'closer to a cat' : 'closer to a clock'}`}
      style={{backgroundPosition: `${(f / 9) * 100}% ${+r * 50}%`}} /></div>
    <div className="filmControls">
      <SegmentedControl label="Choose a cat" value={r} onChange={setR} layout="fill" size="lg">
        <SegmentedControlItem value="0" label="Round cat" /><SegmentedControlItem value="1" label="Tall cat" /><SegmentedControlItem value="2" label="Side view" />
      </SegmentedControl>
      <Slider label="Cat to clock" isLabelHidden min={0} max={9} value={f} onChange={(v: number) => setF(v)} valueDisplay="none"
        formatValue={v => `Frame ${v + 1} of 10`} width="100%" />
      <div className="ends" aria-hidden="true"><span>Cat</span><span>Clock</span></div>
    </div>
  </div>;
}

const P = pga as [string, number, number, number][];
const W = 760, H = 440, M = {l: 52, r: 16, t: 16, b: 64};
/** 2018 PGA Tour: strokes gained against average score. */
export function GolfChart() {
  const [k, setK] = useState('1'), [hot, setHot] = useState<number | null>(null);
  const i = +k as 1 | 2;
  const c = useMemo(() => {
    const X = (v: number) => M.l + ((v + 2.6) / 5) * (W - M.l - M.r), Yy = (v: number) => M.t + ((v - 68.4) / 6) * (H - M.t - M.b);
    const n = P.length, mx = P.reduce((s, p) => s + p[i], 0) / n, my = P.reduce((s, p) => s + p[3], 0) / n;
    let a = 0, b = 0, d = 0; for (const p of P) {a += (p[i] - mx) * (p[3] - my); b += (p[i] - mx) ** 2; d += (p[3] - my) ** 2;}
    const s = a / b, xs = P.map(p => p[i]), x0 = Math.min(...xs), x1 = Math.max(...xs);
    return {X, Yy, corr: a / Math.sqrt(b * d), line: [X(x0), Yy(my + s * (x0 - mx)), X(x1), Yy(my + s * (x1 - mx))]};
  }, [i]);
  const move = (e: React.PointerEvent<SVGSVGElement>) => {
    const q = e.currentTarget.getBoundingClientRect(), x = ((e.clientX - q.left) / q.width) * W, y = ((e.clientY - q.top) / q.height) * H;
    let best = -1, bd = 900; P.forEach((p, j) => {const dd = (c.X(p[i]) - x) ** 2 + (c.Yy(p[3]) - y) ** 2; if (dd < bd) {bd = dd; best = j;}});
    setHot(best < 0 ? null : best);
  };
  const h = hot === null ? null : P[hot];
  return <div className="golfChart">
    <SegmentedControl label="Part of the game" value={k} onChange={v => {setK(v); setHot(null);}} size="lg">
      <SegmentedControlItem value="1" label="Long game" /><SegmentedControlItem value="2" label="Short game" />
    </SegmentedControl>
    <svg viewBox={`0 0 ${W} ${H}`} onPointerMove={move} onPointerDown={move} onPointerLeave={() => setHot(null)} role="img"
      aria-label={`Scatter plot of 193 players. ${i === 1 ? 'Long' : 'Short'} game strokes gained against average score, correlation ${c.corr.toFixed(2)}.`}>
      {[69, 70, 71, 72, 73, 74].map(v => <g key={v}><path d={`M${M.l} ${c.Yy(v)}H${W - M.r}`} className="grid" /><text x={M.l - 12} y={c.Yy(v) + 6} textAnchor="end">{v}</text></g>)}
      {[-2, -1, 0, 1, 2].map(v => <text key={v} x={c.X(v)} y={H - 30} textAnchor="middle">{v > 0 ? `+${v}` : v}</text>)}
      <text x={(W + M.l) / 2} y={H - 3} textAnchor="middle">Strokes gained per round</text>
      {P.map((p, j) => <circle key={p[0]} r={j === hot ? 9 : 5} className={j === hot ? 'hot' : ''} style={{transform: `translate(${c.X(p[i])}px,${c.Yy(p[3])}px)`}} />)}
      <path d={`M${c.line[0]} ${c.line[1]}L${c.line[2]} ${c.line[3]}`} className="fit" />
    </svg>
    <p className="readout" aria-live="polite">{h ? `${h[0]}: average score ${h[3].toFixed(2)}, ${h[i] > 0 ? '+' : ''}${h[i].toFixed(2)} strokes gained` : 'Each ball is a player. Better scores sit higher. Point at one to see who it is.'}</p>
  </div>;
}

export function OriginMap() {
  const [at, setAt] = useState('irvine');
  const n = stops.findIndex(s => s.id === at), pts = map.pts as unknown as Record<string, [number, number]>;
  const arc = (a: [number, number], b: [number, number]) => `M${a}Q${(a[0] + b[0]) / 2} ${Math.min(a[1], b[1]) - 70} ${b}`;
  return <div className="origin">
    <svg viewBox="60 60 900 480" role="img" aria-label="Map of the route from Trinidad to Florida to California">
      <path d={map.land} className="land" /><path d={map.tt} className="tt" />
      {[0, 1].map(j => <path key={j} pathLength={1} className={j < n ? 'leg on' : 'leg'} d={arc(pts[stops[j].id], pts[stops[j + 1].id])} />)}
      {stops.map((s, j) => {const [x, y] = pts[s.id]; return <g key={s.id} transform={`translate(${x} ${y})`} className={j === n ? 'pin on' : 'pin'}>
        <circle r={j === n ? 13 : 8} /><text x={j === 2 ? -14 : -20} y={j === 2 ? 48 : j === 1 ? 26 : 8} textAnchor={j === 2 ? 'start' : 'end'}>{s.name}</text></g>;})}
    </svg>
    <div className="stop">
      <SegmentedControl label="Stops on the route" value={at} onChange={setAt} layout="fill" size="lg">
        {stops.map(s => <SegmentedControlItem key={s.id} value={s.id} label={s.name} />)}
      </SegmentedControl>
      <p aria-live="polite">{stops[n].text}</p>
    </div>
  </div>;
}
