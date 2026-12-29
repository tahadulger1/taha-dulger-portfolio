export const wallpapers = ['day', 'sunset', 'night', 'snow'] as const;
export type WallpaperId = (typeof wallpapers)[number];

type Palette = {
  sky: [string, string];
  sun: string;
  cloud: string;
  sea: [string, string];
  island: string;
  hills: [string, string, string];
  bush: [string, string];
  leaf: string;
  nut: string;
  husk: string;
  stars?: boolean;
};

const palettes: Record<WallpaperId, Palette> = {
  day: {
    sky: ['#3f97ea', '#d3efff'],
    sun: '#fff2a0',
    cloud: '#ffffff',
    sea: ['#2a78c8', '#5fb4e6'],
    island: '#3f7f3a',
    hills: ['#8fd04e', '#6cbf3b', '#4f9f2a'],
    bush: ['#3f8a24', '#2f701a'],
    leaf: '#3a8420',
    nut: '#d79a55',
    husk: '#a9c95a'
  },
  sunset: {
    sky: ['#6a4fa8', '#ffb469'],
    sun: '#ffe27a',
    cloud: '#ffcfae',
    sea: ['#7a4a98', '#f09a72'],
    island: '#4a3a5c',
    hills: ['#b98a3c', '#8f7a2e', '#5f6a28'],
    bush: ['#5a5c22', '#44481c'],
    leaf: '#4f5a20',
    nut: '#e0a050',
    husk: '#a3a045'
  },
  night: {
    sky: ['#0b1540', '#2f4f96'],
    sun: '#f3f1d8',
    cloud: '#4a64a6',
    sea: ['#0c1e52', '#23427e'],
    island: '#122a3c',
    hills: ['#24604a', '#1b4c3a', '#123a2b'],
    bush: ['#0f3626', '#0a2a1d'],
    leaf: '#17492f',
    nut: '#a87a48',
    husk: '#5c7d40',
    stars: true
  },
  snow: {
    sky: ['#86a9cc', '#eef4fa'],
    sun: '#ffffff',
    cloud: '#ffffff',
    sea: ['#40698f', '#7ba3c4'],
    island: '#dfe9f2',
    hills: ['#f7fbff', '#e6eff8', '#d3e1ee'],
    bush: ['#8a7a6a', '#74665a'],
    leaf: '#5d7a52',
    nut: '#c08a50',
    husk: '#a3bd62'
  }
};

/** Tepedeki fındık ocakları; [x, y, ölçek]. Yamaç eğrisini takip eder. */
const rows: [number, number, number][] = [
  ...Array.from({length: 12}, (_, i): [number, number, number] => [640 + i * 76, 566 - Math.sin(i / 3.7) * 46, 0.55]),
  ...Array.from({length: 11}, (_, i): [number, number, number] => [690 + i * 86, 632 - Math.sin(i / 3.4) * 48, 0.8]),
  ...Array.from({length: 7}, (_, i): [number, number, number] => [900 + i * 112, 722 - Math.sin(i / 2.6) * 44, 1.1])
];

function Leaf({x, y, r, s = 1, fill}: {x: number; y: number; r: number; s?: number; fill: string}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 0C-46-18-58-66-40-104-26-128-8-134 0-150 8-134 26-128 40-104 58-66 46-18 0 0Z" fill={fill} />
      <path d="M0 0V-136M0-34l-34-24M0-34l34-24M0-68l-32-24M0-68l32-24" fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="4" />
    </g>
  );
}

function Nut({x, y, r, fill, husk}: {x: number; y: number; r: number; fill: string; husk: string}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <path d="M0-30c26 6 34 26 30 44C26 32 12 40 0 44-12 40-26 32-30 14-34-4-26-24 0-30Z" fill={fill} />
      <path d="M-12-8q-10 14-2 32" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="6" strokeLinecap="round" />
      <path d="M-36 8q-6-34 14-46l8 12 14-20 14 20 8-12q20 12 14 46-14-16-36-16T-36 8Z" fill={husk} />
    </g>
  );
}

