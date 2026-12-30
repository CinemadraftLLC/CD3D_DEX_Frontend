'use client';
import { useState } from 'react';

export default function Copy({ text }) {
  const [label, setLabel] = useState('Copy address');
  const show = (t) => { setLabel(t); setTimeout(() => setLabel('Copy address'), 2500); };
  return (
    <button className="btn ghost" onClick={async () => {
      try { await navigator.clipboard.writeText(text); show('Copied'); }
      catch { show('Select and copy above'); }
    }} aria-live="polite">{label}</button>
  );
}
