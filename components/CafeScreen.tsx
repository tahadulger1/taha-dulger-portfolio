import type {ReactNode} from 'react';
import {useTranslations} from 'next-intl';

/** Yan masaların monitörü; bilerek yarısı kadraj dışında kalır. */
function Neighbour({x, no, screen, children}: {x: number; no: number; screen: string; children: ReactNode}) {
  return (
    <g transform={`translate(${x} 214)`}>
      <path d="M96 236h88l22 40H74Z" fill="#cbc4ab" />
      <rect width="280" height="240" rx="18" fill="#e4dec8" stroke="#8f886f" strokeWidth="4" />
      <rect x="24" y="22" width="232" height="176" rx="8" fill={screen} stroke="#6f6953" strokeWidth="4" />
      {children}
      <path d="M36 34h70L46 150H36Z" fill="#fff" opacity=".16" />
      <circle cx="244" cy="219" r="6" fill="#7dff5a" />
      <rect x="112" y="-46" width="56" height="42" rx="4" fill="#fff" stroke="#8f886f" strokeWidth="4" />
      <text x="140" y="-15" textAnchor="middle" fontSize="28" fontWeight="700" fill="#000080">
        {no}
      </text>
    </g>
  );
}

/** Açılış sahnesi. Sunucuda çizilir ki PC'de ilk kareden itibaren görünsün. */
export default function CafeScreen() {
  const t = useTranslations('Cafe');

  return (
    <div className="cafe" role="status">
      <span className="sr-only">
        {t('opened')} {t('enjoy')}
      </span>
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="1200" height="700" fill="#ffe9ae" />
        <path d="M0 330h1200v220H0Z" fill="#7fbde8" />
        <path d="M0 326h1200v12H0Z" fill="#fff7dc" />
        {Array.from({length: 13}, (_, i) => (
          <path key={i} d={`M${i * 100 - 6} 338v212`} stroke="#6aa9d6" strokeWidth="3" />
        ))}

        {/* tabela */}
        <g>
          <path d="M470 0v26M730 0v26" stroke="#8f886f" strokeWidth="4" />
          <rect x="400" y="24" width="400" height="58" rx="8" fill="#b00000" stroke="#700" strokeWidth="4" />
          <text x="600" y="64" textAnchor="middle" fontSize="32" fontWeight="700" letterSpacing="4" fill="#ffee6b">
            {t('sign')}
          </text>
        </g>
        {/* uyarı kâğıdı ve afiş */}
        <g transform="rotate(-3 200 110)">
          <rect x="96" y="54" width="208" height="104" fill="#fff" stroke="#c9b98a" strokeWidth="3" />
          <rect x="180" y="44" width="40" height="18" fill="#f3d98c" opacity=".9" />
          <text x="200" y="98" textAnchor="middle" fontSize="20" fontWeight="700" fill="#c40000">
            {t('notice1')}
          </text>
          <text x="200" y="130" textAnchor="middle" fontSize="20" fill="#1b1b2a">
            {t('notice2')}
          </text>
        </g>
        <g transform="rotate(2 990 110)">
          <rect x="910" y="34" width="170" height="140" fill="#8fd0ff" stroke="#fff" strokeWidth="8" />
          <path d="M914 122q46-36 84-10t78-8v66H914Z" fill="#4f9f2a" />
          <path d="M914 146q60-26 162-4v28H914Z" fill="#7cc83f" />
          <circle cx="1046" cy="66" r="14" fill="#ffe14a" />
          <path d="M986 74c15 5 21 14 20 25-2 13-11 17-20 17s-18-4-20-17c-1-11 5-20 20-25Z" fill="#c98b46" stroke="#7a4a1c" strokeWidth="3" />
          <path d="M965 97q21-11 42 0" fill="none" stroke="#7a4a1c" strokeWidth="3" />
        </g>

        {/* masa */}
        <path d="M0 500h1200v200H0Z" fill="#b9793f" />
        <path d="M0 500h1200v12H0Z" fill="#dca066" />
        <path d="M0 556q300 14 620 0t580 6M0 632q340-12 700 4t500-6" fill="none" stroke="#a5682f" strokeWidth="4" />

        <Neighbour x={24} no={6} screen="#c8a86a">
          {/* komşu masa oyunda */}
          <path d="M26 24h228v66H26Z" fill="#8cc4ea" />
          <path d="M26 74h70v-30h58v46h100v106H26Z" fill="#a98548" />
          <path d="M116 90h24v44h-24Z" fill="#5a4220" />
          <path d="M140 84v20M140 124v20M110 114h20M150 114h20" stroke="#6dff3a" strokeWidth="4" />
          <path d="m200 196 14-46 20-4 6 50Z" fill="#2c2c2c" />
          <path d="M36 180h40" stroke="#ffd400" strokeWidth="10" />
        </Neighbour>
        <Neighbour x={896} no={8} screen="#4a86c8">
          {/* öbür masa sohbette */}
          <rect x="62" y="38" width="156" height="144" fill="#fff" stroke="#16386c" strokeWidth="4" />
          <path d="M62 38h156v22H62Z" fill="#16386c" />
          <path d="M76 78h70M76 114h54" stroke="#c40000" strokeWidth="10" />
          <path d="M126 96h78M146 132h58" stroke="#2f7be0" strokeWidth="10" />
          <path d="M76 162h128" stroke="#c9d3e2" strokeWidth="14" />
        </Neighbour>

        {/* Masa 7 */}
        <path d="M530 474h140l34 52H496Z" fill="#d5ceb6" stroke="#8f886f" strokeWidth="4" strokeLinejoin="round" />
        <rect x="360" y="112" width="480" height="372" rx="24" fill="#efe9d5" stroke="#8f886f" strokeWidth="5" />
        <rect x="396" y="146" width="408" height="284" rx="12" fill="#0f4fb0" stroke="#6f6953" strokeWidth="6" />
        <circle cx="786" cy="458" r="8" fill="#7dff5a" />
        <path d="M690 458h70" stroke="#c7bfa5" strokeWidth="5" />
        <rect x="399" y="149" width="402" height="278" rx="10" fill="url(#cafe-screen)" />
        <text x="600" y="232" textAnchor="middle" fontSize="38" fontWeight="700" fill="#fff">
          {t('opened')}
        </text>
        <text x="600" y="276" textAnchor="middle" fontSize="24" fill="#ffee6b">
          {t('enjoy')}
        </text>
        <rect x="470" y="328" width="260" height="30" fill="#fff" stroke="#00005c" strokeWidth="4" />
        <g clipPath="url(#cafe-bar)">
          <g className="cafe-bar">
            {Array.from({length: 13}, (_, i) => (
              <rect key={i} x={475 + i * 19.4} y="333" width="16" height="20" fill="#4f9f2a" />
            ))}
          </g>
        </g>
        <path d="M412 164h120L432 400h-20Z" fill="#fff" opacity=".08" />

        {/* klavye, fare, çay, fındık */}
        <path d="M420 560h330l22 70H398Z" fill="#efe9d5" stroke="#8f886f" strokeWidth="5" strokeLinejoin="round" />
        <path d="M430 576h312M424 594h324M418 612h336" stroke="#b5ad93" strokeWidth="11" strokeDasharray="17 6" />
        <rect x="796" y="548" width="150" height="104" rx="10" fill="#0f4fb0" />
        <path d="M868 566c22 0 30 18 30 38s-10 34-30 34-30-14-30-34 8-38 30-38Z" fill="#efe9d5" stroke="#8f886f" strokeWidth="4" />
        <path d="M868 566v28M839 594h58" stroke="#8f886f" strokeWidth="4" />
        <path d="M868 566q-6-30-60-40" fill="none" stroke="#8f886f" strokeWidth="5" />
        <g>
          <ellipse cx="296" cy="640" rx="62" ry="16" fill="#fff" stroke="#c40000" strokeWidth="4" />
          <path d="M262 540h68q-2 26-14 42 14 20 8 52h-56q-6-32 8-52-12-16-14-42Z" fill="#fff" opacity=".55" stroke="#8aa" strokeWidth="3" />
          <path d="M265 556h62q-3 16-13 27 12 20 7 47h-50q-5-27 7-47-10-11-13-27Z" fill="#b3320f" />
          <path className="cafe-steam" d="M282 526q-10-14 0-26t0-26M308 526q-10-14 0-26t0-26" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        </g>
        <g fill="#c98b46" stroke="#7a4a1c" strokeWidth="3">
          <path d="M1012 592c14 5 19 12 18 21-2 11-10 14-18 14s-16-3-18-14c-1-9 4-16 18-21Z" />
          <path d="M1052 604c14 5 19 12 18 21-2 11-10 14-18 14s-16-3-18-14c-1-9 4-16 18-21Z" />
          <path d="M1088 584c14 5 19 12 18 21-2 11-10 14-18 14s-16-3-18-14c-1-9 4-16 18-21Z" />
        </g>
        <defs>
          <linearGradient id="cafe-screen" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#2f86ea" />
            <stop offset="1" stopColor="#0a3f9a" />
          </linearGradient>
          <clipPath id="cafe-bar">
            <rect x="473" y="331" width="254" height="24" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}
