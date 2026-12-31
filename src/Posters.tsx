import type {Project} from './content';

const L = {fontFamily: 'Limelight, serif'}, G = {fontFamily: '"League Gothic", Impact, sans-serif'}, Y = {fontFamily: 'Yesteryear, cursive'};
const rays = (n: number, cx: number, cy: number, r: number) => Array.from({length: n}, (_, i) => {
  const a = (i * 2 * Math.PI) / n - Math.PI / (2 * n), b = a + Math.PI / n;
  return `M${cx} ${cy}L${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}L${(cx + r * Math.cos(b)).toFixed(1)} ${(cy + r * Math.sin(b)).toFixed(1)}Z`;
}).join('');

function TripTitle() {
  return <>
    <text x="200" y="68" textAnchor="middle" fontSize="42" fill="#fbefd0" style={L} textLength="300" lengthAdjust="spacingAndGlyphs">The Price of</text>
    <text x="200" y="132" textAnchor="middle" fontSize="66" fill="#f3b23f" style={L} textLength="352" lengthAdjust="spacingAndGlyphs">Departure</text>
    <text x="200" y="578" textAnchor="middle" fontSize="27" fill="#fbefd0" stroke="#0a1b22" strokeWidth="6" strokeLinejoin="round" paintOrder="stroke" style={G} letterSpacing="1">Every trip has its number</text>
  </>;
}

function Trip() {
  return <>
    <rect width="400" height="600" fill="#0f4a50" />
    <path d={rays(22, 200, 330, 560)} fill="#17646a" />
    <circle cx="200" cy="330" r="138" fill="#f3b23f" /><circle cx="200" cy="330" r="112" fill="#f7cd78" />
    {/* skyline */}
    <path d="M0 600V452h34v-38h30v52h22v-78h12v-26h10v26h12v98h26v-46h36v64h32V424h14l12-30 12 30h14v66h30v-50h34v-34h28v58h22v-30h50v156z" fill="#0a2b30" />
    <g fill="#f3b23f">{[[44, 430], [44, 450], [102, 410], [102, 434], [160, 470], [176, 470], [228, 446], [228, 470], [300, 456], [300, 480], [366, 470], [382, 494]].map(([x, y]) => <rect key={x + '-' + y} x={x} y={y} width="6" height="9" />)}</g>
    {/* airliner, climbing toward us */}
    <g transform="translate(200 282) rotate(-7)">
      <path d="M-186 34L-20-10h40L186 34v9L18 26h-36L-186 43z" fill="#0a2b30" />
      <path d="M-62 20L-10 8h20l52 12v6H-62z" fill="#17646a" />
      <path d="M-5-92h10l7 66h-24z" fill="#7d1524" />
      <ellipse rx="29" ry="34" fill="#fbefd0" /><path d="M-20-10q20-13 40 0l-4 10q-16-7-32 0z" fill="#0a2b30" />
      {[-112, -62, 62, 112].map(x => <g key={x} transform={`translate(${x} ${Math.abs(x) * 0.13 + 14})`}><circle r="14" fill="#fbefd0" /><circle r="6" fill="#7d1524" /><path d="M-24 0h48" stroke="#0a2b30" strokeWidth="3" transform={`rotate(${x})`} /></g>)}
    </g>
    <TripTitle />
  </>;
}

