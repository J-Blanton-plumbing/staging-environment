/* eslint-disable @next/next/no-img-element */
// T-036: converted from the approved mockup (leak-repairs/index.html). Copy, links and classes are the mockup's.
import type { CSSProperties } from 'react';
import { PhoneLink } from '@/components/PhoneLink';
import ScheduleTrigger from '@/components/schedule/ScheduleTrigger';
import type { ServicePageProps } from '../types';
import { Icon01, Icon04, Icon07, Icon08, Icon09 } from '../icons';

export const faqs = [
  {
    q: "How much does it cost to fix a plumbing leak?",
    a: "It’s the first thing most people want to know, and the honest answer is that it depends on where the leak is and what failed. A loose fitting under a sink and a leak inside a wall are very different jobs. We find the source first, walk you through your options and give you a flat price before any work starts."
  },
  {
    q: "Do plumbers charge for leak detection?",
    a: "Finding a hidden leak takes time, so it’s fair to wonder what you’re paying for before you call. What it costs depends on how hard the leak is to reach and how much tracing it takes. We tell you what to expect before we start, and once we find the leak, you get a flat price for the repair."
  },
  {
    q: "How long does a leak detection test take?",
    a: "When you can’t see the leak, you want to know how long your day is going to be on hold. A leak under a sink can take minutes to find. One inside a wall or ceiling takes longer, depending on how far the water has traveled. We’ll give you a realistic idea once we see what we’re dealing with."
  },
  {
    q: "Will a water leak stop on its own?",
    a: "It’s easy to hope so, especially when the leak is small. It won’t. Leaks almost always get worse over time as water keeps wearing on the pipe, fitting or seal, and the damage around them keeps growing. Shut off the water to that fixture if you can, and give us a call."
  },
  {
    q: "Can you fix a leak yourself?",
    a: "Some small fixes are fine to try, like tightening a loose connection under a sink. Tape and sealants can slow a leak down, but they don’t fix what caused it. If the leak is inside a wall, under a floor or keeps coming back, it’s time to call a plumber."
  },
  {
    q: "What happens if you have a water leak under your house?",
    a: "A leak in a crawl space or under the floor can go unnoticed for a long time, and the moisture can damage the subfloor and invite mold. Signs include a rising water bill, a musty smell and floors that feel soft. Call us and we’ll find where it’s coming from."
  },
  {
    q: "Does homeowners insurance cover water leaks?",
    a: "It depends on your policy and on what caused the leak, so your insurance company is the only one who can answer that for sure. What we can do is find the source, fix it fast, and explain what we found so you can share it with them."
  }
];

