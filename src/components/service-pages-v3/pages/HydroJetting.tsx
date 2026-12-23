/* eslint-disable @next/next/no-img-element */
// T-036: converted from the approved mockup (hydro-jetting/_mockups/iter1.html). Copy, links and classes are the mockup's.
import type { CSSProperties } from 'react';
import { PhoneLink } from '@/components/PhoneLink';
import ScheduleTrigger from '@/components/schedule/ScheduleTrigger';
import type { ServicePageProps } from '../types';
import { Icon01, Icon04, Icon07, Icon08, Icon09, Icon10, Icon11, Icon12 } from '../icons';

export const faqs = [
  {
    q: "How much does it cost to hydrojet a main sewer line?",
    a: "Hydro jetting cost depends on the length of the line, the severity of the buildup, and what the camera inspection finds. Every job starts with a diagnosis. We show you exactly what’s in the pipe and give you pricing upfront before any work begins. No surprises once we get started."
  },
  {
    q: "How long does hydro jetting last?",
    a: "It depends on what’s causing the problem. Hydro jetting removes buildup completely, which gives you significantly longer results than snaking. But if tree roots are the issue, they’ll grow back over time. Most homeowners with root intrusion see results last one to three years before maintenance is needed again. Grease and mineral buildup typically stays clear longer with proper care."
  },
  {
    q: "How often should I hydro jet a sewer line?",
    a: "Most homeowners don’t need it on a fixed schedule. If your line is clear and stays clear, there’s nothing to jet. If roots keep coming back, a regular camera check tells you when the line needs attention again, before it backs up. See how often a sewer line needs maintenance."
  },
  {
    q: "Can hydrojetting destroy roots?",
    a: "It can cut through and flush out roots that have worked their way into pipe joints, clearing the line completely. What it can’t do is stop roots from growing back. That requires repairing or relining the pipe where the intrusion is happening. The camera inspection shows exactly where the roots are entering so you know what you’re dealing with before you decide."
  },
  {
    q: "How long does hydrojetting a sewer line take?",
    a: "You want to know how long you’ll have to go without your drains. Most hydro jetting jobs are done in a single visit, but the time depends on the length of the line and how much buildup there is. We’ll give you an estimate once the camera shows us what we’re working with."
  },
  {
    q: "Can I use a pressure washer for hydro jetting?",
    a: "Pressure washer jetter kits are easy to find, and it can look like a cheap shortcut. The problem is the same as any DIY jetting: you’re putting pressure into a pipe you can’t see. If the line is cracked or deteriorated, you can make the damage worse, and a home kit won’t clear roots or hardened buildup the way professional equipment does. We run a camera first, so we know what the pipe can handle."
  }
];

