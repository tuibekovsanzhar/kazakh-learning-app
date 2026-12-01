// utils/scripts.js
// Two preferences for Kazakh text, kept on this phone only (AsyncStorage):
//   "I type in":  auto | cyrillic | latin   (auto: answers typed in Latin letters are detected)
//   "Show":       cyrillic | latin | both   (how answers and corrections are shown)
//
// The Latin letter table and the conversion live on the Qazaq Tili server
// (packages/core/src/latin-input.ts in the website repo), the same for the website
// and the app. The app only decides WHEN to ask the server "Did you mean".

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';

const INPUT_KEY = 'kazakhInputScript';
const SHOW_KEY = 'kazakhShowScript';
export const INPUT_SCRIPTS = ['auto', 'cyrillic', 'latin'];
export const SHOW_SCRIPTS = ['cyrillic', 'latin', 'both'];

/** True when an answer should go through "Did you mean" (same rule as the website). */
export function looksLatin(text, mode = 'auto') {
  if (mode === 'cyrillic') return false;
  let lat = 0;
  let cyr = 0;
  for (const c of text) {
    if (/[Ѐ-ӿ]/.test(c)) cyr++;
    else if (/[a-zA-ZÀ-ɏ]/.test(c)) lat++;
  }
  if (lat === 0) return false;
  return mode === 'latin' ? true : lat >= cyr;
}

export function useScriptPrefs() {
  const [inputScript, setInput] = useState('auto');
  const [showScript, setShow] = useState('both');

  useEffect(() => {
    AsyncStorage.multiGet([INPUT_KEY, SHOW_KEY])
      .then(([[, i], [, s]]) => {
        if (INPUT_SCRIPTS.includes(i)) setInput(i);
        if (SHOW_SCRIPTS.includes(s)) setShow(s);
      })
      .catch(() => {});
  }, []);

  const setInputScript = useCallback((v) => {
    setInput(v);
    AsyncStorage.setItem(INPUT_KEY, v).catch(() => {});
  }, []);
  const setShowScript = useCallback((v) => {
    setShow(v);
    AsyncStorage.setItem(SHOW_KEY, v).catch(() => {});
  }, []);

  return { inputScript, showScript, setInputScript, setShowScript };
}
