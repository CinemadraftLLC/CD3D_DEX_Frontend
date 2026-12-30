import Quotes from '../components/Quotes';
import Copy from '../components/Copy';
import { supply } from '../components/supply';
import { CONTRACT, LINKS, COMMUNITY, WHITEPAPERS } from '../components/site';

export const revalidate = 3600;

const MARKET = [
  ['Mandates Only', 'Built for two-party crypto deals that settle in full or not at all.', 'In testing', 'red'],
  ['Greenlight', 'A CD3D exchange in the making. All Systems GO.', 'In development', 'mint'],
  ['CinemaDraft', 'Daily fantasy, but for the movies.', 'Coming soon', 'plain'],
];
const n = new Intl.NumberFormat('en-US');
const Out = ({ href, children, ...rest }) => <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;

export default async function Home() {
  const { burned, asOf } = await supply();
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">CD3D on BNB Smart Chain</p>
          <h1>Where <em className="mint">DeFi</em> and <em className="mint">Gaming</em> meet. Cue the sequel.</h1>
          <p className="lede">The token of the CinemaDraft universe, back for a second act: clearer facts, new products, and the same love of movies.</p>
          <p className="actions">
            <a className="btn" href="#marketplace">See what&rsquo;s building</a>
            <a className="btn ghost" href="#facts">Check the facts</a>
          </p>
        </div>
        <div className="poster">
          <p className="eyebrow">Now showing</p>
          <ol>
            {MARKET.map(([name, , status]) => <li key={name}><a href="#marketplace">{name}</a><span>{status}</span></li>)}
          </ol>
        </div>
      </section>

      <Quotes />

      <section id="facts">
        <h2>Just the facts</h2>
        <p className="lede">Read from the live contract on December 30, 2026. No trailers, no spoilers, no spin.</p>
        <div className="cards four">
          <article><strong>10%</strong><span>Fee on an ordinary transfer, or a transfer out of the ApeSwap pool</span></article>
          <article><strong>25%</strong><span>Total fee on a sale into ApeSwap and certain other flagged exchange pools</span></article>
          <article><strong>100M</strong><span>Total supply, including tokens at the burn address, with 9 decimals</span></article>
          <article><strong>{n.format(burned)}</strong><span>CD3D sitting at the burn address as of {asOf}</span></article>
        </div>
        <div className="split">
          <div>
            <h3>Where each fee goes</h3>
            <table>
              <thead><tr><th>Destination</th><th>10% transfer</th><th>25% sale</th></tr></thead>
              <tbody>
                <tr><td>Reflection allocation</td><td>4.5%</td><td>11.25%</td></tr>
                <tr><td>Burn address</td><td>4%</td><td>10%</td></tr>
                <tr><td>Three fee-exempt wallets</td><td>1.5%</td><td>3.75%</td></tr>
              </tbody>
            </table>
            <p className="note">Some addresses are excluded from reflection, and some are exempt from fees, so reflection balances can differ from the allocation. A transfer between ordinary wallets is capped at 150,000 CD3D.</p>
          </div>
          <div>
            <h3>The one true address</h3>
            <code>{CONTRACT}</code>
            <p className="actions"><Copy text={CONTRACT} /><Out className="btn ghost" href={LINKS.explorer}>View on BscScan</Out></p>
            <p className="note">CinemaDraft will never ask for your seed phrase or private key. Anyone who does is auditioning for the villain.</p>
          </div>
        </div>
      </section>

      <section id="marketplace">
        <h2>Marketplace</h2>
        <p className="lede">Now showing, and coming soon.</p>
        <div className="cards three">
          {MARKET.map(([name, text, status, tone]) => (
            <article key={name} className="market">
              <span className={`chip ${tone}`}>{status}</span>
              <h3>{name}</h3>
              <p>{text}</p>
              {name === 'CinemaDraft' && <Out href={LINKS.game}>Visit cinemadraft.co</Out>}
            </article>
          ))}
        </div>
      </section>

      <section id="trust">
        <h2>Show your work</h2>
        <div className="split">
          <div>
            <h3>The 2021 audit</h3>
            <p>Prepared by Kishan Patel, dated September 27, 2021. It covers two contracts as they stood then, including the token, reports no critical or medium findings, and lists low ones. It carries its own disclaimer, so read it rather than take our word. It names no deployed contract address and is not a review of the contract as it stands today.</p>
            <p><a className="btn" href="/docs/cd3d-audit-2021.pdf">Read the audit (PDF)</a></p>
          </div>
          <div>
            <h3>The 2021 whitepaper</h3>
            <p>A period piece: historical, not current, and not to be relied on. For fees and features, use this page.</p>
            <ul className="pills">{WHITEPAPERS.map(([lang, href]) => <li key={lang}><Out href={href}>{lang}</Out></li>)}</ul>
          </div>
        </div>
        <h3>Short questions, straight answers</h3>
        <details><summary>What is CD3D?</summary><p>A BEP-20 token on BNB Smart Chain, created for the CinemaDraft movie game.</p></details>
        <details><summary>Does holding it earn staking or referral rewards?</summary><p>The CD3D token contract has no staking and no referral reward. Its only holder mechanism is the reflection share of the fee.</p></details>
        <details><summary>Can the rules change?</summary><p>Yes. The contract has an active owner, who can exempt wallets from fees, exclude wallets from reflection, flag addresses for the higher sale rate, turn on a presale mode that suspends fees and the transfer cap, and transfer ownership.</p></details>
      </section>

      <section id="community" className="community">
        <h2>Join the cast</h2>
        <p className="lede">News about CinemaDraft, in your inbox. No sequels to your spam folder.</p>
        <form action="https://cinemadraft.us14.list-manage.com/subscribe/post?u=fcd503faf1285a57eea370664&id=e3718094a2" method="post" target="_blank">
          <label htmlFor="email">Email address</label>
          <div className="signup">
            <input id="email" type="email" name="EMAIL" required autoComplete="email" placeholder="you@example.com" />
            <button className="btn" type="submit">Subscribe</button>
          </div>
          <input className="trap" type="text" name="b_fcd503faf1285a57eea370664_e3718094a2" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <p className="note">Submitting sends your address to Mailchimp. See our <a href="/privacy">privacy notice</a>.</p>
        </form>
        <ul className="pills">
          {COMMUNITY.map(([name, href]) => <li key={name}><Out href={href}>{name}</Out></li>)}
          <li><Out href={LINKS.team}>The team</Out></li>
        </ul>
      </section>
    </>
  );
}
