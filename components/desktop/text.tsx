import {createContext, useContext, useMemo, type ReactNode} from 'react';
import type {Locale} from '@/content';

/**
 * Masaüstünün metinleri `messages/desktop/*.json` içinden okunur.
 * Burada bilerek next-intl kullanılmıyor: kullanılırsa çeviri motoru ortak
 * pakete girer ve masaüstünü hiç görmeyen telefon da onu indirir.
 */
type Messages = Record<string, unknown>;

const TextContext = createContext<{locale: Locale; messages: Messages}>({locale: 'tr', messages: {}});

export function TextProvider({locale, messages, children}: {locale: Locale; messages: Messages; children: ReactNode}) {
  const value = useMemo(() => ({locale, messages}), [locale, messages]);
  return <TextContext.Provider value={value}>{children}</TextContext.Provider>;
}

export const useLocale = () => useContext(TextContext).locale;

/** `t('close')`, iç içe anahtar `t('hints.cv')`, değer yerleştirme `t('visit', {name})`. */
export function useText(namespace: string) {
  const {messages} = useContext(TextContext);
  return (key: string, values: Record<string, string> = {}) => {
    const path = `${namespace}.${key}`;
    const text = path.split('.').reduce<unknown>((node, part) => (node as Messages | undefined)?.[part], messages);
    if (typeof text !== 'string') return path;
    return text.replace(/\{(\w+)\}/g, (whole, name: string) => values[name] ?? whole);
  };
}
