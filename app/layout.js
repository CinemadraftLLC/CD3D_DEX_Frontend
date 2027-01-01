import { Bebas_Neue, Caveat, Poppins } from 'next/font/google';
import './globals.css';

// Self-hosted at build time, so visitors never call Google for fonts.
const poppins = Poppins({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '800'], style: ['normal', 'italic'], variable: '--font' });
const marquee = Bebas_Neue({ subsets: ['latin'], weight: '400', variable: '--marquee' });
const hand = Caveat({ subsets: ['latin'], weight: '600', variable: '--hand' });

const title = 'CD3D | The token of CinemaDraft';
const description = 'CD3D facts, the audit, and what CinemaDraft is building: Mandates Only, Greenlight, and daily fantasy for the movies.';

export const metadata = {
  metadataBase: new URL('https://cd3d.app'),
  title,
  description,
  openGraph: { title, description, url: '/', siteName: 'CD3D', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
};
export const viewport = { themeColor: '#1D162D' };

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${marquee.variable} ${hand.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="top">
          <a href="/" className="brand"><img src="/logo.svg" alt="CD3D" height="32" /></a>
          <nav aria-label="Main">
            <a href="/#watch">Watch</a>
            <a href="/#facts">Facts</a>
            <a href="/#get">Get CD3D</a>
            <a href="/#marketplace">Coming attractions</a>
            <a href="/#trust">Q&amp;A</a>
            <a href="/#community">Community</a>
          </nav>
          <a className="btn" href="https://cinemadraft.co/">CinemaDraft</a>
        </header>
        <main id="main">{children}</main>
        <footer>
          <p className="fin">Fin. (Until the sequel.)</p>
          <p>&copy; CinemaDraft, LLC. All rights reserved. <a href="/privacy">Privacy</a></p>
          <p><a href="https://www.ssllabs.com/ssltest/analyze.html?d=cd3d.app" target="_blank" rel="noopener noreferrer">See our encryption report card from Qualys SSL Labs</a>. We have it rechecked once a quarter, and again before a launch, after a hosting or domain change, and when a serious encryption flaw makes the news. Latest: A and A+ on December 31, 2026. It rates the connection, not the token.</p>
          <p>Nothing on this page is financial, legal, or tax advice, or a solicitation to invest. Trades happen on third-party exchanges we do not run.</p>
        </footer>
      </body>
    </html>
  );
}
