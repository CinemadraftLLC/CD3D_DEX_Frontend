import './globals.css';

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,600;0,800;1,600&display=swap" />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="top">
          <a href="/" className="brand"><img src="/logo.svg" alt="CD3D" height="32" /></a>
          <nav aria-label="Main">
            <a href="/#facts">Facts</a>
            <a href="/#marketplace">Marketplace</a>
            <a href="/#trust">Audit</a>
            <a href="/#community">Community</a>
          </nav>
          <a className="btn" href="https://cinemadraft.co/">CinemaDraft</a>
        </header>
        <main id="main">{children}</main>
        <footer>
          <p>&copy; CinemaDraft, LLC. All rights reserved. <a href="/privacy">Privacy</a></p>
          <p>Nothing on this page is an offer to sell anything, or financial, legal, or tax advice.</p>
        </footer>
      </body>
    </html>
  );
}
