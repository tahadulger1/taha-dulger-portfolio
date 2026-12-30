/** Kafenin tavuğu. */
export default function Hen({className, mood = 'calm'}: {className?: string; mood?: 'calm' | 'shocked'}) {
  return (
    <svg viewBox="0 0 200 210" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="100" cy="199" rx="62" ry="8" fill="#1b1b2a" opacity=".16" />
      <g stroke="#1b1b2a" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M84 166v28M70 197l14-7 14 7M120 166v28M106 197l14-7 14 7" fill="none" stroke="#e07a10" strokeWidth="7" />
        {/* kuyruk */}
        <path d="M44 122Q8 118 10 78q18 2 26 16-2-22 12-32 14 14 14 34Z" fill="#a34a1c" />
        {/* gövde */}
        <path d="M118 34c30 0 40 24 38 46 14 20 18 44 6 64-12 22-36 28-62 28-38 0-66-20-66-50 0-24 16-34 34-38 14-4 18-14 20-24 2-14 12-26 30-26Z" fill="#d9772e" />
        <path d="M150 104c8 26 0 50-22 62-10 4-20 6-28 6 30-14 44-38 50-68Z" fill="#f0a35c" stroke="none" />
        <path d="M58 112q34-12 58 6-4 34-36 34-24 0-22-40Z" fill="#a34a1c" />
        <path d="M72 124q16 14 34 8M78 138q10 6 20 4" fill="none" strokeWidth="3.500" />
        {/* ibik, gaga, sakal */}
        <path d="M102 38q-8-22 8-22 2-14 14-8 10-10 16 4 14 0 8 24-22-10-46 2Z" fill="#d42a1a" />
        <path d="M154 66l28 10-28 12Z" fill="#ffc42e" />
        <path d="M150 90q14 4 8 20-14 2-16-14Z" fill="#d42a1a" />
      </g>
      <circle cx="132" cy="64" r={mood === 'shocked' ? 15 : 11} fill="#fff" stroke="#1b1b2a" strokeWidth="4" />
      <circle cx={mood === 'shocked' ? 132 : 135} cy="65" r={mood === 'shocked' ? 2.5 : 5} fill="#1b1b2a" />
    </svg>
  );
}
