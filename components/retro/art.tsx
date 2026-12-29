import type {CoverId} from '@/content';

type ArtProps = {className?: string; title?: string};

function svgLabel(title?: string) {
  return title ? {role: 'img', 'aria-label': title} : {'aria-hidden': true as const, focusable: false};
}

/** Bilgisayar başındaki gözlüklü yumurta. */
export function Avatar({className, title}: ArtProps) {
  return (
    <svg viewBox="0 0 160 176" className={className} {...svgLabel(title)}>
      <rect width="160" height="176" fill="#8fd0ff" />
      <path d="M0 96 Q38 66 82 92 T160 84 V176 H0Z" fill="#6cbf3b" />
      <path d="M0 116 Q50 92 104 112 T160 108 V176 H0Z" fill="#4f9f2a" />
      <circle cx="132" cy="28" r="13" fill="#ffe14a" />
      <path d="M16 34h26a7 7 0 0 0 0-14 10 10 0 0 0-19-2 8 8 0 0 0-7 16Z" fill="#fff" />
      {/* yumurta */}
      <path d="M80 26c25 0 42 40 42 68s-18 44-42 44-42-16-42-44 17-68 42-68Z" fill="#ffe9c9" stroke="#8a5a2b" strokeWidth="3" />
      <path d="M58 48c-8 13-12 29-12 43" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      {/* gözlük */}
      <g fill="#fff" stroke="#1b1b2a" strokeWidth="4">
        <circle cx="63" cy="82" r="14" />
        <circle cx="97" cy="82" r="14" />
        <path d="M77 80q3-4 6 0M49 79l-9-4M111 79l9-4" fill="none" />
      </g>
      <circle cx="66" cy="85" r="5" fill="#1b1b2a" />
      <circle cx="94" cy="85" r="5" fill="#1b1b2a" />
      <path d="M70 105q10 9 20 0" fill="none" stroke="#8a2b1b" strokeWidth="4" strokeLinecap="round" />
      {/* masa ve monitör */}
      <rect y="146" width="160" height="30" fill="#b9793f" />
      <rect y="146" width="160" height="5" fill="#d99a5c" />
      <path d="M88 118h58l6 34H82Z" fill="#d9d4c3" stroke="#7a7564" strokeWidth="3" strokeLinejoin="round" />
      <path d="M96 125h42l3 18H93Z" fill="#bdb8a6" />
      <circle cx="117" cy="134" r="5" fill="#ffd400" />
      <path d="M18 158h52l5 11H13Z" fill="#ece7d6" stroke="#7a7564" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M21 162h46M19 165.5h50" stroke="#a8a390" strokeWidth="2" strokeDasharray="4 2" />
    </svg>
  );
}

function ErpCover() {
  const bars = [34, 52, 44, 70, 61, 88, 76];
  return (
    <>
      <rect width="480" height="300" fill="#ffd873" />
      <path d="M0 0h480L0 300Z" fill="#ffe39a" />
      <g stroke="#6b3a00" strokeWidth="4" strokeLinejoin="round">
        <rect x="44" y="40" width="300" height="214" fill="#fff" />
        <rect x="44" y="40" width="300" height="34" fill="#d9481c" />
      </g>
      <g fill="#fff">
        <rect x="58" y="51" width="70" height="12" />
        <rect x="286" y="51" width="12" height="12" opacity=".7" />
        <rect x="306" y="51" width="12" height="12" opacity=".7" />
      </g>
      <g fill="#fff4d6" stroke="#d8b36a" strokeWidth="2">
        <rect x="60" y="88" width="82" height="42" />
        <rect x="153" y="88" width="82" height="42" />
        <rect x="246" y="88" width="82" height="42" />
      </g>
      <g fill="#a8794a">
        <rect x="69" y="97" width="40" height="6" />
        <rect x="162" y="97" width="32" height="6" />
        <rect x="255" y="97" width="46" height="6" />
      </g>
      <rect x="69" y="110" width="58" height="11" fill="#c40000" />
      <rect x="162" y="110" width="44" height="11" fill="#1c5fd1" />
      <rect x="255" y="110" width="52" height="11" fill="#2f8a1c" />
      {bars.map((h, i) => (
        <rect key={i} x={66 + i * 38} y={240 - h} width="24" height={h} fill={i === 5 ? '#d9481c' : '#ffb400'} stroke="#6b3a00" strokeWidth="2" />
      ))}
      <path d="M58 240h272" stroke="#6b3a00" strokeWidth="3" />
      {/* viyol ve yumurtalar */}
      {[0, 1, 2].map((i) => (
        <path key={i} d="M0 0c14 0 24 24 24 40s-10 25-24 25-24-9-24-25S-14 0 0 0Z" transform={`translate(${330 + i * 48} ${i === 1 ? 172 : 180})`} fill={i === 1 ? '#fff' : '#f6c995'} stroke="#6b3a00" strokeWidth="4" />
      ))}
      <path d="M296 222q17 20 34 0 14 20 48 0 14 20 48 0 14 20 32 0l-10 48H306Z" fill="#b98a55" stroke="#6b3a00" strokeWidth="4" strokeLinejoin="round" />
    </>
  );
}

