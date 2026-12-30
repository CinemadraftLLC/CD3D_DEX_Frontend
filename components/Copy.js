'use client';
import { useState } from 'react';

export default function Copy({ text }) {
  const [label, setLabel] = useState('Copy address');
  return (
    <button className="btn ghost" onClick={async () => {
      try { await navigator.clipboard.writeText(text); setLabel('Copied'); }
      catch { setLabel('Select and copy above'); }
    }}>{label}</button>
  );
}
