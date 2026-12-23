/* eslint-disable @next/next/no-img-element */
// T-036: converted from the approved mockup (sewer-rodding/_mockups/iter1.html). Copy, links and classes are the mockup's.
import type { CSSProperties } from 'react';
import { PhoneLink } from '@/components/PhoneLink';
import ScheduleTrigger from '@/components/schedule/ScheduleTrigger';
import type { ServicePageProps } from '../types';
import { Icon01, Icon04, Icon05, Icon07, Icon08, Icon09 } from '../icons';

export const faqs = [
  {
    q: "How much does sewer rodding cost?",
    a: "Sewer rodding costs vary depending on the severity of the blockage and how accessible your cleanout is. We give you a flat quote before any work starts, so you’ll know exactly what you’re paying before your tech touches a tool. If the camera inspection reveals something beyond a standard rodding job, your tech walks you through what they found and provides a separate written estimate on the spot."
  },
  {
    q: "Can you unclog the main drain line yourself?",
    a: "When the whole house is backing up, it’s natural to want to fix it right away. A handheld drain snake from a hardware store usually won’t do it: it’s designed for sink and tub drains, not the 4-inch or 6-inch main sewer pipe. You can rent a rodding machine, but the cable is heavy, it’s easy to get it stuck or tangled in roots, and you can’t see whether the clog is roots, a belly or a broken pipe. A stuck cable or a damaged pipe turns a rodding job into a repair. We run a camera first, so the fix matches the problem."
  },
  {
    q: "How long does it take to fix a main sewer line clog?",
    a: "With sewage backing up, every hour feels long. Rodding usually clears a main line clog in the same visit, since our trucks carry the rod and the camera. If the camera shows the line is damaged, that’s a repair, and we’ll give you a timeline for that once you’ve seen the footage."
  },
  {
    q: "Do pipes eventually unclog themselves?",
    a: "It would be nice if they did. A clog of toilet paper can sometimes soften and move on its own, but roots, grease and debris don’t go anywhere. They usually get worse, and a slow main line can turn into a backup without much warning. If more than one drain is slow, it’s worth having the line checked."
  },
  {
    q: "What are common sewer line problems?",
    a: "The most common residential sewer line issues are tree root intrusion, grease and sediment buildup, pipe bellies (low spots where water pools), and deterioration of older clay or cast-iron pipes. Freeze-thaw cycles and soil shifting add stress to aging pipes. A camera inspection during a routine rodding visit identifies which of these you’re dealing with before they cause a full backup."
  },
  {
    q: "How often should a sewer scope be done?",
    a: "It’s hard to relax about a pipe you can’t see. We run a camera at every maintenance visit and before we rod a line, so your sewer gets scoped every time it’s checked. For most homes that means once a year for older pipe, every 1 to 2 years with mature trees nearby, and every 3 to 5 years for newer PVC. If your line backs up between visits, scope it then."
  }
];

