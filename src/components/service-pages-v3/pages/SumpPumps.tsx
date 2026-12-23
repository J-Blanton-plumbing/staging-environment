/* eslint-disable @next/next/no-img-element */
// T-036: converted from the approved mockup (sump-pumps/index.html). Copy, links and classes are the mockup's.
import type { CSSProperties } from 'react';
import { PhoneLink } from '@/components/PhoneLink';
import ScheduleTrigger from '@/components/schedule/ScheduleTrigger';
import type { ServicePageProps } from '../types';
import { Icon01, Icon02, Icon04, Icon05, Icon07, Icon08, Icon09 } from '../icons';

export const faqs = [
  {
    q: "Will homeowners insurance cover a failed sump pump or ejector pump?",
    a: "It depends on your policy, so your insurance company is the only one who can answer that for sure. Many policies treat water from a failed sump pump or a sewage backup differently than other water damage, so it’s worth asking before you need it."
  },
  {
    q: "Can I flush the toilet when the sump pump is not working?",
    a: "In most homes, yes. A sump pump only handles groundwater around your foundation, not water from your toilets or sinks. The exception is a basement bathroom that drains into an ejector pump: if the ejector pump isn’t working, don’t use those fixtures until it’s fixed."
  },
  {
    q: "Do I need a plumber to install a sump pump?",
    a: "Swapping a pump can look simple, but a pump that’s the wrong size, a missing check valve or a discharge line that dumps water too close to the house can all leave your basement exposed. We install it, test it, and make sure the water ends up away from your foundation."
  },
  {
    q: "What is the difference between an ejector pump and a sump pump?",
    a: "A sump pump moves groundwater out of a pit and away from your foundation. An ejector pump moves wastewater from basement fixtures, like a toilet, sink or shower, up into the main sewer line. They look similar but handle very different water."
  },
  {
    q: "How far from the house should a sump pump discharge?",
    a: "Far enough that the water flows away from the house instead of soaking back into the soil around your foundation. The right distance depends on how your yard slopes and on local rules, so we check where the water ends up whenever we install or replace a pump."
  },
  {
    q: "How often should a sump pump be checked?",
    a: "At least once a year, and before the rainy season starts. A quick test is to pour water into the pit and make sure the pump turns on, empties it and shuts off. Our No Drip Club visits include a check of your sump pump and battery backup."
  }
];

