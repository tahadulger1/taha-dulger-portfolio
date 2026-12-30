import {useEffect, useRef, useState, type KeyboardEvent} from 'react';
import {storage} from '@/lib/storage';
import Hen from '../Hen';
import {play} from '../sound';
import {useText} from '../text';
import {levels, newGame, openCell, toggleFlag, type Cell, type Game, type LevelId} from './eggfield';
import s from './eggfield.module.css';

const bestKey = (level: LevelId) => `masa7:eggfield:${level}`;
const readBest = (level: LevelId) => Number(storage.get(bestKey(level))) || undefined;

/** Mayın tarlası uyarlaması: yumurtaların üstüne basma. */
export default function EggField() {
  const t = useText('EggField');
  const [level, setLevel] = useState<LevelId>('easy');
  const [game, setGame] = useState<Game>(() => newGame(levels.easy));
  const [seconds, setSeconds] = useState(0);
  const [best, setBest] = useState(() => readBest('easy'));
  const [record, setRecord] = useState(false);
  const [flagMode, setFlagMode] = useState(false);
  const [cursor, setCursor] = useState(0);
  const field = useRef<HTMLDivElement>(null);
  const {status, cols, rows, eggs, cells} = game;
  const over = status === 'won' || status === 'lost';

  useEffect(() => {
    if (status !== 'playing') return;
    const started = Date.now();
    const timer = window.setInterval(() => setSeconds(Math.floor((Date.now() - started) / 1000)), 250);
    return () => window.clearInterval(timer);
  }, [status]);

  const restart = (next: LevelId = level) => {
    setLevel(next);
    setGame(newGame(levels[next]));
    setSeconds(0);
    setBest(readBest(next));
    setRecord(false);
    setCursor(0);
  };

  const open = (at: number) => {
    const next = openCell(game, at);
    if (next === game) return;
    setGame(next);
    play(next.status === 'lost' ? 'crack' : next.status === 'won' ? 'hello' : 'tick');
    if (next.status === 'won') {
      const time = Math.max(1, seconds);
      setRecord(!best || time < best);
      if (!best || time < best) {
        setBest(time);
        storage.set(bestKey(level), String(time));
      }
    }
  };

  const flag = (at: number) => {
    const next = toggleFlag(game, at);
    if (next === game) return;
    setGame(next);
    play('tick');
  };

  const onKeyDown = (event: KeyboardEvent, at: number) => {
    if (event.key.toLowerCase() === 'f' && !event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      flag(at);
      return;
    }
    const x = at % cols;
    const y = Math.floor(at / cols);
    const to = {
      ArrowLeft: x > 0 && at - 1,
      ArrowRight: x < cols - 1 && at + 1,
      ArrowUp: y > 0 && at - cols,
      ArrowDown: y < rows - 1 && at + cols
    }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    if (to === false) return;
    setCursor(to);
    field.current?.querySelectorAll('button')[to]?.focus();
  };

  const describe = (cell: Cell, at: number) => {
    const place = t('cell', {row: String(Math.floor(at / cols) + 1), col: String((at % cols) + 1)});
    let state = 'closed';
    if (cell.open) state = cell.egg ? 'broken' : cell.near ? 'near' : 'empty';
    else if (cell.flag) state = 'flagged';
    else if (over && cell.egg) state = 'egg';
    return `${place}: ${t(state, {count: String(cell.near)})}`;
  };

  const message =
    status === 'won'
      ? t(record ? 'wonRecord' : 'won', {seconds: String(Math.max(1, seconds))})
      : t(status === 'playing' ? 'playing' : status);

  return (
    <div className={s.game}>
      <div className={s.top}>
        <p>
          <span>{t('left')}</span>
          <b>{eggs - cells.filter((cell) => cell.flag).length}</b>
        </p>
        <button type="button" className={s.restart} onClick={() => restart()}>
          <Hen className={s.hen} mood={status === 'lost' ? 'shocked' : 'calm'} />
          {t('restart')}
        </button>
        <p>
          <span>{t('time')}</span>
          <b>{seconds}</b>
        </p>
      </div>

      <p className={s.message} role="status">
        {message}
      </p>

      <div
        ref={field}
        className={s.field}
        role="group"
        aria-label={t('field')}
        style={{gridTemplateColumns: `repeat(${cols}, 30px)`}}
      >
        {cells.map((cell, at) => (
          <button
            key={at}
            type="button"
            tabIndex={at === cursor ? 0 : -1}
            aria-label={describe(cell, at)}
            className={s.cell}
            data-open={cell.open || undefined}
            data-near={cell.open && !cell.egg ? cell.near : undefined}
            onFocus={() => setCursor(at)}
            onClick={() => (flagMode && !cell.open ? flag(at) : open(at))}
            onContextMenu={(event) => {
              event.preventDefault();
              flag(at);
            }}
            onKeyDown={(event) => onKeyDown(event, at)}
          >
            <Face cell={cell} over={over} />
          </button>
        ))}
      </div>

      <div className={s.options}>
        <fieldset>
          <legend className="sr-only">{t('level')}</legend>
          {(Object.keys(levels) as LevelId[]).map((id) => (
            <label key={id}>
              <input type="radio" name="eggfield-level" checked={level === id} onChange={() => restart(id)} />
              {t(id)}
            </label>
          ))}
        </fieldset>
        <label>
          <input type="checkbox" checked={flagMode} onChange={() => setFlagMode(!flagMode)} />
          {t('flagMode')}
        </label>
      </div>
      <p className={s.help}>
        {t('help')} {best && t('best', {seconds: String(best)})}
      </p>
    </div>
  );
}

function Face({cell, over}: {cell: Cell; over: boolean}) {
  if (cell.open && !cell.egg) return cell.near ? <>{cell.near}</> : null;
  if (!cell.flag && !(cell.egg && (over || cell.open))) return null;
  return (
    <svg viewBox="0 0 30 30" aria-hidden="true">
      {cell.open ? (
        <>
          <path d="M4 20q2-8 9-6 6-6 11 1 5 6-2 10-9 4-16 1-4-2-2-6Z" fill="#fff" stroke="#1b1b2a" strokeWidth="1.8" />
          <circle cx="15" cy="19" r="4.500" fill="#ffb400" stroke="#1b1b2a" strokeWidth="1.500" />
          <path d="m5 11 3-7 3 4 3-5 2 6ZM19 9l5-5 3 7-4-1Z" fill="#ffe9c9" stroke="#1b1b2a" strokeWidth="1.600" strokeLinejoin="round" />
        </>
      ) : cell.flag ? (
        <>
          <path d="M9 26V4" stroke="#1b1b2a" strokeWidth="2.800" strokeLinecap="round" />
          <path d="m10 4 14 6-14 6Z" fill="#d42a1a" stroke="#1b1b2a" strokeWidth="1.800" strokeLinejoin="round" />
          {over && !cell.egg && <path d="m6 6 18 18M24 6 6 24" stroke="#1b1b2a" strokeWidth="3" />}
        </>
      ) : (
        <path d="M15 4c6 0 9 8 9 13s-4 9-9 9-9-4-9-9 3-13 9-13Z" fill="#ffe9c9" stroke="#1b1b2a" strokeWidth="2" />
      )}
    </svg>
  );
}
