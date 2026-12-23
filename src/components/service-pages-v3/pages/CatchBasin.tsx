/* eslint-disable @next/next/no-img-element */
// T-036: converted from the approved mockup (catch-basin/_mockups/iter1.html). Copy, links and classes are the mockup's.
import type { CSSProperties } from 'react';
import { PhoneLink } from '@/components/PhoneLink';
import ScheduleTrigger from '@/components/schedule/ScheduleTrigger';
import type { ServicePageProps } from '../types';
import { Icon01, Icon04, Icon07, Icon08, Icon09 } from '../icons';

export const faqs = [
  {
    q: "Should a catch basin have standing water?",
    a: "It can look like a problem, but a little water at the bottom is often normal. Many catch basins are built with space below the outlet pipe, and water sits there between storms. What isn’t normal is water that rises up to the grate and stays there after the rain stops. That usually means the basin or its outlet line is clogged."
  },
  {
    q: "How much does it cost to clean a catch basin?",
    a: "Most people want a number before they call, and that’s fair. It depends on how much sediment has built up, whether the outlet line is clogged too, and how easy the basin is to get to. We check it first and give you a flat price before any work starts."
  },
  {
    q: "How much does a catch basin cost?",
    a: "For a repair or a new basin, the price depends on the size and depth of the basin, where it drains to, what’s on top of it (lawn, concrete or pavers) and whether an old basin has to come out first. We look at your yard and give you a flat price before we start."
  },
  {
    q: "Why is there a catch basin in my backyard?",
    a: "If you just moved in, it can be a mystery. A catch basin sits at a low spot so rainwater has somewhere to go instead of pooling in the yard or running toward the house. On many older homes, the downspouts drain into it too. It keeps doing that job only as long as it’s kept clean."
  },
  {
    q: "Which is better, french drain or catch basin?",
    a: "They do different jobs. A catch basin collects surface water that runs to one low spot. A french drain is a buried, perforated pipe that collects water soaking into the ground along a longer stretch. Many yards use both. We’ll look at where the water is coming from and tell you what makes sense for yours."
  },
  {
    q: "Where should catch basins be located?",
    a: "It’s the first thing to figure out, because a basin in the wrong spot just sits there dry. It goes at the low spot where water already collects, with a clear path for the pipe to carry the water away from the house. We look at how water moves across your yard before we recommend a spot."
  },
  {
    q: "How do I keep debris out of a catch basin?",
    a: "You can’t keep all of it out, but you can slow it down. Keep the grate clear of leaves and grass clippings, especially in the fall, and check it after big storms. Whatever settles at the bottom still needs a full cleanout from time to time."
  }
];

