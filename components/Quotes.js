'use client';
import { useEffect, useState } from 'react';
import quotes from './quotes.json';

export default function Quotes() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const step = (n) => setI((v) => (v + n + quotes.length) % quotes.length);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, []);
  useEffect(() => {
    if (paused || held) return;
    const id = setInterval(() => step(1), 7000);
    return () => clearInterval(id);
  }, [paused, held]);

  const c = quotes[i];
  return (
    <section className="quotes" aria-label="Money talks: movie quotes"
      onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <p className="eyebrow">Money talks, and it has great lines</p>
      <div aria-live={paused ? 'polite' : 'off'}>
      <figure key={i}>
        <blockquote>&ldquo;{c.q}&rdquo;</blockquote>
        <figcaption>{c.who}, <cite>{c.film}</cite> ({c.year})</figcaption>
      </figure>
      </div>
      <div className="controls">
        <button onClick={() => step(-1)} aria-label="Previous quote">&#8249;</button>
        <button onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button>
        <button onClick={() => step(1)} aria-label="Next quote">&#8250;</button>
      </div>
    </section>
  );
}
