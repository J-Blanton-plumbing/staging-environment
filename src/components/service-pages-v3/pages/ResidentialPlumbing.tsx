/* eslint-disable @next/next/no-img-element */
// T-036: converted from the approved mockup (residential-plumbing/index.html). Copy, links and classes are the mockup's.
import type { CSSProperties } from 'react';
import { PhoneLink } from '@/components/PhoneLink';
import ScheduleTrigger from '@/components/schedule/ScheduleTrigger';
import type { ServicePageProps } from '../types';
import { Icon01, Icon04, Icon07, Icon08, Icon09 } from '../icons';

export const faqs = [
  {
    q: "Do you need a plumber to replace a toilet?",
    a: "You don’t have to, but a toilet that isn’t set and sealed properly can leak under the floor without you noticing. We remove the old one, install the new one, and check the seal and connections before we leave."
  },
  {
    q: "Do I need a plumber to fix a leaky faucet?",
    a: "Not always. If you’re handy and can find the right replacement part, you can fix a simple drip. Call us if the faucet keeps dripping after a repair, if you can’t find the right part, or if water is leaking under the sink or into the cabinet."
  },
  {
    q: "Do I need a plumber or an electrician to install a garbage disposal?",
    a: "For most replacements, a plumber handles it: the disposal connects to your sink drain and plugs into an existing outlet or connection under the sink. If there’s no power under the sink yet, that part needs an electrician."
  },
  {
    q: "How much will a plumber charge to change a kitchen sink?",
    a: "It’s a fair thing to want to know before you pick out a new sink. The price depends on whether the new sink fits the existing opening, how the drain and disposal are set up, and whether any pipes under it need replacing. We look at your setup and give you a flat price before any work starts."
  },
  {
    q: "How much does it cost for a plumber to plumb in a washing machine?",
    a: "Most people expect a quick hookup, and often it is. It depends on whether there’s already a drain, a vent and supply valves where you want the washer. We check what’s there and give you a flat price before we start."
  },
  {
    q: "How much does it cost to plumb a bathroom in a basement?",
    a: "It’s a big project, so it’s smart to understand the cost before you plan around it. It depends on whether the basement already has rough plumbing, how far the new fixtures are from the main drain, and whether you need an ejector pump. We walk you through it and give you a flat price for the plumbing."
  }
];

