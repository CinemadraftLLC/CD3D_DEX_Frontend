'use client';
import { useState } from 'react';

// Nothing loads from YouTube until somebody presses play.
export default function Explainer() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="screen">
      {playing ? (
        <iframe src="https://www.youtube-nocookie.com/embed/6rNbzAUyztk?autoplay=1&rel=0" title="CD3D explainer video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      ) : (
        <button onClick={() => setPlaying(true)} aria-label="Play the CD3D explainer video">
          <img src="/explainer.jpg" alt="" width="960" height="540" />
          <span className="play" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
