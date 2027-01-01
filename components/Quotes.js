'use client';
import { useEffect, useState } from 'react';
import quotes from './quotes.json';
import { quoteOfWeek } from './week';

export default function Quotes({ start }) {
  const [i, setI] = useState(start);
  const step = (n) => setI((v) => (v + n + quotes.length) % quotes.length);

  // The server copy can be up to an hour old, so settle on the current week in the browser.
  useEffect(() => { setI(quoteOfWeek(quotes.length)); }, []);

  const c = quotes[i];
  return (
    <section className="quotes" aria-label="Money talks: movie quotes">
      <p className="eyebrow">Money talks, and it has great lines</p>
      <div aria-live="polite">
      <figure key={i}>
        <blockquote>&ldquo;{c.q}&rdquo;</blockquote>
        <figcaption>{c.who}, <cite>{c.film}</cite> ({c.year})</figcaption>
      </figure>
      </div>
      <div className="controls">
        <button onClick={() => step(-1)} aria-label="Previous quote">&#8249;</button>
        <button onClick={() => step(1)} aria-label="Next quote">&#8250;</button>
      </div>
    </section>
  );
}