/** Karadeniz, Giresun Adası'nı andıran bir ada ve fındık bahçeli tepeler. */
export default function Wallpaper({id, className}: {id: WallpaperId; className?: string}) {
  const p = palettes[id];
  const sky = `wp-sky-${id}`;
  const sea = `wp-sea-${id}`;

  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={sky} x2="0" y2="1">
          <stop stopColor={p.sky[0]} />
          <stop offset="1" stopColor={p.sky[1]} />
        </linearGradient>
        <linearGradient id={sea} x2="0" y2="1">
          <stop stopColor={p.sea[0]} />
          <stop offset="1" stopColor={p.sea[1]} />
        </linearGradient>
      </defs>
      <rect width="1600" height="470" fill={`url(#${sky})`} />
      {p.stars &&
        Array.from({length: 46}, (_, i) => (
          <circle key={i} cx={(i * 397) % 1600} cy={(i * 83) % 380} r={1.2 + (i % 3) * 0.6} fill="#fff" opacity={0.5 + (i % 4) * 0.15} />
        ))}
      <circle cx="1240" cy="170" r="54" fill={p.sun} />
      <circle cx="1240" cy="170" r="84" fill={p.sun} opacity=".22" />
      <g fill={p.cloud} opacity=".9">
        <path d="M330 212h196a30 30 0 0 0 2-60 48 48 0 0 0-90-18 38 38 0 0 0-66 20 30 30 0 0 0-42 58Z" />
        <path d="M850 128h134a21 21 0 0 0 0-42 34 34 0 0 0-63-11 27 27 0 0 0-46 15 21 21 0 0 0-25 38Z" />
        <path d="M1400 290h118a18 18 0 0 0 0-36 29 29 0 0 0-54-9 23 23 0 0 0-40 12 18 18 0 0 0-24 33Z" opacity=".8" />
      </g>
      <rect y="440" width="1600" height="300" fill={`url(#${sea})`} />
      <path d="M90 484h120M320 516h170M560 474h90M180 560h140M720 500h120M1180 470h150" stroke="#fff" strokeOpacity=".35" strokeWidth="4" strokeLinecap="round" />
      {/* ada */}
      <path d="M560 452q18-34 52-36 24-22 54-8 34 4 48 44Z" fill={p.island} />
      <path d="M640 408v-22h16v24" fill={p.island} />
      {/* takacı: Karadeniz teknesi */}
      <g transform="translate(300 446)">
        <path d="M0 26q46 12 104 0l14-22-24 8H22L-10 2Z" fill="#b5341f" />
        <path d="M-10 2 22 12h72l24-8" fill="none" stroke="#fff" strokeWidth="4" />
        <path d="M54 10v-20h26v22Z" fill="#fff" />
        <path d="M40 12v-46" stroke="#5a3a1c" strokeWidth="4" />
      </g>
      <path d="M0 640Q200 520 470 566T1000 530 1600 470V900H0Z" fill={p.hills[0]} />
      <path d="M0 760Q330 610 690 650T1220 570 1600 560V900H0Z" fill={p.hills[1]} />
      {rows.map(([x, y, k], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
          <path d="M-34 22c-14-10-10-34 6-38C-24-36-4-46 10-36c18-8 36 6 34 24 12 10 6 32-10 34Z" fill={p.bush[0]} />
          <path d="M-34 22c-4-4-6-8-6-14 20 12 58 12 80 0 0 8-2 12-6 14Z" fill={p.bush[1]} />
          {id === 'snow' && <path d="M-28-16C-24-36-4-46 10-36c18-8 36 6 34 24-20-10-52-12-72-4Z" fill="#fff" />}
        </g>
      ))}
      <path d="M0 860Q460 720 900 800T1600 730V900H0Z" fill={p.hills[2]} />
      {/* ön planda bir fındık dalı */}
      <path d="M1600 566q-120 10-190 96" fill="none" stroke="#7a5230" strokeWidth="14" strokeLinecap="round" />
      <Leaf x={1540} y={580} r={-62} fill={p.leaf} />
      <Leaf x={1500} y={604} r={196} s={1.05} fill={p.leaf} />
      <Leaf x={1418} y={656} r={-86} s={0.9} fill={p.leaf} />
      <Nut x={1408} y={704} r={14} fill={p.nut} husk={p.husk} />
      <Nut x={1462} y={722} r={-10} fill={p.nut} husk={p.husk} />
      <Nut x={1430} y={762} r={4} fill={p.nut} husk={p.husk} />
    </svg>
  );
}