function PlannerCover() {
  return (
    <>
      <rect width="480" height="300" fill="#a9d8ff" />
      <path d="M0 210Q120 170 240 206T480 190V300H0Z" fill="#7cc04a" />
      <g transform="rotate(-5 160 150)">
        <rect x="56" y="38" width="190" height="222" fill="#fffef2" stroke="#1b1b2a" strokeWidth="4" />
        <path d="M56 78h190M56 104h190M56 130h190M56 156h190M56 182h190M56 208h190M56 234h190" stroke="#b9d4f0" strokeWidth="2" />
        <path d="M88 38v222" stroke="#e88" strokeWidth="2" />
        <g fill="none" stroke="#00007a" strokeWidth="4" strokeLinecap="round">
          <path d="M98 74q8-14 14 0t14 0 14 0 14 0 14 0 14 0 14 0" />
          <path d="M98 100q8-14 14 0t14 0 14 0 14 0 14 0" />
          <path d="M98 126q8-14 14 0t14 0 14 0 14 0 14 0 14 0" />
          <path d="M98 152q8-14 14 0t14 0 14 0" />
        </g>
        {[60, 92, 124, 156, 188, 220].map((y) => (
          <circle key={y} cx="71" cy={y} r="5" fill="#a9d8ff" stroke="#1b1b2a" strokeWidth="2.5" />
        ))}
      </g>
      <path d="M246 132h34v-18l34 32-34 32v-18h-34Z" fill="#ffd400" stroke="#1b1b2a" strokeWidth="4" strokeLinejoin="round" />
      <g stroke="#1b1b2a" strokeWidth="4">
        <rect x="330" y="40" width="114" height="92" fill="#fff" />
        <rect x="330" y="40" width="114" height="26" fill="#c40000" />
        <path d="M352 30v18M422 30v18" strokeLinecap="round" />
      </g>
      <g fill="#cfd6e4">
        {[0, 1, 2, 3].map((c) => [0, 1].map((r) => <rect key={`${c}${r}`} x={342 + c * 24} y={78 + r * 24} width="16" height="16" />))}
      </g>
      <rect x="390" y="78" width="16" height="16" fill="#ffb400" />
      <rect x="330" y="156" width="114" height="92" fill="#fff" stroke="#1b1b2a" strokeWidth="4" />
      {[174, 198, 222].map((y, i) => (
        <g key={y}>
          <rect x="342" y={y} width="14" height="14" fill="#fff" stroke="#1b1b2a" strokeWidth="3" />
          <rect x="366" y={y + 3} width={[62, 48, 56][i]} height="8" fill="#cfd6e4" />
          {i < 2 && <path d={`M344 ${y + 6}l5 6 10-14`} fill="none" stroke="#2f8a1c" strokeWidth="4" />}
        </g>
      ))}
    </>
  );
}

function VrCover() {
  return (
    <>
      <rect width="480" height="300" fill="#ffe39a" />
      <circle cx="394" cy="66" r="34" fill="#ff9c2a" />
      <path d="M0 236h480v64H0Z" fill="#c99657" />
      <path d="M0 236h480" stroke="#6b3a00" strokeWidth="4" />
      <g stroke="#1b1b2a" strokeWidth="4" strokeLinejoin="round">
        <path d="M126 122h228v114H126Z" fill="#fff" />
        <path d="M104 126 240 40l136 86Z" fill="#c8402a" />
        <path d="M214 176h52v60h-52Z" fill="#8a5a2b" />
        <path d="M148 146h44v40h-44ZM288 146h44v40h-44Z" fill="#a9d8ff" />
        <path d="M170 146v40M148 166h44M310 146v40M288 166h44" />
      </g>
      {/* gözlük: ev de VR takıyor */}
      <g stroke="#1b1b2a" strokeWidth="4" strokeLinejoin="round">
        <path d="M128 142q-26-4-26 24M352 142q26-4 26 24" fill="none" strokeWidth="8" />
        <rect x="126" y="134" width="228" height="62" rx="18" fill="#26306b" />
        <path d="M148 148h84q8 0 8 10v6q0 16-18 16h-56q-24 0-24-18 0-14 6-14ZM332 148h-84q-8 0-8 10v6q0 16 18 16h56q24 0 24-18 0-14-6-14Z" fill="#4f7cff" />
        <path d="M158 156h28M258 156h28" stroke="#dbe6ff" strokeLinecap="round" />
      </g>
      <g stroke="#1b1b2a" strokeWidth="4" strokeLinejoin="round">
        <path d="m60 206-24 62h48Z" fill="#ff7a1a" />
        <path d="M50 234h20M44 250h32" stroke="#fff" strokeWidth="7" />
        <path d="M28 268h64" strokeLinecap="round" />
        <path d="m420 206-24 62h48Z" fill="#ff7a1a" />
        <path d="M410 234h20M404 250h32" stroke="#fff" strokeWidth="7" />
        <path d="M388 268h64" strokeLinecap="round" />
      </g>
    </>
  );
}

const covers: Record<CoverId, () => React.ReactElement> = {erp: ErpCover, planner: PlannerCover, vr: VrCover};

export function Cover({id, className, title}: ArtProps & {id: CoverId}) {
  const Art = covers[id];
  return (
    <svg viewBox="0 0 480 300" className={className} {...svgLabel(title)}>
      <Art />
    </svg>
  );
}

export function Envelope({className}: ArtProps) {
  return (
    <svg viewBox="0 0 120 92" className={className} {...svgLabel()}>
      <g stroke="#1b1b2a" strokeWidth="4" strokeLinejoin="round">
        <path d="M24 40V8h72v32" fill="#fffef2" />
        <path d="M8 34h104v52H8Z" fill="#ffd400" />
        <path d="m8 86 42-32h20l42 32" fill="#ffe66b" />
        <path d="m8 34 52 36 52-36" fill="none" />
      </g>
      <path d="M60 14a14 14 0 1 0 9 25M60 20a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm8-3v13q0 6 5 6t5-9a18 18 0 0 0-18-15" fill="none" stroke="#c40000" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