export default function ResidentialPlumbing({ phone, rating }: ServicePageProps) {
  return (
    <>
      <section className="hub-hero hub-hero--photo svp-hero"><img className="hero-photo" src="/images/service-pages-v3/residential-hero.webp" alt="J. Blanton plumber kneeling at an open bathroom vanity to check the pipes under the sink" fetchPriority="high" /><div className="hub-hero-in">
          <nav className="crumb" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a></li>
              <li><a href="/services">Services</a></li>
              <li aria-current="page">Residential Plumbing Services</li>
            </ol>
          </nav>
          <h1 className="t-h1 hub-h1 pv-in" style={{ '--i': 1, color: '#F9F3EC', margin: '14px 0 16px' } as CSSProperties}>Residential Plumbing Services</h1>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 10px', maxWidth: '56ch' } as CSSProperties}>A running toilet, a sink that needs replacing, a washer that drains onto the floor, a basement that needs a bathroom. Every room in your house depends on the same set of pipes, and most problems start small. We fix what’s wrong and tell you honestly when replacing makes more sense.</p>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 26px', fontWeight: 700 } as CSSProperties}>Upfront pricing, every time.</p>
          <div className="pv-in" style={{ '--i': 3 } as CSSProperties}>
            <div className="hero-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline-light t-btn" label="Schedule Service" /></div>
          </div>
          <nav className="hub-pills pv-in" style={{ '--i': 4 } as CSSProperties} aria-label="Services on this page"><a href="#bathroom">Bathroom</a><a href="#kitchen">Kitchen</a><a href="#laundry-room">Laundry Room</a><a href="#basement">Basement</a></nav>
        </div></section>

      <section className="trust-stripe" aria-label="Why homeowners trust J. Blanton">
        <ul className="wrap trust-stripe-list">
          <li><Icon04 /><span>250+ homeowners rated our plumbing work 5 stars on Google</span></li>
          <li><Icon04 /><span>Upfront Pricing</span></li>
          <li><Icon04 /><span>In Business Since 1993</span></li>
        </ul>
      </section>

      <section className="sec svp-sec" id="pipes" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="svp-split"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Your Home’s Pipes</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>How Long Does Plumbing Last in a House?</h2><p className="t-body pv-mute">It depends on what your pipes are made of. Older homes often still have galvanized steel, which corrodes from the inside and is usually near the end of its life. Copper and PEX, the materials used in most homes today, last for decades. Low water pressure, discolored water and leaks that keep coming back are signs your pipes are wearing out.</p> <p className="t-body pv-mute">Your home’s plumbing works as three systems: supply lines that bring clean water in under pressure, drain lines that carry wastewater out by gravity, and vents that let the drains flow and keep sewer gas out of the house. Every room on this page depends on all three.</p> <p className="t-body pv-mute">If your house is showing those signs, see <a href="/home-repipe">Home Repipe</a>.</p><div className="svp-body"></div></div><img className="svp-img svp-split-img" src="/images/service-pages-v3/old-house-plumbing.webp" alt="Older red brick house with a front porch on a tree-lined residential street" loading="lazy" /></div>
        </div>
      </section>

      <section className="sec svp-sec" id="bathroom" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="acc-head">
            <div className="svp-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Bathroom Plumbing</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Bathroom Plumbing: Why It’s Different</h2><p className="t-body pv-mute">A bathroom’s plumbing works as one system: supply lines, drains, venting and every fixture in the room. When more than one fixture acts up at once, we look at the whole room, not just the fixture that’s making the most noise.</p></div>
            <div className="acc-head-photo"><img src="/images/city-services-v2/toilet-fill-valve-repair.webp" alt="J. Blanton plumber leaning over an open toilet tank to check the fill valve during a toilet repair" loading="lazy" /></div>
          </div>
          <div className="svp-hcards acc-list">
            <article className="svp-hcard acc-card" id="toilet">
              <h3 className="acc-h"><button className="acc-btn" type="button" aria-expanded="false" aria-controls="bathroom-acc0"><span className="acc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h7v6H6z" /><path d="M4 9h15a6 6 0 0 1-6 6H9a5 5 0 0 1-5-5V9z" /><path d="M8.5 15 7.5 21h8l-1-6" /></svg></span><span><span className="acc-title">Toilet Repair and Installation</span><span className="acc-teaser">A toilet that keeps running · Water around the base · A weak or incomplete flush</span></span><span className="acc-chev" aria-hidden="true">+</span></button></h3>
              <div className="acc-panel" id="bathroom-acc0" hidden>
                <div className="acc-cols">
                  <div className="acc-main">
                    <p className="t-body pv-mute">Most toilet problems come down to a handful of parts:</p>
                    <ul className="svp-list">
                      <li><span className="chk"><Icon04 /></span><span><strong>A toilet that keeps running</strong> usually has a worn flapper or fill valve. It’s a quick repair, and a running toilet wastes a lot of water every day it’s left alone.</span></li>
                      <li><span className="chk"><Icon04 /></span><span><strong>Water around the base</strong> usually means the wax seal under the toilet has failed. Even a small leak there can damage the floor underneath.</span></li>
                      <li><span className="chk"><Icon04 /></span><span><strong>A weak or incomplete flush</strong> can point to a worn flush valve, a partial clog or a problem further down the drain.</span></li>
                    </ul>
                    <p className="t-body pv-mute">If your toilet is old, cracked or keeps needing repairs, we’ll tell you when replacing it is the better deal, and we’ll install the new one.</p>
                  </div>
                  <div className="acc-side">
                    <div className="svp-qa">
                      <h3 className="t-h4 svp-qa-h">Can a toilet leak 20 gallons an hour?</h3>
                      <p className="t-body-sm">Yes. A toilet that runs nonstop can waste that much or more, and it’s easy to miss because the water goes straight down the drain. If you hear it refilling when no one has flushed, it’s leaking.</p>
                    </div>
                  </div>
                  <div className="acc-panel-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink></div>
                </div>
              </div>
            </article>
            <article className="svp-hcard acc-card" id="shower">
              <h3 className="acc-h"><button className="acc-btn" type="button" aria-expanded="false" aria-controls="bathroom-acc1"><span className="acc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 21V8a5 5 0 0 1 5-5h1a5 5 0 0 1 5 5" /><path d="M11 8h8" /><path d="M13 12v1M16 12v1M19 12v1M14.5 16v1M17.5 16v1M16 20v1" /></svg></span><span><span className="acc-title">Shower Repair</span><span className="acc-teaser">A shower that drips when it’s off · Low pressure or a temperature that won’t hold steady · Water showing up below the floor or on the basement ceiling</span></span><span className="acc-chev" aria-hidden="true">+</span></button></h3>
              <div className="acc-panel" id="bathroom-acc1" hidden>
                <ul className="svp-list">
                  <li><span className="chk"><Icon04 /></span><span><strong>A shower that drips when it’s off</strong> usually has a worn valve cartridge or washer.</span></li>
                  <li><span className="chk"><Icon04 /></span><span><strong>Low pressure or a temperature that won’t hold steady</strong> is often a worn cartridge or a mixing valve problem, not a sign you need a whole new shower.</span></li>
                  <li><span className="chk"><Icon04 /></span><span><strong>Water showing up below the floor or on the basement ceiling</strong> can mean a leak at the valve, the supply lines or the drain. See <a href="/leak-repairs#walls-ceilings">Leak Detection &amp; Repair</a>.</span></li>
                </ul>
                <p className="t-body pv-mute">We find which part has failed and fix that, without tearing out more than we have to.</p>
                <div className="acc-panel-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink></div>
              </div>
            </article>
            <article className="svp-hcard acc-card" id="faucet">
              <h3 className="acc-h"><button className="acc-btn" type="button" aria-expanded="false" aria-controls="bathroom-acc2"><span className="acc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 9h9a4 4 0 0 1 4 4v1" /><path d="M7 9V5h6" /><path d="M10 3v2" /><path d="M16 18v.01M16 21v.01" /></svg></span><span><span className="acc-title">Faucet Repair and Installation</span><span className="acc-teaser">A faucet that keeps dripping after you turn it off almost always has a worn part inside, usually the cartridge, a washer or an O-ring.</span></span><span className="acc-chev" aria-hidden="true">+</span></button></h3>
              <div className="acc-panel" id="bathroom-acc2" hidden>
                <p className="t-body pv-mute">A faucet that keeps dripping after you turn it off almost always has a worn part inside, usually the cartridge, a washer or an O-ring. It’s worth fixing: a steady drip adds up on your water bill and wears the fixture down even more.</p>
                <p className="t-body pv-mute">We repair what can be repaired and tell you honestly when a new faucet makes more sense, like when the body is cracked or corroded, or replacement parts are hard to find. When it’s time for a new one, we install it for kitchens, bathrooms and laundry rooms.</p>
                <div className="acc-panel-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink></div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="logo-stripe sec">
        <div className="wrap">
          <div className="logo-stripe-in">
            <div className="logo-stripe-logo"><img src="/images/service-pages-v3/jblanton-bathrooms-logo-white.webp" alt="Bathrooms by J. Blanton logo" loading="lazy" /></div>
            <div className="logo-stripe-copy"><h3 className="t-h2 logo-stripe-h">Planning a bathroom remodel?</h3><p className="logo-stripe-body">The plumbing goes first, before walls, tile and fixtures, because moving a drain later means tearing out finished work. For a full remodel, our sister company J. Blanton Bathrooms handles the whole project.</p><a className="btn btn-outline-light t-btn" href="https://jblantonbathrooms.com/">J. Blanton Bathrooms <span aria-hidden="true">→</span></a></div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="reviews" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hub-rev-head">
            <div style={{ maxWidth: '780px' }}><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Real Reviews</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Plumbing Reviews</h2><p className="t-body pv-mute">The plumbing industry has a problem: over 600,000 one-star reviews on Google, nationwide. No-shows, inflated quotes, and unlicensed work happen often enough to be the norm. We set out to be the exception. Here’s what our customers say happens when we show up instead.</p></div>
            <aside className="hub-proof" aria-label="Review ratings and accreditation">{rating ? (<div className="hub-proof-row"><Icon07 /><div><div className="hub-proof-score"><strong>{rating.value}</strong><span className="pv-stars" role="img" aria-label="Google star rating">★★★★★</span></div><span className="hub-proof-sub">Google rating</span></div></div>) : null}<a className="hub-proof-row hub-proof-bbb" href="https://www.bbb.org/us/il/morton-grove/profile/plumber/j-blanton-plumbing-0654-88664305/#sealclick" target="_blank" rel="noreferrer"><img src="/images/service-pages-v3/bbb-seal.webp" alt="BBB Accredited Business seal" width="92" height="36" /><span className="hub-proof-sub">Accredited business. View our BBB profile</span></a></aside>
          </div>
          <div className="hub-reviews">
            <div className="hp-rev-main">
              <figure className="hub-quote pv-reveal" style={{ '--i': 0 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <blockquote>“Shane and Danny at J. Blanton Plumbing totally fixed a nagging issue we’ve had with the tub spout and diverter in one of my showers. Although I had a new one on hand for them to install, they realized the same issue of water leaking while the shower ran would occur. They took the time to figure out the issue and explain it to me. And, they replaced the tub spout with a better quality item they had on hand! Problem solved!”</blockquote>
                <figcaption>
                  <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Sandy Norbot</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
                </figcaption>
              </figure>
              <div className="hp-rev-ctas"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule" /></div>
            </div>
            <div className="hub-side">
              <div className="hub-rev pv-reveal" style={{ '--i': 1 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“Michael seems very knowledgeable of his work. He quickly understood the problem and fixed a leaky toilet base. Highly recommend his services for toilet bowl installation and or repair.”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Sabir A. Khan, MD</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
              <div className="hub-rev pv-reveal" style={{ '--i': 2 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“The best experience with a plumber ever. This company has been fantastic. Super responsive and very very friendly. We needed fast service and they delivered for a leaking garbage disposal. Both technicians were on time and so nice. They did great work.”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Kristin Goodchild</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="kitchen" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="acc-head">
            <div className="svp-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Kitchen Plumbing</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Kitchen Plumbing: Sinks, Faucets and Disposals</h2><p className="t-body pv-mute">The kitchen sink works harder than almost any fixture in the house. Everything under it, the drain, the trap, the supply lines and the disposal, has to work together.</p></div>
            <div className="acc-head-photo"><img src="/images/service-pages-v3/residential-plumbing-012.webp" alt="Drain pipes, P-trap and garbage disposal under a double kitchen sink" loading="lazy" /></div>
          </div>
          <div className="svp-hcards acc-list">
            <article className="svp-hcard acc-card">
              <h3 className="acc-h"><button className="acc-btn" type="button" aria-expanded="false" aria-controls="kitchen-acc0"><span className="acc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 11h18v1a7 7 0 0 1-7 7h-4a7 7 0 0 1-7-7v-1z" /><path d="M12 11V6a2 2 0 0 1 4 0" /></svg></span><span><span className="acc-title">Sink Replacement and the Pipes Under It</span><span className="acc-teaser">A new sink · Drain pipes and the trap · Double sinks</span></span><span className="acc-chev" aria-hidden="true">+</span></button></h3>
              <div className="acc-panel" id="kitchen-acc0" hidden>
                <div className="acc-cols">
                  <div className="acc-main">
                    <ul className="svp-list">
                      <li><span className="chk"><Icon04 /></span><span><strong>A new sink</strong> means disconnecting the old one, setting the new one and reconnecting the drain, trap and supply lines so nothing leaks.</span></li>
                      <li><span className="chk"><Icon04 /></span><span><strong>Drain pipes and the trap</strong> under the sink wear out, crack or loosen over time. They can often be replaced without replacing the sink.</span></li>
                      <li><span className="chk"><Icon04 /></span><span><strong>Double sinks</strong> need both basins tied into one drain correctly, or one side drains slowly or gurgles.</span></li>
                    </ul>
                  </div>
                  <div className="acc-side">
                    <div className="svp-qa">
                      <h3 className="t-h4 svp-qa-h">Can a kitchen sink be replaced without removing the countertop?</h3>
                      <p className="t-body-sm">Usually, yes, as long as the new sink fits the existing opening. A different size or style can mean cutting or replacing the countertop, so it’s worth checking before you buy.</p>
                    </div>
                  </div>
                  <div className="acc-panel-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink></div>
                </div>
              </div>
            </article>
            <article className="svp-hcard acc-card">
              <h3 className="acc-h"><button className="acc-btn" type="button" aria-expanded="false" aria-controls="kitchen-acc1"><span className="acc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 21h10" /><path d="M12 21V9a4 4 0 0 1 8 0v2" /><path d="M20 14v.01" /></svg></span><span><span className="acc-title">Kitchen Faucet Repair and Installation</span><span className="acc-teaser">A kitchen faucet that drips, leaks at the base or loses pressure usually has a worn cartridge or seal.</span></span><span className="acc-chev" aria-hidden="true">+</span></button></h3>
              <div className="acc-panel" id="kitchen-acc1" hidden>
                <p className="t-body pv-mute">A kitchen faucet that drips, leaks at the base or loses pressure usually has a worn cartridge or seal. We repair it when it makes sense and install a new one when it doesn’t.</p>
                <div className="acc-panel-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink></div>
              </div>
            </article>
            <article className="svp-hcard acc-card" id="garbage-disposal">
              <h3 className="acc-h"><button className="acc-btn" type="button" aria-expanded="false" aria-controls="kitchen-acc2"><span className="acc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="6" y="7" width="12" height="14" rx="2" /><path d="M9 3h6v4H9z" /><circle cx="12" cy="14" r="3" /></svg></span><span><span className="acc-title">Garbage Disposal Repair and Installation</span><span className="acc-teaser">Hums but won’t spin · Leaks from the bottom · Trips the reset button or won’t turn on</span></span><span className="acc-chev" aria-hidden="true">+</span></button></h3>
              <div className="acc-panel" id="kitchen-acc2" hidden>
                <ul className="svp-list">
                  <li><span className="chk"><Icon04 /></span><span><strong>Hums but won’t spin:</strong> usually something is jammed in the grinding chamber. Often a repair.</span></li>
                  <li><span className="chk"><Icon04 /></span><span><strong>Leaks from the bottom:</strong> the unit itself has usually failed and needs replacing.</span></li>
                  <li><span className="chk"><Icon04 /></span><span><strong>Trips the reset button or won’t turn on:</strong> can be a jam, an overheated motor or a unit at the end of its life.</span></li>
                </ul>
                <p className="t-body pv-mute">We’ll tell you honestly whether it’s worth repairing. When it’s time for a new one, we help you pick the right size for your kitchen and install it.</p>
                <div className="acc-panel-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink></div>
              </div>
            </article>
          </div>
          <aside className="svp-navy svp-navy--2">
            <div className="svp-navy-item"><h3 className="t-h4 svp-navy-h">Sink draining slowly or clogged?</h3><p className="t-body">Grease and food build up in the line over time. We clear it so it drains like new.</p><a className="btn btn-outline-light t-btn svp-navy-btn" href="/drain-cleaning#kitchen-sink-drain">Drain Cleaning <span aria-hidden="true">→</span></a></div>
            <div className="svp-navy-item"><h3 className="t-h4 svp-navy-h">Running a restaurant or commercial kitchen?</h3><p className="t-body">Commercial kitchens push far more grease through their drains. Our commercial team keeps them flowing.</p><a className="btn btn-outline-light t-btn svp-navy-btn" href="/services/commercial">Commercial Plumbing <span aria-hidden="true">→</span></a></div>
          </aside>
        </div>
      </section>

      <section className="fin2">
        <div className="fin2-in">
          <p className="fin2-stat"><small>As low as</small><span className="fin2-num">0%</span></p>
          <div className="fin2-copy"><span className="t-eyebrow fin2-eyebrow">Financing</span><h2 className="t-h2 fin2-h"><span className="fin2-h-d">Fix It With Financing As Low As 0%</span><span className="fin2-h-m">Fix It With Financing As Low As 0%</span></h2><p className="fin2-body">We’ve partnered with trusted lenders, so you can get the service you need now and pay on your terms.</p><div className="fin2-row"><PhoneLink href={phone.href} display={phone.display} className="btn btn-onred t-btn hub-fin-cta">Ask about financing options</PhoneLink><p className="fin2-fine">Subject to credit approval. Rates and terms vary.</p></div></div>
        </div>
      </section>

      <section className="sec svp-sec" id="laundry-room" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="acc-head">
            <div className="svp-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Laundry Room Plumbing</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Plumbing Does a Washing Machine Need?</h2><p className="t-body pv-mute">Hot and cold water valves, a drain that can handle the flow, and a vent. A washing machine pushes a lot of water out fast. If the drain can’t keep up, it backs up onto the floor.</p></div>
            <div className="acc-head-photo"><img src="/images/service-pages-v3/washing-machine.webp" alt="Washer and dryer in an unfinished basement laundry room next to the water heater" loading="lazy" /></div>
          </div>
          <div className="svp-hcards acc-list">
            <article className="svp-hcard acc-card">
              <h3 className="acc-h"><button className="acc-btn" type="button" aria-expanded="false" aria-controls="laundry-room-acc0"><span className="acc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2" /><circle cx="12" cy="13" r="4.5" /><path d="M7.5 6.5h.01M10.5 6.5h5" /></svg></span><span><span className="acc-title">Washing Machine Hookups and Drains</span><span className="acc-teaser">Overflowing standpipe · Gurgling or slow draining · Leaking hookups</span></span><span className="acc-chev" aria-hidden="true">+</span></button></h3>
              <div className="acc-panel" id="laundry-room-acc0" hidden>
                <div className="acc-cols">
                  <div className="acc-main">
                    <ul className="svp-list">
                      <li><span className="chk"><Icon04 /></span><span><strong>Overflowing standpipe:</strong> the drain is too small, partly clogged or set at the wrong height for your washer.</span></li>
                      <li><span className="chk"><Icon04 /></span><span><strong>Gurgling or slow draining:</strong> often a missing or blocked vent.</span></li>
                      <li><span className="chk"><Icon04 /></span><span><strong>Leaking hookups:</strong> worn supply hoses or valves behind the machine.</span></li>
                    </ul>
                    <p className="t-body pv-mute">We install and repair washer hookups, drains and the valves behind the machine, and we make sure the drain has the trap and vent it needs to work right.</p>
                  </div>
                  <div className="acc-side">
                    <div className="svp-qa">
                      <h3 className="t-h4 svp-qa-h">Does laundry room plumbing need a vent?</h3>
                      <p className="t-body-sm">Yes. Without a vent, the washer’s drain water can pull water out of the trap, which lets sewer gas into the room and makes the drain gurgle or back up.</p>
                    </div>
                  </div>
                  <div className="acc-panel-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink></div>
                </div>
              </div>
            </article>
            <article className="svp-hcard acc-card">
              <h3 className="acc-h"><button className="acc-btn" type="button" aria-expanded="false" aria-controls="laundry-room-acc1"><span className="acc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 9h18l-2 8H5z" /><path d="M7 21l-1-4M17 21l1-4" /><path d="M12 9V4h3" /></svg></span><span><span className="acc-title">Utility Sinks</span><span className="acc-teaser">A utility sink is handy for soaking, hand washing and rinsing things you don’t want in the kitchen.</span></span><span className="acc-chev" aria-hidden="true">+</span></button></h3>
              <div className="acc-panel" id="laundry-room-acc1" hidden>
                <p className="t-body pv-mute">A utility sink is handy for soaking, hand washing and rinsing things you don’t want in the kitchen. We install new utility sinks and repair the ones you have, including the drain and faucet. Many washers can drain into a utility sink, as long as the sink and its drain can handle the flow.</p>
                <div className="acc-panel-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink></div>
              </div>
            </article>
          </div>
          <div className="acc-cta">
            <p className="acc-cta-q">Washer backing up or hookups leaking?<span className="acc-cta-sub">Upfront pricing, every time.</span></p>
            <div className="acc-cta-btns"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule Service" /></div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="what-happens-when-you-call" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="hp-why"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Why J. Blanton</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Happens When You Call</h2><p className="t-body pv-mute" style={{ margin: '0 0 32px' }}>The most common complaint about plumbing companies is simple: you called a plumber and got a salesman. Here’s how we work instead.</p><div className="hp-why-list">
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>Options, Not a Sales Pitch</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>We find the actual cause, not just the symptom you called about, and explain it in plain English. Then we tell you honestly whether to repair or replace, and you decide.</p>
                </div>
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>A Flat Price Before Any Work Starts</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>You get a flat price before we touch anything. No surprise numbers once the job is underway.</p>
                </div>
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>Licensed and Here Since 1993</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>We’re a licensed plumbing contractor in Illinois (EH0211882) and Ohio (PL.12313), and we’ve been here since 1993 to stand behind our work.</p>
                </div>
              </div><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink></div><img className="hp-why-img" src="/images/service-pages-v3/why-us-tech.webp" width="1080" height="1350" alt="J. Blanton plumber in shoe covers on a home's front steps with a sewer camera" loading="lazy" /></div>
        </div>
      </section>

      <section className="sec svp-sec" id="basement" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="svp-split rev"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Basement Plumbing</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Can You Put a Bathroom in a Basement?</h2><p className="t-body pv-mute">Yes, and the same goes for a laundry room. Most basement plumbing sits below the main sewer line, so water can’t drain out by gravity the way it does upstairs. A basement bathroom or laundry usually needs an ejector pump to push wastewater up into the sewer. See <a href="/sump-pumps#ejector-pump">Ejector Pumps</a>.</p> <div className="svp-qa">
                <h3 className="t-h4 svp-qa-h">Can you put a bathroom in a basement without rough plumbing?</h3>
                <p className="t-body-sm">Yes, but it takes more work. &quot;Rough plumbing,&quot; or rough-in, means the drain and supply lines are already in the floor and walls, waiting for fixtures. Without it, the drain lines have to be added, which often means cutting into the concrete floor, or using an ejector system to pump waste up. For a full basement bathroom, see <a href="https://jblantonbathrooms.com/">J. Blanton Bathrooms</a>.</p>
              </div><div className="svp-body"></div></div><img className="svp-img svp-split-img" src="/images/service-pages-v3/basement-bathroom.webp" alt="J. Blanton plumber fitting drain pipe during a basement bathroom rough-in" loading="lazy" /></div>
          <aside className="svp-navy">
            <div className="svp-navy-item">
              <h3 className="t-h4 svp-navy-h">Should there always be water in your basement floor drain?</h3>
              <p className="t-body">Yes. The water sitting in the drain’s trap is what keeps sewer gas out. If a drain that’s rarely used dries out, you’ll notice a sewer smell. Pouring water into it refills the trap. Water coming up through the floor or a sump pump that can’t keep up is a different problem. See <a href="/overhead-sewer-systems#basement-flooding">Basement Flooding</a> and <a href="/sump-pumps">Sump Pumps</a>. For frozen or burst pipes, see <a href="/emergency-plumbing">Emergency Plumbing</a>.</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="sec svp-sec" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="svp-area-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Service Area</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Plumbing Services Across Illinois and Ohio</h2><p className="t-body pv-mute">We have offices from Northbrook to Naperville, from Evanston to Elgin, and in Columbus. No matter where in Chicagoland or Central Ohio you are, we can get a plumber to your door.</p></div>
          <div className="svp-states">
            <article className="svp-state">
              <div className="svp-state-map">
                <iframe className="svp-area-gmap" title="Map of J. Blanton Plumbing offices in Illinois" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=J.+Blanton+Plumbing,+Sewer+%26+Drain&amp;ll=41.9381,-87.9708&amp;z=9&amp;output=embed"></iframe>
              </div>
              <div className="svp-state-body"><h3 className="t-h4 svp-state-h">Illinois</h3><p className="t-body-sm pv-mute">18 offices across Chicagoland, from McHenry to Tinley Park.</p><a className="btn btn-outline t-btn" href="/locations/illinois">Illinois Locations <span aria-hidden="true">→</span></a></div>
            </article>
            <article className="svp-state">
              <div className="svp-state-map">
                <iframe className="svp-area-gmap" title="Map of J. Blanton Plumbing offices in Ohio" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=J.+Blanton+Plumbing,+Columbus,+OH&amp;ll=39.9758,-83.0417&amp;z=10&amp;output=embed"></iframe>
              </div>
              <div className="svp-state-body"><h3 className="t-h4 svp-state-h">Ohio</h3><p className="t-body-sm pv-mute">Our Columbus office serves homeowners across Central Ohio.</p><a className="btn btn-outline t-btn" href="/locations/ohio">Ohio Locations <span aria-hidden="true">→</span></a></div>
            </article>
          </div>
        </div>
      </section>

      <section className="ndc ndc--band ndc--lockup" id="plumbing-maintenance"><span id="no-drip-club" className="svp-anchor"></span><div className="wrap">
          <div className="ndc-grid">
            <div className="ndc-text"><p className="t-eyebrow ndc-eyebrow"><span className="ndc-eb-d">Annual Protection Plan</span><span className="ndc-eb-m">No Drip Club</span></p><h2 className="t-h2 ndc-h2">Join and Get Free Plumbing Maintenance Twice a Year</h2><p className="ndc-body">Plumbing maintenance means checking your system before something fails: looking for small leaks, testing shutoff valves, checking fixtures, the water heater and the drains. As a member, you get:</p><ul className="ndc-list">
                <li><span className="ndc-check"><Icon09 /></span><span>Two Free Professional Maintenance Visits per Year</span></li>
                <li><span className="ndc-check"><Icon09 /></span><span>10% Discount on All General Plumbing &amp; Sewer Services</span></li>
                <li><span className="ndc-check"><Icon09 /></span><span>5-Year Parts and Labor Warranty on Approved Projects</span></li>
                <li><span className="ndc-check"><Icon09 /></span><span>VIP Priority Scheduling Status (Skip the Queue)</span></li>
              </ul><a className="btn btn-primary t-btn ndc-btn" href="/no-drip-club">Learn More About the No Drip Club</a></div>
            <div className="ndc-lockup"><p className="ndc-mark"><span>No</span> <span>Drip</span> <span>Club</span></p><img className="ndc-lockup-jay" src="/images/service-pages-v3/j-ndc.webp" alt="" width="1180" height="1604" loading="lazy" /></div>
          </div>
        </div></section>

      <section className="sec svp-sec" id="faq" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hub-split">
            <div className="hub-sticky"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Common Questions</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 0px' }}>Frequently Asked Questions</h2></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Do you need a plumber to replace a toilet?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">You don’t have to, but a toilet that isn’t set and sealed properly can leak under the floor without you noticing. We remove the old one, install the new one, and check the seal and connections before we leave.</p>
                  <p className="faq-full">You don’t have to, but a toilet that isn’t set and sealed properly can leak under the floor without you noticing. We remove the old one, install the new one, and check the seal and connections before we leave.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Do I need a plumber to fix a leaky faucet?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Not always. If you’re handy and can find the right replacement part, you can fix a simple drip. Call us if the faucet keeps dripping after a repair, if you can’t find the right part, or if water is leaking under the sink or into the cabinet.</p>
                  <p className="faq-full">Not always. If you’re handy and can find the right replacement part, you can fix a simple drip. Call us if the faucet keeps dripping after a repair, if you can’t find the right part, or if water is leaking under the sink or into the cabinet.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Do I need a plumber or an electrician to install a garbage disposal?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">For most replacements, a plumber handles it: the disposal connects to your sink drain and plugs into an existing outlet or connection under the sink. If there’s no power under the sink yet, that part needs an electrician.</p>
                  <p className="faq-full">For most replacements, a plumber handles it: the disposal connects to your sink drain and plugs into an existing outlet or connection under the sink. If there’s no power under the sink yet, that part needs an electrician.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How much will a plumber charge to change a kitchen sink?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It’s a fair thing to want to know before you pick out a new sink. The price depends on whether the new sink fits the existing opening, how the drain and disposal are set up, and whether any pipes under it need replacing. We look at your setup and give you a flat price before any work starts.</p>
                  <p className="faq-full">It’s a fair thing to want to know before you pick out a new sink. The price depends on whether the new sink fits the existing opening, how the drain and disposal are set up, and whether any pipes under it need replacing. We look at your setup and give you a flat price before any work starts.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How much does it cost for a plumber to plumb in a washing machine?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Most people expect a quick hookup, and often it is. It depends on whether there’s already a drain, a vent and supply valves where you want the washer. We check what’s there and give you a flat price before we start.</p>
                  <p className="faq-full">Most people expect a quick hookup, and often it is. It depends on whether there’s already a drain, a vent and supply valves where you want the washer. We check what’s there and give you a flat price before we start.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How much does it cost to plumb a bathroom in a basement?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It’s a big project, so it’s smart to understand the cost before you plan around it. It depends on whether the basement already has rough plumbing, how far the new fixtures are from the main drain, and whether you need an ejector pump. We walk you through it and give you a flat price for the plumbing.</p>
                  <p className="faq-full">It’s a big project, so it’s smart to understand the cost before you plan around it. It depends on whether the basement already has rough plumbing, how far the new fixtures are from the main drain, and whether you need an ejector pump. We walk you through it and give you a flat price for the plumbing.</p>
                </div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="book" className="sec final-cta">
        <div className="wrap hub-final">
          <div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Ready When You Are</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 16px' }}>Something Not Working Right? Let’s Fix It.</h2></div>
          <div className="hub-final-btns" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule a Service" /></div>
        </div>
      </section>

      <div className="m-sticky" aria-label="Contact J. Blanton"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn">Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule" /></div>
    </>
  );
}
