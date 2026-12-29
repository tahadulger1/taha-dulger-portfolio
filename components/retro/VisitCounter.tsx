'use client';

import {useEffect, useState} from 'react';

const COUNT_KEY = 'masa7:visits';
const SESSION_KEY = 'masa7:visit-counted';

/**
 * Ziyaretçinin kendi cihazında tutulan sayaç. Aynı oturumda sayfa yenilemek
 * sayıyı artırmaz. Depolama kapalıysa hiçbir şey göstermez.
 * `template` içindeki {count}, basamaklı sayaçla değiştirilir.
 */
export default function VisitCounter({
  template,
  note,
  className,
  digitsClassName
}: {
  template: string;
  note: string;
  className?: string;
  digitsClassName?: string;
}) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    try {
      let visits = Math.max(0, Number.parseInt(localStorage.getItem(COUNT_KEY) ?? '0', 10) || 0);
      if (!sessionStorage.getItem(SESSION_KEY) || visits === 0) {
        visits += 1;
        localStorage.setItem(COUNT_KEY, String(visits));
        sessionStorage.setItem(SESSION_KEY, '1');
      }
      setCount(visits);
    } catch {
      // Depolama engelli: sayaç gizli kalır.
    }
  }, []);

  const [before, after] = template.split('{count}');

  return (
    <div className={className} style={{visibility: count === null ? 'hidden' : 'visible'}}>
      <p>
        <span className="sr-only">{template.replace('{count}', String(count ?? 1))}</span>
        <span aria-hidden="true">
          {before}
          <span className={digitsClassName}>
            {String(count ?? 1)
              .padStart(4, '0')
              .split('')
              .map((digit, i) => (
                <b key={i}>{digit}</b>
              ))}
          </span>
          {after}
        </span>
      </p>
      <small>{note}</small>
    </div>
  );
}
