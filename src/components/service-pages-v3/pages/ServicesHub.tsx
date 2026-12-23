/* eslint-disable @next/next/no-img-element */
// T-036: converted from the approved mockup (services-hub/_mockups/iter1.html). Copy, links and classes are the mockup's.
import type { CSSProperties } from 'react';
import { PhoneLink } from '@/components/PhoneLink';
import ScheduleTrigger from '@/components/schedule/ScheduleTrigger';
import type { ServicePageProps } from '../types';
import { Icon01, Icon02, Icon03, Icon04, Icon05, Icon06, Icon07, Icon08, Icon09 } from '../icons';

export const faqs = [];

export default function ServicesHub({ phone, rating }: ServicePageProps) {
  return (
    <>
      <section className="hub-hero hub-hero--photo svp-hero">
        <picture><source media="(max-width:900px)" srcSet="/images/service-pages-v3/hero-truck-m.webp" /><img className="hero-photo" src="/images/service-pages-v3/hero-truck-2000.webp" srcSet="/images/service-pages-v3/hero-truck-1100.webp 1100w, /images/service-pages-v3/hero-truck-2000.webp 2000w" sizes="(max-width:900px) 100vw, 62vw" width="2000" height="1189" alt="J. Blanton Plumbing van parked on a residential street" fetchPriority="high" /></picture>
        <div className="hub-hero-in">
          <nav className="crumb" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a></li>
              <li aria-current="page">Services</li>
            </ol>
          </nav>
          <h1 className="t-h1 hub-h1 pv-in" style={{ '--i': 1, color: '#F9F3EC', margin: '14px 0 16px' } as CSSProperties}>Our Plumbing Services</h1>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 10px', maxWidth: '56ch' } as CSSProperties}>Tell us what you’re seeing, or go straight to the service you need. We work on homes and businesses across Illinois and Ohio.</p>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 26px', fontWeight: 700 } as CSSProperties}>Upfront pricing, every time.</p>
          <div className="pv-in" style={{ '--i': 3 } as CSSProperties}>
            <div className="hero-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 /><span className="lbl-d">Call Now</span><span className="lbl-m">Call 24/7</span></PhoneLink><ScheduleTrigger as="button" className="btn btn-outline-light t-btn" label="Schedule Service" /><span className="badge24" role="img" aria-label="24 hours, 7 days a week emergency service"><Icon02 /></span></div>
          </div>
        </div>
      </section>

      <section className="trust-stripe" aria-label="Why customers trust J. Blanton">
        <ul className="wrap trust-stripe-list">
          {rating ? (<li className="ts-g"><Icon03 /><span><b>{rating.value}</b> stars · <b>{rating.count}</b> Google reviews</span></li>) : null}
          <li><Icon04 /><span>Upfront Pricing</span></li>
          <li><Icon04 /><span>In Business Since 1993</span></li>
        </ul>
      </section>

      <div data-hub="hide" className="v-hide">
        <section className="sec svp-sec" id="find-your-service" style={{ background: '#F1E8DC' }}>
          <div className="wrap">
            <div className="v-dir v-lt"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Find Your Service</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 10px' }}>What’s Going On at Home?</h2><p className="t-body pv-mute">Pick what you’re seeing and we’ll point you to the right service.</p><div className="hub-chips" role="group" aria-label="What's Going On at Home?" style={{ marginTop: '20px' }}><button type="button" className="hub-chip" aria-pressed="false" data-match="overhead-sewer-systems sump-pumps catch-basin sewer" data-label="Water in my basement">Water in my basement</button><button type="button" className="hub-chip" aria-pressed="false" data-match="drain-cleaning sewer-rodding hydro-jetting" data-label="A slow or clogged drain">A slow or clogged drain</button><button type="button" className="hub-chip" aria-pressed="false" data-match="sewer-rodding sewer overhead-sewer-systems" data-label="Sewage backing up">Sewage backing up</button><button type="button" className="hub-chip" aria-pressed="false" data-match="leak-repairs" data-label="A leak">A leak</button><button type="button" className="hub-chip" aria-pressed="false" data-match="plumbing" data-label="A toilet, faucet or fixture problem">A toilet, faucet or fixture problem</button><button type="button" className="hub-chip" aria-pressed="false" data-match="water-heater" data-label="No hot water">No hot water</button><button type="button" className="hub-chip" aria-pressed="false" data-match="water-filtration-systems" data-label="Water looks or tastes off">Water looks or tastes off</button><button type="button" className="hub-chip" aria-pressed="false" data-match="gas-line-repair" data-label="I smell gas" data-gas="">I smell gas</button><button type="button" className="hub-chip" aria-pressed="false" data-match="gas-fireplace" data-label="My gas fireplace won’t light">My gas fireplace won’t light</button></div><div className="hub-jumps"><a className="hub-chip hub-chip--go" href="#commercial">It’s for my business<span aria-hidden="true">↓</span></a><a className="hub-chip hub-chip--red" href="#emergency">Water is pouring in right now<span aria-hidden="true">↓</span></a></div><div id="all-services" style={{ scrollMarginTop: '96px' }}>
                <div className="v-dh">
                  <h2 className="hub-h2 t-h2" style={{ margin: '0px 0 0px' }}>All Our Plumbing Services</h2>
                </div>
                <div className="hub-res" data-result="">
                  <div className="hub-status"><p className="t-body" role="status" aria-live="polite" data-status="">Showing all services.</p><button type="button" className="hub-reset" data-reset="" hidden>Show all services</button></div>
                  <div className="svp-warn hub-gas" data-gas-note=""><span className="svp-ico" style={{ color: 'var(--c-carmine)' }}><Icon05 /></span><p>Smell gas right now? Get everyone out first and call your gas company or 911 from outside.</p></div>
                </div>
                <div className="v-res" data-res="">
                  <div className="hub-grp" id="plumbing-leaks" data-group="">
                    <h3 className="t-h4 hub-gh">Plumbing Repairs &amp; Leaks</h3>
                    <ul>
                      <li data-slug="plumbing"><a className="sc-row hub-row--t" href="/services/plumbing"><span className="hub-foto" data-foto="/images/service-pages-v3/card-plumbing.webp"></span><span className="sc-rt"><span className="sc-rh">Residential Plumbing</span><span className="sc-rd">Toilets, showers, faucets, sinks, disposals and washer hookups.<span className="hub-more"> We fix what’s wrong and tell you honestly when replacing makes more sense.</span></span></span><span className="sc-arr" aria-hidden="true">→</span></a></li>
                      <li data-slug="leak-repairs"><a className="sc-row hub-row--t" href="/leak-repairs"><span className="hub-foto" data-foto="/images/service-pages-v3/card-leak-repairs.webp"></span><span className="sc-rt"><span className="sc-rh">Leak Detection &amp; Repair</span><span className="sc-rd">Stains on a wall or ceiling, a water bill that keeps climbing, or a leak you can’t find.<span className="hub-more"> Most leaks start where you can’t see them. We find where the water is actually coming from and fix it.</span></span></span><span className="sc-arr" aria-hidden="true">→</span></a></li>
                    </ul>
                  </div>
                  <div className="hub-grp" id="drains-sewer" data-group="">
                    <h3 className="t-h4 hub-gh">Drains &amp; Sewer</h3>
                    <ul>
                      <li data-slug="drain-cleaning"><a className="sc-row hub-row--t" href="/drain-cleaning"><span className="hub-foto" data-foto="/images/service-pages-v3/card-drain-cleaning.webp"></span><span className="sc-rt"><span className="sc-rh">Drain Cleaning</span><span className="sc-rd">One slow or clogged sink, tub, shower or toilet.<span className="hub-more"> We clear it, tell you what caused it, and let you know if it’s a sign of something further down the line.</span></span></span><span className="sc-arr" aria-hidden="true">→</span></a></li>
                      <li data-slug="sewer-rodding"><a className="sc-row hub-row--t" href="/sewer-rodding"><span className="hub-foto" data-foto="/images/service-pages-v3/card-sewer-rodding.webp"></span><span className="sc-rt"><span className="sc-rh">Sewer Rodding</span><span className="sc-rd">Several drains backing up at once, or a clogged main sewer line.<span className="hub-more"> We show you what’s causing it on camera, then rod your line clear.</span></span></span><span className="sc-arr" aria-hidden="true">→</span></a></li>
                      <li data-slug="hydro-jetting"><a className="sc-row hub-row--t" href="/hydro-jetting"><span className="hub-foto" data-foto="/images/service-pages-v3/card-hydro-jetting.webp"></span><span className="sc-rt"><span className="sc-rh">Hydro Jetting</span><span className="sc-rd">Buildup or roots, or a clog that keeps coming back after rodding.<span className="hub-more"> High-pressure water scours the pipe wall clean when a drain snake isn’t enough.</span></span></span><span className="sc-arr" aria-hidden="true">→</span></a></li>
                      <li data-slug="sewer"><a className="sc-row hub-row--t" href="/services/sewer"><span className="hub-foto" data-foto="/images/service-pages-v3/card-sewer.webp"></span><span className="sc-rt"><span className="sc-rh">Sewer Repair</span><span className="sc-rd">A cracked, broken or collapsed sewer line. We start with a camera.<span className="hub-more"> You see what we find before you decide on anything.</span></span></span><span className="sc-arr" aria-hidden="true">→</span></a></li>
                    </ul>
                  </div>
                  <div className="hub-grp" id="basement-flooding" data-group="">
                    <h3 className="t-h4 hub-gh">Basement &amp; Flood Protection</h3>
                    <ul>
                      <li data-slug="overhead-sewer-systems"><a className="sc-row hub-row--t" href="/overhead-sewer-systems"><span className="hub-foto" data-foto="/images/service-pages-v3/card-overhead-sewer-systems.webp"></span><span className="sc-rt"><span className="sc-rh">Overhead Sewer &amp; Flood Control</span><span className="sc-rd">Water coming up the floor drain when it rains hard.<span className="hub-more"> We find where the water is coming from before we recommend anything.</span></span></span><span className="sc-arr" aria-hidden="true">→</span></a></li>
                      <li data-slug="sump-pumps"><a className="sc-row hub-row--t" href="/sump-pumps"><span className="hub-foto" data-foto="/images/service-pages-v3/card-sump-pumps.webp"></span><span className="sc-rt"><span className="sc-rh">Sump &amp; Ejector Pumps</span><span className="sc-rd">A pump that runs constantly, won’t turn on or needs a battery backup.<span className="hub-more"> We repair, replace and install them, and check the whole system while we’re there.</span></span></span><span className="sc-arr" aria-hidden="true">→</span></a></li>
                      <li data-slug="catch-basin"><a className="sc-row hub-row--t" href="/catch-basin"><span className="hub-foto" data-foto="/images/service-pages-v3/card-catch-basin.webp"></span><span className="sc-rt"><span className="sc-rh">Catch Basin Cleaning &amp; Repair</span><span className="sc-rd">Standing water around the grate or pooling in the yard after it rains.<span className="hub-more"> We clean out the basin, clear the line it drains into and check its condition.</span></span></span><span className="sc-arr" aria-hidden="true">→</span></a></li>
                    </ul>
                  </div>
                  <div className="hub-grp" id="water-heaters" data-group="">
                    <h3 className="t-h4 hub-gh">Water Heaters &amp; Water Quality</h3>
                    <ul>
                      <li data-slug="water-heater"><a className="sc-row hub-row--t" href="/services/water-heater"><span className="hub-foto" data-foto="/images/service-pages-v3/card-water-heater.webp"></span><span className="sc-rt"><span className="sc-rh">Water Heaters</span><span className="sc-rd">No hot water, popping noises or a leak around the base. Tank and tankless.<span className="hub-more"> Often it’s one worn-out part, not the whole unit. We find what’s wrong and explain your options.</span></span></span><span className="sc-arr" aria-hidden="true">→</span></a></li>
                      <li data-slug="water-filtration-systems"><a className="sc-row hub-row--t" href="/water-filtration-systems"><span className="hub-foto" data-foto="/images/service-pages-v3/card-water-filtration-systems.webp"></span><span className="sc-rt"><span className="sc-rh">Water Filtration &amp; Softeners</span><span className="sc-rd">Scale on the faucets, a chlorine taste or cloudy water. We test it first.<span className="hub-more"> The right fix depends on what’s in your water, so we recommend the system that solves your problem.</span></span></span><span className="sc-arr" aria-hidden="true">→</span></a></li>
                    </ul>
                  </div>
                  <div className="hub-grp" id="gas" data-group="">
                    <h3 className="t-h4 hub-gh">Gas</h3>
                    <ul>
                      <li data-slug="gas-line-repair"><a className="sc-row hub-row--t" href="/gas-line-repair"><span className="hub-foto" data-foto="/images/service-pages-v3/card-gas-line-repair.webp"></span><span className="sc-rt"><span className="sc-rh">Gas Leak &amp; Gas Line Repair</span><span className="sc-rd">A rotten-egg smell or a hiss near a gas line, or a new line for an appliance.<span className="hub-more"> We find the leak, repair the piping and pressure-test the line so your gas can be turned back on.</span></span></span><span className="sc-arr" aria-hidden="true">→</span></a></li>
                      <li data-slug="gas-fireplace"><a className="sc-row hub-row--t" href="/gas-line-repair#gas-fireplace"><span className="hub-foto" data-foto="/images/service-pages-v3/card-gas-fireplace.webp"></span><span className="sc-rt"><span className="sc-rh">Gas Fireplace Repair</span><span className="sc-rd">A fireplace that won’t turn on, a pilot that won’t stay lit, or yearly service.<span className="hub-more"> We find what failed, repair it, and check for leaks with the fireplace running before we leave.</span></span></span><span className="sc-arr" aria-hidden="true">→</span></a></li>
                    </ul>
                  </div>
                </div>
              </div></div>
          </div>
        </section>
      </div>

      <section className="v-red" id="emergency">
        <div className="wrap"><div><span className="t-eyebrow" style={{ color: '#F9F3EC' }}>Any Time, Day Or Night</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 10px' }}>24/7 Emergency Plumbing</h2><p className="t-body">A burst pipe or sewage backing up into your home can’t wait until morning. Call us any time, day or night.</p><p className="t-body-sm pv-mute svp-note"><a href="/emergency-plumbing">Is it an emergency? What to do while you wait</a></p></div><PhoneLink href={phone.href} display={phone.display} className="btn btn-onred t-btn"><Icon01 />Call Now</PhoneLink></div>
      </section>

      <section className="sec svp-sec v-bleed" id="commercial" style={{ background: '#F1E8DC' }}>
        <div className="wrap"><img className="" src="/images/service-pages-v3/owp-edgar-commercial-plumbing.webp" alt="J. Blanton plumber checking a pump and blue water lines in a building's mechanical room" loading="lazy" /><div className="v-bt"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>For Your Business</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Commercial Plumbing</h2><p className="t-body pv-mute">When the plumbing stops, so does your business. We work with restaurants, offices, stores and multi-unit buildings, and we plan the work around your hours.</p><ul className="v-links">
              <li><a href="/services/commercial"><span><span className="sc-rh">Commercial Plumbing</span><span className="sc-rd">Drain cleaning and jetting, sewer repair, restaurant plumbing and grease traps.</span></span><span className="sc-arr" aria-hidden="true">→</span></a></li>
              <li><a href="/commercial-water-heater"><span><span className="sc-rh">Commercial Water Heaters</span><span className="sc-rd">Repair and installation for the equipment your business runs on.</span></span><span className="sc-arr" aria-hidden="true">→</span></a></li>
            </ul></div></div>
      </section>

      <section className="sec svp-sec" id="sister-companies" style={{ background: '#F9F3EC' }}>
        <div className="wrap"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Also From J. Blanton</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Need More Than a Plumber?</h2><p className="t-body pv-mute">We can help with what comes after the plumbing, too.</p><div className="hub-sisters">
            <article className="hub-sis"><div className="hub-sis-logo hub-sis-logo--restoration"><img src="/images/service-pages-v3/jblanton-restoration-logo-white.webp" width="640" height="353" alt="" loading="lazy" /></div><h3 className="t-h4">J. Blanton Water Restoration</h3><p className="t-body-sm">Once the leak or backup is fixed, wet floors, walls and insulation still need to dry out. They handle water damage cleanup, structural drying and flooded basement cleanup.</p><a className="btn btn-outline-light t-btn" href="https://jblantonrestoration.com/" target="_blank" rel="noopener">Visit J. Blanton Restoration <Icon06 /></a></article>
            <article className="hub-sis"><div className="hub-sis-logo hub-sis-logo--bathrooms"><img src="/images/service-pages-v3/jblanton-bathrooms-logo-white.webp" width="351" height="183" alt="" loading="lazy" /></div><h3 className="t-h4">J. Blanton Bathrooms</h3><p className="t-body-sm">Planning a full bathroom remodel? They handle the whole project, start to finish.</p><a className="btn btn-outline-light t-btn" href="https://jblantonbathrooms.com/" target="_blank" rel="noopener">Visit J. Blanton Bathrooms <Icon06 /></a></article>
          </div></div>
      </section>

      <section className="sec svp-sec" id="reviews" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="hub-rev-head">
            <div style={{ maxWidth: '780px' }}>
              <h2 className="hub-h2 t-h2" style={{ margin: '0 0 18px' }}>Real Jobs, Real Reviews</h2>
            </div>
            <aside className="hub-proof" aria-label="Review ratings and accreditation">{rating ? (<div className="hub-proof-row"><Icon07 /><div><div className="hub-proof-score"><strong>{rating.value}</strong><span className="pv-stars" role="img" aria-label="Google star rating">★★★★★</span></div><span className="hub-proof-sub">Google rating</span></div></div>) : null}<a className="hub-proof-row hub-proof-bbb" href="https://www.bbb.org/us/il/morton-grove/profile/plumber/j-blanton-plumbing-0654-88664305/#sealclick" target="_blank" rel="noreferrer"><img src="/images/service-pages-v3/bbb-seal.webp" alt="BBB Accredited Business seal" width="92" height="36" /><span className="hub-proof-sub">Accredited business. View our BBB profile</span></a></aside>
          </div>
          <div className="hub-reviews">
            <div className="hp-rev-main">
              <figure className="hub-quote pv-reveal" style={{ '--i': 0 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <blockquote>“Hubert Kuziora &amp; Lawrence Wagner were fantastic! We have a small commercial office with unfortunate plumbing issues and these guys didn’t hesitate to save the day for us on very short notice. Very kind, communicative and patient. 10/10 would recommend. We sure wouldn’t use anyone else. Thank you J Blanton!”</blockquote>
                <figcaption>
                  <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Candace Tate</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
                </figcaption>
              </figure>
              <div className="hp-rev-ctas"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule Service" /></div>
            </div>
            <div className="hub-side">
              <div className="hub-rev pv-reveal" style={{ '--i': 1 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“John Hogan fixed a clogged kitchen sink for us. He was timely, professional, and fixed our issue. Highly recommend him to others”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Chris Moncer</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
              <div className="hub-rev pv-reveal" style={{ '--i': 2 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“Michael seems very knowledgeable of his work. He quickly understood the problem and fixed a leaky toilet base. Highly recommend his services for toilet bowl installation and or repair.”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Sabir A. Khan, MD</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="service-area" className="sec svp-sec" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="svp-area-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Where We Work</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Plumbers Across Illinois and Ohio</h2><p className="t-body pv-mute">Wherever you are in Chicagoland or Central Ohio, we can get a plumber to your door.</p></div>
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

      <section className="ndc ndc--band ndc--lockup" id="no-drip-club">
        <div className="wrap">
          <div className="ndc-grid">
            <div className="ndc-text"><p className="t-eyebrow ndc-eyebrow"><span className="ndc-eb-d">Annual Protection Plan</span><span className="ndc-eb-m">No Drip Club</span></p><h2 className="t-h2 ndc-h2">Join the No Drip Club</h2><p className="ndc-body">For homeowners: your yearly maintenance visits give a plumber the chance to spot a small problem before it turns into a big one.</p><ul className="ndc-list">
                <li><span className="ndc-check"><Icon09 /></span><span>Two Free Professional Maintenance Visits per Year</span></li>
                <li><span className="ndc-check"><Icon09 /></span><span>10% Discount on All General Plumbing &amp; Sewer Services</span></li>
                <li><span className="ndc-check"><Icon09 /></span><span>5-Year Parts and Labor Warranty on Approved Projects</span></li>
                <li><span className="ndc-check"><Icon09 /></span><span>VIP Priority Scheduling Status (Skip the Queue)</span></li>
              </ul><a className="btn btn-primary t-btn ndc-btn" href="/no-drip-club">Learn More About the No Drip Club</a></div>
            <div className="ndc-lockup"><p className="ndc-mark"><span>No</span> <span>Drip</span> <span>Club</span></p><img className="ndc-lockup-jay" src="/images/service-pages-v3/j-ndc.webp" alt="" width="1180" height="1604" loading="lazy" /></div>
          </div>
        </div>
      </section>

      <section id="book" className="sec final-cta">
        <div className="wrap hub-final">
          <div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Ready When You Are</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 16px' }}>Not Sure Which Service You Need?</h2><p className="t-body pv-mute">Call us and tell us what you’re seeing.</p></div>
          <div className="hub-final-btns" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule Service" /></div>
        </div>
      </section>
    </>
  );
}
