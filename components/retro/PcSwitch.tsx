'use client';

import {useEffect, useState} from 'react';
import {changeMode} from '@/lib/mode';

/** JavaScript yoksa masaüstü de yoktur; düğme ancak çalışabileceği zaman görünür. */
export default function PcSwitch({label, className}: {label: string; className?: string}) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  return (
    <button
      type="button"
      className={className}
      style={{visibility: ready ? 'visible' : 'hidden'}}
      onClick={() => changeMode('pc')}
    >
      {label}
    </button>
  );
}