export default function SewerRodding({ phone, rating }: ServicePageProps) {
  return (
    <>
      <section className="hub-hero hub-hero--photo svp-hero">
        <picture><source media="(max-width:900px)" srcSet="/images/service-pages-v3/owp-edgar-3.webp" /><img className="hero-photo" src="/images/service-pages-v3/owp-edgar-3.webp" width="1365" height="2048" alt="J. Blanton plumber feeding a sewer rodding machine cable on a front lawn, with the company van behind him" fetchPriority="high" /></picture>
        <div className="hub-hero-in">
          <nav className="crumb" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a></li>
              <li><a href="/services">Services</a></li>
              <li aria-current="page">Sewer Rodding</li>
            </ol>
          </nav>
          <h1 className="t-h1 hub-h1 pv-in" style={{ '--i': 1, color: '#F9F3EC', margin: '14px 0 16px' } as CSSProperties}>Sewer Rodding</h1>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 10px', maxWidth: '56ch' } as CSSProperties}>When the main line clogs, every drain in the house backs up into the same blockage. We show you what’s causing it on camera, then rod your line clear.</p>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 26px', fontWeight: 700 } as CSSProperties}>Upfront pricing, every time.</p>
          <div className="pv-in" style={{ '--i': 3 } as CSSProperties}>
            <div className="hero-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline-light t-btn" label="Schedule Service" /></div>
          </div>
          <nav className="hub-pills pv-in" style={{ '--i': 4 } as CSSProperties} aria-label="Services on this page"><a href="#warning-signs">Warning Signs</a><a href="#sewer-line-cleaning">How We Clear It</a><a href="#rodding-hydro-jetting-or-repair">Rodding or Repair</a><a href="#sewer-maintenance">Sewer Maintenance</a></nav>
        </div>
      </section>

      <section className="trust-stripe" aria-label="Why homeowners trust J. Blanton">
        <ul className="wrap trust-stripe-list">
          <li><Icon04 /><span>30+ homeowners rated our sewer rodding 5 stars on Google</span></li>
          <li><Icon04 /><span>No Subcontractors</span></li>
          <li><Icon04 /><span>Price Match Guarantee</span></li>
        </ul>
      </section>

      <div className="hv-zone">
        <div className="hv-v">
          <section className="sec svp-sec" id="what-is-sewer-rodding" style={{ background: '#F9F3EC' }}>
            <div className="wrap">
              <div className="svp-split"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>The Basics</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Does Sewer Rodding Do?</h2><p className="t-body pv-mute">Sewer rodding clears a blocked main sewer line. A long, flexible steel cable goes in through a cleanout access point, and a cutting head on the end breaks through roots, grease, and debris and pushes the blockage toward the street connection, restoring flow through the pipe.</p> <p className="t-body pv-mute">It’s the standard first fix for a clogged or backed-up sewer line. For most homes, it’s the only fix needed.</p><div className="svp-body"></div></div><img className="svp-img svp-split-img" src="/images/service-pages-v3/sewer-rodding-54.webp" alt="Basement sewer cleanout with a yellow test cap on a black cast iron stack" loading="lazy" style={{ objectPosition: '50% 50%' }} /></div>
            </div>
          </section>
          <section className="sec svp-sec" id="warning-signs" style={{ background: '#F1E8DC' }}>
            <div className="wrap">
              <div className="hv-cols hv-cols--5-7">
                <div className="hv-cols-txt"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Warning Signs</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Happens If the Main Sewer Line Is Clogged?</h2><p className="t-body pv-mute">Every drain in the house starts backing up, because they all empty into the same blocked line. The water has nowhere to go, so it comes back up at the lowest drain first, usually a basement floor drain, a laundry drain or a tub. Here’s how to know it’s time to call:</p><div className="svp-warn hv-warn hv-warn-gap" role="note"><span className="svp-ico svp-ico--warn"><Icon05 /></span><div>
                      <h3 className="t-h4 svp-co-h">You Have an Active Backup</h3>
                      <p className="t-body pv-mute">Water or sewage coming up through a basement floor drain or laundry drain means your main line is blocked. Call now. We offer emergency rodding, including evenings, weekends and holidays, and can often get to you the same day. If water only comes up during heavy rain, see <a href="/overhead-sewer-systems#basement-flooding">Basement Flooding</a>.</p>
                    </div></div></div>
                <div className="svp-panel hv-rows-panel">
                  <ul className="hv-rows">
                    <li><span className="svp-ico hv-ico-alert"><Icon05 /></span><div>
                        <h3 className="t-h4 svp-co-h">More Than One Drain Is Acting Up</h3>
                        <p className="t-body pv-mute">When the main line is clogged, everything in the house drains into the same blockage. You’ll often notice:</p>
                        <ul className="svp-list">
                          <li><span className="chk"><Icon04 /></span><span>Toilets gurgling when you run the sink or washing machine.</span></li>
                          <li><span className="chk"><Icon04 /></span><span>The tub or shower backing up when you flush a toilet.</span></li>
                          <li><span className="chk"><Icon04 /></span><span>Several drains slowing down at the same time.</span></li>
                        </ul>
                        <p className="t-body pv-mute">One slow sink is usually a <a href="/drain-cleaning">drain cleaning</a> job. Several at once usually means the main line.</p>
                      </div></li>
                    <li><span className="svp-ico hv-ico-alert"><Icon05 /></span><div>
                        <h3 className="t-h4 svp-co-h">Your Line Keeps Backing Up</h3>
                        <p className="t-body pv-mute">If you’ve had your sewer rodded more than once in the past year, roots or a pipe defect are likely growing back between visits.</p>
                      </div></li>
                    <li><span className="svp-ico hv-ico-alert"><Icon05 /></span><div>
                        <h3 className="t-h4 svp-co-h">Tried a Snake and It Didn’t Work?</h3>
                        <p className="t-body pv-mute">A handheld drain snake can clear a sink or tub drain, but it doesn’t have the reach or cutting power to break through a main sewer line clog.</p>
                      </div></li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <section className="sec svp-sec" id="reviews" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hub-rev-head">
            <div style={{ maxWidth: '780px' }}><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Real Reviews</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Sewer Rodding Services Reviews</h2><p className="t-body pv-mute">The plumbing industry has a problem: over 600,000 one-star reviews on Google, nationwide. No-shows, inflated quotes, and unlicensed work happen often enough to be the norm. We set out to be the exception. Here’s what our customers say happens when we show up instead.</p></div>
            <aside className="hub-proof" aria-label="Review ratings and accreditation">{rating ? (<div className="hub-proof-row"><Icon07 /><div><div className="hub-proof-score"><strong>{rating.value}</strong><span className="pv-stars" role="img" aria-label="Google star rating">★★★★★</span></div><span className="hub-proof-sub">Google rating</span></div></div>) : null}<a className="hub-proof-row hub-proof-bbb" href="https://www.bbb.org/us/il/morton-grove/profile/plumber/j-blanton-plumbing-0654-88664305/#sealclick" target="_blank" rel="noreferrer"><img src="/images/service-pages-v3/bbb-seal.webp" alt="BBB Accredited Business seal" width="92" height="36" /><span className="hub-proof-sub">Accredited business. View our BBB profile</span></a></aside>
          </div>
          <div className="hub-reviews">
            <div className="hp-rev-main">
              <figure className="hub-quote pv-reveal" style={{ '--i': 0 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <blockquote>“I had an exceptional experience with Andreas from J. Blanton Plumbing. He came out to perform a camera inspection of my sewer line and was incredibly professional, thorough, and knowledgeable. He took the time to walk me through everything on the screen, explained each detail clearly, and answered all my questions with patience and honesty. Andreas went above and beyond, and I couldn’t be happier with the level of service he provided. Highly recommended.”</blockquote>
                <figcaption>
                  <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Jason Newman</strong><div className="t-caption pv-cap">Verified Customer</div><a className="hp-rev-link" href="https://maps.app.goo.gl/7D7wUWTsWN3fc3hZ6" target="_blank" rel="noreferrer">Read on Google</a></div></div>
                </figcaption>
              </figure>
              <div className="hp-rev-ctas"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule" /></div>
            </div>
            <div className="hub-side">
              <div className="hub-rev pv-reveal" style={{ '--i': 1 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“Edgar is a fantastic tech and was extremely professional and fantastic to work with. He was upfront and allowed me to view the issues from the camera before any money changed hands. He had multiple suggestions on how to further prevent issues, but was never pushy on trying to sell additional fixes. … We’ve used several plumbing companies in the past, but Edgar was well above the rest.”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Jon Ricco</strong><div className="t-caption pv-cap">Verified Customer</div><a className="hp-rev-link" href="https://maps.app.goo.gl/LutNjGckvrsqCkcE9" target="_blank" rel="noreferrer">Read on Google</a></div></div>
              </div>
              <div className="hub-rev pv-reveal" style={{ '--i': 2 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“So it’s Christmas Eve and my sewer is backed up 😭. J. Blanton did not hesitate or cancel my appointment. George and Mike were excellent! They were not rushed, answered all my questions. Very knowledgeable and honest, which goes a long way especially as a first time home owner. Their pricing is very reasonable compared to other companies and professionalism exceeded expectations.”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Betty Knows</strong><div className="t-caption pv-cap">Verified Customer</div><a className="hp-rev-link" href="https://maps.app.goo.gl/Frag5JYpxQLVZBJg8" target="_blank" rel="noreferrer">Read on Google</a></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="hv-zone">
        <div className="hv-v">
          <section className="sec svp-sec" id="sewer-line-cleaning" style={{ background: '#F1E8DC' }}>
            <div className="wrap">
              <div className="svp-vsplit">
                <div className="svp-vsplit-txt"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>How We Clear It</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>How Are Sewer Lines Cleaned?</h2><p className="t-body pv-mute">Most home sewer lines are cleaned with a sewer rod. A plumber feeds a motorized steel cable into the main line through the cleanout, and the cutting head on the end breaks up the clog so the line drains again. Here’s how we handle a rodding visit:</p><div className="svp-body">
                    <ol className="svp-ladder">
                      <li><span><strong>We find your cleanout.</strong> It’s the access point where the rod and the camera go in.</span></li>
                      <li><span><strong>We look before we cut.</strong> A camera shows whether the problem is roots, grease, debris or a damaged pipe, and you see the footage before any work begins.</span></li>
                      <li><span><strong>We rod the line clear.</strong> The cutting head breaks through the blockage and pushes it toward the street connection. Our trucks carry the rod and the camera, so we can do it all in one visit.</span></li>
                    </ol>
                    <p className="t-body pv-mute">If the camera shows buildup coating the whole pipe, rodding alone won’t keep it clear. That’s a job for <a href="/hydro-jetting">hydro jetting</a>.</p>
                  </div></div>
                <figure className="svp-vphoto hv-crop-low"><img src="/images/service-pages-v3/sewer-rodding-30.webp" alt="Sewer camera reel and drain machine set up on a front lawn next to an open cleanout" loading="lazy" /></figure>
              </div>
              <div className="svp-duo svp-duo--1">
                <div className="svp-qa">
                  <h3 className="t-h4 svp-qa-h">What is a sewer rodding point?</h3>
                  <p className="t-body-sm">It’s your sewer cleanout: the capped pipe sticking out of your basement floor or your yard. It’s where we feed the rod and the camera in to reach the main line, so keeping it easy to reach makes any sewer visit faster.</p>
                </div>
              </div>
            </div>
          </section>
          <section className="sec svp-sec" id="rodding-hydro-jetting-or-repair" style={{ background: '#F9F3EC' }}>
            <div className="wrap">
              <div className="svp-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Choosing The Right Fix</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Rodding, Hydro Jetting or Repair?</h2><p className="t-body pv-mute">Rodding is the right first step for most main line clogs. Older sewer lines often have roots growing into the joints, but that doesn’t always mean the pipe is damaged. Often it just needs the blockage cleared. The camera tells us which fix your line actually needs:</p></div>
              <div className="svp-body">
                <div className="svp-table-wrap">
                  <table className="svp-table">
                    <thead>
                      <tr>
                        <th scope="col">What the camera shows</th>
                        <th scope="col">Likely fix</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">A clog of roots, grease or debris in a sound pipe</th>
                        <td data-label="Likely fix">Sewer rodding</td>
                      </tr>
                      <tr>
                        <th scope="row">Buildup coating the pipe walls, or a clog that keeps coming back after rodding</th>
                        <td data-label="Likely fix"><a href="/hydro-jetting">Hydro jetting</a></td>
                      </tr>
                      <tr>
                        <th scope="row">A crack, a break, a collapsed section or a belly</th>
                        <td data-label="Likely fix"><a href="/sewer-repair">Sewer repair</a> or <a href="/trenchless-sewer-repair">trenchless lining</a></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="t-body pv-mute">We won’t keep rodding a line that needs fixing. If the camera finds more than a standard rod-out, you decide what happens next.</p>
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
          <section className="sec svp-sec" id="sewer-maintenance" style={{ background: '#F1E8DC' }}>
            <div className="wrap">
              <div className="hv-cols">
                <div className="hv-cols-txt"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Prevention</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Does Sewer Maintenance Do?</h2><p className="t-body pv-mute">It catches small problems in your sewer line before they turn into backups and big, expensive repairs. We tell you the truth about what’s going on with your line, no manufactured urgency.</p><p className="t-body pv-mute">Sewer line maintenance can:</p><ul className="svp-list">
                    <li><span className="chk"><Icon04 /></span><span>Catch early root intrusion before it turns into a blockage.</span></li>
                    <li><span className="chk"><Icon04 /></span><span>Flag an aging or clay pipe before it cracks.</span></li>
                    <li><span className="chk"><Icon04 /></span><span>Stop a minor slow drain from turning into a full backup.</span></li>
                    <li><span className="chk"><Icon04 /></span><span>Keep a small fix from turning into a big one.</span></li>
                  </ul><p className="t-body pv-mute m1-close">If your line needs more than a checkup, we’ll tell you exactly what and why. No surprise upsells.</p></div>
                <div className="hv-cols-side">
                  <div className="svp-panel hv-mini">
                    <h3 className="t-h4 svp-co-h">Included in a maintenance visit</h3>
                    <ul className="svp-list">
                      <li><span className="chk"><Icon04 /></span><span>A camera inspection to check your line’s current condition</span></li>
                      <li><span className="chk"><Icon04 /></span><span>Catching early root growth or wear before it becomes a bigger problem</span></li>
                      <li><span className="chk"><Icon04 /></span><span>A light interior clean as part of the visit</span></li>
                      <li><span className="chk"><Icon04 /></span><span>An honest assessment of what your line needs next</span></li>
                    </ul>
                  </div>
                  <div className="svp-panel hv-mini hv-mini--alt">
                    <h3 className="t-h4 svp-co-h">Needs a different service</h3>
                    <ul className="hv-arrows">
                      <li>An active sewage backup. Likely fix: <a href="/emergency-plumbing">Emergency Service</a></li>
                      <li>A cracked or collapsed pipe. Likely fix: <a href="/sewer-repair">Sewer Repair</a></li>
                      <li>A heavy clog that needs full clearing. Likely fix: <a href="#sewer-line-cleaning">Sewer Rodding</a> or <a href="/hydro-jetting">Hydro Jetting</a></li>
                      <li>A line that’s reached the end of its lifespan. Likely fix: <a href="/sewer-line-replacement">Sewer Replacement</a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="sec svp-sec svp-band" id="how-often">
            <div className="wrap">
              <div className="svp-band-in">
                <div className="svp-band-head"><span className="t-eyebrow" style={{ color: '#F9F3EC' }}>Schedule</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>How Often Should a Sewer Be Rodded?</h2><p className="t-body pv-mute">It depends mostly on your pipe’s age and what’s growing near it: at least once a year for older clay or cast iron pipe, every 1 to 2 years with mature trees nearby, and every 3 to 5 years for newer PVC. Plumbers and home inspectors generally recommend:</p></div>
                <div className="svp-body svp-band-body">
                  <ul className="hv-freq-rows hv-freq-rows--dark">
                    <li><strong>At least once a year</strong><span>Older homes (clay, cast iron, or other aging pipe materials)</span></li>
                    <li><strong>Every 1 to 2 years</strong><span>Homes with mature trees nearby</span></li>
                    <li><strong>Every 3 to 5 years</strong><span>Newer homes (PVC or modern plastic pipe)</span></li>
                  </ul>
                  <p className="t-body pv-mute">If you’ve never had your line rodded and your home is more than 30 years old, a single camera inspection will tell you whether you need to put it on a schedule.</p>
                </div>
                <div className="svp-ctas svp-band-ctas"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline-light t-btn" label="Schedule Service" /></div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <section className="sec svp-sec" id="what-happens-when-you-call" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="hp-why"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Why J. Blanton</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Happens When You Call</h2><p className="t-body pv-mute" style={{ margin: '0 0 32px' }}>Most customers say the worst part of calling a plumber isn’t the clog. It’s wondering whether a simple fix turns into a rebuild you didn’t need. Here’s how we do things differently.</p><div className="hp-why-list">
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>Camera First</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>Your technician runs a camera through the line to see exactly what’s causing the backup: roots, grease, a pipe belly, whatever it is. You see the footage before any work begins.</p>
                </div>
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>Upfront Pricing. No Upsells.</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>You get a flat price for the rodding before any work begins, and it doesn’t change once work starts. If the camera finds more than a standard rod-out, your tech explains it and you decide what happens next.</p>
                </div>
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>Fully Equipped</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>Our trucks carry the rod, the camera, and more, so we can do it all in one visit.</p>
                </div>
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>Here Since 1993</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>No subcontractors. Licensed plumbing contractor in Illinois (EH0211882) and Ohio (PL.12313).</p>
                </div>
              </div><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink></div><img className="hp-why-img" src="/images/service-pages-v3/why-us-tech.webp" width="1080" height="1350" alt="J. Blanton plumber in shoe covers on a home's front steps with a sewer camera" loading="lazy" /></div>
        </div>
      </section>

      <section className="sec svp-sec" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="svp-area-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Service Area</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Sewer Rodding Across Illinois and Ohio</h2><p className="t-body pv-mute">We’re not limited to one neighborhood. We have offices from Northbrook to Naperville, from Evanston to Elgin, and in Columbus. No matter where in Chicagoland or Central Ohio you are, we can get a crew to your sewer line.</p></div>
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

      <section className="sec svp-sec" id="faq" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="hub-split">
            <div className="hub-sticky"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Common Questions</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 0px' }}>Frequently Asked Questions</h2></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How much does sewer rodding cost?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Sewer rodding costs vary depending on the severity of the blockage and how accessible your cleanout is. We give you a flat quote before any work starts, so you’ll know exactly what you’re paying before your tech touches a tool. If the camera inspection reveals something beyond a standard rodding job, your tech walks you through what they found and provides a separate written estimate on the spot.</p>
                  <p className="faq-full">Sewer rodding costs vary depending on the severity of the blockage and how accessible your cleanout is. We give you a flat quote before any work starts, so you’ll know exactly what you’re paying before your tech touches a tool. If the camera inspection reveals something beyond a standard rodding job, your tech walks you through what they found and provides a separate written estimate on the spot.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Can you unclog the main drain line yourself?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">When the whole house is backing up, it’s natural to want to fix it right away. A handheld drain snake from a hardware store usually won’t do it: it’s designed for sink and tub drains, not the 4-inch or 6-inch main sewer pipe. You can rent a rodding machine, but the cable is heavy, it’s easy to get it stuck or tangled in roots, and you can’t see whether the clog is roots, a belly or a broken pipe. A stuck cable or a damaged pipe turns a rodding job into a repair. We run a camera first, so the fix matches the problem.</p>
                  <p className="faq-full">When the whole house is backing up, it’s natural to want to fix it right away. A handheld drain snake from a hardware store usually won’t do it: it’s designed for sink and tub drains, not the 4-inch or 6-inch main sewer pipe. You can rent a rodding machine, but the cable is heavy, it’s easy to get it stuck or tangled in roots, and you can’t see whether the clog is roots, a belly or a broken pipe. A stuck cable or a damaged pipe turns a rodding job into a repair. We run a camera first, so the fix matches the problem.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How long does it take to fix a main sewer line clog?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">With sewage backing up, every hour feels long. Rodding usually clears a main line clog in the same visit, since our trucks carry the rod and the camera. If the camera shows the line is damaged, that’s a repair, and we’ll give you a timeline for that once you’ve seen the footage.</p>
                  <p className="faq-full">With sewage backing up, every hour feels long. Rodding usually clears a main line clog in the same visit, since our trucks carry the rod and the camera. If the camera shows the line is damaged, that’s a repair, and we’ll give you a timeline for that once you’ve seen the footage.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Do pipes eventually unclog themselves?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It would be nice if they did. A clog of toilet paper can sometimes soften and move on its own, but roots, grease and debris don’t go anywhere. They usually get worse, and a slow main line can turn into a backup without much warning. If more than one drain is slow, it’s worth having the line checked.</p>
                  <p className="faq-full">It would be nice if they did. A clog of toilet paper can sometimes soften and move on its own, but roots, grease and debris don’t go anywhere. They usually get worse, and a slow main line can turn into a backup without much warning. If more than one drain is slow, it’s worth having the line checked.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">What are common sewer line problems?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">The most common residential sewer line issues are tree root intrusion, grease and sediment buildup, pipe bellies (low spots where water pools), and deterioration of older clay or cast-iron pipes. Freeze-thaw cycles and soil shifting add stress to aging pipes. A camera inspection during a routine rodding visit identifies which of these you’re dealing with before they cause a full backup.</p>
                  <p className="faq-full">The most common residential sewer line issues are tree root intrusion, grease and sediment buildup, pipe bellies (low spots where water pools), and deterioration of older clay or cast-iron pipes. Freeze-thaw cycles and soil shifting add stress to aging pipes. A camera inspection during a routine rodding visit identifies which of these you’re dealing with before they cause a full backup.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How often should a sewer scope be done?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It’s hard to relax about a pipe you can’t see. We run a camera at every maintenance visit and before we rod a line, so your sewer gets scoped every time it’s checked. For most homes that means once a year for older pipe, every 1 to 2 years with mature trees nearby, and every 3 to 5 years for newer PVC. If your line backs up between visits, scope it then.</p>
                  <p className="faq-full">It’s hard to relax about a pipe you can’t see. We run a camera at every maintenance visit and before we rod a line, so your sewer gets scoped every time it’s checked. For most homes that means once a year for older pipe, every 1 to 2 years with mature trees nearby, and every 3 to 5 years for newer PVC. If your line backs up between visits, scope it then.</p>
                </div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="book" className="sec final-cta final-cta--alt">
        <div className="wrap hub-final">
          <div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Ready When You Are</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 16px' }}>Ready to Stop Worrying About Your Sewer Line?</h2><p className="t-body pv-mute">We’ve been fixing sewer lines for over 30 years, and we’ll tell you exactly what’s wrong before we touch anything. One call gets it handled.</p></div>
          <div className="hub-final-btns" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule a Service" /></div>
        </div>
      </section>
    </>
  );
}