export default function LeakRepairs({ phone, rating }: ServicePageProps) {
  return (
    <>
      <section className="hub-hero hub-hero--photo svp-hero"><img className="hero-photo" src="/images/service-pages-v3/leak-repair-52.webp" alt="Opened wall showing copper supply lines and shutoff valves" fetchPriority="high" /><div className="hub-hero-in">
          <nav className="crumb" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a></li>
              <li><a href="/services">Services</a></li>
              <li aria-current="page">Leak Detection &amp; Repair</li>
            </ol>
          </nav>
          <h1 className="t-h1 hub-h1 pv-in" style={{ '--i': 1, color: '#F9F3EC', margin: '14px 0 16px' } as CSSProperties}>Leak Detection &amp; Repair</h1>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 10px', maxWidth: '56ch' } as CSSProperties}>A stain spreading across the ceiling. A water bill that keeps going up. A musty smell you can’t place. Most leaks start where you can’t see them, and the longer they run, the more damage they do. We find where the water is actually coming from and fix it for good.</p>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 26px', fontWeight: 700 } as CSSProperties}>Upfront pricing, every time.</p>
          <div className="pv-in" style={{ '--i': 3 } as CSSProperties}>
            <div className="hero-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline-light t-btn" label="Schedule Service" /></div>
          </div>
          <nav className="hub-pills pv-in" style={{ '--i': 4 } as CSSProperties} aria-label="Services on this page"><a href="#hidden-leaks">Hidden Leaks</a><a href="#leak-detection">Leak Detection</a><a href="#pipe-repair">Pipe Repair</a><a href="#walls-ceilings">Walls &amp; Ceilings</a></nav>
        </div></section>

      <section className="trust-stripe" aria-label="Why homeowners trust J. Blanton">
        <ul className="wrap trust-stripe-list">
          <li><Icon04 /><span>250+ homeowners rated our leak repair 5 stars on Google</span></li>
          <li><Icon04 /><span>Upfront Pricing</span></li>
          <li><Icon04 /><span>In Business Since 1993</span></li>
        </ul>
      </section>

      <section className="sec svp-sec" id="hidden-leaks" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hub-split svp-photo-split">
            <div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Signs Of A Hidden Leak</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>How Long Can a Water Leak Go Undetected?</h2><p className="t-body pv-mute">Weeks, sometimes months. A leak inside a wall, under a floor or along a buried line can run quietly until the damage finally shows. Watch for these signs:</p><div className="svp-body">
                <ul className="svp-list">
                  <li><span className="chk"><Icon04 /></span><span><strong>A water bill that keeps climbing</strong> with no change in how you use water.</span></li>
                  <li><span className="chk"><Icon04 /></span><span><strong>The water meter still moving</strong> when every faucet and appliance in the house is off.</span></li>
                  <li><span className="chk"><Icon04 /></span><span><strong>Damp spots, stains or bubbling paint</strong> on a wall or ceiling with no visible source.</span></li>
                  <li><span className="chk"><Icon04 /></span><span><strong>Warped or soft flooring</strong>, especially near a bathroom, kitchen or laundry area.</span></li>
                  <li><span className="chk"><Icon04 /></span><span><strong>A musty smell</strong> in one part of the house that won’t go away.</span></li>
                  <li><span className="chk"><Icon04 /></span><span><strong>The sound of running water</strong> when nothing is on.</span></li>
                </ul>
                <div className="svp-qa">
                  <h3 className="t-h4 svp-qa-h">Is the leak inside or outside the house?</h3>
                  <p className="t-body-sm">Turn off the main shutoff valve and watch the meter. If it stops moving, the leak is somewhere inside the house. If it keeps moving, the leak is likely on the line between the meter and your home.</p>
                </div>
              </div></div>
            <div className="svp-body svp-photo-col"><img className="svp-img" src="/images/service-pages-v3/leak-repair-26.webp" alt="Corroded copper pipe behind an opened wall, green from a leak that ran for a long time" loading="lazy" /></div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="pipe-repair" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="hub-split">
            <div className="hub-sticky"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Pipe And Fitting Repair</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Can a Leaking Pipe Be Repaired?</h2><p className="t-body pv-mute">Usually, yes. A failed joint or a short damaged section can be replaced without redoing the whole line. Most leaks inside the house come from the same few places:</p></div>
            <div className="svp-body">
              <ul className="svp-list">
                <li><span className="chk"><Icon04 /></span><span><strong>Joints and fittings</strong> that have loosened or worn out over time.</span></li>
                <li><span className="chk"><Icon04 /></span><span><strong>Corroded pipe</strong>, especially in older homes with original plumbing.</span></li>
                <li><span className="chk"><Icon04 /></span><span><strong>Shutoff valves</strong> that are corroded, stuck or leaking around the handle. Many have never been turned in years, and they fail right when you need them.</span></li>
                <li><span className="chk"><Icon04 /></span><span><strong>Supply lines</strong> to sinks, toilets and appliances.</span></li>
              </ul>
              <p className="t-body pv-mute">We repair or replace the damaged section and check the pipe around it, so you’re not calling us back for the next weak spot a few inches away.</p>
            </div>
          </div>
          <aside className="svp-navy">
            <div className="svp-navy-item"><h3 className="t-h4 svp-navy-h">When is a repair not enough?</h3><p className="t-body">If the pipe is corroded along its length, we’ll tell you, and we’ll explain when replacing more of it is the better option.</p><a className="btn btn-outline-light t-btn svp-navy-btn" href="/home-repipe">Home Repipe <span aria-hidden="true">→</span></a></div>
          </aside>
        </div>
      </section>

      <section className="sec svp-sec" id="reviews" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hub-rev-head">
            <div style={{ maxWidth: '780px' }}><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Real Reviews</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Leak Repair Reviews</h2><p className="t-body pv-mute">The plumbing industry has a problem: over 600,000 one-star reviews on Google, nationwide. No-shows, inflated quotes, and unlicensed work happen often enough to be the norm. We set out to be the exception. Here’s what our customers say happens when we show up instead.</p></div>
            <aside className="hub-proof" aria-label="Review ratings and accreditation">{rating ? (<div className="hub-proof-row"><Icon07 /><div><div className="hub-proof-score"><strong>{rating.value}</strong><span className="pv-stars" role="img" aria-label="Google star rating">★★★★★</span></div><span className="hub-proof-sub">Google rating</span></div></div>) : null}<a className="hub-proof-row hub-proof-bbb" href="https://www.bbb.org/us/il/morton-grove/profile/plumber/j-blanton-plumbing-0654-88664305/#sealclick" target="_blank" rel="noreferrer"><img src="/images/service-pages-v3/bbb-seal.webp" alt="BBB Accredited Business seal" width="92" height="36" /><span className="hub-proof-sub">Accredited business. View our BBB profile</span></a></aside>
          </div>
          <div className="hub-reviews">
            <div className="hp-rev-main">
              <figure className="hub-quote pv-reveal" style={{ '--i': 0 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <blockquote>“Technician came out within an hour to provide an estimate for replacing leaking pipes. After agreeing on a quote they had a service team out to replace pipes same day and job was completed within about 45 minutes of labor. All of the workers were very friendly, gave helpful explanations, and most importantly I am very pleased with the work done!”</blockquote>
                <figcaption>
                  <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Jordan DeLaforgue</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
                </figcaption>
              </figure>
              <div className="hp-rev-ctas"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule" /></div>
            </div>
            <div className="hub-side">
              <div className="hub-rev pv-reveal" style={{ '--i': 1 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“Andrew and Ty accessed the situation and we talked it through together to try to find option to locate the leak since it was above the air ducts. They worked on it pretty quickly and did as clean of a job cutting through the drywall. Andrew is in the photo showing me the work he did. No leaks”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Joseph Llereza</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
              <div className="hub-rev pv-reveal" style={{ '--i': 2 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“On Friday night on a holiday weekend, a leak happened through the ceiling coming from the upstairs into the downstairs. By 8:00 AM, a senior tech was at the house evaluating. He was honest, and thorough. By 1:00 someone was here to do the repair. By 3:30 P.M. the repair was completed. You can’t beat better service than this.”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Larry Eckerling</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="walls-ceilings" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="svp-split"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Walls, Ceilings And The Unit Below</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Who Do You Call for a Water Leak in a Wall?</h2><p className="t-body pv-mute">A plumber first. The leak has to be found and stopped before anything else gets repaired, or the new drywall just gets wet again.</p> <p className="t-body pv-mute">A leak you can’t see is the one that does the most damage. Water inside a wall soaks into drywall and insulation, and a leak above a ceiling can show up a floor below, or in your neighbor’s unit if you live in a condo.</p> <p className="t-body pv-mute">We trace the leak back to its source, whether it’s a supply line, a drain, a shower valve or a fitting behind the tile, and open only as much as we need to reach it.</p> <p className="t-body pv-mute">Water coming through the basement ceiling under a bathroom is often the shower or tub. See <a href="/services/plumbing#bathroom">Bathroom Plumbing</a>.</p><div className="svp-body"></div></div><img className="svp-img svp-split-img" src="/images/service-pages-v3/leak-repair-27.webp" alt="Bathroom ceiling opened to reach a leak coming from the floor above" loading="lazy" style={{ objectPosition: '50% 12%' }} /></div>
        </div>
      </section>

      <section className="sec svp-sec" id="leak-detection" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="svp-split rev">
            <div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Leak Detection</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>How Do Plumbers Find Hidden Leaks?</h2><p className="t-body pv-mute">By working back from where the water shows up to where it’s getting out. The stain on your ceiling is rarely right below the leak. Water runs along pipes, joists and drywall before it shows up, so the spot you see can be several feet from where it started. That’s why patching the stain or replacing the closest fixture often doesn’t solve anything.</p> <p className="t-body pv-mute">We start with what you’ve noticed: where the water shows up, when it happens, and whether it gets worse when a certain fixture is running. Then we work back along the supply lines, drains and valves until we find the point where water is getting out. Once we know the cause, we explain what we found and what it takes to fix it before any work starts.</p> <div className="svp-qa">
                <h3 className="t-h4 svp-qa-h">Is leak detection worth it?</h3>
                <p className="t-body-sm">If you’ve already found the leak, no. If you’re seeing stains, a rising bill or a meter that won’t stop, yes. Opening walls in the wrong place costs you more than finding the right spot first.</p>
              </div><div className="svp-body"></div></div>
            <div className="svp-split-stack"><img className="svp-img svp-split-img" src="/images/service-pages-v3/leak-repair-68.webp" alt="Pipe elbow lit by a flashlight inside a dark, hard-to-reach cavity" loading="lazy" /><img className="svp-img svp-split-img" src="/images/service-pages-v3/leak-repair-41-crop.webp" alt="Close-up of a split copper pipe" loading="lazy" /></div>
          </div>
        </div>
      </section>

      <section className="fin2">
        <div className="fin2-in">
          <p className="fin2-stat"><small>As low as</small><span className="fin2-num">0%</span></p>
          <div className="fin2-copy"><span className="t-eyebrow fin2-eyebrow">Financing</span><h2 className="t-h2 fin2-h"><span className="fin2-h-d">Fix It With Financing As Low As 0%</span><span className="fin2-h-m">Fix It With Financing As Low As 0%</span></h2><p className="fin2-body">We’ve partnered with trusted lenders, so you can get the service you need now and pay on your terms.</p><div className="fin2-row"><PhoneLink href={phone.href} display={phone.display} className="btn btn-onred t-btn hub-fin-cta">Ask about financing options</PhoneLink><p className="fin2-fine">Subject to credit approval. Rates and terms vary.</p></div></div>
        </div>
      </section>

      <section className="sec svp-sec" id="leaks-at-fixtures" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="svp-split"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Faucets, Toilets And Supply Lines</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Leaks at Fixtures</h2><p className="t-body pv-mute">A dripping faucet, a toilet that keeps running or water around the base of the toilet are fixture repairs. They’re usually a worn part, and they’re usually quick to fix. See <a href="/services/plumbing#bathroom">Bathroom Plumbing</a>, <a href="/services/plumbing#kitchen">Kitchen Plumbing</a> and <a href="/services/plumbing#laundry-room">Laundry Room Plumbing</a>.</p><div className="svp-body"></div></div><img className="svp-img svp-split-img" src="/images/service-pages-v3/leak-repair-72.webp" alt="Toilet supply line and shutoff valve with corrosion from a slow leak" loading="lazy" style={{ objectPosition: '50% 35%' }} /></div>
        </div>
      </section>

      <section className="sec svp-sec" id="what-should-you-do-when-you-find-a-leak" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hub-split">
            <div className="hub-sticky"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Before We Get There</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Should You Do When You Find a Leak?</h2></div>
            <div className="svp-body">
              <ol className="svp-steps">
                <li className="svp-step"><span className="hp-num">01</span><div>
                    <p className="t-body-sm"><strong>Shut off the water.</strong> Use the shutoff valve under the fixture if there is one, or the main shutoff if you can’t find the source.</p>
                  </div></li>
                <li className="svp-step"><span className="hp-num">02</span><div>
                    <p className="t-body-sm"><strong>Move what you can</strong> away from the water and dry the area.</p>
                  </div></li>
                <li className="svp-step"><span className="hp-num">03</span><div>
                    <p className="t-body-sm"><strong>Call us.</strong> A leak won’t fix itself. Even a slow one keeps damaging whatever it touches, and water damage spreads faster than it looks: drywall starts soaking up water within minutes, and mold can start growing within 24 to 72 hours.</p>
                  </div></li>
              </ol>
              <p className="t-body pv-mute">If water is pouring in, a pipe has burst, or water is reaching anything electrical, treat it as an emergency. See <a href="/emergency-plumbing">Emergency Plumbing</a>.</p>
            </div>
          </div>
          <div className="svp-merged">
            <section className="svp-block svp-dark svp-dark--text" id="does-tape-or-sealant-stop-a-water-leak" data-toc="">
              <div className="svp-dark-in">
                <div><span className="t-eyebrow" style={{ color: '#9FB8CF' }}>Temporary Fixes</span><h2 className="t-h2 svp-dark-h">Does Tape or Sealant Stop a Water Leak?</h2><div className="svp-ctas"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink></div></div>
                <div className="svp-dark-body">
                  <p className="t-body pv-mute">For a little while. Waterproof tape, spray sealants, silicone and epoxy putty are popular for a reason: they can slow a leak down fast. But none of them fix what made the pipe or fitting fail in the first place, whether that’s corrosion, a worn seal or a loose connection. Under water pressure, most of them give out sooner or later, often when you’re not around to catch it.</p>
                  <p className="t-body pv-mute">Use them to buy time until we get there. Then let us repair or replace the damaged section, so the leak is actually gone.</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>

      <section className="logo-stripe sec">
        <div className="wrap">
          <div className="logo-stripe-in">
            <div className="logo-stripe-logo"><img src="/images/service-pages-v3/jblanton-restoration-logo-white.webp" alt="J. Blanton Water Restoration" loading="lazy" /></div>
            <div className="logo-stripe-copy"><h2 className="t-h2 logo-stripe-h">Water Damage From a Leak?</h2><p className="logo-stripe-body">Once the leak is fixed, wet drywall, floors and insulation still need to dry out properly, or mold can follow. Our sister company, J. Blanton Water Restoration, handles water damage cleanup, structural drying and mold inspection.</p><a className="btn btn-outline-light t-btn" href="https://jblantonrestoration.com/">Visit J. Blanton Restoration <span aria-hidden="true">→</span></a></div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="what-happens-when-you-call" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="hp-why"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Why J. Blanton</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Happens When You Call</h2><p className="t-body pv-mute" style={{ margin: '0 0 32px' }}>The most common complaint about plumbing companies is simple: you called a plumber and got a salesman. Here’s how we work instead.</p><div className="hp-why-list">
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>We Find the Actual Source</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>We track down where the water is really coming from, not just the spot where it shows up. Then we tell you honestly whether to repair or replace, and you decide.</p>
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

      <section className="sec svp-sec" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="svp-area-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Service Area</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Leak Repair Across Illinois and Ohio</h2><p className="t-body pv-mute">We have offices from Northbrook to Naperville, from Evanston to Elgin, and in Columbus. No matter where in Chicagoland or Central Ohio you are, we can get a plumber to your door.</p></div>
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
            <div className="ndc-text"><p className="t-eyebrow ndc-eyebrow"><span className="ndc-eb-d">Annual Protection Plan</span><span className="ndc-eb-m">No Drip Club</span></p><h2 className="t-h2 ndc-h2">Join the No Drip Club</h2><p className="ndc-body">Many leaks start with a valve or fitting that’s been wearing out for years. Your yearly maintenance visits are a chance to catch it before it lets go.</p><ul className="ndc-list">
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
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How much does it cost to fix a plumbing leak?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It’s the first thing most people want to know, and the honest answer is that it depends on where the leak is and what failed. A loose fitting under a sink and a leak inside a wall are very different jobs. We find the source first, walk you through your options and give you a flat price before any work starts.</p>
                  <p className="faq-full">It’s the first thing most people want to know, and the honest answer is that it depends on where the leak is and what failed. A loose fitting under a sink and a leak inside a wall are very different jobs. We find the source first, walk you through your options and give you a flat price before any work starts.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Do plumbers charge for leak detection?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Finding a hidden leak takes time, so it’s fair to wonder what you’re paying for before you call. What it costs depends on how hard the leak is to reach and how much tracing it takes. We tell you what to expect before we start, and once we find the leak, you get a flat price for the repair.</p>
                  <p className="faq-full">Finding a hidden leak takes time, so it’s fair to wonder what you’re paying for before you call. What it costs depends on how hard the leak is to reach and how much tracing it takes. We tell you what to expect before we start, and once we find the leak, you get a flat price for the repair.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How long does a leak detection test take?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">When you can’t see the leak, you want to know how long your day is going to be on hold. A leak under a sink can take minutes to find. One inside a wall or ceiling takes longer, depending on how far the water has traveled. We’ll give you a realistic idea once we see what we’re dealing with.</p>
                  <p className="faq-full">When you can’t see the leak, you want to know how long your day is going to be on hold. A leak under a sink can take minutes to find. One inside a wall or ceiling takes longer, depending on how far the water has traveled. We’ll give you a realistic idea once we see what we’re dealing with.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Will a water leak stop on its own?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It’s easy to hope so, especially when the leak is small. It won’t. Leaks almost always get worse over time as water keeps wearing on the pipe, fitting or seal, and the damage around them keeps growing. Shut off the water to that fixture if you can, and give us a call.</p>
                  <p className="faq-full">It’s easy to hope so, especially when the leak is small. It won’t. Leaks almost always get worse over time as water keeps wearing on the pipe, fitting or seal, and the damage around them keeps growing. Shut off the water to that fixture if you can, and give us a call.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Can you fix a leak yourself?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Some small fixes are fine to try, like tightening a loose connection under a sink. Tape and sealants can slow a leak down, but they don’t fix what caused it. If the leak is inside a wall, under a floor or keeps coming back, it’s time to call a plumber.</p>
                  <p className="faq-full">Some small fixes are fine to try, like tightening a loose connection under a sink. Tape and sealants can slow a leak down, but they don’t fix what caused it. If the leak is inside a wall, under a floor or keeps coming back, it’s time to call a plumber.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">What happens if you have a water leak under your house?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">A leak in a crawl space or under the floor can go unnoticed for a long time, and the moisture can damage the subfloor and invite mold. Signs include a rising water bill, a musty smell and floors that feel soft. Call us and we’ll find where it’s coming from.</p>
                  <p className="faq-full">A leak in a crawl space or under the floor can go unnoticed for a long time, and the moisture can damage the subfloor and invite mold. Signs include a rising water bill, a musty smell and floors that feel soft. Call us and we’ll find where it’s coming from.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Does homeowners insurance cover water leaks?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It depends on your policy and on what caused the leak, so your insurance company is the only one who can answer that for sure. What we can do is find the source, fix it fast, and explain what we found so you can share it with them.</p>
                  <p className="faq-full">It depends on your policy and on what caused the leak, so your insurance company is the only one who can answer that for sure. What we can do is find the source, fix it fast, and explain what we found so you can share it with them.</p>
                </div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="book" className="sec final-cta final-cta--alt">
        <div className="wrap hub-final">
          <div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Ready When You Are</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 16px' }}>Water Where It Shouldn’t Be? Let’s Find It.</h2></div>
          <div className="hub-final-btns" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule a Service" /></div>
        </div>
      </section>
    </>
  );
}