export default function CatchBasin({ phone, rating }: ServicePageProps) {
  return (
    <>
      <section className="hub-hero hub-hero--photo svp-hero"><img className="hero-photo" src="/images/service-pages-v3/catch-basin-01.webp" width="1512" height="2016" alt="Round catch basin cover found under a cut-out in a wooden back porch deck" fetchPriority="high" /><div className="hub-hero-in">
          <nav className="crumb" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a></li>
              <li><a href="/services">Services</a></li>
              <li aria-current="page">Catch Basin Cleaning and Repair</li>
            </ol>
          </nav>
          <h1 className="t-h1 hub-h1 pv-in" style={{ '--i': 1, color: '#F9F3EC', margin: '14px 0 16px' } as CSSProperties}>Catch Basin Cleaning and Repair</h1>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 10px', maxWidth: '56ch' } as CSSProperties}>A catch basin works quietly for years, until the day water stops draining and starts pooling in your yard or running toward the house. We clean out the basin, clear the line it drains into and check its condition.</p>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 26px', fontWeight: 700 } as CSSProperties}>Upfront pricing, every time.</p>
          <div className="pv-in" style={{ '--i': 3 } as CSSProperties}>
            <div className="hero-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline-light t-btn" label="Schedule Service" /></div>
          </div>
          <nav className="hub-pills pv-in" style={{ '--i': 4 } as CSSProperties} aria-label="Services on this page"><a href="#warning-signs">Warning Signs</a><a href="#cleaning">Cleaning</a><a href="#repair">Repair</a><a href="#installation">Installation</a></nav>
        </div></section>

      <section className="trust-stripe" aria-label="Why homeowners trust J. Blanton">
        <ul className="wrap trust-stripe-list">
          <li><Icon04 /><span>10+ homeowners rated our catch basin work 5 stars on Google</span></li>
          <li><Icon04 /><span>Upfront Pricing</span></li>
          <li><Icon04 /><span>In Business Since 1993</span></li>
        </ul>
      </section>

      <section className="sec svp-sec" id="warning-signs" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="svp-head hv-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Warning Signs</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>How Often Should a Catch Basin Be Cleaned?</h2><p className="t-body pv-mute">Once a year is a good rule, plus a check after any big storm. A basin under trees or next to a dirt bed fills up faster than one on a paved driveway, so yours may need it sooner. These signs mean it’s time:</p></div>
          <ul className="hv-signs">
            <li className="svp-panel hv-sign"><span className="svp-ico svp-ico--yes"><Icon04 /></span><p><strong>Standing water around the grate</strong> after it rains, instead of draining through.</p></li>
            <li className="svp-panel hv-sign"><span className="svp-ico svp-ico--yes"><Icon04 /></span><p><strong>Water that drains slower every storm.</strong> Sediment builds up a little at a time.</p></li>
            <li className="svp-panel hv-sign"><span className="svp-ico svp-ico--yes"><Icon04 /></span><p><strong>Leaves, dirt or debris</strong> packed into the grate or sitting right below it.</p></li>
            <li className="svp-panel hv-sign"><span className="svp-ico svp-ico--yes"><Icon04 /></span><p><strong>A sewer smell</strong> coming from the basin, even when it’s dry out.</p></li>
            <li className="svp-panel hv-sign"><span className="svp-ico svp-ico--yes"><Icon04 /></span><p><strong>Water backing up into a floor drain or sump pit</strong> during heavy rain.</p></li>
            <li className="svp-panel hv-sign"><span className="svp-ico svp-ico--yes"><Icon04 /></span><p><strong>A grate or rim that has sunk, cracked or shifted</strong> out of place.</p></li>
          </ul>
        </div>
      </section>

      <section className="sec svp-sec" id="how-it-works" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="svp-split"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>How It Works</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>How Does a Catch Basin Work?</h2><p className="t-body pv-mute">A catch basin collects rainwater at a low spot and sends it away through a pipe, while the dirt and leaves settle at the bottom. It’s a box set into the ground in a yard, a driveway or a patio. Water runs in through the grate on top and leaves through a pipe near the bottom. The space below that pipe is there on purpose: it catches dirt, sand and leaves so they stay in the basin instead of washing into the pipe.</p> <p className="t-body pv-mute">That’s also why it clogs. Every storm leaves a little more behind. Once the sediment builds up to the level of the outlet pipe, debris starts going into the line, and the water has nowhere to go but up and out across the yard.</p> <div className="svp-qa">
                <h3 className="t-h4 svp-qa-h">Are catch basins worth it?</h3>
                <p className="t-body-sm">If water pools in the same spot every time it rains, or runs toward your foundation, yes. A catch basin gives that water a place to go before it soaks in next to the house. It only keeps working if it’s cleaned out from time to time.</p>
              </div><div className="svp-body"></div></div><img className="svp-img svp-split-img" src="/images/service-pages-v3/catch-basin-02.webp" alt="Looking down into an old brick catch basin, with leaves and sediment at the bottom and the outlet pipe on the side" loading="lazy" /></div>
        </div>
      </section>

      <section className="sec svp-sec" id="reviews" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hub-rev-head">
            <div style={{ maxWidth: '780px' }}><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Real Reviews</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Catch Basin Reviews</h2><p className="t-body pv-mute">The plumbing industry has a problem: over 600,000 one-star reviews on Google, nationwide. No-shows, inflated quotes, and unlicensed work happen often enough to be the norm. We set out to be the exception. Here’s what our customers say happens when we show up instead.</p></div>
            <aside className="hub-proof" aria-label="Review ratings and accreditation">{rating ? (<div className="hub-proof-row"><Icon07 /><div><div className="hub-proof-score"><strong>{rating.value}</strong><span className="pv-stars" role="img" aria-label="Google star rating">★★★★★</span></div><span className="hub-proof-sub">Google rating</span></div></div>) : null}<a className="hub-proof-row hub-proof-bbb" href="https://www.bbb.org/us/il/morton-grove/profile/plumber/j-blanton-plumbing-0654-88664305/#sealclick" target="_blank" rel="noreferrer"><img src="/images/service-pages-v3/bbb-seal.webp" alt="BBB Accredited Business seal" width="92" height="36" /><span className="hub-proof-sub">Accredited business. View our BBB profile</span></a></aside>
          </div>
          <div className="hub-reviews">
            <div className="hp-rev-main">
              <figure className="hub-quote pv-reveal" style={{ '--i': 0 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <blockquote>“Jose Abila and Andy did a wonderful job today fixing the T to my stack and capping off an old catch basin. They arrived before the start time and worked until late in the afternoon. They worked so hard excavating down 5-6 feet and fixing the pipe. I know they did the job right. They are not only hard working, but knowledgeable, trustworthy, and respectful. They left the site tidy and wore shoe covers before entering the basement. I respect their work ethic and competence. Great job! Thank you Jose and Andy!!!”</blockquote>
                <figcaption>
                  <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Marjorie Steadman</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
                </figcaption>
              </figure>
              <div className="hp-rev-ctas"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule" /></div>
            </div>
            <div className="hub-side">
              <div className="hub-rev pv-reveal" style={{ '--i': 1 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“Two basement drains replaced and catch basin rerouted. They worked from 8:10 to 7:00 and 10:30 pm for two days.”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Bette Coulson</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
              <div className="hub-rev pv-reveal" style={{ '--i': 2 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“Catch basin cleanout and inside rodding: Totally pleased with the entire experience. Work was done in an efficient and thorough manner, and Edgar was personable, pleasant and professional. He answered all questions and explained each step of the procedure.My entire family loved him! This was our first experience with J.Blanton, and we now intend to call on you for all future plumbing-related needs.”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Theresa Rucker</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
              <div className="hub-rev pv-reveal" style={{ '--i': 0 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“Dave and team were fast and did a great job with cleaning out my catch basin. Thanks to J Blanton again for a solid job.”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Olin Eargle</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="cleaning" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="hub-split svp-photo-split">
            <div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Catch Basin Cleaning</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>How Do You Clean Out a Catch Basin?</h2><p className="t-body pv-mute">You clean out a catch basin by removing the sediment from the bottom, not just the leaves at the grate, and then clearing the pipe it drains into. You can scoop out the debris near the top yourself after a storm. The rest is where we come in:</p><div className="svp-body">
                <ol className="svp-steps">
                  <li className="svp-step"><span className="hp-num">01</span><div>
                      <p className="t-body-sm"><strong>Clean out the basin.</strong> We remove the leaves, dirt and sediment that have settled at the bottom, not just what you can see from the grate.</p>
                    </div></li>
                  <li className="svp-step"><span className="hp-num">02</span><div>
                      <p className="t-body-sm"><strong>Clear the outlet line.</strong> If debris has already made it into the pipe, the basin will back up again no matter how clean it is. We clear the line so the water can actually leave.</p>
                    </div></li>
                  <li className="svp-step"><span className="hp-num">03</span><div>
                      <p className="t-body-sm"><strong>Check the basin itself.</strong> We look for cracks, settling and a pipe that has separated from the basin, so you know whether cleaning solved it or something needs repair.</p>
                    </div></li>
                  <li className="svp-step"><span className="hp-num">04</span><div>
                      <p className="t-body-sm"><strong>Tell you what we found</strong> before any repair work. Upfront pricing, every time.</p>
                    </div></li>
                </ol>
              </div></div>
            <div className="svp-body svp-photo-col"><img className="svp-img" src="/images/service-pages-v3/catch-basin-07.webp" alt="Drain inspection camera, bucket and rags set up on a front lawn next to an opened drain access" loading="lazy" /></div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec svp-band" id="installation">
        <div className="wrap">
          <div className="svp-band-in hv-band-solo">
            <div className="svp-band-head"><span className="t-eyebrow" style={{ color: '#F9F3EC' }}>New Installations</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>How Are Catch Basins Installed?</h2></div>
            <div className="svp-body svp-band-body">
              <p className="t-body pv-mute">A catch basin is installed at the low spot where water already collects, set into the ground and connected to a pipe that carries the water somewhere it can safely go. Where it goes, how deep it sits and where it drains to all depend on your yard, so we look at how the water moves on your property before we recommend anything. Then we give you a flat price before any work starts.</p>
            </div>
            <div className="svp-ctas svp-band-ctas"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline-light t-btn" label="Schedule Service" /></div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="drainage" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hub-split">
            <div className="hub-sticky"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Where The Water Goes</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Where Does a Catch Basin Drain To?</h2><p className="t-body pv-mute">A catch basin drains through an underground pipe that carries the water away from the house. Depending on the property, that pipe can run to a storm sewer, to a dry well or, on some older properties, into the same line as the house’s drains.</p></div>
            <div className="svp-body">
              <p className="t-body pv-mute">That last setup is the one to watch. When the basin or its line clogs, rainwater has to go somewhere, and sometimes that’s back toward the basement floor drain. Cleaning the catch basin is a good first step, but it may not be the whole answer.</p>
              <aside className="svp-navy hv-navy-in">
                <div className="svp-navy-item">
                  <h3 className="t-h4 svp-navy-h">Basement taking on water when it rains hard?</h3>
                  <p className="t-body">See <a href="/overhead-sewer-systems#basement-flooding">Overhead Sewer &amp; Flood Control Systems</a> to find out where the water is coming from.</p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="repair" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="hub-split">
            <div className="hub-sticky"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Catch Basin Repair</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Catch Basin Repair and Replacement</h2><p className="t-body pv-mute">Cleaning fixes a clogged catch basin. It doesn’t fix a broken one. On older properties, a basin can settle, crack or pull away from the pipe it drains into, and then water and soil get in where they shouldn’t.</p></div>
            <div className="svp-body">
              <table className="hv-table">
                <thead>
                  <tr>
                    <th scope="col">Usually a repair</th>
                    <th scope="col">Usually a replacement</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td data-label="Usually a repair"><span className="hv-cap">a damaged grate or frame, a loose or cracked rim, or a short section of pipe that needs to be reconnected.</span></td>
                    <td data-label="Usually a replacement"><span className="hv-cap">a basin that has cracked through, collapsed or sunk so far that water no longer reaches the outlet.</span></td>
                  </tr>
                </tbody>
              </table>
              <p className="t-body pv-mute">If the basin still backs up right after a cleaning, that’s the sign something else is going on. We’ll show you what we see and give you an honest answer on repair vs. replacement, with a flat price before any work starts.</p>
            </div>
          </div>
        </div>
      </section>

      <div>
        <section className="fin2">
          <div className="fin2-in">
            <p className="fin2-stat"><small>As low as</small><span className="fin2-num">0%</span></p>
            <div className="fin2-copy"><span className="t-eyebrow fin2-eyebrow">Financing</span><h2 className="t-h2 fin2-h"><span className="fin2-h-d">Fix It With Financing As Low As 0%</span><span className="fin2-h-m">Fix It With Financing As Low As 0%</span></h2><p className="fin2-body">We’ve partnered with trusted lenders, so you can get the service you need now and pay on your terms.</p><div className="fin2-row"><PhoneLink href={phone.href} display={phone.display} className="btn btn-onred t-btn hub-fin-cta">Ask about financing options</PhoneLink><p className="fin2-fine">Subject to credit approval. Rates and terms vary.</p></div></div>
          </div>
        </section>
      </div>

      <section className="sec svp-sec" id="what-happens-when-you-call" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="hp-why"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Why J. Blanton</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Happens When You Call</h2><p className="t-body pv-mute" style={{ margin: '0 0 32px' }}>The most common complaint about plumbing companies is simple: you called a plumber and got a salesman. Here’s how we work instead.</p><div className="hp-why-list">
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>We Find Out Why It’s Backing Up</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>We check the basin, the outlet line and the connection, not just the grate. Then we tell you honestly whether it’s a cleaning job or a repair.</p>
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
          <div className="svp-area-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Service Area</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Catch Basin Service Across Illinois and Ohio</h2><p className="t-body pv-mute">We have offices from Northbrook to Naperville, from Evanston to Elgin, and in Columbus. No matter where in Chicagoland or Central Ohio you are, we can get a plumber to your yard.</p></div>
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
            <div className="ndc-text"><p className="t-eyebrow ndc-eyebrow"><span className="ndc-eb-d">Annual Protection Plan</span><span className="ndc-eb-m">No Drip Club</span></p><h2 className="t-h2 ndc-h2">Join the No Drip Club</h2><p className="ndc-body">A catch basin is easy to forget about until it backs up. Your yearly maintenance visits are a good time to have it checked before the next big storm.</p><ul className="ndc-list">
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
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Should a catch basin have standing water?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It can look like a problem, but a little water at the bottom is often normal. Many catch basins are built with space below the outlet pipe, and water sits there between storms. What isn’t normal is water that rises up to the grate and stays there after the rain stops. That usually means the basin or its outlet line is clogged.</p>
                  <p className="faq-full">It can look like a problem, but a little water at the bottom is often normal. Many catch basins are built with space below the outlet pipe, and water sits there between storms. What isn’t normal is water that rises up to the grate and stays there after the rain stops. That usually means the basin or its outlet line is clogged.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How much does it cost to clean a catch basin?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Most people want a number before they call, and that’s fair. It depends on how much sediment has built up, whether the outlet line is clogged too, and how easy the basin is to get to. We check it first and give you a flat price before any work starts.</p>
                  <p className="faq-full">Most people want a number before they call, and that’s fair. It depends on how much sediment has built up, whether the outlet line is clogged too, and how easy the basin is to get to. We check it first and give you a flat price before any work starts.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How much does a catch basin cost?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">For a repair or a new basin, the price depends on the size and depth of the basin, where it drains to, what’s on top of it (lawn, concrete or pavers) and whether an old basin has to come out first. We look at your yard and give you a flat price before we start.</p>
                  <p className="faq-full">For a repair or a new basin, the price depends on the size and depth of the basin, where it drains to, what’s on top of it (lawn, concrete or pavers) and whether an old basin has to come out first. We look at your yard and give you a flat price before we start.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Why is there a catch basin in my backyard?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">If you just moved in, it can be a mystery. A catch basin sits at a low spot so rainwater has somewhere to go instead of pooling in the yard or running toward the house. On many older homes, the downspouts drain into it too. It keeps doing that job only as long as it’s kept clean.</p>
                  <p className="faq-full">If you just moved in, it can be a mystery. A catch basin sits at a low spot so rainwater has somewhere to go instead of pooling in the yard or running toward the house. On many older homes, the downspouts drain into it too. It keeps doing that job only as long as it’s kept clean.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Which is better, french drain or catch basin?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">They do different jobs. A catch basin collects surface water that runs to one low spot. A french drain is a buried, perforated pipe that collects water soaking into the ground along a longer stretch. Many yards use both. We’ll look at where the water is coming from and tell you what makes sense for yours.</p>
                  <p className="faq-full">They do different jobs. A catch basin collects surface water that runs to one low spot. A french drain is a buried, perforated pipe that collects water soaking into the ground along a longer stretch. Many yards use both. We’ll look at where the water is coming from and tell you what makes sense for yours.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Where should catch basins be located?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It’s the first thing to figure out, because a basin in the wrong spot just sits there dry. It goes at the low spot where water already collects, with a clear path for the pipe to carry the water away from the house. We look at how water moves across your yard before we recommend a spot.</p>
                  <p className="faq-full">It’s the first thing to figure out, because a basin in the wrong spot just sits there dry. It goes at the low spot where water already collects, with a clear path for the pipe to carry the water away from the house. We look at how water moves across your yard before we recommend a spot.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How do I keep debris out of a catch basin?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">You can’t keep all of it out, but you can slow it down. Keep the grate clear of leaves and grass clippings, especially in the fall, and check it after big storms. Whatever settles at the bottom still needs a full cleanout from time to time.</p>
                  <p className="faq-full">You can’t keep all of it out, but you can slow it down. Keep the grate clear of leaves and grass clippings, especially in the fall, and check it after big storms. Whatever settles at the bottom still needs a full cleanout from time to time.</p>
                </div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="book" className="sec final-cta final-cta--alt">
        <div className="wrap hub-final">
          <div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Ready When You Are</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 16px' }}>Standing Water in the Yard? Let’s Clear It.</h2><p className="t-body pv-mute">Call now. We’ll find what’s backing it up and give you a flat price before we start.</p></div>
          <div className="hub-final-btns" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule a Service" /></div>
        </div>
      </section>
    </>
  );
}
