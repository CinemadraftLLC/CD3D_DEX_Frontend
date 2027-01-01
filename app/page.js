import Quotes from '../components/Quotes';
import quotes from '../components/quotes.json';
import { quoteOfWeek } from '../components/week';
import Copy from '../components/Copy';
import Explainer from '../components/Explainer';
import { supply } from '../components/supply';
import { CONTRACT, LINKS, COMMUNITY, WHITEPAPERS } from '../components/site';

export const revalidate = 3600;

const MARKET = [
  ['Mandates Only', 'Two people swap crypto, and neither one has to go first. It settles all the way or not at all. Pay the fee in CD3D and it drops from 0.35% to 0.20% a side.', 'Coming soon', 'red'],
  ['Greenlight', 'A CD3D exchange of our very own, currently in the edit bay. All Systems GO.', 'In development', 'mint'],
  ['CinemaDraft', 'Daily fantasy, but for the movies. You pick the actors, the box office keeps score, and your group chat never recovers.', 'In the works', 'gold', LINKS.game, 'Visit cinemadraft.co'],
];
// To link a box, add its address and link text after the color.
const n = new Intl.NumberFormat('en-US');
const Out = ({ href, children, ...rest }) => <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;

export default async function Home() {
  const { burned, asOf } = await supply();
  return (
    <>
      <section className="hero">
        <div className="marquee">
          <p className="eyebrow">CinemaDraft presents</p>
          <h1>Where <em>DeFi</em> and <em>Gaming</em> meet&mdash;lights, camera, token.</h1>
        </div>
        <p className="lede">CD3D is the token with a movie habit. It has been on BNB Chain since 2021, it has seen some things, and it is ready for its second act.</p>
        <p className="actions">
          <a className="btn" href="#get">Get CD3D</a>
          <a className="btn ghost" href="#watch">Roll the tape</a>
          <a className="btn ghost" href="#facts">Read the fine print (it&rsquo;s fun, promise)</a>
        </p>
      </section>

      <section id="watch" className="watch">
        <h2>Two and a half minutes, zero homework</h2>
        <p className="lede">CD3D, explained by someone with a far better accent than ours.</p>
        <Explainer />
      </section>

      <Quotes start={quoteOfWeek(quotes.length)} />

      <section id="facts">
        <h2>Just the facts, hold the butter</h2>
        <p className="lede">Straight from the contract, checked December 30, 2026. Even the math gets a close-up.</p>
        <div className="cards four">
          <article className="ticket"><strong>10%</strong><span>The cut when you send it, or buy it from the ApeSwap pool</span></article>
          <article className="ticket"><strong>25%</strong><span>Total fee on a sale into ApeSwap and certain other exchange pools. Leaving early costs extra.</span></article>
          <article className="ticket"><strong>100M</strong><span>Every CD3D ever made. No sequels, no reboots of the supply.</span></article>
          <article className="ticket"><strong>{n.format(burned)}</strong><span>Already torched: CD3D at the burn address as of {asOf}</span></article>
        </div>
        <div className="split">
          <div>
            <h3>Where the cut goes</h3>
            <table>
              <thead><tr><th>Starring</th><th>Share</th><th>10% move</th><th>25% sale</th></tr></thead>
              <tbody>
                <tr><td>Holders, by reflection</td><td>45%</td><td>4.5%</td><td>11.25%</td></tr>
                <tr><td>The burn pile</td><td>40%</td><td>4%</td><td>10%</td></tr>
                <tr><td>Community rewards</td><td>6%</td><td>0.6%</td><td>1.5%</td></tr>
                <tr><td>The team (crew&rsquo;s gotta eat)</td><td>9%</td><td>0.9%</td><td>2.25%</td></tr>
              </tbody>
            </table>
            <p className="note">A few operational wallets sit outside fees or reflection, so what lands in your wallet can differ from the table. A transfer between ordinary wallets tops out at 150,000 CD3D.</p>
          </div>
          <div>
            <h3>The one true address</h3>
            <code>{CONTRACT}</code>
            <p className="actions"><Copy text={CONTRACT} /><Out className="btn ghost" href={LINKS.explorer}>View on BscScan</Out></p>
            <p className="note">CinemaDraft will never ask for your seed phrase or private key. Anyone who does is auditioning for the villain.</p>
            <img className="lady" src="/leading-lady.jpg" alt="Illustration of a moviegoer at her desk with a coffee" width="1200" height="900" loading="lazy" />
          </div>
        </div>
      </section>

      <section id="get">
        <h2>Get your ticket</h2>
        <p className="lede">Four steps, about as hard as picking seats online.</p>
        <ol className="steps cards four">
          <li><strong>Grab a wallet</strong><span>MetaMask or Trust Wallet will do. Switch it to BNB Smart Chain.</span></li>
          <li><strong>Load some BNB</strong><span>Buy it on an exchange and send it to your wallet. Leave a little over for network fees.</span></li>
          <li><strong>Hit the box office</strong><span>Open the swap below, connect your wallet, and check the token address against ours.</span></li>
          <li><strong>Set slippage to 13%</strong><span>The token takes its 10% cut on the way in, so a tighter setting makes the swap fail.</span></li>
        </ol>
        <p className="actions"><Out className="btn" href={LINKS.swap}>Swap BNB for CD3D on KyberSwap</Out></p>
        <p className="note">The pool is indie-cinema small, so a big order moves the price. Start small and read the price impact before you confirm. Selling costs 25% in total. KyberSwap is run by someone else, so its terms apply, and only spend what you can afford to lose.</p>
        <p className="note">Plot twist to skip: nobody from CinemaDraft will ever ask for your recovery phrase, or ask you to &ldquo;migrate,&rdquo; &ldquo;register,&rdquo; or &ldquo;upgrade&rdquo; your CD3D for quantum safety. Anyone who does is a scammer, and not even a well-written one.</p>
      </section>

      <section id="marketplace" className="lobby">
        <h2>Coming attractions</h2>
        <p className="lede">The Marketplace, or what we are building while you wait in line. Plans are subject to rewrites, as all good scripts are.</p>
        <div className="cards three">
          {MARKET.map(([name, text, status, tone, href, label]) => (
            <article key={name} className={`poster ${tone}`}>
              <span className="chip">{status}</span>
              <h3>{name}</h3>
              <p>{text}</p>
              {href && <Out className="cover" href={href}>{label}</Out>}
            </article>
          ))}
        </div>
      </section>

      <section id="trust">
        <h2>Audience Q&amp;A</h2>
        <p className="lede">Raise your hand. We saved you the aisle seat.</p>
        <details open><summary>What is CD3D?</summary><p>A BEP-20 token on BNB Smart Chain, created for the upcoming CinemaDraft daily fantasy movie game and a growing lineup of games and products. Think popcorn money with a career plan.</p></details>
        <details><summary>Does holding it earn staking or referral rewards?</summary><p>Not yet, and we would rather tell you than let you find out. Today the holder perk is reflection: a share of every cut lands in holders&rsquo; wallets by itself. Community staking for holders who stick around 30 days or more, and a referral program for people who bring friends, are both in our whitepaper and still on our call sheet. We are excited about them. We are also not promising premiere dates or box office numbers.</p></details>
        <details><summary>Can the rules change?</summary><p>A little. The contract has an owner who can, in rare cases, exempt operational wallets from fees, exclude certain operational wallets from reflection, list exchange addresses for the higher sale rate, and turn on a mode for certain rare administrative functions.</p></details>
        <details><summary>Will the price go up?</summary><p>Our crystal ball is in the shop. Prices go up, down, and occasionally sideways for dramatic effect. We make movie games, not predictions. Our ability is in our utility.</p></details>

        <div className="split">
          <div>
            <h3>The 2021 audit</h3>
            <p>Kishan Patel&rsquo;s review, dated September 27, 2021, covers two contracts as they stood then, including the token, and reports no critical or medium findings and a few low ones. It names no deployed address and does not review the contract as it stands today, so give it a read and judge for yourself.</p>
            <p><a className="btn" href="/docs/cd3d-audit-2021.pdf">Read the audit (PDF)</a></p>
          </div>
          <div>
            <h3>The 2021 whitepaper</h3>
            <p>Our origin story. Great reading, dated numbers, and not a current offer or promise. For fees and features, trust this page and the contract.</p>
            <ul className="pills">{WHITEPAPERS.map(([lang, href]) => <li key={lang}><Out href={href}>{lang}</Out></li>)}</ul>
          </div>
        </div>
      </section>

      <section id="community" className="community">
        <img src="/crew.png" alt="Illustration of friends celebrating with a clapperboard" width="474" height="444" loading="lazy" />
        <div>
          <h2>Join the cast</h2>
          <p className="lede">No audition required. Get CinemaDraft news in your inbox, roughly as often as a good sequel comes along.</p>
          <form action="https://cinemadraft.us14.list-manage.com/subscribe/post?u=fcd503faf1285a57eea370664&id=e3718094a2" method="post" target="_blank">
            <label htmlFor="email">Email address</label>
            <div className="signup">
              <input id="email" type="email" name="EMAIL" required autoComplete="email" placeholder="you@example.com" />
              <button className="btn" type="submit">Save my seat</button>
            </div>
            <input className="trap" type="text" name="b_fcd503faf1285a57eea370664_e3718094a2" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <p className="note">Submitting sends your address to Mailchimp. See our <a href="/privacy">privacy notice</a>.</p>
          </form>
          <ul className="pills">
            {COMMUNITY.map(([name, href]) => <li key={name}><Out href={href}>{name}</Out></li>)}
            <li><Out href={LINKS.team}>The team</Out></li>
          </ul>
        </div>
      </section>
    </>
  );
}
