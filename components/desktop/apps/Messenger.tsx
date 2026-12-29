import {useEffect, useRef, useState} from 'react';
import {profile} from '@/content';
import {Avatar} from '@/components/retro/art';
import {shake} from '../motion';
import {play} from '../sound';
import {useText} from '../text';
import s from './programs.module.css';

const topics = ['project', 'job', 'hello'] as const;
type Topic = (typeof topics)[number];
type Note = 'nudged' | 'sent' | 'copied' | 'copyFailed';

/** Mesajı kendisi göndermez; ziyaretçinin e-posta uygulamasını hazır metinle açar. */
export default function Messenger() {
  const t = useText('Messenger');
  const [topic, setTopic] = useState<Topic>('project');
  const [text, setText] = useState('');
  const [notes, setNotes] = useState<{id: number; note: Note}[]>([]);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (notes.length) log.current?.scrollTo(0, log.current.scrollHeight);
  }, [notes]);

  const say = (note: Note) => setNotes((all) => [...all.slice(-5), {id: (all.at(-1)?.id ?? 0) + 1, note}]);

  const pick = (next: Topic) => {
    setTopic(next);
    // Ziyaretçinin kendi yazdığının üstüne yazma.
    if (!text.trim() || topics.some((id) => t(`topic.${id}.text`) === text)) setText(t(`topic.${next}.text`));
  };

  const copy = () =>
    Promise.resolve()
      .then(() => navigator.clipboard.writeText(profile.email))
      .then(
        () => say('copied'),
        () => say('copyFailed')
      );

  const nudge = () => {
    play('nudge');
    shake(document.getElementById('win-messenger'));
    say('nudged');
  };

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(t(`topic.${topic}.subject`))}&body=${encodeURIComponent(text)}`;

  return (
    <div className={s.messenger}>
      <div className={s.contact}>
        <Avatar className={s.face} />
        <p>
          <b>{profile.name}</b>
          <span>{t('status')}</span>
        </p>
        <button type="button" className={s.plain} onClick={nudge}>
          {t('nudge')}
        </button>
      </div>

      <div className={s.log} ref={log} role="log" aria-label={t('log')} tabIndex={0}>
        <p className={s.auto}>{t('auto')}</p>
        <p className={s.bubble}>{t('hello')}</p>
        <p className={s.bubble}>{t('how')}</p>
        {notes.map(({id, note}) => (
          <p key={id} className={s.system}>
            {t(note)}
          </p>
        ))}
      </div>

      <fieldset className={s.topics}>
        <legend>{t('topics')}</legend>
        {topics.map((id) => (
          <label key={id}>
            <input type="radio" name="topic" checked={topic === id} onChange={() => pick(id)} />
            {t(`topic.${id}.label`)}
          </label>
        ))}
      </fieldset>

      <div className={s.compose}>
        <label htmlFor="messenger-text">{t('message')}</label>
        <textarea
          id="messenger-text"
          rows={3}
          maxLength={1500}
          value={text}
          placeholder={t(`topic.${topic}.text`)}
          onChange={(event) => setText(event.target.value)}
        />
        <a
          href={mailto}
          className={s.send}
          onClick={() => {
            play('message');
            say('sent');
          }}
        >
          {t('send')}
        </a>
      </div>

      <div className={s.elsewhere}>
        <p>
          <span>{profile.email}</span>
          <button type="button" className={s.plain} onClick={copy}>
            {t('copy')}
          </button>
        </p>
        <p>
          <a href={profile.linkedin.url} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={profile.github.url} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </p>
      </div>
    </div>
  );
}
