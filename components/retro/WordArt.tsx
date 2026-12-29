/** Dönemin kelime işlemcilerindeki kemerli, kabartmalı başlıklara selam. */
export default function WordArt({line1, line2, className}: {line1: string; line2: string; className?: string}) {
  const text = (fill: string, stroke?: string) => (
    <g fill={fill} stroke={stroke} strokeWidth={stroke ? 5 : 0} strokeLinejoin="round" paintOrder="stroke">
      <text fontSize="54" textAnchor="middle">
        <textPath href="#wa-top" startOffset="50%" textLength="315" lengthAdjust="spacingAndGlyphs">
          {line1}
        </textPath>
      </text>
      <text fontSize="60" textAnchor="middle">
        <textPath href="#wa-bottom" startOffset="50%" textLength="408" lengthAdjust="spacingAndGlyphs">
          {line2}
        </textPath>
      </text>
    </g>
  );

  return (
    <svg viewBox="0 0 440 172" className={className} aria-hidden="true" focusable="false">
      <defs>
        <path id="wa-top" d="M40 82 Q220 28 400 82" />
        <path id="wa-bottom" d="M8 148 Q220 98 432 148" />
        <linearGradient id="wa-fill" x1="0" y1="0" x2="0" y2="172" gradientUnits="userSpaceOnUse">
          <stop offset="0.12" stopColor="#fff36b" />
          <stop offset="0.42" stopColor="#ffb400" />
          <stop offset="0.55" stopColor="#ff6a00" />
          <stop offset="0.9" stopColor="#d40000" />
        </linearGradient>
      </defs>
      <g style={{fontFamily: '"Arial Black", "Retro Sans", Verdana, sans-serif', fontWeight: 900}}>
        {[7, 6, 5, 4, 3, 2].map((d) => (
          <g key={d} transform={`translate(${d} ${d})`}>
            {text('#00005c', '#00005c')}
          </g>
        ))}
        {text('url(#wa-fill)', '#00007a')}
      </g>
    </svg>
  );
}