export default function HydroJetting({ phone, rating }: ServicePageProps) {
  return (
    <>
      <section className="hub-hero hub-hero--photo svp-hero">
        <picture><img className="hero-photo" src="/images/service-pages-v3/live-hj-hero.webp" width="1920" height="1434" alt="J. Blanton Plumbing technician kneeling on a residential driveway in Chicago, feeding a hydro jet hose into a sewer cleanout, with a branded service truck parked at the curb behind him" fetchPriority="high" /></picture>
        <div className="hub-hero-in">
          <nav className="crumb" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a></li>
              <li><a href="/services">Services</a></li>
              <li aria-current="page">Hydro Jetting</li>
            </ol>
          </nav>
          <h1 className="t-h1 hub-h1 pv-in" style={{ '--i': 1, color: '#F9F3EC', margin: '14px 0 16px' } as CSSProperties}>Hydro Jetting</h1>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 10px', maxWidth: '56ch' } as CSSProperties}>When a drain snake isn’t enough, hydro jetting scours the pipe wall clean. Call us, and we’ll show you on camera what’s inside your line before we start.</p>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 26px', fontWeight: 700 } as CSSProperties}>Upfront pricing, every time.</p>
          <div className="pv-in" style={{ '--i': 3 } as CSSProperties}>
            <div className="hero-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline-light t-btn" label="Schedule Service" /></div>
          </div>
          <nav className="hub-pills pv-in" style={{ '--i': 4 } as CSSProperties} aria-label="Services on this page"><a href="#what-is-hydro-jetting">Hydro Jetting</a><a href="#when-you-need-hydro-jetting">Is It Worth It?</a><a href="#hydro-jetting-vs-rodding">Jetting vs. Snaking</a><a href="#safe-for-old-pipes">Older Pipes</a><a href="#hydro-jetting-before-sewer-lining">Before Sewer Lining</a></nav>
        </div>
      </section>

      <section className="trust-stripe" aria-label="Why homeowners trust J. Blanton">
        <ul className="wrap trust-stripe-list">
          <li><Icon04 /><span>40+ homeowners rated our hydro jetting 5 stars on Google</span></li>
          <li><Icon04 /><span>2,000+ Installs a Year</span></li>
          <li><Icon04 /><span>No Subcontractors</span></li>
          <li><Icon04 /><span>Price Match Guarantee</span></li>
        </ul>
      </section>

      <section className="sec svp-sec" id="what-is-hydro-jetting" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="svp-split"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>The Basics</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Is Hydro Jetting?</h2><p className="t-body pv-mute">Hydro jetting clears a sewer line with a high-pressure water stream, fed through the same cleanout access point used for rodding. A specialized nozzle sprays water in every direction as it moves through the pipe, scouring grease, scale, and roots off the entire pipe wall instead of just cutting a path through the middle. It’s the fix for buildup that keeps coming back after rodding, or for roots that have worked into the pipe joints. Rodding opens the line back up. Hydro jetting cleans it.</p> <p className="t-body pv-mute">It isn’t only for the main sewer line. When grease has coated a kitchen drain line, hydro jetting clears that too. If it’s one clogged sink or tub, start with <a href="/drain-cleaning">drain cleaning</a>.</p><div className="svp-body"></div></div><img className="svp-img svp-split-img" src="/images/service-pages-v3/hydro-jetting-12.webp" alt="Open sewer cleanout in a garden bed, looking down a clean pipe" loading="lazy" /></div>
        </div>
      </section>

      <div className="hv-zone">
        <div className="hv-v">
          <section className="sec svp-sec" id="when-you-need-hydro-jetting" style={{ background: '#F1E8DC' }}>
            <div className="wrap">
              <div className="svp-head hv-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>When It’s The Right Call</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Is Hydro Jetting Worth It?</h2><p className="t-body pv-mute">It is when the problem is buildup, not just a single clog. Hydro jetting clears buildup off the entire pipe wall, not just the one clog blocking it right now. We recommend it when:</p></div>
              <div className="svp-versus hv-mt">
                <div className="svp-panel">
                  <ul className="svp-vrows">
                    <li><span className="svp-ico svp-ico--yes"><Icon12 /></span><div>
                        <h3 className="t-h4 svp-co-h">Buildup Has Hardened on the Pipe Wall</h3>
                        <p>Grease, scale, and sludge coat the inside of the pipe over time. A rod cuts a path through the middle, but it doesn’t remove what’s stuck to the walls. It’s common in kitchen lines and older cast iron.</p>
                      </div></li>
                    <li><span className="svp-ico svp-ico--yes"><Icon12 /></span><div>
                        <h3 className="t-h4 svp-co-h">Roots Have Worked Into the Pipe Joints</h3>
                        <p>Roots find any gap in a pipe joint and grow into the line chasing moisture. A rod clears what’s blocking flow right now, but it doesn’t stop what’s growing at the next joint down the line.</p>
                      </div></li>
                    <li><span className="svp-ico svp-ico--yes"><Icon12 /></span><div>
                        <h3 className="t-h4 svp-co-h">The Clog Keeps Coming Back After Rodding</h3>
                        <p>Rodding breaks through the immediate blockage, but it leaves buildup on the pipe walls that the next clog catches on. If you’ve had the same line rodded more than once in the past year, hydro jetting clears what rodding leaves behind.</p>
                      </div></li>
                  </ul>
                </div>
                <div className="svp-panel svp-versus-yes hv-no-navy">
                  <p className="t-h4 svp-co-h hv-label">It’s usually not the right first step when:</p>
                  <ul className="svp-vrows">
                    <li><span className="svp-ico svp-ico--no"><Icon11 /></span><div>
                        <p><strong>It’s a first-time clog, or the line is backed up right now.</strong> <a href="/sewer-rodding#warning-signs">Sewer rodding</a> opens the line back up, and it’s often all you need.</p>
                      </div></li>
                    <li><span className="svp-ico svp-ico--no"><Icon11 /></span><div>
                        <p><strong>The pipe is cracked, broken or collapsed.</strong> Pressure can make a damaged pipe worse, so that’s a <a href="/sewer-repair">sewer repair</a> job first.</p>
                      </div></li>
                  </ul>
                </div>
              </div>
              <div className="hv-tail">
                <p className="t-body pv-mute">That’s why every job starts with a camera. You see what’s inside the pipe, and we recommend the fix that matches it, not the bigger one.</p>
                <div className="hv-ctas"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule Service" /></div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <section className="sec svp-sec" id="reviews" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hub-rev-head">
            <div style={{ maxWidth: '780px' }}><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Real Reviews</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Hydro Jetting Services Reviews</h2><p className="t-body pv-mute">The plumbing industry has a problem: over 600,000 one-star reviews on Google, nationwide. No-shows, inflated quotes, and unlicensed work happen often enough to be the norm. We set out to be the exception. Here’s what our customers say happens when we show up instead.</p></div>
            <aside className="hub-proof" aria-label="Review ratings and accreditation">{rating ? (<div className="hub-proof-row"><Icon07 /><div><div className="hub-proof-score"><strong>{rating.value}</strong><span className="pv-stars" role="img" aria-label="Google star rating">★★★★★</span></div><span className="hub-proof-sub">Google rating</span></div></div>) : null}<a className="hub-proof-row hub-proof-bbb" href="https://www.bbb.org/us/il/morton-grove/profile/plumber/j-blanton-plumbing-0654-88664305/#sealclick" target="_blank" rel="noreferrer"><img src="/images/service-pages-v3/bbb-seal.webp" alt="BBB Accredited Business seal" width="92" height="36" /><span className="hub-proof-sub">Accredited business. View our BBB profile</span></a></aside>
          </div>
          <div className="hub-reviews">
            <div className="hp-rev-main">
              <figure className="hub-quote pv-reveal" style={{ '--i': 0 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <blockquote>“I had a camera inspection as well as a Hydrojet cleaning, rod, and flush of my 70’ main 6&quot; sewer line... The camera inspection was done by George and Raul. They were prompt, professional, and detailed with the description of the process... we were able to see together where the problems were in the main and at what specific distances. I was given several options for resolution on the spot with price quotes up front.”</blockquote>
                <figcaption>
                  <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>fixedweasel</strong><div className="t-caption pv-cap">Verified Customer</div><a className="hp-rev-link" href="https://maps.app.goo.gl/p3keNRv3PKhqGfop7" target="_blank" rel="noreferrer">Read on Google</a></div></div>
                </figcaption>
              </figure>
              <div className="hp-rev-ctas"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule" /></div>
            </div>
            <div className="hub-side">
              <div className="hub-rev pv-reveal" style={{ '--i': 1 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“Andreas Pastos came out and sent a camera down to evaluate the situation. It was filled with tree roots that had found their way through the joints in the pipes. He gave us several options. Once we decided that hydro jet was our best option, our technician, Kyle Johnson, arrived quickly and thoroughly hydro jetted our sewer line with a camera attached so we could see the process.”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Jane Ernst</strong><div className="t-caption pv-cap">Verified Customer</div><a className="hp-rev-link" href="https://maps.app.goo.gl/TZi3GyZMnG9j5Dnz6" target="_blank" rel="noreferrer">Read on Google</a></div></div>
              </div>
              <div className="hub-rev pv-reveal" style={{ '--i': 2 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“Stephen Walan has done a great job helping us to remove our kitchen sink clog using hydro jetting. He listened and answered all our questions patiently. J. Blanton’s overall service and communication was good.”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Bhavya P.</strong><div className="t-caption pv-cap">Verified Customer</div><a className="hp-rev-link" href="https://maps.app.goo.gl/kdPkhHCRsqDNVFfi6" target="_blank" rel="noreferrer">Read on Google</a></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="hv-zone">
        <div className="hv-v">
          <section className="sec svp-sec" id="hydro-jetting-vs-rodding" style={{ background: '#F1E8DC' }}>
            <div className="wrap">
              <div className="svp-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Choosing The Right Method</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Is Hydro Jetting Better Than Snaking?</h2><p className="t-body pv-mute">It is when buildup has hardened on the pipe wall, roots have worked into the joints, or the same clog keeps coming back. For a first-time clog, a snake or a sewer rod is fast, effective, and the right call. A snake breaks through a clog to restore flow; hydro jetting scours the whole pipe wall clean from the inside.</p></div>
              <div className="svp-body">
                <div className="svp-table-wrap">
                  <table className="svp-table">
                    <thead>
                      <tr>
                        <th scope="col"></th>
                        <th scope="col">Snaking or rodding</th>
                        <th scope="col">Hydro jetting</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">How it works</th>
                        <td data-label="Snaking or rodding">A steel cable with a cutting head breaks through the clog</td>
                        <td data-label="Hydro jetting">High-pressure water scours the whole pipe wall</td>
                      </tr>
                      <tr>
                        <th scope="row">What it clears</th>
                        <td data-label="Snaking or rodding">The blockage in the middle of the pipe</td>
                        <td data-label="Hydro jetting">The blockage plus the buildup on the walls</td>
                      </tr>
                      <tr>
                        <th scope="row">Best for</th>
                        <td data-label="Snaking or rodding">A first-time clog, or a line that’s never been serviced</td>
                        <td data-label="Hydro jetting">Grease, scale, roots in the joints, clogs that keep coming back</td>
                      </tr>
                      <tr>
                        <th scope="row">Not for</th>
                        <td data-label="Snaking or rodding">Hardened buildup on the walls</td>
                        <td data-label="Hydro jetting">A cracked, broken or collapsed pipe</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="t-body pv-mute">Not sure which one your line needs? The camera tells us, and you see the footage before you decide anything.</p>
              </div>
            </div>
          </section>
        </div>
      </div>

      <section className="fin2">
        <div className="fin2-in">
          <p className="fin2-stat"><small>As low as</small><span className="fin2-num">0%</span></p>
          <div className="fin2-copy"><span className="t-eyebrow fin2-eyebrow">Financing</span><h2 className="t-h2 fin2-h"><span className="fin2-h-d">Fix It With Financing As Low As 0%</span><span className="fin2-h-m">Fix It With Financing As Low As 0%</span></h2><p className="fin2-body">We’ve partnered with trusted lenders, so you can get the service you need now and pay on your terms.</p><div className="fin2-row"><PhoneLink href={phone.href} display={phone.display} className="btn btn-onred t-btn hub-fin-cta">Ask about financing options</PhoneLink><p className="fin2-fine">Subject to credit approval. Rates and terms vary.</p></div></div>
        </div>
      </section>

      <div className="hv-zone">
        <div className="hv-v">
          <section className="sec svp-sec" id="safe-for-old-pipes" style={{ background: '#F9F3EC' }}>
            <div className="wrap">
              <div className="svp-split rev"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Older Pipes</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Is Hydro Jetting Safe for Old Pipes?</h2><p className="t-body pv-mute">It is when the pipe is sound, and that’s why we look before we jet. Hydro jetting doesn’t harm a pipe in good shape, old or new. The risk is pressure going into a pipe that’s already cracked, corroded or deteriorated: that makes things significantly worse.</p> <div className="svp-tip" role="note"><span className="svp-ico svp-ico--tip"><Icon10 /></span><p className="t-body">DIY hydro jetting equipment is widely available to rent, but without a camera inspection first, you’re pressurizing a pipe you can’t see. When we run the camera before every job, we know exactly what the pipe can handle before we touch anything.</p></div> <p className="t-body pv-mute">If the camera shows a crack, a break or a collapsed section, jetting isn’t the next step. That’s a <a href="/sewer-repair">sewer repair</a> job, and you’ll see the footage before you decide.</p><div className="svp-body"></div></div><img className="svp-img svp-split-img" src="/images/service-pages-v3/hydro-jetting-03.webp" alt="Sewer camera monitor showing the inside of a pipe during an inspection" loading="lazy" /></div>
            </div>
          </section>
          <section className="sec svp-sec svp-band" id="hydro-jetting-before-sewer-lining">
            <div className="wrap">
              <div className="svp-band-in">
                <div className="svp-band-head"><span className="t-eyebrow" style={{ color: '#F9F3EC' }}>Sewer Lining Prep</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Hydro Jetting Before Sewer Lining</h2></div>
                <div className="svp-body svp-band-body">
                  <p className="t-body pv-mute">A liner needs a clean pipe to go into. Before we line an old sewer line, the pipe has to be cleared of roots, scale and buildup, and hydro jetting is one of the ways we do it. The camera inspection after the cleaning also shows us exactly where the cracks and open joints are, so the <a href="/trenchless-sewer-repair">liner</a> covers every one of them.</p>
                </div>
                <div className="svp-ctas svp-band-ctas"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline-light t-btn" label="Schedule Service" /></div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <section className="sec svp-sec" id="what-happens-when-you-call" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hp-why"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Why J. Blanton</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Happens When You Call</h2><p className="t-body pv-mute" style={{ margin: '0 0 32px' }}>Nothing is worse than a plumbing service where you don’t understand what you’re being charged for. Here’s how we work the other way.</p><div className="hp-why-list">
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>Camera Inspection First</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>We show you exactly what’s built up inside, in plain language.</p>
                </div>
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>Honest Diagnosis</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>We walk you through your options: short-term and long-term.</p>
                </div>
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>Upfront Pricing</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>We quote you a flat rate before any money changes hands.</p>
                </div>
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>Licensed, With No Subcontractors</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>Here since 1993, with our own licensed plumbers. Licensed plumbing contractor in Illinois (EH0211882) and Ohio (PL.12313).</p>
                </div>
              </div><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink></div><img className="hp-why-img" src="/images/service-pages-v3/why-us-tech.webp" width="1080" height="1350" alt="J. Blanton plumber in shoe covers on a home's front steps with a sewer camera" loading="lazy" /></div>
        </div>
      </section>

      <section className="sec svp-sec" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="svp-area-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Service Area</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Hydro Jetting Across Illinois and Ohio</h2><p className="t-body pv-mute">We’re not limited to one neighborhood. We have offices from Northbrook to Naperville, from Evanston to Elgin, and in Columbus. No matter where in Chicagoland or Central Ohio you are, we can get a crew to your sewer line.</p></div>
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
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How much does it cost to hydrojet a main sewer line?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Hydro jetting cost depends on the length of the line, the severity of the buildup, and what the camera inspection finds. Every job starts with a diagnosis. We show you exactly what’s in the pipe and give you pricing upfront before any work begins. No surprises once we get started.</p>
                  <p className="faq-full">Hydro jetting cost depends on the length of the line, the severity of the buildup, and what the camera inspection finds. Every job starts with a diagnosis. We show you exactly what’s in the pipe and give you pricing upfront before any work begins. No surprises once we get started.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How long does hydro jetting last?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It depends on what’s causing the problem. Hydro jetting removes buildup completely, which gives you significantly longer results than snaking. But if tree roots are the issue, they’ll grow back over time. Most homeowners with root intrusion see results last one to three years before maintenance is needed again. Grease and mineral buildup typically stays clear longer with proper care.</p>
                  <p className="faq-full">It depends on what’s causing the problem. Hydro jetting removes buildup completely, which gives you significantly longer results than snaking. But if tree roots are the issue, they’ll grow back over time. Most homeowners with root intrusion see results last one to three years before maintenance is needed again. Grease and mineral buildup typically stays clear longer with proper care.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How often should I hydro jet a sewer line?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Most homeowners don’t need it on a fixed schedule. If your line is clear and stays clear, there’s nothing to jet. If roots keep coming back, a regular camera check tells you when the line needs attention again, before it backs up. See <a href="/sewer-rodding#how-often">how often a sewer line needs maintenance</a>.</p>
                  <p className="faq-full">Most homeowners don’t need it on a fixed schedule. If your line is clear and stays clear, there’s nothing to jet. If roots keep coming back, a regular camera check tells you when the line needs attention again, before it backs up. See <a href="/sewer-rodding#how-often">how often a sewer line needs maintenance</a>.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Can hydrojetting destroy roots?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It can cut through and flush out roots that have worked their way into pipe joints, clearing the line completely. What it can’t do is stop roots from growing back. That requires repairing or relining the pipe where the intrusion is happening. The camera inspection shows exactly where the roots are entering so you know what you’re dealing with before you decide.</p>
                  <p className="faq-full">It can cut through and flush out roots that have worked their way into pipe joints, clearing the line completely. What it can’t do is stop roots from growing back. That requires repairing or relining the pipe where the intrusion is happening. The camera inspection shows exactly where the roots are entering so you know what you’re dealing with before you decide.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How long does hydrojetting a sewer line take?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">You want to know how long you’ll have to go without your drains. Most hydro jetting jobs are done in a single visit, but the time depends on the length of the line and how much buildup there is. We’ll give you an estimate once the camera shows us what we’re working with.</p>
                  <p className="faq-full">You want to know how long you’ll have to go without your drains. Most hydro jetting jobs are done in a single visit, but the time depends on the length of the line and how much buildup there is. We’ll give you an estimate once the camera shows us what we’re working with.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Can I use a pressure washer for hydro jetting?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Pressure washer jetter kits are easy to find, and it can look like a cheap shortcut. The problem is the same as any DIY jetting: you’re putting pressure into a pipe you can’t see. If the line is cracked or deteriorated, you can make the damage worse, and a home kit won’t clear roots or hardened buildup the way professional equipment does. We run a camera first, so we know what the pipe can handle.</p>
                  <p className="faq-full">Pressure washer jetter kits are easy to find, and it can look like a cheap shortcut. The problem is the same as any DIY jetting: you’re putting pressure into a pipe you can’t see. If the line is cracked or deteriorated, you can make the damage worse, and a home kit won’t clear roots or hardened buildup the way professional equipment does. We run a camera first, so we know what the pipe can handle.</p>
                </div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="book" className="sec final-cta">
        <div className="wrap hub-final">
          <div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Ready When You Are</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 16px' }}>Ready to Stop Worrying About Your Sewer Line?</h2><p className="t-body pv-mute">We’ve been fixing sewer lines for over 30 years, and we’ll tell you exactly what’s wrong before we touch anything. One call gets it handled.</p></div>
          <div className="hub-final-btns" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule a Service" /></div>
        </div>
      </section>
    </>
  );
}
