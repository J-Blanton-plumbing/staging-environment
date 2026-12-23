/* eslint-disable @next/next/no-img-element */
// T-036: converted from the approved mockup (gas-line-repair/_mockups/iter1.html). Copy, links and classes are the mockup's.
import type { CSSProperties } from 'react';
import { PhoneLink } from '@/components/PhoneLink';
import ScheduleTrigger from '@/components/schedule/ScheduleTrigger';
import type { ServicePageProps } from '../types';
import { Icon01, Icon04, Icon05, Icon07, Icon08, Icon09 } from '../icons';

export const faqs = [
  {
    q: "What does a gas leak smell like?",
    a: "Most people describe it as rotten eggs or sulfur. Natural gas has no smell of its own, so gas companies add one to make a leak easy to notice. The smell can be faint or come and go, and it still deserves to be taken seriously: get out of the house before you make any calls."
  },
  {
    q: "Can carbon monoxide detectors detect a natural gas leak?",
    a: "It’s a fair question, since most homes have one. A carbon monoxide detector senses carbon monoxide, not natural gas, so it won’t warn you about a gas leak. Some alarms are built to detect both: check the label on yours to see what it covers. Your nose is still the first warning, which is why gas has that rotten-egg smell added."
  },
  {
    q: "How much does it cost to repair a gas line?",
    a: "Most people want a number before they call, and that’s fair. It depends on where the leak is, how easy it is to reach and how much pipe needs work. A loose fitting is a smaller job than replacing a corroded section. We find the leak first and give you a flat price before any work starts."
  },
  {
    q: "How much does it cost to run a new gas line to a house?",
    a: "It’s smart to plan for it before the new stove or dryer arrives. The price depends on how far the new line has to run from your existing piping, how easy that path is to reach, and whether the line feeding it is big enough for one more appliance. We look at your setup and give you a flat price before any work starts."
  },
  {
    q: "Can I replace a gas line myself?",
    a: "We understand wanting to save money on a small job, but gas is the one place where a small mistake can turn dangerous fast. A joint that isn’t sealed right or a line that’s too small for the appliance can leak or starve your appliances. We do the work, pressure-test it and make sure it’s safe before the gas goes back on."
  },
  {
    q: "Does homeowners insurance cover gas line repairs?",
    a: "It’s worth asking before the repair. Coverage depends on your policy and on what caused the damage, so your insurance company is the only one who can answer that for sure."
  },
  {
    q: "Do you need a chimney for a gas fireplace?",
    a: "For gas logs in an existing fireplace, yes. Vented logs send their exhaust up the chimney, so the chimney has to be in good shape, and the damper has to stay partly open while they burn. A chimney professional should inspect the flue before we install anything."
  }
];