export default function SumpPumps({ phone, rating }: ServicePageProps) {
  return (
    <>
      <section className="hub-hero hub-hero--photo svp-hero"><img className="hero-photo" src="/images/service-pages-v3/svc-sump-pump-2.webp" alt="J. Blanton plumber installing a sump pump in a basement pit" fetchPriority="high" /><div className="hub-hero-in">
          <nav className="crumb" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a></li>
              <li><a href="/services">Services</a></li>
              <li aria-current="page">Sump &amp; Ejector Pump Repair and Installation</li>
            </ol>
          </nav>
          <h1 className="t-h1 hub-h1 pv-in" style={{ '--i': 1, color: '#F9F3EC', margin: '14px 0 16px' } as CSSProperties}>Sump &amp; Ejector Pump Repair and Installation</h1>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 10px', maxWidth: '56ch' } as CSSProperties}>Your sump pump only matters on the worst night of the year: the storm, the snowmelt, the power outage. If it fails then, your basement floods. We repair, replace and install sump and ejector pumps, and check the whole system while we’re there.</p>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 26px', fontWeight: 700 } as CSSProperties}>Upfront pricing, every time.</p>
          <div className="pv-in" style={{ '--i': 3 } as CSSProperties}>
            <div className="hero-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 /><span className="lbl-d">Call Now</span><span className="lbl-m">Call 24/7</span></PhoneLink><ScheduleTrigger as="button" className="btn btn-outline-light t-btn" label="Schedule Service" /><span className="badge24" role="img" aria-label="24 hours, 7 days a week emergency service"><Icon02 /></span></div>
          </div>
          <nav className="hub-pills pv-in" style={{ '--i': 4 } as CSSProperties} aria-label="Services on this page"><a href="#warning-signs">Warning Signs</a><a href="#keeps-running">Pump Keeps Running</a><a href="#battery-backup">Battery Backup</a><a href="#ejector-pump">Ejector Pumps</a></nav>
        </div></section>

      <section className="trust-stripe" aria-label="Why homeowners trust J. Blanton">
        <ul className="wrap trust-stripe-list">
          <li><Icon04 /><span>150+ homeowners rated our sump and ejector pump work 5 stars on Google</span></li>
          <li><Icon04 /><span>Upfront Pricing</span></li>
          <li><Icon04 /><span>In Business Since 1993</span></li>
        </ul>
      </section>

      <section className="sec svp-sec" id="warning-signs" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hub-split">
            <div className="hub-sticky"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Warning Signs</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>How Do You Know If Your Sump Pump Is Going Bad?</h2><p className="t-body pv-mute">It usually tells you before it quits. Watch for these signs:</p></div>
            <div className="svp-body">
              <ul className="svp-list svp-list--grid svp-list--alert">
                <li><span className="chk"><Icon05 /></span><span><strong>It won’t turn on</strong> when water rises in the pit.</span></li>
                <li><span className="chk"><Icon05 /></span><span><strong>It runs constantly</strong>, or kicks on every few minutes even when it hasn’t rained.</span></li>
                <li><span className="chk"><Icon05 /></span><span><strong>Water stays in the pit</strong> after the pump shuts off.</span></li>
                <li><span className="chk"><Icon05 /></span><span><strong>Loud grinding, rattling or humming</strong> while it runs.</span></li>
                <li><span className="chk"><Icon05 /></span><span><strong>A bad smell</strong> coming from the pit.</span></li>
                <li><span className="chk"><Icon05 /></span><span><strong>Rust, corrosion or visible damage</strong> on the pump or the discharge line.</span></li>
                <li><span className="chk"><Icon05 /></span><span><strong>It’s been in there for years</strong> and you can’t remember the last time anyone checked it.</span></li>
              </ul>
              <div className="svp-qa">
                <h3 className="t-h4 svp-qa-h">Should water be sitting in my sump pit?</h3>
                <p className="t-body-sm">A little, yes. The pump only turns on once the water lifts the float. But if the water keeps rising past that point, or the pit stays full after the pump shuts off, the pump isn’t keeping up.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="keeps-running" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="hub-split svp-photo-split">
            <div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Sump Pump Repair</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Why Does My Sump Pump Keep Running?</h2><p className="t-body pv-mute">During heavy rain or snowmelt, a sump pump that runs every few minutes is just doing its job. When it keeps running after the weather clears, or the pit fills back up when it should be dry, something else is usually going on:</p><div className="svp-body">
                <ul className="svp-list svp-list--alert">
                  <li><span className="chk"><Icon05 /></span><span><strong>A stuck or tangled float switch.</strong> The float tells the pump when to turn on and off. If it gets caught on the side of the pit or on its own cord, it keeps telling the pump to run.</span></li>
                  <li><span className="chk"><Icon05 /></span><span><strong>A failed check valve.</strong> The check valve stops pumped water from draining back into the pit. When it fails, the pump moves the same water again and again.</span></li>
                  <li><span className="chk"><Icon05 /></span><span><strong>The pump is too small</strong> for the amount of water coming in.</span></li>
                  <li><span className="chk"><Icon05 /></span><span><strong>A high water table</strong> keeps the pit filling between storms.</span></li>
                </ul>
                <p className="t-body pv-mute">A pump that runs nonstop wears out much faster, and it can burn out the motor. We find out why it’s running and fix the cause, not just the pump.</p>
                <div className="svp-qa">
                  <h3 className="t-h4 svp-qa-h">Is it worth repairing a sump pump?</h3>
                  <p className="t-body-sm">Often, yes. A float switch or a check valve is a much smaller job than a new pump. If the motor has burned out or the pump is near the end of its life, replacing it is usually the better deal.</p>
                </div>
              </div></div>
            <div className="svp-body svp-photo-col"><img className="svp-img" src="/images/service-pages-v3/sump-pump-044.webp" alt="Sump pump and float switch inside a basement sump pit" loading="lazy" /></div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="reviews" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hub-rev-head">
            <div style={{ maxWidth: '780px' }}><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Real Reviews</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Sump &amp; Ejector Pump Reviews</h2><p className="t-body pv-mute">The plumbing industry has a problem: over 600,000 one-star reviews on Google, nationwide. No-shows, inflated quotes, and unlicensed work happen often enough to be the norm. We set out to be the exception. Here’s what our customers say happens when we show up instead.</p></div>
            <aside className="hub-proof" aria-label="Review ratings and accreditation">{rating ? (<div className="hub-proof-row"><Icon07 /><div><div className="hub-proof-score"><strong>{rating.value}</strong><span className="pv-stars" role="img" aria-label="Google star rating">★★★★★</span></div><span className="hub-proof-sub">Google rating</span></div></div>) : null}<a className="hub-proof-row hub-proof-bbb" href="https://www.bbb.org/us/il/morton-grove/profile/plumber/j-blanton-plumbing-0654-88664305/#sealclick" target="_blank" rel="noreferrer"><img src="/images/service-pages-v3/bbb-seal.webp" alt="BBB Accredited Business seal" width="92" height="36" /><span className="hub-proof-sub">Accredited business. View our BBB profile</span></a></aside>
          </div>
          <div className="hub-reviews">
            <div className="hp-rev-main">
              <figure className="hub-quote pv-reveal" style={{ '--i': 0 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <blockquote>“I needed two new sumps installed. J Blanton was very professional with all interactions. Quick to schedule, efficient to provide an estimate, honest discussion comparing to another quote, fair pricing and same day came back to complete the work. Their no drip service add on pays for itself and gives me peace of mind for preventing other issues. Ronnie and Welhem were great.”</blockquote>
                <figcaption>
                  <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Gina Minick</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
                </figcaption>
              </figure>
              <div className="hp-rev-ctas"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule" /></div>
            </div>
            <div className="hub-side">
              <div className="hub-rev pv-reveal" style={{ '--i': 1 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“When we needed our sump pump to be replaced, J Blanton was immediately able to send out technicians to help get the job done! The staff is so friendly and had great communication. My technician Ty Williams was amazing! He was able to explain everything and was a huge help. We will definitely be using J Blanton for all of our plumbing needs moving forward .”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Brooke Yonover</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
              <div className="hub-rev pv-reveal" style={{ '--i': 2 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“Andrew Anderson installed a new battery on my backup sumppump in a few minutes and answered all my questions. Very professional and informative! Great service.”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Brian Kook</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
              <div className="hub-rev pv-reveal" style={{ '--i': 0 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“Robert D. did a great job of installing my new sump pump and ejector pit motor which had failed. He cleaned up the areas well. He was also very quick and efficient in his work. He also explained what I need to monitor on the battery back up.”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Erik Mahlke</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="replacement" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="hub-split svp-photo-split">
            <div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Sump Pump Replacement</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>How Long Does a Sump Pump Last?</h2><p className="t-body pv-mute">Most sump pumps last around 7 to 10 years, and less when they run constantly. If yours is getting close to that age, replacing it on your schedule is a lot easier than replacing it during a storm.</p><div className="svp-body">
                <p className="t-body pv-mute">It’s usually time for a new pump, not a repair, when:</p>
                <ul className="svp-list svp-list--alert">
                  <li><span className="chk"><Icon05 /></span><span><strong>The motor has burned out</strong>, or the pump won’t turn on even with a working float switch.</span></li>
                  <li><span className="chk"><Icon05 /></span><span><strong>It can’t keep up</strong> during heavy rain.</span></li>
                  <li><span className="chk"><Icon05 /></span><span><strong>It runs loud or shakes</strong> more than it used to.</span></li>
                  <li><span className="chk"><Icon05 /></span><span><strong>The pump body is rusted or corroded.</strong></span></li>
                  <li><span className="chk"><Icon05 /></span><span><strong>It keeps needing repairs</strong> every season.</span></li>
                </ul>
                <p className="t-body pv-mute">We’ll tell you honestly whether yours needs a repair or a replacement, and help you pick the right size and type of pump for your basement.</p>
              </div></div>
            <div className="svp-body svp-photo-col"><img className="svp-img" src="/images/service-pages-v3/sump-pump-045.webp" alt="Sump pump discharge line with a new check valve above the pit" loading="lazy" /></div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="cost" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hub-split">
            <div className="hub-sticky"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Sump Pump Cost</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>How Much Does a Plumber Charge to Install a Sump Pump?</h2><p className="t-body pv-mute">It depends on what your basement needs. The biggest factors are:</p></div>
            <div className="svp-body">
              <ul className="svp-list">
                <li><span className="chk"><Icon04 /></span><span><strong>Replacing a pump or adding a new pit.</strong> Swapping a pump in an existing pit is a smaller job than digging a new one.</span></li>
                <li><span className="chk"><Icon04 /></span><span><strong>The size and type of pump</strong> for the amount of water your basement takes on.</span></li>
                <li><span className="chk"><Icon04 /></span><span><strong>A battery backup or a second pump</strong>, if you want one.</span></li>
                <li><span className="chk"><Icon04 /></span><span><strong>Where the water goes.</strong> The discharge line has to carry the water far enough from your foundation, and sometimes it needs to be rerouted.</span></li>
              </ul>
              <p className="t-body pv-mute">We look at your setup, walk you through your options, and give you a flat price before any work starts.</p>
              <div className="svp-qa">
                <h3 className="t-h4 svp-qa-h">What is an illegal sump pump?</h3>
                <p className="t-body-sm">Usually, one that drains into the sanitary sewer instead of outside. Many towns don’t allow it, because groundwater from sump pumps can overload the sewer system during heavy storms. The rules depend on where you live, so we check where your pump discharges and make sure the water ends up where it should.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="fin2">
        <div className="fin2-in">
          <p className="fin2-stat"><small>As low as</small><span className="fin2-num">0%</span></p>
          <div className="fin2-copy"><span className="t-eyebrow fin2-eyebrow">Financing</span><h2 className="t-h2 fin2-h"><span className="fin2-h-d">Fix It With Financing As Low As 0%</span><span className="fin2-h-m">Fix It With Financing As Low As 0%</span></h2><p className="fin2-body">We’ve partnered with trusted lenders, so you can get the service you need now and pay on your terms.</p><div className="fin2-row"><PhoneLink href={phone.href} display={phone.display} className="btn btn-onred t-btn hub-fin-cta">Ask about financing options</PhoneLink><p className="fin2-fine">Subject to credit approval. Rates and terms vary.</p></div></div>
        </div>
      </section>

      <section className="sec svp-sec" id="battery-backup" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="svp-split"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Battery Backup And Dual Pumps</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Is a Battery Backup for a Sump Pump Worth It?</h2><p className="t-body pv-mute">If your basement has ever taken on water, or you keep anything down there you can’t afford to lose, yes. The storms that flood basements are often the same storms that knock out the power, and a sump pump without power can’t do anything. A battery backup keeps a second pump running when the main pump loses power or fails.</p> <p className="t-body pv-mute">We can add a battery backup to your existing system, replace a backup battery that’s run down, or install a dual pump system with a backup built in.</p> <div className="svp-qa">
                <h3 className="t-h4 svp-qa-h">Are dual sump pumps worth it?</h3>
                <p className="t-body-sm">If your basement takes on a lot of water, or your pump runs often during storms, yes. A second pump in the same pit shares the load and takes over if the first one fails.</p>
              </div><div className="svp-body"></div></div><img className="svp-img svp-split-img" src="/images/service-pages-v3/sump-pump-039.webp" alt="Battery backup unit installed next to a basement sump pit" loading="lazy" /></div>
        </div>
      </section>

      <section className="sec svp-sec" id="ejector-pump" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hub-split svp-photo-split">
            <div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Basement Bathrooms And Laundry</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Is an Ejector Pump?</h2><p className="t-body pv-mute">An ejector pump moves wastewater from a basement bathroom, laundry room or wet bar up into the main sewer line. Anything that sits below the sewer line needs one, and when it fails, those fixtures back up instead of draining.</p><div className="svp-body">
                <h3 className="t-h4 svp-label">Signs your ejector pump is failing</h3>
                <ul className="svp-list svp-list--alert">
                  <li><span className="chk"><Icon05 /></span><span>The basement toilet, shower or sink drains slowly or backs up.</span></li>
                  <li><span className="chk"><Icon05 /></span><span>The pump runs constantly, or you hear it struggling.</span></li>
                  <li><span className="chk"><Icon05 /></span><span>A sewage smell near the pit.</span></li>
                  <li><span className="chk"><Icon05 /></span><span>The alarm goes off, if your system has one.</span></li>
                </ul>
                <p className="t-body pv-mute">We repair and replace ejector pumps and their check valves, and we’ll tell you what likely caused the failure so it doesn’t happen again. The most common culprit is anything besides toilet paper going down the toilet, like wipes.</p>
              </div></div>
            <div className="svp-body svp-photo-col"><img className="svp-img" src="/images/service-pages-v3/sump-pump-060.webp" alt="Basement toilet next to an ejector pump pit" loading="lazy" /></div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="what-happens-when-you-call" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="hp-why"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Why J. Blanton</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Happens When You Call</h2><p className="t-body pv-mute" style={{ margin: '0 0 32px' }}>The most common complaint about plumbing companies is simple: you called a plumber and got a salesman. Here’s how we work instead.</p><div className="hp-why-list">
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>We Check the Whole System</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>Pump, float switch, check valve, discharge line and battery backup, not just the part that failed. Then we tell you honestly whether to repair or replace.</p>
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
          <div className="svp-area-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Service Area</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Sump Pump Service Across Illinois and Ohio</h2><p className="t-body pv-mute">We have offices from Northbrook to Naperville, from Evanston to Elgin, and in Columbus. No matter where in Chicagoland or Central Ohio you are, we can get a plumber to your basement.</p></div>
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
            <div className="ndc-text"><p className="t-eyebrow ndc-eyebrow"><span className="ndc-eb-d">Annual Protection Plan</span><span className="ndc-eb-m">No Drip Club</span></p><h2 className="t-h2 ndc-h2">Join the No Drip Club</h2><p className="ndc-body">A sump pump that fails usually gave warning signs first. Your yearly maintenance visits catch a weak battery backup or a sticking float switch before the next storm does.</p><ul className="ndc-list">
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
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Will homeowners insurance cover a failed sump pump or ejector pump?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It depends on your policy, so your insurance company is the only one who can answer that for sure. Many policies treat water from a failed sump pump or a sewage backup differently than other water damage, so it’s worth asking before you need it.</p>
                  <p className="faq-full">It depends on your policy, so your insurance company is the only one who can answer that for sure. Many policies treat water from a failed sump pump or a sewage backup differently than other water damage, so it’s worth asking before you need it.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Can I flush the toilet when the sump pump is not working?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">In most homes, yes. A sump pump only handles groundwater around your foundation, not water from your toilets or sinks. The exception is a basement bathroom that drains into an ejector pump: if the ejector pump isn’t working, don’t use those fixtures until it’s fixed.</p>
                  <p className="faq-full">In most homes, yes. A sump pump only handles groundwater around your foundation, not water from your toilets or sinks. The exception is a basement bathroom that drains into an ejector pump: if the ejector pump isn’t working, don’t use those fixtures until it’s fixed.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Do I need a plumber to install a sump pump?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Swapping a pump can look simple, but a pump that’s the wrong size, a missing check valve or a discharge line that dumps water too close to the house can all leave your basement exposed. We install it, test it, and make sure the water ends up away from your foundation.</p>
                  <p className="faq-full">Swapping a pump can look simple, but a pump that’s the wrong size, a missing check valve or a discharge line that dumps water too close to the house can all leave your basement exposed. We install it, test it, and make sure the water ends up away from your foundation.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">What is the difference between an ejector pump and a sump pump?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">A sump pump moves groundwater out of a pit and away from your foundation. An ejector pump moves wastewater from basement fixtures, like a toilet, sink or shower, up into the main sewer line. They look similar but handle very different water.</p>
                  <p className="faq-full">A sump pump moves groundwater out of a pit and away from your foundation. An ejector pump moves wastewater from basement fixtures, like a toilet, sink or shower, up into the main sewer line. They look similar but handle very different water.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How far from the house should a sump pump discharge?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Far enough that the water flows away from the house instead of soaking back into the soil around your foundation. The right distance depends on how your yard slopes and on local rules, so we check where the water ends up whenever we install or replace a pump.</p>
                  <p className="faq-full">Far enough that the water flows away from the house instead of soaking back into the soil around your foundation. The right distance depends on how your yard slopes and on local rules, so we check where the water ends up whenever we install or replace a pump.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How often should a sump pump be checked?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">At least once a year, and before the rainy season starts. A quick test is to pour water into the pit and make sure the pump turns on, empties it and shuts off. Our No Drip Club visits include a check of your sump pump and battery backup.</p>
                  <p className="faq-full">At least once a year, and before the rainy season starts. A quick test is to pour water into the pit and make sure the pump turns on, empties it and shuts off. Our No Drip Club visits include a check of your sump pump and battery backup.</p>
                </div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="book" className="sec final-cta final-cta--alt">
        <div className="wrap hub-final">
          <div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Ready When You Are</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 16px' }}>Sump Pump Failed? Let’s Protect Your Basement.</h2><p className="t-body pv-mute">Call now. We’ll check the whole system, not just the pump, and give you a flat price before we start.</p></div>
          <div className="hub-final-btns" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule a Service" /></div>
        </div>
      </section>
    </>
  );
}
