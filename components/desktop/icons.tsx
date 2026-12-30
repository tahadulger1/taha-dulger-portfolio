import type {ReactElement} from 'react';

/** Hepsi 48x48 ızgarada çizilmiş özgün simgeler. */
const O = '#1b2a4a';

const art = {
  folder: (
    <>
      <path d="M3 12q0-3 3-3h12l4 5h20q3 0 3 3v6H3Z" fill="#e79a1c" stroke={O} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M3 20h42l-3 20q0 2-2 2H7q-2 0-2-2Z" fill="#ffd04a" stroke={O} strokeWidth="2.5" strokeLinejoin="round" />
    </>
  ),
  script: (
    <>
      <path d="M5 8h38v32H5Z" fill="#fffef2" stroke={O} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M5 8h38v8H5Z" fill="#2f7be0" stroke={O} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M24 20v11" stroke="#c40000" strokeWidth="5" strokeLinecap="round" />
      <circle cx="24" cy="36" r="2.6" fill="#c40000" />
    </>
  ),
  drive: (
    <>
      <path d="M10 13h28l7 15H3Z" fill="#ece6d2" stroke={O} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M3 28h42v11H3Z" fill="#cbc4ab" stroke={O} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M9 34h16" stroke={O} strokeWidth="2.5" />
      <circle cx="38" cy="33.5" r="2.5" fill="#4fbf2a" stroke={O} strokeWidth="1.5" />
    </>
  ),
  readme: (
    <>
      <path d="M10 4h20l9 9v31H10Z" fill="#fffef2" stroke={O} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M30 4v9h9" fill="#cfe0f2" stroke={O} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M15 19h19M15 25h19M15 31h14M15 37h17" stroke="#4a7fc4" strokeWidth="2.5" />
    </>
  ),
  projects: (
    <>
      <path d="M3 12q0-3 3-3h12l4 5h20q3 0 3 3v6H3Z" fill="#e79a1c" stroke={O} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M3 20h42l-3 20q0 2-2 2H7q-2 0-2-2Z" fill="#ffd04a" stroke={O} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="m18 26-5 5 5 5M30 26l5 5-5 5M26 24l-4 14" fill="none" stroke="#7a4a00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  pictures: (
    <>
      <rect x="9" y="5" width="34" height="27" fill="#fff" stroke={O} strokeWidth="2.5" transform="rotate(7 26 18)" />
      <rect x="4" y="13" width="37" height="29" fill="#fff" stroke={O} strokeWidth="2.5" />
      <path d="M8 17h29v21H8Z" fill="#8fd0ff" />
      <path d="M8 33q8-9 15-3t14-3v11H8Z" fill="#4f9f2a" />
      <circle cx="31" cy="22" r="3" fill="#ffd400" />
    </>
  ),
  documents: (
    <>
      <path d="M3 12q0-3 3-3h12l4 5h20q3 0 3 3v6H3Z" fill="#e79a1c" stroke={O} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M12 12h24v20H12Z" fill="#fffef2" stroke={O} strokeWidth="2" />
      <path d="M16 17h16" stroke="#4a7fc4" strokeWidth="2.5" />
      <path d="M3 22h42l-3 18q0 2-2 2H7q-2 0-2-2Z" fill="#ffd04a" stroke={O} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M21 34v10l3-3 3 3V34" fill="#c40000" />
      <circle cx="24" cy="31" r="5" fill="#fff" stroke="#c40000" strokeWidth="3" />
    </>
  ),
  computer: (
    <>
      <path d="M17 34h14l3 7H14Z" fill="#cbc4ab" stroke={O} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="5" y="5" width="38" height="30" rx="3" fill="#ece6d2" stroke={O} strokeWidth="2.5" />
      <rect x="10" y="10" width="28" height="19" fill="#2f86ea" stroke={O} strokeWidth="2" />
      <path d="M12 12h12l-7 15h-5Z" fill="#fff" opacity=".35" />
      <path d="M8 43h32" stroke={O} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  internet: (
    <>
      <circle cx="23" cy="25" r="18" fill="#4fa8f5" stroke={O} strokeWidth="2.5" />
      <path d="M12 14q8-3 11 3t-4 8-3 9q-9-3-11-11 1-6 7-9ZM29 9q9 4 11 13-7 3-10-1t-1-12ZM27 29q8-1 11 4-5 7-11 9-4-8 0-13Z" fill="#5fb336" />
      <path d="M30 22l14 13-6 1 3 7-4 2-3-7-4 4Z" fill="#fff" stroke={O} strokeWidth="2" strokeLinejoin="round" />
    </>
  ),
  messenger: (
    <>
      <path d="M5 7h27q3 0 3 3v14q0 3-3 3H17l-8 7v-7H5q-3 0-3-3V10q0-3 3-3Z" fill="#fff" stroke={O} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M9 14h18M9 20h12" stroke="#4a7fc4" strokeWidth="2.5" />
      <path d="M35 20c6 0 10 9 10 15s-4 9-10 9-10-3-10-9 4-15 10-15Z" fill="#ffd04a" stroke={O} strokeWidth="2.5" />
      <circle cx="32" cy="34" r="1.7" fill={O} />
      <circle cx="38.5" cy="34" r="1.7" fill={O} />
      <path d="M32 38.500q3 2.5 6 0" fill="none" stroke={O} strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  eggfield: (
    <>
      <path d="M3 27 24 17l21 10v8L24 46 3 35Z" fill="#8a5a2b" stroke={O} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M3 27 24 17l21 10-21 11Z" fill="#6cbf3b" stroke={O} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M13.5 22 35 32.500M34.5 22 13 32.5" stroke="#3e8a1e" strokeWidth="2" />
      <path d="M17 8c6 0 9 8 9 13s-4 8-9 8-9-3-9-8 3-13 9-13Z" fill="#ffe9c9" stroke={O} strokeWidth="2.5" />
      <path d="M33 29V6" stroke={O} strokeWidth="2.5" />
      <path d="m33 6 11 5-11 5Z" fill="#d42a1a" stroke={O} strokeWidth="2" strokeLinejoin="round" />
    </>
  ),
  recycle: (
    <>
      <path d="M9 14h30l-4 29H13Z" fill="#dcecf7" stroke={O} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M12 14 18 5l7 5 6-5 6 9Z" fill="#fff" stroke={O} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M7 14h34" stroke={O} strokeWidth="4" strokeLinecap="round" />
      <path d="M18 32a7 7 0 0 1 11-7M30 28a7 7 0 0 1-11 7" fill="none" stroke="#4f9f2a" strokeWidth="3" />
      <path d="m30 20 1 7-7-1ZM18 40l-1-7 7 1Z" fill="#4f9f2a" />
    </>
  ),
  cv: (
    <>
      <path d="M8 4h21l9 9v31H8Z" fill="#fffef2" stroke={O} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M13 10h9v10h-9Z" fill="#8fd0ff" stroke={O} strokeWidth="2" />
      <path d="M26 17h7M13 26h12M13 32h9M13 38h9" stroke="#4a7fc4" strokeWidth="2.5" />
      <path d="M37 18 24 33h8l-4 13 16-18h-9Z" fill="#ffd400" stroke={O} strokeWidth="2.5" strokeLinejoin="round" />
    </>
  ),
  wallpaper: (
    <>
      <rect x="4" y="6" width="40" height="30" rx="2" fill="#ece6d2" stroke={O} strokeWidth="2.5" />
      <path d="M9 11h30v20H9Z" fill="#8fd0ff" stroke={O} strokeWidth="2" />
      <path d="M10 26q9-8 16-3t12-2v9H10Z" fill="#4f9f2a" />
      <path d="M33 22 43 12l3 3-10 10Z" fill="#e79a1c" stroke={O} strokeWidth="2" strokeLinejoin="round" />
      <path d="M33 22q-6 0-5 7-3 2-5 1 6 6 11 1 3-3 2-6Z" fill="#c40000" stroke={O} strokeWidth="2" strokeLinejoin="round" />
      <path d="M14 42h20" stroke={O} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  web: (
    <>
      <rect x="4" y="6" width="40" height="36" rx="2" fill="#fffbea" stroke={O} strokeWidth="2.5" />
      <path d="M5 7h38v9H5Z" fill="#000080" />
      <path d="M10 11.500h14" stroke="#ffd400" strokeWidth="3" />
      <path d="M10 22h28" stroke="#c40000" strokeWidth="4" />
      <path d="M10 29h16M10 35h12" stroke="#4a7fc4" strokeWidth="2.5" />
      <path d="M30 27h8v10h-8Z" fill="#4f9f2a" />
    </>
  ),
  egg: (
    <>
      <path d="M24 3c10 0 17 16 17 26s-7 16-17 16S7 39 7 29 14 3 24 3Z" fill="#fff" stroke="#8a5a2b" strokeWidth="2.5" />
      <circle cx="24" cy="29" r="9" fill="#ffb400" />
      <path d="M19 28q1-4 5-5" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
    </>
  )
} satisfies Record<string, ReactElement>;

export type IconId = keyof typeof art;

export function Icon({id, size = 48}: {id: IconId; size?: number}) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" focusable="false">
      {art[id]}
    </svg>
  );
}
