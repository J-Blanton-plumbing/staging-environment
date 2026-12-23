/* eslint-disable @next/next/no-img-element */
// T-036: converted from the approved mockup (commercial-plumbing/_mockups/iter1.html). Copy, links and classes are the mockup's.
import type { CSSProperties } from 'react';
import { PhoneLink } from '@/components/PhoneLink';
import ScheduleTrigger from '@/components/schedule/ScheduleTrigger';
import type { ServicePageProps } from '../types';
import { Icon01, Icon02, Icon03, Icon04, Icon07, Icon08, Icon10 } from '../icons';

export const faqs = [
  {
    q: "How much does a commercial plumber charge?",
    a: "We charge a flat price for the job, not by the hour, and you’ll know it before any work starts. That price depends on the size of the system and how many fixtures or units it serves, how hard the problem is to reach, whether the line needs a cleaning, jetting or a repair, and the parts and equipment the job calls for."
  },
  {
    q: "Can a commercial plumber do residential?",
    a: "Yes, and we do both. The same company that takes care of your business can take care of your home. For work at your house, see Residential Plumbing."
  },
  {
    q: "What is the difference between commercial and industrial plumbing?",
    a: "Commercial plumbing serves the people in a building: restrooms, kitchens, drains and hot water. Industrial plumbing serves what a plant makes, with piping for things like process water, steam or chemicals. If you’re not sure which one you have, tell us about the building and we’ll tell you whether it’s a job for us."
  },
  {
    q: "How much to unclog a commercial drain?",
    a: "It comes down to where the clog is, what’s causing it and what it takes to clear it. One slow sink is a smaller job than a grease-packed kitchen line or a main line backing up into several drains. You’ll know the price before we start."
  },
  {
    q: "Can you clean a grease trap yourself?",
    a: "Sometimes. Kitchen staff can often scoop out a small trap under a sink, as long as the grease never goes back down a drain. A large trap, a trap that smells right after a cleaning, or a sink that’s still slow is a good reason to call us."
  },
  {
    q: "How much do they charge to clean a grease trap?",
    a: "It depends mostly on the size of the trap, how full it is and how easy it is to get to. If the line needs cleaning too, that’s a separate service. We’ll give you a price for each one before we touch anything."
  },
  {
    q: "How to clean restaurant floor drains?",
    a: "Take off the grate, lift out the strainer, throw the debris in the trash, then scrub the parts and the drain opening. Do it at closing, before food and grease have time to settle, and keep the strainer in place during service. If the drain is still slow or still smells after that, the buildup is deeper in the line and needs a professional cleaning."
  }
];

