/* eslint-disable @next/next/no-img-element */
// T-036: converted from the approved mockup (overhead-sewer-systems/_mockups/iter1.html). Copy, links and classes are the mockup's.
import type { CSSProperties } from 'react';
import { PhoneLink } from '@/components/PhoneLink';
import ScheduleTrigger from '@/components/schedule/ScheduleTrigger';
import type { ServicePageProps } from '../types';
import { Icon01, Icon02, Icon04, Icon05, Icon07, Icon08, Icon09 } from '../icons';

export const faqs = [
  {
    q: "How much does an overhead sewer system cost?",
    a: "Cost depends on a few things specific to your home: how deep the connection needs to go, your home’s layout, whether an ejector pit is already in place or needs to be added, and how easy the work area is to access. We’ll walk through all of that with you and give you a flat rate before any work begins."
  },
  {
    q: "How long does overhead sewer installation take?",
    a: "Most overhead sewer installations take 2 to 5 days, depending on your home’s layout and how the connection needs to be routed."
  },
  {
    q: "What happens during an overhead sewer installation?",
    a: "It starts with the property assessment you’d get on any visit, a look at your drainage and where the connection sits relative to the street sewer. From there, we design the setup for your home, check what local code requires, do the installation, and test the pump and connection before we call it done."
  },
  {
    q: "Is an overhead sewer system required by code?",
    a: "Some jurisdictions require an overhead sewer system in specific situations, but there’s no single blanket rule across every city we serve. We can tell you exactly what applies to your property during your assessment."
  },
  {
    q: "Do floor drain backflow preventers work?",
    a: "A plug or float in the floor drain looks like a quick fix, and for a small backup it can help. The catch is that sewage that can’t come up through the floor drain will look for the next lowest opening, like a basement toilet, shower or laundry tub. A backwater valve on the main line or an overhead sewer protects every basement drain at once. We’ll tell you which one your home needs."
  },
  {
    q: "How do I stop my basement from flooding when it rains?",
    a: "You want the next storm to be a non-event. The answer depends on how the water gets in: if it comes up through the floor drain, an overhead sewer or a backwater valve stops it; if it seeps through the floor or walls, a sump pump and drain tile do. We find the source first, so you only pay for the fix that works. See what causes basement flooding."
  },
  {
    q: "Who do you call for basement flooding?",
    a: "Call a plumber when the water comes up through a floor drain or the basement floods every time it rains, because the fix is in the drainage. We find where the water is getting in and tell you what will stop it. If water is coming in right now, see emergency plumbing."
  },
  {
    q: "Is it normal to get water in the basement after heavy rain?",
    a: "It’s common, but it isn’t something you should have to live with. A little dampness along a wall and water coming up through the floor drain are very different problems, and both tend to get worse with every storm. We find where the water is coming from and tell you what it will take to stop it."
  },
  {
    q: "Will homeowners insurance cover a flooded basement?",
    a: "It depends on your policy and on where the water came from, so your insurance company is the only one who can answer that for sure. Many policies treat a sewer backup, a failed sump pump and groundwater differently, so it’s worth asking before the next storm. If you do file a claim, we can tell you what caused the water."
  }
];