function Scheduler() {
  const h = [6, 8, 5, 9, 7, 4, 6], c = ['#e9c46a', '#93b5c6', '#e9c46a', '#fbefd0', '#93b5c6', '#e9c46a', '#fbefd0'];
  return <>
    <rect width="400" height="600" fill="#131f3d" />
    <path d="M400 0L120 600H-60L250 0z" fill="#1d2d56" />
    <circle cx="292" cy="236" r="62" fill="#fbefd0" />
    <path d="M292 236v-40M292 236l26 16" stroke="#131f3d" strokeWidth="6" strokeLinecap="round" />
    {h.map((n, d) => <g key={d} transform={`translate(${14 + d * 54} 0)`}>
      <rect y={548 - n * 32} width="48" height={n * 32 + 60} fill="#0a1228" />
      {Array.from({length: n}, (_, i) => <rect key={i} x="5" y={548 - i * 32 - 26} width="38" height="20" fill={(i * 3 + d) % 4 === 0 ? '#24376b' : c[(i + d) % 7]} opacity={(i * 3 + d) % 4 === 0 ? 1 : 0.92} />)}
      <text x="24" y="578" textAnchor="middle" fontSize="26" fill="#fbefd0" style={G}>{'MTWTFSS'[d]}</text>
    </g>)}
    <g transform="translate(196 206) rotate(24)"><rect x="-32" y="-17" width="64" height="34" fill="#d8323c" /></g>
    <path d="M150 116l12 34M182 104l8 42M214 112l2 30" stroke="#d8323c" strokeWidth="4" strokeLinecap="round" />
    <text x="22" y="62" fontSize="58" fill="#fbefd0" style={G} textLength="196" lengthAdjust="spacingAndGlyphs">THE WEEK</text>
    <text x="22" y="98" fontSize="34" fill="#fbefd0" style={G} textLength="98" lengthAdjust="spacingAndGlyphs">THAT GOT</text>
    <text x="378" y="98" textAnchor="end" fontSize="98" fill="#d8323c" style={G} textLength="146" lengthAdjust="spacingAndGlyphs">AWAY</text>
  </>;
}

function Doodles() {
  return <>
    <rect width="400" height="600" fill="#e2622b" />
    <path d={rays(9, 200, 300, 620)} fill="#d4501f" />
    <path d="M200 440q-14 60 12 92q22 28-6 52" fill="none" stroke="#1c1210" strokeWidth="17" strokeLinecap="round" />
    <path d="M74 246L62 118q-1-12 9-7l86 52zM326 246l12-128q1-12-9-7l-86 52z" fill="#1c1210" />
    <path d="M88 204l-7-62 44 27zM312 204l7-62-44 27z" fill="#f2a65a" />
    <circle cx="200" cy="304" r="150" fill="#1c1210" /><circle cx="200" cy="304" r="120" fill="#fbefd0" />
    {Array.from({length: 12}, (_, i) => <path key={i} d={i % 3 ? 'M0-112v10' : 'M0-112v20'} stroke="#1c1210" strokeWidth={i % 3 ? 4 : 8} transform={`translate(200 304) rotate(${i * 30})`} />)}
    <ellipse cx="152" cy="276" rx="22" ry="26" fill="#1c1210" /><ellipse cx="248" cy="276" rx="22" ry="26" fill="#1c1210" />
    <ellipse cx="152" cy="276" rx="5" ry="20" fill="#f3b23f" /><ellipse cx="248" cy="276" rx="5" ry="20" fill="#f3b23f" />
    <path d="M200 322l-60 40M200 322l84 20" stroke="#a8182b" strokeWidth="9" strokeLinecap="round" /><circle cx="200" cy="320" r="12" fill="#a8182b" />
    <path d="M44 318l66 5M42 352l70-9M356 318l-66 5M358 352l-70-9" stroke="#fbefd0" strokeWidth="3" strokeLinecap="round" opacity=".9" />
    <text x="200" y="66" textAnchor="middle" fontSize="50" fill="#fbefd0" style={L} textLength="250" lengthAdjust="spacingAndGlyphs">Nine Lives</text>
    <text x="36" y="558" fontSize="60" fill="#1c1210" style={L} textLength="124" lengthAdjust="spacingAndGlyphs">O’Cl</text>
    <text x="246" y="558" fontSize="60" fill="#1c1210" style={L} textLength="116" lengthAdjust="spacingAndGlyphs">ock</text>
  </>;
}