export default function CommercialPlumbing({ phone, rating }: ServicePageProps) {
  return (
    <>
      <section className="hub-hero hub-hero--photo svp-hero"><img className="hero-photo" src="/images/service-pages-v3/owp-edgar-commercial-plumbing.webp" alt="J. Blanton plumber checking a pump and blue water lines in a building's mechanical room" fetchPriority="high" /><div className="hub-hero-in">
          <nav className="crumb" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a></li>
              <li><a href="/services">Services</a></li>
              <li aria-current="page">Commercial Plumbing</li>
            </ol>
          </nav>
          <h1 className="t-h1 hub-h1 pv-in" style={{ '--i': 1, color: '#F9F3EC', margin: '14px 0 16px' } as CSSProperties}>Commercial Plumbing</h1>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 10px', maxWidth: '56ch' } as CSSProperties}>When the plumbing stops, so does your business. We clear drains, repair sewer lines, and service water heaters and grease traps for restaurants, offices, stores and multi-unit buildings, and we plan the work around your hours.</p>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 26px', fontWeight: 700 } as CSSProperties}>Upfront pricing, every time.</p>
          <div className="pv-in" style={{ '--i': 3 } as CSSProperties}>
            <div className="hero-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 /><span className="lbl-d">Call Now</span><span className="lbl-m">Call 24/7</span></PhoneLink><ScheduleTrigger as="button" className="btn btn-outline-light t-btn" label="Schedule Service" /><span className="badge24" role="img" aria-label="24 hours, 7 days a week emergency service"><Icon02 /></span></div>
          </div>
          <nav className="hub-pills pv-in" style={{ '--i': 4 } as CSSProperties} aria-label="Services on this page"><a href="#emergency">Emergencies</a><a href="#drain-cleaning">Drains and Jetting</a><a href="#restaurants">Restaurants</a><a href="#water-heaters">Water Heaters</a><a href="#sewer">Sewer</a></nav>
        </div></section>

      <section className="trust-stripe" aria-label="Why businesses trust J. Blanton">
        <ul className="wrap trust-stripe-list">
          {rating ? (<li className="ts-g"><Icon03 /><span><b>{rating.value}</b> stars · <b>{rating.count}</b> Google reviews</span></li>) : null}
          <li><Icon04 /><span>Upfront Pricing</span></li>
          <li><Icon04 /><span>In Business Since 1993</span></li>
        </ul>
      </section>

      <section className="sec svp-sec" id="businesses" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="cm-biz">
            <div className="cm-biz-t"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Businesses We Work With</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Is a Commercial Plumber?</h2><p className="t-body pv-mute">A commercial plumber works on the plumbing in businesses and multi-unit buildings: restaurants, offices, stores, gyms, apartments and condos. The pipes and fixtures do the same job they do in a house, but far more people use them, and a breakdown can cost you a day of business.</p><p className="t-body pv-mute">What you need from a plumber depends on what happens in your building:</p></div>
            <div className="svp-panel cm-biz-l">
              <ul className="cm-rows">
                <li><span className="acc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 3v7a2.5 2.5 0 0 1-5 0V3M4.5 3v18M17 3c-2 1-3 4-3 7v3h4v8M18 3v10" /></svg></span><div>
                    <h3 className="t-h4 svp-co-h">Restaurants and commercial kitchens</h3>
                    <p className="t-body-sm pv-mute">Kitchen lines and floor drains that keep up with a full shift, a clean grease trap, and hot water that doesn’t run out. <a href="#restaurants">More on restaurant plumbing</a></p>
                  </div></li>
                <li><span className="acc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3" /></svg></span><div>
                    <h3 className="t-h4 svp-co-h">Apartment and condo buildings</h3>
                    <p className="t-body-sm pv-mute">Shared drain lines, main shutoff valves and water heaters that serve every unit</p>
                  </div></li>
                <li><span className="acc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8h18v12H3zM9 8V5h6v3M3 13h18" /></svg></span><div>
                    <h3 className="t-h4 svp-co-h">Offices</h3>
                    <p className="t-body-sm pv-mute">Restrooms and break room sinks that work every day, and repairs that don’t get in the way of your staff</p>
                  </div></li>
                <li><span className="acc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 10v10h16V10M3 10l2-6h14l2 6zM9 20v-6h6v6" /></svg></span><div>
                    <h3 className="t-h4 svp-co-h">Retail stores</h3>
                    <p className="t-body-sm pv-mute">A restroom or sink problem fixed with as little disruption to your customers as possible</p>
                  </div></li>
                <li><span className="acc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /><circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" /></svg></span><div>
                    <h3 className="t-h4 svp-co-h">Salons, barbershops and gyms</h3>
                    <p className="t-body-sm pv-mute">Drains that handle hair and constant use, and hot water at every station and shower</p>
                  </div></li>
                <li><span className="acc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h9l4 4v14H6zM9 12h7M9 16h7M9 8h3" /></svg></span><div>
                    <h3 className="t-h4 svp-co-h">Property managers and HOAs</h3>
                    <p className="t-body-sm pv-mute">A clear explanation of the problem and a price in hand before the work begins, so you can take it to your owners or board</p>
                  </div></li>
              </ul>
            </div>
            <div className="cm-biz-e">
              <p className="t-body pv-mute">Our commercial plumbing services aren’t limited to this list. If you don’t see your business, call us and tell us what’s going on.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec cm-emg" id="emergency" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="cm-emg-in"><div className="cm-emg-t"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Nights, Weekends And Holidays</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>24/7 Emergency Plumbing for Your Business</h2><p className="t-body pv-mute">A backed-up drain or a burst pipe won’t wait until you close. If you need an emergency commercial plumber, call us any time, day or night, for:</p><ul className="svp-list">
                <li><span className="chk"><Icon04 /></span><span><strong>Backed-up drains and sewer lines</strong>, from one floor drain to the whole building</span></li>
                <li><span className="chk"><Icon04 /></span><span><strong>Burst or leaking pipes</strong> that put your space or your stock at risk</span></li>
                <li><span className="chk"><Icon04 /></span><span><strong>No hot water</strong> in a kitchen, a gym or a multi-unit building</span></li>
              </ul><p className="t-body pv-mute">You’ll still get your price before the work begins.</p><p className="t-body-sm pv-mute svp-note">Not sure if it can wait? See <a href="/emergency-plumbing">what counts as a plumbing emergency</a> and what to do until we get there.</p><div className="svp-ctas"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule Service" /></div></div><img className="svp-img cm-emg-img" src="/images/service-pages-v3/owp-shane-1.webp" alt="J. Blanton plumber with a pipe wrench next to a company van outside a commercial building" loading="lazy" style={{ objectPosition: '30% 50%' }} /></div>
        </div>
      </section>

      <section className="sec svp-sec" id="reviews" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hub-rev-head">
            <div style={{ maxWidth: '780px' }}><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Real Reviews</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Commercial Plumbing Reviews</h2><p className="t-body pv-mute">The plumbing industry has a problem: over 600,000 one-star reviews on Google, nationwide. No-shows, inflated quotes, and unlicensed work happen often enough to be the norm. We set out to be the exception. Here’s what our business and building customers say happens when we show up instead.</p></div>
            <aside className="hub-proof" aria-label="Review ratings and accreditation">{rating ? (<div className="hub-proof-row"><Icon07 /><div><div className="hub-proof-score"><strong>{rating.value}</strong><span className="pv-stars" role="img" aria-label="Google star rating">★★★★★</span></div><span className="hub-proof-sub">Google rating</span></div></div>) : null}<a className="hub-proof-row hub-proof-bbb" href="https://www.bbb.org/us/il/morton-grove/profile/plumber/j-blanton-plumbing-0654-88664305/#sealclick" target="_blank" rel="noreferrer"><img src="/images/service-pages-v3/bbb-seal.webp" alt="BBB Accredited Business seal" width="92" height="36" /><span className="hub-proof-sub">Accredited business. View our BBB profile</span></a></aside>
          </div>
          <div className="hub-reviews">
            <div className="hp-rev-main">
              <figure className="hub-quote pv-reveal" style={{ '--i': 0 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <blockquote>“The quality of the technician sent to us was excellent. He was very professional, knowledgeable, friendly, and communicative. We had the kitchen line for a multi unit condo building rodded and then inspected with a camera. We were quickly provided a video of what the camera found and an estimate of what was recommended to address our building issues. Overall, a great experience.”</blockquote>
                <figcaption>
                  <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Flower Grrl</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
                </figcaption>
              </figure>
              <div className="hp-rev-ctas"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule" /></div>
            </div>
            <div className="hub-side">
              <div className="hub-rev pv-reveal" style={{ '--i': 1 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“Old office building with cast iron pipes had serious drain issues. Dave and Zak came out and did a fantastic job. Tried a few different methods until they finally got problem resolved. Their expertise and professionalism was great.”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Damnic Grujic</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
              <div className="hub-rev pv-reveal" style={{ '--i': 2 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“Hubert Kuziora &amp; Lawrence Wagner were fantastic! We have a small commercial office with unfortunate plumbing issues and these guys didn’t hesitate to save the day for us on very short notice. Very kind, communicative and patient. 10/10 would recommend. We sure wouldn’t use anyone else. Thank you J Blanton!”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Candace Tate</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="drain-cleaning" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="svp-split svp-head-split"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Drain Cleaning And Jetting</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>How Often Should Commercial Drains Be Cleaned?</h2><p className="t-body pv-mute">Often enough that buildup never gets the chance to close the line. For a busy kitchen, that comes around much sooner than it does for an office restroom. The right schedule comes from three things:</p><div className="svp-body">
                <div className="svp-cards svp-cards--3">
                  <div className="svp-card">
                    <h3 className="t-h4">What goes down the drain.</h3>
                    <p className="t-body-sm pv-mute">Grease and food scraps build up faster than soap and paper.</p>
                  </div>
                  <div className="svp-card">
                    <h3 className="t-h4">How hard the line works.</h3>
                    <p className="t-body-sm pv-mute">A drain that runs all day needs attention sooner than one that’s used a few times an hour.</p>
                  </div>
                  <div className="svp-card">
                    <h3 className="t-h4">Its history.</h3>
                    <p className="t-body-sm pv-mute">If the same drain has backed up more than once, waiting for the next backup isn’t a schedule.</p>
                  </div>
                </div>
              </div></div><img className="svp-img svp-split-img" src="/images/service-pages-v3/hydro-jetting-11-crop.webp" alt="Drain camera view of a thick lump of hardened buildup inside a pipe" loading="lazy" /></div>
          <div className="svp-hcards">
            <article className="svp-hcard cm-clogs">
              <div className="svp-hcard-body">
                <h3 className="t-h4 svp-hcard-h">What Clogs a Commercial Drain</h3>
                <p className="t-body pv-mute">Most commercial clogs start one of three ways: grease and food waste in the kitchen lines, mineral scale narrowing older pipe, or roots in the sewer line that serves the building. Call us when you notice:</p>
                <ul className="svp-list">
                  <li><span className="chk"><Icon04 /></span><span>Floor drains that back up in the kitchen or restrooms</span></li>
                  <li><span className="chk"><Icon04 /></span><span>Drains that slow down or overflow at your busiest time of day</span></li>
                  <li><span className="chk"><Icon04 /></span><span>Several fixtures backing up at once</span></li>
                  <li><span className="chk"><Icon04 /></span><span>A drain odor that keeps coming back</span></li>
                </ul>
              </div>
            </article>
            <article className="svp-hcard cm-methods">
              <div className="svp-hcard-body">
                <h3 className="t-h4 svp-hcard-h">Rodding vs. Jetting</h3>
                <p className="t-body pv-mute">Commercial drain cleaning usually means one of two methods. Both clear a line, but they don’t do the same job.</p>
                <div className="svp-table-wrap">
                  <table className="svp-table">
                    <thead>
                      <tr>
                        <th scope="col"></th>
                        <th scope="col">Rodding</th>
                        <th scope="col">Hydro jetting</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row"><strong>What it does</strong></th>
                        <td data-label="Rodding">A cable cuts a path through the clog</td>
                        <td data-label="Hydro jetting">High-pressure water scours the pipe walls</td>
                      </tr>
                      <tr>
                        <th scope="row"><strong>When to use it</strong></th>
                        <td data-label="Rodding">A one-time clog in a line that normally drains well</td>
                        <td data-label="Hydro jetting">Grease or scale on the walls, or a line that clogs again soon after rodding</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="svp-tip" role="note"><span className="svp-ico svp-ico--tip"><Icon10 /></span><p className="t-body">Before any commercial hydro jetting, we run a camera through the line. Older buildings often have cast iron pipe, and high pressure can make a cracked or badly corroded pipe worse. You see what we see, then you decide.</p></div>
                <p className="t-body-sm pv-mute svp-note">More on each method: <a href="/hydro-jetting">Hydro Jetting</a> · <a href="/sewer-rodding">Sewer Rodding</a></p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="restaurants" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="svp-split svp-head-split cm-tall"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Restaurants And Commercial Kitchens</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Do Restaurants Use to Clear Drains?</h2><p className="t-body pv-mute">For a simple clog, a drain cable. For grease that has hardened inside the pipe, hydro jetting. A cable gets the water moving again, but in a kitchen line it often leaves grease on the walls, and that’s where the next clog starts.</p> <p className="t-body pv-mute">Commercial kitchen plumbing takes a beating every shift. Here’s what we take care of:</p><div className="svp-body">
                <div className="svp-cards svp-cards--2">
                  <div className="svp-card">
                    <h3 className="t-h4">Kitchen sink and prep lines.</h3>
                    <p className="t-body-sm pv-mute">Grease goes down warm, then cools and sticks to the pipe. We clear the line, not just the trap under the sink.</p>
                  </div>
                  <div className="svp-card">
                    <h3 className="t-h4">Floor drains.</h3>
                    <p className="t-body-sm pv-mute">They catch food, grease and mop water all day. When one backs up, the clog may be farther down the line it shares with other drains.</p>
                  </div>
                  <div className="svp-card">
                    <h3 className="t-h4">Several drains backing up at once.</h3>
                    <p className="t-body-sm pv-mute">That usually points to the main line, not to each drain. Stop running water, including the dishwasher, and call us.</p>
                  </div>
                  <div className="svp-card">
                    <h3 className="t-h4">Hot water.</h3>
                    <p className="t-body-sm pv-mute">You need it to wash hands and dishes. See <a href="/commercial-water-heater">restaurant water heaters</a>.</p>
                  </div>
                </div>
              </div></div><img className="svp-img svp-split-img" src="/images/service-pages-v3/ai-commercial-plumbing-1.webp" alt="Drain machine cable going into a floor drain in a restaurant kitchen" loading="lazy" /></div>
          <div className="svp-hcards">
            <article className="svp-hcard cm-grease" id="grease-traps">
              <div className="svp-hcard-body">
                <h3 className="t-h4 svp-hcard-h">How Often Should a Grease Trap Be Cleaned Out?</h3>
                <div className="cm-grease-t">
                  <p className="t-body pv-mute">Before it’s full, because a trap stops catching grease well before it runs out of room. How fast yours gets there depends on how much grease your kitchen produces and the size of the trap. A small one under a busy sink fills up much sooner than a large one outside. Start with the manufacturer’s instructions, then adjust to how fast it fills.</p>
                  <p className="t-body pv-mute">We handle grease trap cleaning, and we install new traps too. If yours fills up too fast, it may be too small for the way your kitchen runs now.</p>
                  <p className="t-body pv-mute"><strong>Cleaning the trap and cleaning the drain line are two separate services.</strong> Cleaning the trap removes the grease it caught. Cleaning the line removes the grease that built up inside the pipe. If your trap is clean and the sink still drains slowly, the line is the next place to look.</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="fin2">
        <div className="fin2-in">
          <p className="fin2-stat"><small>As low as</small><span className="fin2-num">0%</span></p>
          <div className="fin2-copy"><span className="t-eyebrow fin2-eyebrow">Financing</span><h2 className="t-h2 fin2-h"><span className="fin2-h-d">Fix It With Financing As Low As 0%</span><span className="fin2-h-m">Fix It With Financing As Low As 0%</span></h2><p className="fin2-body">We’ve partnered with trusted lenders, so you can get the service you need now and pay on your terms.</p><div className="fin2-row"><PhoneLink href={phone.href} display={phone.display} className="btn btn-onred t-btn hub-fin-cta">Ask about financing options</PhoneLink><p className="fin2-fine">Subject to credit approval. Rates and terms vary.</p></div></div>
        </div>
      </section>

      <section className="sec svp-sec" id="water-heaters" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="svp-split rev"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Hot Water</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Is the Average Lifespan of a Commercial Water Heater?</h2><p className="t-body pv-mute">About 10 years for a commercial gas tank water heater, and about 17 for a gas tankless unit, according to <a href="https://www.federalregister.gov/documents/2023/10/06/2023-20392/energy-conservation-program-energy-conservation-standards-for-commercial-water-heating-equipment">U.S. Department of Energy averages</a>. Heavy use and hard water can shorten that, and regular flushing helps you get more out of the unit.</p><p className="t-body pv-mute">If yours is getting close to that age, plan the replacement now, while you can still choose the day.</p><p className="t-body-sm pv-mute svp-note">See <a href="/commercial-water-heater">Commercial Water Heater Repair and Installation</a>.</p></div><img className="svp-img svp-split-img" src="/images/service-pages-v3/owp-edgar-tankless-boiler-1.webp" alt="J. Blanton plumber working on the pump and piping of a boiler system in a mechanical room" loading="lazy" /></div>
        </div>
      </section>

      <section className="sec svp-sec" id="sewer" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="i2-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>The Line Under Your Building</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Commercial Sewer Repair</h2><p className="t-body pv-mute">When drains back up in more than one part of your building, the problem is often the sewer line they all share. A camera inspection shows whether that line needs a cleaning or a repair, and you see the footage before you decide.</p></div>
          <div className="svp-cards i2-paths">
            <div className="svp-card">
              <h3 className="t-h4" style={{ margin: '0 0 10px' }}>The line is damaged</h3>
              <p className="t-body-sm pv-mute">See <a href="/sewer-repair">Sewer Repair</a> for the repair options, including trenchless.</p>
            </div>
            <div className="svp-card">
              <h3 className="t-h4" style={{ margin: '0 0 10px' }}>You manage a condo or townhome association</h3>
              <p className="t-body-sm pv-mute">See <a href="/hoa-pipe-lining">HOA Pipe Lining</a>, planned around occupied units.</p>
            </div>
            <div className="svp-card">
              <h3 className="t-h4" style={{ margin: '0 0 10px' }}>Water is escaping from a pipe</h3>
              <p className="t-body-sm pv-mute">See <a href="/leak-repairs">Leak Detection and Repair</a>.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec svp-band cm-why" id="what-happens-when-you-call">
        <div className="wrap">
          <div className="hp-why"><div><span className="t-eyebrow" style={{ color: '#F9F3EC' }}>Why J. Blanton</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Happens When You Call</h2><p className="t-body" style={{ margin: '0 0 32px' }}>The most common complaint about plumbing companies is simple: you called a plumber and got a salesman. Here’s how we work instead.</p><div className="hp-why-list">
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>We Plan Around Your Hours</h3>
                  <p className="t-body-sm" style={{ margin: '0' }}>Tell us when you open, when you’re busiest and which areas have to stay in use. We talk through the timing with you before we start, so the work causes as little downtime as possible.</p>
                </div>
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>You See the Problem First</h3>
                  <p className="t-body-sm" style={{ margin: '0' }}>We show you what’s wrong and explain your options in plain language, so you have what you need to decide or to take it to an owner, a landlord or a board.</p>
                </div>
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>Here Since 1993</h3>
                  <p className="t-body-sm" style={{ margin: '0' }}>We’re licensed in Illinois and Ohio, and we’ve been in business since 1993. If you need us again, you’ll know where to find us.</p>
                </div>
              </div><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink></div><img className="hp-why-img" src="/images/service-pages-v3/owp-edgar-commercial-plumbing-2.webp" alt="J. Blanton plumber kneeling next to a covered pump pit in a building's mechanical room" loading="lazy" style={{ objectPosition: '42% 50%' }} /></div>
        </div>
      </section>

      <section className="sec svp-sec" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="svp-area-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Service Area</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Commercial Plumbing Across Illinois and Ohio</h2><p className="t-body pv-mute">Wherever your business is in Chicagoland or Central Ohio, we can get a plumber to your door.</p></div>
          <div className="svp-states">
            <article className="svp-state">
              <div className="svp-state-map">
                <iframe className="svp-area-gmap" title="Map of J. Blanton Plumbing offices in Illinois" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=J.+Blanton+Plumbing,+Sewer+%26+Drain&amp;ll=41.9381,-87.9708&amp;z=9&amp;output=embed"></iframe>
              </div>
              <div className="svp-state-body"><h3 className="t-h4 svp-state-h">Illinois</h3><p className="t-body-sm pv-mute">Offices from Northbrook to Naperville and from Evanston to Elgin. License EH0211882.</p><a className="btn btn-outline t-btn" href="/locations/illinois">See Illinois Locations <span aria-hidden="true">→</span></a></div>
            </article>
            <article className="svp-state">
              <div className="svp-state-map">
                <iframe className="svp-area-gmap" title="Map of J. Blanton Plumbing offices in Ohio" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=J.+Blanton+Plumbing,+Columbus,+OH&amp;ll=39.9758,-83.0417&amp;z=10&amp;output=embed"></iframe>
              </div>
              <div className="svp-state-body"><h3 className="t-h4 svp-state-h">Ohio</h3><p className="t-body-sm pv-mute">Offices in the Columbus area. License PL.12313.</p><a className="btn btn-outline t-btn" href="/locations/ohio">See Ohio Locations <span aria-hidden="true">→</span></a></div>
            </article>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="faq" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="hub-split">
            <div className="hub-sticky"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Common Questions</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 0px' }}>Frequently Asked Questions</h2></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How much does a commercial plumber charge?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">We charge a flat price for the job, not by the hour, and you’ll know it before any work starts. That price depends on the size of the system and how many fixtures or units it serves, how hard the problem is to reach, whether the line needs a cleaning, jetting or a repair, and the parts and equipment the job calls for.</p>
                  <p className="faq-full">We charge a flat price for the job, not by the hour, and you’ll know it before any work starts. That price depends on the size of the system and how many fixtures or units it serves, how hard the problem is to reach, whether the line needs a cleaning, jetting or a repair, and the parts and equipment the job calls for.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Can a commercial plumber do residential?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Yes, and we do both. The same company that takes care of your business can take care of your home. For work at your house, see <a href="/services/plumbing">Residential Plumbing</a>.</p>
                  <p className="faq-full">Yes, and we do both. The same company that takes care of your business can take care of your home. For work at your house, see <a href="/services/plumbing">Residential Plumbing</a>.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">What is the difference between commercial and industrial plumbing?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Commercial plumbing serves the people in a building: restrooms, kitchens, drains and hot water. Industrial plumbing serves what a plant makes, with piping for things like process water, steam or chemicals. If you’re not sure which one you have, tell us about the building and we’ll tell you whether it’s a job for us.</p>
                  <p className="faq-full">Commercial plumbing serves the people in a building: restrooms, kitchens, drains and hot water. Industrial plumbing serves what a plant makes, with piping for things like process water, steam or chemicals. If you’re not sure which one you have, tell us about the building and we’ll tell you whether it’s a job for us.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How much to unclog a commercial drain?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It comes down to where the clog is, what’s causing it and what it takes to clear it. One slow sink is a smaller job than a grease-packed kitchen line or a main line backing up into several drains. You’ll know the price before we start.</p>
                  <p className="faq-full">It comes down to where the clog is, what’s causing it and what it takes to clear it. One slow sink is a smaller job than a grease-packed kitchen line or a main line backing up into several drains. You’ll know the price before we start.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Can you clean a grease trap yourself?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Sometimes. Kitchen staff can often scoop out a small trap under a sink, as long as the grease never goes back down a drain. A large trap, a trap that smells right after a cleaning, or a sink that’s still slow is a good reason to call us.</p>
                  <p className="faq-full">Sometimes. Kitchen staff can often scoop out a small trap under a sink, as long as the grease never goes back down a drain. A large trap, a trap that smells right after a cleaning, or a sink that’s still slow is a good reason to call us.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How much do they charge to clean a grease trap?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It depends mostly on the size of the trap, how full it is and how easy it is to get to. If the line needs cleaning too, that’s a separate service. We’ll give you a price for each one before we touch anything.</p>
                  <p className="faq-full">It depends mostly on the size of the trap, how full it is and how easy it is to get to. If the line needs cleaning too, that’s a separate service. We’ll give you a price for each one before we touch anything.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How to clean restaurant floor drains?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Take off the grate, lift out the strainer, throw the debris in the trash, then scrub the parts and the drain opening. Do it at closing, before food and grease have time to settle, and keep the strainer in place during service. If the drain is still slow or still smells after that, the buildup is deeper in the line and needs a professional cleaning.</p>
                  <p className="faq-full">Take off the grate, lift out the strainer, throw the debris in the trash, then scrub the parts and the drain opening. Do it at closing, before food and grease have time to settle, and keep the strainer in place during service. If the drain is still slow or still smells after that, the buildup is deeper in the line and needs a professional cleaning.</p>
                </div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="book" className="sec final-cta final-cta--alt cm-final">
        <div className="wrap hub-final">
          <div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Ready When You Are</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 16px' }}>Plumbing Problem at Your Business? Let’s Get You Back to Work.</h2><p className="t-body pv-mute">Call now and tell us what’s going on. We’ll work around your hours, and you’ll know the price before we start.</p></div>
          <div className="hub-final-btns" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule a Service" /></div>
        </div>
      </section>
    </>
  );
}