export default function GasLineRepair({ phone, rating }: ServicePageProps) {
  return (
    <>
      <section className="hub-hero hub-hero--photo svp-hero">
        <picture><source media="(max-width:900px)" srcSet="/images/service-pages-v3/owp-gas-line-2-m.webp" /><img className="hero-photo" src="/images/service-pages-v3/owp-gas-line-2.webp" width="2000" height="1125" alt="J. Blanton plumber checking the gas piping above two gas meters in a brick basement" fetchPriority="high" /></picture>
        <div className="hub-hero-in">
          <nav className="crumb" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a></li>
              <li><a href="/services">Services</a></li>
              <li aria-current="page">Gas Leak &amp; Gas Line Repair</li>
            </ol>
          </nav>
          <h1 className="t-h1 hub-h1 pv-in" style={{ '--i': 1, color: '#F9F3EC', margin: '14px 0 16px' } as CSSProperties}>Gas Leak &amp; Gas Line Repair</h1>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 10px', maxWidth: '56ch' } as CSSProperties}>Smell gas? Leave the house and call your gas company or 911 from outside. Once it’s safe, call us. We find the leak, repair the piping and pressure-test the line so your gas can be turned back on.</p>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 26px', fontWeight: 700 } as CSSProperties}>Upfront pricing, every time.</p>
          <div className="pv-in" style={{ '--i': 3 } as CSSProperties}>
            <div className="hero-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline-light t-btn" label="Schedule Service" /></div>
          </div>
          <nav className="hub-pills pv-in" style={{ '--i': 4 } as CSSProperties} aria-label="Services on this page"><a href="#warning-signs">Warning Signs</a><a href="#gas-leak-detection">Leak Detection</a><a href="#gas-lines">Gas Line Repair</a><a href="#gas-line-installation">Installation</a></nav>
        </div>
      </section>

      <section className="trust-stripe" aria-label="Why homeowners trust J. Blanton">
        <ul className="wrap trust-stripe-list">
          <li><Icon04 /><span>30+ homeowners rated our gas line work 5 stars on Google</span></li>
          <li><Icon04 /><span>Upfront Pricing</span></li>
          <li><Icon04 /><span>In Business Since 1993</span></li>
        </ul>
      </section>

      <div className="hv-zone">
        <div className="hv-v">
          <section className="sec svp-sec" id="warning-signs" style={{ background: '#F9F3EC' }}>
            <div className="wrap">
              <div className="hv-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Warning Signs</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Are the First Signs of a Gas Leak?</h2><p className="t-body pv-mute">The first sign is usually a smell or a sound: a rotten-egg odor near an appliance or a gas pipe, or a hiss near a line, a valve or the meter. Here’s what to watch for:</p></div>
              <div className="svp-panel hv-signs-panel">
                <ul className="svp-list svp-list--alert hv-list-2">
                  <li><span className="chk"><Icon05 /></span><span><strong>A rotten-egg or sulfur smell</strong> near an appliance or a gas pipe, even if it’s faint or comes and goes.</span></li>
                  <li><span className="chk"><Icon05 /></span><span><strong>A hissing or whistling sound</strong> near a gas line, a valve or the meter.</span></li>
                  <li><span className="chk"><Icon05 /></span><span><strong>Dead or discolored grass</strong> in a line across the yard, above where a buried gas line runs.</span></li>
                  <li><span className="chk"><Icon05 /></span><span><strong>A pilot light that keeps going out</strong> on your water heater, furnace or another appliance.</span></li>
                  <li><span className="chk"><Icon05 /></span><span><strong>A gas bill that jumps</strong> for no clear reason.</span></li>
                  <li><span className="chk"><Icon05 /></span><span><strong>Rust or corrosion</strong> on the gas piping, or old flexible connectors behind the stove or dryer.</span></li>
                  <li><span className="chk"><Icon05 /></span><span><strong>Your gas company shut off your service</strong> and won’t turn it back on until the leak is repaired.</span></li>
                </ul>
              </div>
              <div className="svp-warn hv-warn-gap" role="note"><span className="svp-ico svp-ico--warn"><Icon05 /></span><p className="t-body"><strong>Smell gas right now?</strong> Get everyone out first and call your gas company or 911 from outside. See <a href="/emergency-plumbing">Emergency Plumbing</a>.</p></div>
            </div>
          </section>
          <section className="sec svp-sec svp-band" id="gas-leak-detection">
            <div className="wrap">
              <div className="svp-band-in">
                <div className="svp-band-head"><span className="t-eyebrow" style={{ color: '#F9F3EC' }}>Finding The Leak</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>How Do You Detect a Gas Leak?</h2></div>
                <div className="svp-body svp-band-body">
                  <p className="t-body pv-mute">We detect gas leaks with electronic gas detectors and by testing the piping fitting by fitting, so we know exactly where the leak is before we cut or replace anything. The smell tells you there’s a leak somewhere. It doesn’t tell you which joint, valve or connector is leaking, and on a gas line, guessing isn’t good enough.</p>
                  <p className="t-body pv-mute">Once we’ve found it, we show you where the leak is and explain the repair before any work starts.</p>
                </div>
                <div className="svp-ctas svp-band-ctas"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline-light t-btn" label="Schedule Service" /></div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <section className="sec svp-sec" id="reviews" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hub-rev-head">
            <div style={{ maxWidth: '780px' }}><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Real Reviews</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Gas Line Reviews</h2><p className="t-body pv-mute">The plumbing industry has a problem: over 600,000 one-star reviews on Google, nationwide. No-shows, inflated quotes, and unlicensed work happen often enough to be the norm. We set out to be the exception. Here’s what our customers say happens when we show up instead.</p></div>
            <aside className="hub-proof" aria-label="Review ratings and accreditation">{rating ? (<div className="hub-proof-row"><Icon07 /><div><div className="hub-proof-score"><strong>{rating.value}</strong><span className="pv-stars" role="img" aria-label="Google star rating">★★★★★</span></div><span className="hub-proof-sub">Google rating</span></div></div>) : null}<a className="hub-proof-row hub-proof-bbb" href="https://www.bbb.org/us/il/morton-grove/profile/plumber/j-blanton-plumbing-0654-88664305/#sealclick" target="_blank" rel="noreferrer"><img src="/images/service-pages-v3/bbb-seal.webp" alt="BBB Accredited Business seal" width="92" height="36" /><span className="hub-proof-sub">Accredited business. View our BBB profile</span></a></aside>
          </div>
          <div className="hub-reviews">
            <div className="hp-rev-main">
              <figure className="hub-quote pv-reveal" style={{ '--i': 0 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <blockquote>“Nicholas came by to quote me on updating our stove gas line. By 2pm Kyle had completed everything and was out the door. Both men were extremely professional and did a great job! I’d highly recommend their services to anyone in need of a plumber. I knew who was coming to my door and when, as they always kept me updated via text, which was much appreciated!”</blockquote>
                <figcaption>
                  <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Karina Dabrowski</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
                </figcaption>
              </figure>
              <div className="hp-rev-ctas"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule" /></div>
            </div>
            <div className="hub-side">
              <div className="hub-rev pv-reveal" style={{ '--i': 1 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“We really appreciate Lou from J Blanton plumbing for coming out multiple times to help resolve a gas leak problem. He even took time out of his personal time on the weekend to fix our problem. We would have been in big trouble without hit in the winter in Chicago. Thanks Lou. BTW, a really nice and interesting guy too!”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Chris Williams</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
              <div className="hub-rev pv-reveal" style={{ '--i': 2 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“Ronnie was hugely helpful in scoping out and quoting repairs for our urgent gas leak. Showed up same day and walked us through the process.”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Kenneth Sands</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="hv-zone">
        <div className="hv-v">
          <section className="sec svp-sec" id="gas-lines" style={{ background: '#F1E8DC' }}>
            <div className="wrap">
              <div className="svp-split rev"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>The Repair</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>How Do You Fix a Gas Leak?</h2><p className="t-body pv-mute">A gas leak gets fixed where it starts: we tighten or replace the leaking fitting or valve, or replace the damaged section of pipe. Tape, sealant or a patch over a leak is not a repair.</p> <p className="t-body pv-mute">Once the repair is done, we pressure-test the system to make sure it’s tight. That’s the step your gas company needs to see before it turns your service back on.</p> <div className="svp-qa">
                    <h3 className="t-h4 svp-qa-h">Can a gas line be repaired?</h3>
                    <p className="t-body-sm">Yes. Most leaks start at a single joint, valve or connector, and fixing that one spot solves the problem. If a section of pipe is badly corroded, we replace that section and tell you why before we do.</p>
                  </div><div className="svp-body"></div></div><img className="svp-img svp-split-img" src="/images/service-pages-v3/owp-tankless-14.webp" alt="J. Blanton plumber soldering a brass valve onto a copper pipe with a torch" loading="lazy" /></div>
            </div>
          </section>
          <section className="sec svp-sec" id="older-homes" style={{ background: '#F9F3EC' }}>
            <div className="wrap">
              <div className="hub-split">
                <div className="hub-sticky"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Older Homes</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Should a Rusty Gas Pipe Be Replaced?</h2><p className="t-body pv-mute">If the rust has eaten into the pipe, yes: a corroded section of gas pipe should be replaced, not patched. Light surface rust doesn’t always mean the pipe is bad, so we check it and tell you what we find before we replace anything.</p> <p className="t-body pv-mute">In many older homes, the gas piping has been added to many times over the decades: one run for the furnace, another for the stove, another for a dryer or a grill. Every addition adds more joints, and joints are where most leaks start.</p></div>
                <div className="svp-body">
                  <ul className="svp-list">
                    <li><span className="chk"><Icon04 /></span><span><strong>Old unions and valves</strong> that have loosened or corroded over the years.</span></li>
                    <li><span className="chk"><Icon04 /></span><span><strong>Abandoned branches</strong> left behind when an old appliance was removed, sometimes still connected to live gas.</span></li>
                    <li><span className="chk"><Icon04 /></span><span><strong>Old flexible connectors</strong> behind stoves and dryers. Older uncoated brass connectors should be replaced.</span></li>
                    <li><span className="chk"><Icon04 /></span><span><strong>The connections at the meter</strong> and around your water heater and furnace.</span></li>
                  </ul>
                  <p className="t-body pv-mute">When we fix one leak, we also check the rest of the piping we can reach, so you’re not calling us back for the joint next to it.</p>
                </div>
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
          <section className="sec svp-sec" id="closing-group" style={{ background: '#F1E8DC' }}>
            <div className="wrap">
              <div className="svp-pair svp-pair--2">
                <div className="svp-panel" id="gas-line-installation"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>New Gas Lines</span><h2 className="hub-h2 t-h2 svp-panel-h" style={{ margin: '12px 0 18px' }}>Gas Line Installation</h2><p className="t-body pv-mute">Adding a gas stove, moving your dryer or setting up a grill on the patio? We run new gas lines and connect them to your appliances. Before we connect anything, we check that the line is big enough for what’s going on it. A new range tapped off an old line that’s too small can starve the appliances already on it.</p><p className="t-body pv-mute">We run gas lines for:</p><ul className="svp-list">
                    <li><span className="chk"><Icon04 /></span><span><strong>Gas stoves and ranges</strong></span></li>
                    <li><span className="chk"><Icon04 /></span><span><strong>Gas dryers</strong></span></li>
                    <li><span className="chk"><Icon04 /></span><span><strong>Outdoor grills</strong></span></li>
                  </ul><p className="t-body pv-mute">Every new line is pressure-tested before we turn the gas on.</p></div>
                <div className="svp-panel" id="who-to-call"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Who To Call</span><h2 className="hub-h2 t-h2 svp-panel-h" style={{ margin: '12px 0 18px' }}>Can Plumbers Repair Gas Lines?</h2><p className="t-body pv-mute">Yes. Gas piping inside your home, the lines that run to your stove, dryer, water heater and furnace, is work for a licensed plumber, and it’s part of what we do: finding leaks, replacing bad fittings and connectors, and running new lines.</p><p className="t-body pv-mute">When your gas company finds a leak in your home’s piping and shuts off the gas, we’re who you call to fix it.</p></div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <section className="sec svp-sec" id="gas-fireplace" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="svp-split"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Lines and Key Valves</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Who Do You Call to Work on a Gas Fireplace?</h2><p className="t-body pv-mute">A lot of gas fireplaces were added years after the house was built, on a gas line that was first sized for the furnace and the stove. When a fireplace has a weak flame or keeps shutting off, the line feeding it is worth checking.</p> <p className="t-body pv-mute">We repair and replace the gas line to your fireplace, and if you need a new line run, see our <a href="#gas-line-installation">gas line installation</a> service. We also replace a leaking fireplace key valve.</p><div className="svp-body"></div></div><img className="svp-img svp-split-img" src="/images/service-pages-v3/ai-gas-fireplace-4.webp" width="1152" height="864" alt="Gas log set burning on a sand pan inside an old brick fireplace, with the gas valve at the hearth" loading="lazy" /></div>
          <div className="m2-conv">
            <div>
              <h3 className="t-h4 svp-co-h m2-conv-h">Converting an Old Fireplace to Gas Logs</h3>
              <p className="t-body pv-mute">Many older homes have small, shallow fireplaces built for burning wood or coal. Many of them can take gas logs, but not every log set fits safely in a firebox like that, and the chimney has to be in good shape before any gas appliance is used.</p>
            </div>
            <div>
              <p className="t-body pv-mute">Here’s how we handle it:</p>
              <ol className="svp-ladder">
                <li><span><strong>A chimney professional inspects the flue first.</strong> Flue and chimney work is a job for a chimney specialist, and we’ll tell you if you need one.</span></li>
                <li><span><strong>We help you choose a log set</strong> sized for your firebox.</span></li>
                <li><span><strong>We run the gas line and install the valve,</strong> then test everything.</span></li>
              </ol>
              <p className="t-body pv-mute">If you have vented logs, the damper has to stay partly open while they burn. We install a damper clamp so it can’t be closed all the way by mistake.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="what-happens-when-you-call" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="hp-why"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Why J. Blanton</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Happens When You Call</h2><p className="t-body pv-mute" style={{ margin: '0 0 32px' }}>The most common complaint about plumbing companies is simple: you called a plumber and got a salesman. Here’s how we work instead.</p><div className="hp-why-list">
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>We Find the Leak</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>We use electronic detectors and test fitting by fitting, not guesswork. Once it’s fixed, we pressure-test the line so your gas company can turn your service back on.</p>
                </div>
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>A Flat Price Before Any Work Starts</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>You approve a flat price before we cut or replace anything. No surprise numbers once the job is underway.</p>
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
          <div className="svp-area-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Service Area</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Gas Line Repair Across Illinois and Ohio</h2><p className="t-body pv-mute">We have offices from Northbrook to Naperville, from Evanston to Elgin, and in Columbus. No matter where in Chicagoland or Central Ohio you are, we can get a licensed plumber to your home.</p></div>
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
            <div className="ndc-text"><p className="t-eyebrow ndc-eyebrow"><span className="ndc-eb-d">Annual Protection Plan</span><span className="ndc-eb-m">No Drip Club</span></p><h2 className="t-h2 ndc-h2">Join the No Drip Club</h2><p className="ndc-body">Most plumbing problems start small. The No Drip Club brings a J. Blanton plumber to your home for regular maintenance, so small issues get caught before they turn into big repairs.</p><ul className="ndc-list">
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
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">What does a gas leak smell like?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Most people describe it as rotten eggs or sulfur. Natural gas has no smell of its own, so gas companies add one to make a leak easy to notice. The smell can be faint or come and go, and it still deserves to be taken seriously: get out of the house before you make any calls.</p>
                  <p className="faq-full">Most people describe it as rotten eggs or sulfur. Natural gas has no smell of its own, so gas companies add one to make a leak easy to notice. The smell can be faint or come and go, and it still deserves to be taken seriously: get out of the house before you make any calls.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Can carbon monoxide detectors detect a natural gas leak?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It’s a fair question, since most homes have one. A carbon monoxide detector senses carbon monoxide, not natural gas, so it won’t warn you about a gas leak. Some alarms are built to detect both: check the label on yours to see what it covers. Your nose is still the first warning, which is why gas has that rotten-egg smell added.</p>
                  <p className="faq-full">It’s a fair question, since most homes have one. A carbon monoxide detector senses carbon monoxide, not natural gas, so it won’t warn you about a gas leak. Some alarms are built to detect both: check the label on yours to see what it covers. Your nose is still the first warning, which is why gas has that rotten-egg smell added.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How much does it cost to repair a gas line?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Most people want a number before they call, and that’s fair. It depends on where the leak is, how easy it is to reach and how much pipe needs work. A loose fitting is a smaller job than replacing a corroded section. We find the leak first and give you a flat price before any work starts.</p>
                  <p className="faq-full">Most people want a number before they call, and that’s fair. It depends on where the leak is, how easy it is to reach and how much pipe needs work. A loose fitting is a smaller job than replacing a corroded section. We find the leak first and give you a flat price before any work starts.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How much does it cost to run a new gas line to a house?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It’s smart to plan for it before the new stove or dryer arrives. The price depends on how far the new line has to run from your existing piping, how easy that path is to reach, and whether the line feeding it is big enough for one more appliance. We look at your setup and give you a flat price before any work starts.</p>
                  <p className="faq-full">It’s smart to plan for it before the new stove or dryer arrives. The price depends on how far the new line has to run from your existing piping, how easy that path is to reach, and whether the line feeding it is big enough for one more appliance. We look at your setup and give you a flat price before any work starts.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Can I replace a gas line myself?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">We understand wanting to save money on a small job, but gas is the one place where a small mistake can turn dangerous fast. A joint that isn’t sealed right or a line that’s too small for the appliance can leak or starve your appliances. We do the work, pressure-test it and make sure it’s safe before the gas goes back on.</p>
                  <p className="faq-full">We understand wanting to save money on a small job, but gas is the one place where a small mistake can turn dangerous fast. A joint that isn’t sealed right or a line that’s too small for the appliance can leak or starve your appliances. We do the work, pressure-test it and make sure it’s safe before the gas goes back on.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Does homeowners insurance cover gas line repairs?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It’s worth asking before the repair. Coverage depends on your policy and on what caused the damage, so your insurance company is the only one who can answer that for sure.</p>
                  <p className="faq-full">It’s worth asking before the repair. Coverage depends on your policy and on what caused the damage, so your insurance company is the only one who can answer that for sure.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Do you need a chimney for a gas fireplace?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">For gas logs in an existing fireplace, yes. Vented logs send their exhaust up the chimney, so the chimney has to be in good shape, and the damper has to stay partly open while they burn. A chimney professional should inspect the flue before we install anything.</p>
                  <p className="faq-full">For gas logs in an existing fireplace, yes. Vented logs send their exhaust up the chimney, so the chimney has to be in good shape, and the damper has to stay partly open while they burn. A chimney professional should inspect the flue before we install anything.</p>
                </div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="book" className="sec final-cta final-cta--alt">
        <div className="wrap hub-final">
          <div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Ready When You Are</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 16px' }}>Smell Gas? Get Out First. Then Call Us.</h2><p className="t-body pv-mute">Once your gas company says it’s safe, we’ll find the leak, give you a flat price and pressure-test the line before we leave.</p></div>
          <div className="hub-final-btns" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule a Service" /></div>
        </div>
      </section>
    </>
  );
}