function Golf() {
  return <>
    <rect width="400" height="600" fill="#f4c56a" />
    <circle cx="286" cy="236" r="92" fill="#e8663d" />
    <path d="M0 300q90-52 190-14t210-22v336H0z" fill="#8fae5d" />
    <path d="M0 356q130-60 250-8t150-10v262H0z" fill="#4f8a4c" />
    <path d="M0 440q160-70 400 6v154H0z" fill="#1f5a3c" />
    <path d="M322 336V222" stroke="#fbefd0" strokeWidth="4" /><path d="M322 222l-46 15 46 17z" fill="#a8182b" />
    <ellipse cx="322" cy="338" rx="22" ry="5" fill="#1f5a3c" />
    <path d="M128 430C120 230 230 130 312 322" fill="none" stroke="#fbefd0" strokeWidth="5" strokeDasharray="2 14" strokeLinecap="round" />
    <path d="M100 516h56l-20 18-5 66h-6l-5-66z" fill="#a8182b" />
    <circle cx="128" cy="462" r="58" fill="#fbefd0" /><path d="M128 404a58 58 0 0 1 0 116a74 74 0 0 0 0-116z" fill="#e2cfa3" />
    <g fill="#d3bd8c">{[[98, 440], [118, 432], [92, 462], [112, 456], [132, 452], [100, 484], [122, 478], [140, 474], [116, 500], [138, 496]].map(([x, y]) => <circle key={x + '' + y} cx={x} cy={y} r="4.5" />)}</g>
    <text x="28" y="98" fontSize="92" fill="#7d1524" style={Y} transform="rotate(-5 28 98)" textLength="190" lengthAdjust="spacingAndGlyphs">Drive</text>
    <text x="96" y="164" fontSize="72" fill="#1f3a2c" style={Y} transform="rotate(-5 96 164)" textLength="230" lengthAdjust="spacingAndGlyphs">for Show</text>
    <text x="376" y="572" textAnchor="end" fontSize="27" fill="#fbefd0" style={G} letterSpacing=".8">Putting had it coming</text>
  </>;
}

function Spotify() {
  return <>
    <rect width="400" height="600" fill="#8d1748" />
    {[330, 270, 210, 150].map((r, i) => <circle key={r} cx="200" cy="246" r={r} fill={['#a31c52', '#bd2a5c', '#db4a63', '#f0846a'][i]} />)}
    <path d="M192 356h16v190h-16z" fill="#240a1c" /><path d="M118 600q0-46 82-52q82 6 82 52z" fill="#240a1c" />
    <path d="M112 232v24a88 88 0 0 0 176 0v-24" fill="none" stroke="#240a1c" strokeWidth="13" />
    <rect x="134" y="104" width="132" height="222" rx="66" fill="#fbefd0" />
    <path d="M200 104a66 66 0 0 1 66 66v90a66 66 0 0 1-66 66z" fill="#e4c998" />
    {[150, 172, 194, 238, 260, 282].map(y => <rect key={y} x="150" y={y} width="100" height="10" rx="5" fill="#240a1c" />)}
    <rect x="128" y="210" width="144" height="20" fill="#f3b23f" />
    <path d="M194 122h12v196h-12z" fill="#fbefd0" />
    <text x="200" y="442" textAnchor="middle" fontSize="126" fill="#fbefd0" style={G} textLength="330" lengthAdjust="spacingAndGlyphs">TURN IT</text>
    <text x="200" y="578" textAnchor="middle" fontSize="164" fill="#f3b23f" style={G} textLength="330" lengthAdjust="spacingAndGlyphs">UP</text>
  </>;
}

const ART: Record<string, () => React.JSX.Element> = {trip: Trip, scheduler: Scheduler, doodles: Doodles, golf: Golf, spotify: Spotify};

// Lettering that sits on top of painted art.
const TITLES: Record<string, () => React.JSX.Element> = {trip: TripTitle};

export function Poster({p}: {p: Project}) {
  const Title = TITLES[p.id];
  if (p.art) return <svg className="poster" viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Movie poster: ${p.title}`}>
    <image href={p.art} width="400" height="600" preserveAspectRatio="xMidYMid slice" />{Title && <Title />}</svg>;
  const Art = ART[p.id];
  return <svg className="poster" viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Movie poster: ${p.title}`}><Art /></svg>;
}