export default function OverheadSewerSystems({ phone, rating }: ServicePageProps) {
  return (
    <>
      <section className="hub-hero hub-hero--photo svp-hero">
        <picture><source media="(max-width:900px)" srcSet="/images/service-pages-v3/owp-commercial-plumbing-1-m.webp" /><img className="hero-photo" src="/images/service-pages-v3/owp-commercial-plumbing-1.webp" width="2000" height="1125" alt="Two J. Blanton plumbers hanging new drain pipe from a basement ceiling" fetchPriority="high" /></picture>
        <div className="hub-hero-in">
          <nav className="crumb" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a></li>
              <li><a href="/services">Services</a></li>
              <li aria-current="page">Overhead Sewer &amp; Flood Control Systems</li>
            </ol>
          </nav>
          <h1 className="t-h1 hub-h1 pv-in" style={{ '--i': 1, color: '#F9F3EC', margin: '14px 0 16px' } as CSSProperties}>Overhead Sewer &amp; Flood Control Systems</h1>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 10px', maxWidth: '56ch' } as CSSProperties}>Does your basement flood every time it rains hard? An overhead sewer system is the permanent fix. Call us, and we’ll find where the water is coming from before we recommend anything.</p>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 26px', fontWeight: 700 } as CSSProperties}>Upfront pricing, every time.</p>
          <div className="pv-in" style={{ '--i': 3 } as CSSProperties}>
            <div className="hero-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 /><span className="lbl-d">Call Now</span><span className="lbl-m">Call 24/7</span></PhoneLink><ScheduleTrigger as="button" className="btn btn-outline-light t-btn" label="Schedule Service" /><span className="badge24" role="img" aria-label="24 hours, 7 days a week emergency service"><Icon02 /></span></div>
          </div>
          <nav className="hub-pills pv-in" style={{ '--i': 4 } as CSSProperties} aria-label="Services on this page"><a href="#how-an-overhead-sewer-system-works">Overhead Sewer Systems</a><a href="#overhead-sewer-installation">Installation</a><a href="#overhead-sewer-conversion-for-older-homes">Conversion</a><a href="#flood-control-maintenance">Flood Control Maintenance</a><a href="#basement-flooding">Basement Flooding</a></nav>
        </div>
      </section>

      <section className="trust-stripe" aria-label="Why homeowners trust J. Blanton">
        <ul className="wrap trust-stripe-list">
          <li><Icon04 /><span>10+ homeowners rated our flood control work 5 stars on Google</span></li>
          <li><Icon04 /><span>Upfront Pricing</span></li>
          <li><Icon04 /><span>In Business Since 1993</span></li>
        </ul>
      </section>

      <section className="sec svp-sec" id="does-your-basement-need-an-overhead-sewer-system" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hv-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Warning Signs</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Why Is My Basement Drain Flooding?</h2><p className="t-body pv-mute">Your basement drain floods when heavy rain fills the street sewer and your home’s sewer connection sits too low to keep up, so the water backs up through the lowest opening in the house: the floor drain. Some signs are subtle. Others aren’t. Here’s what to look for, from mild to severe:</p></div>
          <div className="svp-cards hv-cards3">
            <article className="svp-card hv-card"><span className="svp-ico svp-ico--no"><Icon05 /></span><h3 className="t-h4 svp-co-h">Water at the floor drain when it rains hard.</h3><p className="t-body-sm">A little backup at the floor drain during heavy rain, gone by morning. Easy to ignore. It’s usually the first sign your sewer connection can’t keep up.</p></article>
            <article className="svp-card hv-card"><span className="svp-ico svp-ico--no"><Icon05 /></span><h3 className="t-h4 svp-co-h">Rodding that stops working.</h3><p className="t-body-sm">The line gets rodded, it clears, and a few weeks later the backup returns. That’s not a clogging problem anymore. It’s a sign the connection itself is the limit.</p></article>
            <article className="svp-card hv-card"><span className="svp-ico svp-ico--no"><Icon05 /></span><h3 className="t-h4 svp-co-h">A backup that’s already caused damage.</h3><p className="t-body-sm">Sewage in a finished basement. Ruined flooring, drywall, belongings. At this point, another temporary fix isn’t worth the risk of round two.</p></article>
          </div>
          <div className="hv-tail">
            <p className="t-body pv-mute">If it’s the first backup and it happened on a dry day, it’s more likely a clog in the main line. Start with <a href="/sewer-rodding#warning-signs">sewer rodding</a>.</p>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="how-an-overhead-sewer-system-works" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="hv-ms hv-ms--rev">
            <div className="hv-ms-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>The System</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Is an Overhead Sewer System?</h2><p className="t-body pv-mute">An overhead sewer system is a flood control system that stops sewer backups when the street sewer can’t keep up, using gravity for the upper floors and a pump for everything below it. Here’s how it fits together:</p></div>
            <figure className="hv-ms-media"><img src="/images/service-pages-v3/overhead-sewer-64.webp" alt="Sealed ejector pit in a basement corner with white discharge pipes and a shutoff valve rising from it" loading="lazy" style={{ objectPosition: '50% 80%' }} /></figure>
            <div className="hv-ms-body">
              <ol className="svp-ladder">
                <li><span>Every drain below the street sewer’s flow line, like your floor drain, a basement bathroom, or a laundry line, normally relies on gravity to reach the sewer. An overhead sewer system reroutes those drains into a sump pit instead.</span></li>
                <li><span>An ejector pump lifts that wastewater up to a line above flood level, where a check valve keeps it from flowing back down.</span></li>
                <li><span>From there, gravity carries it the rest of the way to the street sewer, the same as every drain upstairs.</span></li>
              </ol>
              <p className="t-body pv-mute">In short, it doesn’t replace your current drainage, it adds to it: extra capacity, positioned somewhere floodwater can’t reach. If you want the full picture, we’ve written <a href="/knowledge-hub/45468-stop-basement-floods-how-overhead-sewer-systems-protect-homes-in-chicagos-north-and-northwest-side">a guide that walks through it</a>.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="reviews" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hub-rev-head">
            <div style={{ maxWidth: '780px' }}><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Real Reviews</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Overhead Sewer System Reviews</h2><p className="t-body pv-mute">The plumbing industry has a problem: over 600,000 one-star reviews on Google, nationwide. No-shows, inflated quotes, and unlicensed work happen often enough to be the norm. We set out to be the exception. Here’s what our customers say happens when we show up instead.</p></div>
            <aside className="hub-proof" aria-label="Review ratings and accreditation">{rating ? (<div className="hub-proof-row"><Icon07 /><div><div className="hub-proof-score"><strong>{rating.value}</strong><span className="pv-stars" role="img" aria-label="Google star rating">★★★★★</span></div><span className="hub-proof-sub">Google rating</span></div></div>) : null}<a className="hub-proof-row hub-proof-bbb" href="https://www.bbb.org/us/il/morton-grove/profile/plumber/j-blanton-plumbing-0654-88664305/#sealclick" target="_blank" rel="noreferrer"><img src="/images/service-pages-v3/bbb-seal.webp" alt="BBB Accredited Business seal" width="92" height="36" /><span className="hub-proof-sub">Accredited business. View our BBB profile</span></a></aside>
          </div>
          <div className="hub-reviews">
            <div className="hp-rev-main">
              <figure className="hub-quote pv-reveal" style={{ '--i': 0 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <blockquote>“Our entire sewer system was collapsed, but Kyle and his crew offered peace of mind options at reasonable prices. They dug out our entire basement 10 - 11 inches for more livable space, and installed an overhead sewer system. Their quality work and additional measures to help ensure we would never have to worry about a wet or flooded basement went beyond our expectations.”</blockquote>
                <figcaption>
                  <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Michael Ratulowski</strong><div className="t-caption pv-cap">Verified Customer</div><a className="hp-rev-link" href="https://maps.app.goo.gl/mytyFQDuJugENLKb9" target="_blank" rel="noreferrer">Read on Google</a></div></div>
                </figcaption>
              </figure>
              <div className="hp-rev-ctas"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule" /></div>
            </div>
            <div className="hub-side">
              <div className="hub-rev pv-reveal" style={{ '--i': 1 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“I had J Blanton Plumbing install overhead sewers, sump pump, battery back up, drain tile, ejector pump, and new piping from the house to the city’s piping with two clean outs. Very big project. … The guys that worked on the project were very nice and personable. … I was happy with the people, happy with the work conducted and happy with the price.”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Andrew H</strong><div className="t-caption pv-cap">Verified Customer</div><a className="hp-rev-link" href="https://maps.app.goo.gl/u5eFECq2hwNnXtyp6" target="_blank" rel="noreferrer">Read on Google</a></div></div>
              </div>
              <div className="hub-rev pv-reveal" style={{ '--i': 2 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“Boomer and Steve were excellent. Fair pricing, completely professional, and tidy on a complex problem with a basement overhead system in a tight space. Grateful for trustworthiness and prompt work!”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Dan Vittum</strong><div className="t-caption pv-cap">Verified Customer</div><a className="hp-rev-link" href="https://maps.app.goo.gl/4oej7zpsDg24rxUK9" target="_blank" rel="noreferrer">Read on Google</a></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="overhead-sewer-installation-group" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="svp-folds">
            <details className="svp-fold" id="overhead-sewer-installation" open>
              <summary><span className="svp-fold-sum"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>New And First-Time Systems</span><h2 className="hub-h2 t-h2 svp-panel-h">Overhead Sewer Installation</h2></span><span className="svp-fold-chev" aria-hidden="true"></span></summary>
              <div className="svp-fold-body">
                <div className="svp-vsplit svp-vsplit--fold">
                  <div className="svp-body">
                    <p className="t-body pv-mute">An overhead sewer installation is for new construction or a home that’s never had the system, not a home upgrading an inadequate one. Here’s how each applies:</p>
                    <ul className="svp-list">
                      <li><span className="chk"><Icon04 /></span><span><strong>You’re building new:</strong> the sump pit, ejector pump, and check valve get designed in from day one, before any pipe goes in the ground.</span></li>
                      <li><span className="chk"><Icon04 /></span><span><strong>Your home was never built with one:</strong> plenty of older homes run on a straight gravity connection with no overhead system at all.</span></li>
                    </ul>
                    <p className="t-body pv-mute">Either way, the goal is the same: raise your basement’s drains above the level the street sewer can reach, not the rest of the house.</p>
                    <p className="t-body pv-mute">Some jurisdictions require an overhead sewer system in specific situations. We can tell you what applies to your property.</p>
                  </div>
                  <figure className="svp-vphoto"><img src="/images/service-pages-v3/overhead-sewer-72.webp" alt="Plumber breaking up the concrete around a basement floor drain with a jackhammer" loading="lazy" /></figure>
                </div>
                <div className="svp-fold-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink></div>
              </div>
            </details>
            <details className="svp-fold" id="overhead-sewer-conversion-for-older-homes">
              <summary><span className="svp-fold-sum"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Upgrades</span><h2 className="hub-h2 t-h2 svp-panel-h">Overhead Sewer Conversion for Older Homes</h2></span><span className="svp-fold-chev" aria-hidden="true"></span></summary>
              <div className="svp-fold-body">
                <div className="svp-vsplit svp-vsplit--fold">
                  <div className="svp-body">
                    <p className="t-body pv-mute">Overhead sewer conversion is for a home whose connection has reached its limit, not one still solvable with a <a href="/sewer-rodding">rodding</a> visit. Here’s what changes:</p>
                    <ul className="svp-list">
                      <li><span className="chk"><Icon04 /></span><span><strong>Repeat backups on your current setup:</strong> you’ve had it rodded or cleaned, maybe more than once, and it keeps coming back. Converting ends the cycle instead of scheduling another temporary fix.</span></li>
                      <li><span className="chk"><Icon04 /></span><span><strong>An outdated or undersized existing system:</strong> some older setups were sized for the storms of their era, not today’s. Converting brings your connection up to what your home actually needs now.</span></li>
                    </ul>
                    <p className="t-body pv-mute">Either way, conversion is the permanent version of the same fix. It’s not a strike against rodding or maintenance, it’s for when the underlying connection is the actual problem, not the clog.</p>
                  </div>
                  <figure className="svp-vphoto"><img src="/images/service-pages-v3/overhead-sewer-65.webp" alt="Finished overhead sewer piping and sealed ejector pit in the corner of a basement" loading="lazy" /></figure>
                </div>
                <div className="svp-fold-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink></div>
              </div>
            </details>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="overhead-sewer-vs-sump-pump-vs-backwater-valve" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="svp-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Comparing Your Options</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Is the Best Flood Control System?</h2><p className="t-body pv-mute">The best flood control system is the one that matches where your water comes from. A sump pump, a backwater valve, and an overhead sewer system each solve a different basement water problem, and only one of them fixes a sewer connection that’s reached its limit. Here’s how they compare:</p></div>
          <div className="svp-body">
            <div className="svp-table-wrap">
              <table className="svp-table">
                <thead>
                  <tr>
                    <th scope="col"></th>
                    <th scope="col">Sump pump</th>
                    <th scope="col">Backwater valve</th>
                    <th scope="col">Overhead sewer system</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row"><strong>The problem it solves</strong></th>
                    <td data-label="Sump pump">Groundwater seeping in through the foundation or under the slab.</td>
                    <td data-label="Backwater valve">Sewage flowing backward into the house through the drain line.</td>
                    <td data-label="Overhead sewer system">A sewer connection that backs up because it sits too low relative to the street sewer.</td>
                  </tr>
                  <tr>
                    <th scope="row"><strong>How it works</strong></th>
                    <td data-label="Sump pump">Collects groundwater in a pit and pumps it outside, away from the house.</td>
                    <td data-label="Backwater valve">A flap in the line closes automatically when flow reverses, blocking sewage from coming back in.</td>
                    <td data-label="Overhead sewer system">Reroutes the low drains into a sump pit, then an ejector pump lifts that wastewater above flood level before it reaches the street sewer.</td>
                  </tr>
                  <tr>
                    <th scope="row"><strong>When it’s the right fix</strong></th>
                    <td data-label="Sump pump">When the problem is groundwater, not sewage. It doesn’t touch a sewer backup at all.</td>
                    <td data-label="Backwater valve">When your plumbing sits high enough above the street sewer for a passive valve to do the job. Drains stay unusable while it’s closed.</td>
                    <td data-label="Overhead sewer system">When a passive valve isn’t enough. Your plumbing sits low enough that only actively raising the connection solves it for good.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="t-body pv-mute">If the water is groundwater, see <a href="/sump-pumps">Sump &amp; Ejector Pumps</a>.</p>
          </div>
        </div>
      </section>

      <section className="fin2">
        <div className="fin2-in">
          <p className="fin2-stat"><small>As low as</small><span className="fin2-num">0%</span></p>
          <div className="fin2-copy"><span className="t-eyebrow fin2-eyebrow">Financing</span><h2 className="t-h2 fin2-h"><span className="fin2-h-d">Fix It With Financing As Low As 0%</span><span className="fin2-h-m">Fix It With Financing As Low As 0%</span></h2><p className="fin2-body">We’ve partnered with trusted lenders, so you can get the service you need now and pay on your terms.</p><div className="fin2-row"><PhoneLink href={phone.href} display={phone.display} className="btn btn-onred t-btn hub-fin-cta">Ask about financing options</PhoneLink><p className="fin2-fine">Subject to credit approval. Rates and terms vary.</p></div></div>
        </div>
      </section>

      <section className="sec svp-sec" id="flood-control-maintenance" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hv-ms hv-ms--rev">
            <div className="hv-ms-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Keeping It Ready</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Flood Control Maintenance</h2><p className="t-body pv-mute">A flood control system sits quietly for months, then has to work perfectly on the worst night of the year. The parts that keep water out are the same parts that wear out: an ejector pump that has to start every time, a check valve that has to close every time, and a backwater valve flap that can stick open with debris.</p></div>
            <figure className="hv-ms-media"><img src="/images/service-pages-v3/overhead-sewer-63.webp" alt="Check valve, shutoff valve and capped cleanout on the discharge piping against a basement wall" loading="lazy" style={{ objectPosition: '50% 50%' }} /></figure>
            <div className="hv-ms-body">
              <p className="t-body pv-mute">On a maintenance visit, we check:</p>
              <ul className="svp-list">
                <li><span className="chk"><Icon04 /></span><span><strong>The ejector pump:</strong> that it starts, runs and shuts off the way it should.</span></li>
                <li><span className="chk"><Icon04 /></span><span><strong>The check valve:</strong> that it closes and nothing flows back into the pit.</span></li>
                <li><span className="chk"><Icon04 /></span><span><strong>The backwater valve, if you have one:</strong> that the flap moves freely and seals.</span></li>
                <li><span className="chk"><Icon04 /></span><span><strong>The pit and the lines feeding it:</strong> for buildup that can slow the system down when it matters.</span></li>
              </ul>
              <p className="t-body pv-mute">If something is worn, we tell you what it is and give you a flat price to fix it before you’re relying on it in a storm. For the pumps themselves, see <a href="/sump-pumps#ejector-pump">Sump &amp; Ejector Pumps</a>.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="basement-flooding" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="hv-ms">
            <div className="hv-ms-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Find The Source</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Is the Most Common Cause of Basement Flooding?</h2><p className="t-body pv-mute">Heavy rain is behind most basement flooding, but the water can get in four different ways, and the fix depends on which one. That’s why we figure out the source before we recommend anything, so you don’t pay for a flood control system when the real problem is somewhere else.</p></div>
            <figure className="hv-ms-media"><img src="/images/service-pages-v3/overhead-sewer-29.webp" alt="Water spreading across an unfinished basement floor along the base of the wall" loading="lazy" style={{ objectPosition: '50% 70%' }} /></figure>
            <div className="hv-ms-body">
              <div className="hv-acc">
                <details open>
                  <summary><span className="svp-ico svp-ico--no"><Icon05 /></span><h3 className="t-h4 svp-co-h">Water coming up through the floor drain.</h3><span className="hv-chev" aria-hidden="true"></span></summary>
                  <div className="hv-acc-body">
                    <p className="t-body pv-mute">If it shows up during heavy rain, and especially if it smells like sewage, the sewer connection is the likely cause. That’s where an overhead sewer system or a backwater valve comes in, and we install both.</p>
                  </div>
                </details>
                <details>
                  <summary><span className="svp-ico svp-ico--no"><Icon05 /></span><h3 className="t-h4 svp-co-h">Water seeping through the floor or the walls.</h3><span className="hv-chev" aria-hidden="true"></span></summary>
                  <div className="hv-acc-body">
                    <p className="t-body pv-mute">Water that comes up through the concrete floor or in along the base of the walls after it rains is usually groundwater. When the soil around your house fills up, the water pushes against the foundation and finds the weakest spot. That’s a job for a sump pump, often with drain tile that carries the water to it. We install both. See <a href="/sump-pumps">Sump &amp; Ejector Pumps</a>.</p>
                  </div>
                </details>
                <details>
                  <summary><span className="svp-ico svp-ico--no"><Icon05 /></span><h3 className="t-h4 svp-co-h">Water that comes in when the sump pump fails.</h3><span className="hv-chev" aria-hidden="true"></span></summary>
                  <div className="hv-acc-body">
                    <p className="t-body pv-mute">If the basement only floods when the power goes out or the pump stops, the pump is the weak link. A battery backup or a second pump is usually the fix. See <a href="/sump-pumps#battery-backup">Battery Backup and Dual Pump Systems</a>.</p>
                  </div>
                </details>
                <details>
                  <summary><span className="svp-ico svp-ico--no"><Icon05 /></span><h3 className="t-h4 svp-co-h">Water coming in from outside.</h3><span className="hv-chev" aria-hidden="true"></span></summary>
                  <div className="hv-acc-body">
                    <p className="t-body pv-mute">Downspouts that empty right next to the house, window wells that fill up and yard grading that slopes toward the foundation can all send water into the basement. If water pools in the yard and won’t drain, a clogged <a href="/catch-basin">catch basin</a> may be the cause. We’ll point out what we see so you know where to look.</p>
                  </div>
                </details>
              </div>
              <p className="t-body pv-mute">On bigger projects, these fixes often work together. Some of our customers have had an overhead sewer, a sump pump with a battery backup, drain tile and an ejector pump installed as one project.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec m1-fullband" aria-labelledby="m1-wp">
        <div className="wrap m1-fb-in">
          <h3 className="t-h2 m1-fb-h" id="m1-wp">Is It Worth It to Waterproof a Basement?</h3>
          <div className="m1-fb-body">
            <p className="t-body">It can be, once you know where the water is coming from. Sealing the walls won’t stop sewage coming up through a floor drain, and on its own it won’t hold back groundwater pushing up through the floor for long.</p>
            <p className="t-body">That’s why we start by finding the source. Then we put together the fix your basement actually needs: an overhead sewer or a backwater valve for sewer backups, and a sump pump, drain tile, foundation crack repair or a waterproof membrane for groundwater. On many basements, it takes more than one of these working together.</p>
          </div>
          <div className="hv-ctas m1-ctas"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline-light t-btn" label="Schedule Service" /></div>
        </div>
      </section>

      <section className="sec svp-sec" id="what-happens-when-you-call" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hp-why"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Why J. Blanton</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Happens When You Call</h2><p className="t-body pv-mute" style={{ margin: '0 0 32px' }}>We answer calls 24/7, even on weekends and holidays. Once you schedule a visit, we start with a thorough look at your property, not a sales pitch.</p><div className="hp-why-list">
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>Honest Diagnosis</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>We walk the drainage, lay out every option, and let you decide before we do any work.</p>
                </div>
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>Upfront Pricing</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>You get a flat rate before any money changes hands. No pressure to decide on the spot.</p>
                </div>
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>Guaranteed Work</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>We stand behind every job we perform. Every overhead sewer conversion gets tested before we leave, not just installed.</p>
                </div>
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>Licensed and Here Since 1993</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>We’re a licensed plumbing contractor in Illinois (EH0211882) and Ohio (PL.12313), and we’ve been here since 1993 to stand behind our work.</p>
                </div>
              </div><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink></div><img className="hp-why-img" src="/images/service-pages-v3/why-us-tech.webp" width="1080" height="1350" alt="J. Blanton plumber in shoe covers on a home's front steps with a sewer camera" loading="lazy" /></div>
        </div>
      </section>

      <section className="sec svp-sec" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="svp-area-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Service Area</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Flood Control Service Across Illinois and Ohio</h2><p className="t-body pv-mute">We have offices from Northbrook to Naperville, from Evanston to Elgin, and in Columbus. No matter where in Chicagoland or Central Ohio you are, we can get a crew to your basement.</p></div>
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

      <section className="ndc ndc--band ndc--lockup" id="no-drip-club">
        <div className="wrap">
          <div className="ndc-grid">
            <div className="ndc-text"><p className="t-eyebrow ndc-eyebrow"><span className="ndc-eb-d">Annual Protection Plan</span><span className="ndc-eb-m">No Drip Club</span></p><h2 className="t-h2 ndc-h2">Join the No Drip Club for Year-Round Sewer Protection</h2><p className="ndc-body">Prevent catastrophes before they disrupt your life. The No Drip Club ensures your waste and sewer lines are monitored and serviced regularly by J. Blanton’s absolute best.</p><ul className="ndc-list">
                <li><span className="ndc-check"><Icon09 /></span><span>Two Free Professional Maintenance Visits per Year</span></li>
                <li><span className="ndc-check"><Icon09 /></span><span>10% Discount on All General Plumbing &amp; Sewer Services</span></li>
                <li><span className="ndc-check"><Icon09 /></span><span>5-Year Parts and Labor Warranty on Approved Projects</span></li>
                <li><span className="ndc-check"><Icon09 /></span><span>VIP Priority Scheduling Status (Skip the Queue)</span></li>
              </ul><a className="btn btn-primary t-btn ndc-btn" href="/no-drip-club">Learn More About the No Drip Club</a></div>
            <div className="ndc-lockup"><p className="ndc-mark"><span>No</span> <span>Drip</span> <span>Club</span></p><img className="ndc-lockup-jay" src="/images/service-pages-v3/j-ndc.webp" alt="" width="1180" height="1604" loading="lazy" /></div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="faq" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hub-split">
            <div className="hub-sticky"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Common Questions</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 0px' }}>Frequently Asked Questions</h2></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How much does an overhead sewer system cost?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Cost depends on a few things specific to your home: how deep the connection needs to go, your home’s layout, whether an ejector pit is already in place or needs to be added, and how easy the work area is to access. We’ll walk through all of that with you and give you a flat rate before any work begins.</p>
                  <p className="faq-full">Cost depends on a few things specific to your home: how deep the connection needs to go, your home’s layout, whether an ejector pit is already in place or needs to be added, and how easy the work area is to access. We’ll walk through all of that with you and give you a flat rate before any work begins.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How long does overhead sewer installation take?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Most overhead sewer installations take 2 to 5 days, depending on your home’s layout and how the connection needs to be routed.</p>
                  <p className="faq-full">Most overhead sewer installations take 2 to 5 days, depending on your home’s layout and how the connection needs to be routed.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">What happens during an overhead sewer installation?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It starts with the property assessment you’d get on any visit, a look at your drainage and where the connection sits relative to the street sewer. From there, we design the setup for your home, check what local code requires, do the installation, and test the pump and connection before we call it done.</p>
                  <p className="faq-full">It starts with the property assessment you’d get on any visit, a look at your drainage and where the connection sits relative to the street sewer. From there, we design the setup for your home, check what local code requires, do the installation, and test the pump and connection before we call it done.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Is an overhead sewer system required by code?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Some jurisdictions require an overhead sewer system in specific situations, but there’s no single blanket rule across every city we serve. We can tell you exactly what applies to your property during your assessment.</p>
                  <p className="faq-full">Some jurisdictions require an overhead sewer system in specific situations, but there’s no single blanket rule across every city we serve. We can tell you exactly what applies to your property during your assessment.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Do floor drain backflow preventers work?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">A plug or float in the floor drain looks like a quick fix, and for a small backup it can help. The catch is that sewage that can’t come up through the floor drain will look for the next lowest opening, like a basement toilet, shower or laundry tub. A backwater valve on the main line or an overhead sewer protects every basement drain at once. We’ll tell you which one your home needs.</p>
                  <p className="faq-full">A plug or float in the floor drain looks like a quick fix, and for a small backup it can help. The catch is that sewage that can’t come up through the floor drain will look for the next lowest opening, like a basement toilet, shower or laundry tub. A backwater valve on the main line or an overhead sewer protects every basement drain at once. We’ll tell you which one your home needs.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How do I stop my basement from flooding when it rains?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">You want the next storm to be a non-event. The answer depends on how the water gets in: if it comes up through the floor drain, an overhead sewer or a backwater valve stops it; if it seeps through the floor or walls, a sump pump and drain tile do. We find the source first, so you only pay for the fix that works. See <a href="#basement-flooding">what causes basement flooding</a>.</p>
                  <p className="faq-full">You want the next storm to be a non-event. The answer depends on how the water gets in: if it comes up through the floor drain, an overhead sewer or a backwater valve stops it; if it seeps through the floor or walls, a sump pump and drain tile do. We find the source first, so you only pay for the fix that works. See <a href="#basement-flooding">what causes basement flooding</a>.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Who do you call for basement flooding?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Call a plumber when the water comes up through a floor drain or the basement floods every time it rains, because the fix is in the drainage. We find where the water is getting in and tell you what will stop it. If water is coming in right now, see <a href="/emergency-plumbing">emergency plumbing</a>.</p>
                  <p className="faq-full">Call a plumber when the water comes up through a floor drain or the basement floods every time it rains, because the fix is in the drainage. We find where the water is getting in and tell you what will stop it. If water is coming in right now, see <a href="/emergency-plumbing">emergency plumbing</a>.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Is it normal to get water in the basement after heavy rain?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It’s common, but it isn’t something you should have to live with. A little dampness along a wall and water coming up through the floor drain are very different problems, and both tend to get worse with every storm. We find where the water is coming from and tell you what it will take to stop it.</p>
                  <p className="faq-full">It’s common, but it isn’t something you should have to live with. A little dampness along a wall and water coming up through the floor drain are very different problems, and both tend to get worse with every storm. We find where the water is coming from and tell you what it will take to stop it.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Will homeowners insurance cover a flooded basement?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It depends on your policy and on where the water came from, so your insurance company is the only one who can answer that for sure. Many policies treat a sewer backup, a failed sump pump and groundwater differently, so it’s worth asking before the next storm. If you do file a claim, we can tell you what caused the water.</p>
                  <p className="faq-full">It depends on your policy and on where the water came from, so your insurance company is the only one who can answer that for sure. Many policies treat a sewer backup, a failed sump pump and groundwater differently, so it’s worth asking before the next storm. If you do file a claim, we can tell you what caused the water.</p>
                </div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="book" className="sec final-cta">
        <div className="wrap hub-final">
          <div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Ready When You Are</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 16px' }}>Ready to Stop Worrying About Your Basement?</h2><p className="t-body pv-mute">Every heavy rain shouldn’t mean checking the floor drain. We’ll find where the water is coming from and tell you exactly what will stop it.</p><p className="t-body pv-mute">Upfront pricing, every time.</p></div>
          <div className="hub-final-btns" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule a Service" /></div>
        </div>
      </section>
    </>
  );
}
