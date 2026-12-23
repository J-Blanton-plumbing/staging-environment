/* eslint-disable @next/next/no-img-element */
// T-036: converted from the approved mockup (water-filtration-systems/_variants/index.html). Copy, links and classes are the mockup's.
import type { CSSProperties } from 'react';
import { PhoneLink } from '@/components/PhoneLink';
import ScheduleTrigger from '@/components/schedule/ScheduleTrigger';
import type { ServicePageProps } from '../types';
import { Icon01, Icon04, Icon07, Icon08, Icon09 } from '../icons';

export const faqs = [
  {
    q: "What are the disadvantages of a whole house water filter?",
    a: "It’s smart to know the downsides before you buy. The filters need to be changed on a schedule, and a clogged or undersized filter can lower your water pressure. A whole-house filter also doesn’t soften water, so it won’t fix scale on its own. We size the system to your home and show you how to keep it working."
  },
  {
    q: "How much should a whole house water filtration system cost?",
    a: "Most people want a number before they call, and that’s fair. It depends on what’s in your water, the type and size of system your home needs, and how easy it is to reach your main water line. Adding a softener or a reverse osmosis system changes the job too. We test your water, walk you through your options and give you a flat price before any work starts."
  },
  {
    q: "What is the difference between a sediment filter and a charcoal filter?",
    a: "They catch different things, which is why many systems use both. A sediment filter traps particles like sand, rust and dirt. A charcoal (activated carbon) filter takes out chlorine and the things that affect taste and smell. In a whole-house system, the sediment filter usually goes first so the carbon filter lasts longer."
  },
  {
    q: "What is reverse osmosis?",
    a: "It sounds technical, but the idea is simple. Reverse osmosis pushes your water through a very fine membrane that holds back most of what’s dissolved in it, and the filtered water goes to a small tank and its own faucet, usually at the kitchen sink. It’s built for drinking and cooking water, not for the whole house."
  },
  {
    q: "What is a major downside of reverse osmosis water?",
    a: "Reverse osmosis makes great-tasting drinking water, but it isn’t perfect. It sends some water down the drain as it filters, it fills its tank slowly, and it usually needs its own faucet. It also removes minerals along with everything else, which some people notice in the taste. We’ll tell you if it’s the right fit for how your household uses water."
  },
  {
    q: "How often should a water filtration cartridge be changed?",
    a: "Nobody wants to guess. It depends on the type of filter, how much water your home uses and what’s in your water. When we install your system, we tell you what schedule to follow, and the yearly No Drip Club visits are a good time to check it."
  }
];

export default function WaterFiltrationSystems({ phone, rating }: ServicePageProps) {
  return (
    <>
      <section className="hub-hero hub-hero--photo svp-hero">
        <picture><source media="(max-width:900px)" srcSet="/images/service-pages-v3/owp-christian-2-m.webp" /><img className="hero-photo" src="/images/service-pages-v3/owp-christian-2.webp" width="2000" height="1333" alt="J. Blanton plumber holding a water test meter showing the results in a home kitchen" fetchPriority="high" /></picture>
        <div className="hub-hero-in">
          <nav className="crumb" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a></li>
              <li><a href="/services">Services</a></li>
              <li aria-current="page">Home Water Filtration and Softener Systems</li>
            </ol>
          </nav>
          <h1 className="t-h1 hub-h1 pv-in" style={{ '--i': 1, color: '#F9F3EC', margin: '14px 0 16px' } as CSSProperties}>Home Water Filtration and Softener Systems</h1>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 10px', maxWidth: '56ch' } as CSSProperties}>Scale on the faucets, a chlorine taste you can’t get used to, a glass of water that looks cloudy when it sits. The right fix depends on what’s actually in your water, so we test it first and recommend the system that solves your problem.</p>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 26px', fontWeight: 700 } as CSSProperties}>Upfront pricing, every time.</p>
          <div className="pv-in" style={{ '--i': 3 } as CSSProperties}>
            <div className="hero-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline-light t-btn" label="Schedule Service" /></div>
          </div>
          <nav className="hub-pills pv-in" style={{ '--i': 4 } as CSSProperties} aria-label="Services on this page"><a href="#water-testing">Water Testing</a><a href="#whole-house">Whole House Filters</a><a href="#installation">Installation</a><a href="#water-softener">Water Softeners</a></nav>
        </div>
      </section>

      <section className="trust-stripe" aria-label="Why homeowners trust J. Blanton">
        <ul className="wrap trust-stripe-list">
          <li><Icon04 /><span>20+ homeowners rated our water filtration and softener work 5 stars on Google</span></li>
          <li><Icon04 /><span>Upfront Pricing</span></li>
          <li><Icon04 /><span>In Business Since 1993</span></li>
        </ul>
      </section>

      <div className="hv-zone" id="hv-z1">
        <div className="hv-v" data-zone="z1" data-v="hoy">
          <section className="sec svp-sec" id="warning-signs" style={{ background: '#F9F3EC' }}>
            <div className="wrap">
              <div className="hub-split">
                <div className="hub-sticky"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Warning Signs</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Happens If You Don’t Filter Water?</h2><p className="t-body pv-mute">If your water carries hard minerals, chlorine or sediment, leaving it unfiltered shows up all over your home: scale on the fixtures, spots on the dishes, buildup in the water heater and tap water you’d rather not drink. If you don’t see any of that, you may not need a system at all. These are the signs that you do:</p></div>
                <div className="svp-body">
                  <ul className="svp-list">
                    <li><span className="chk"><Icon04 /></span><span><strong>White, chalky scale</strong> on faucets, shower heads and glass shower doors.</span></li>
                    <li><span className="chk"><Icon04 /></span><span><strong>Spots on dishes and glasses</strong> that come out of the dishwasher looking worse than they went in.</span></li>
                    <li><span className="chk"><Icon04 /></span><span><strong>A chlorine taste or smell</strong> in your tap water.</span></li>
                    <li><span className="chk"><Icon04 /></span><span><strong>Sediment or cloudiness</strong> in a glass left to sit.</span></li>
                    <li><span className="chk"><Icon04 /></span><span><strong>Skin or hair that feels dry</strong> after a shower.</span></li>
                    <li><span className="chk"><Icon04 /></span><span><strong>A water heater that needs flushing often</strong> or makes popping noises from buildup in the tank.</span></li>
                    <li><span className="chk"><Icon04 /></span><span><strong>You’re buying bottled water</strong> because you don’t like what comes out of the tap.</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="hv-zone" id="hv-z2">
        <div className="hv-v" data-zone="z2" data-v="hoy">
          <section className="sec svp-sec" id="water-testing" style={{ background: '#F1E8DC' }}>
            <div className="wrap">
              <div className="svp-split"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Start Here</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Water Testing: Know What’s in Your Water First</h2><p className="t-body pv-mute">Every filtration system is built to remove certain things. A softener won’t fix a chlorine taste, and a carbon filter won’t stop scale. That’s why we test your water before we recommend anything.</p> <p className="t-body pv-mute">We check the things a home system is built to treat: hardness, chlorine, iron, pH and total dissolved solids. Then we explain the results in plain language and tell you which system will solve the problem you’re seeing, and which ones would be a waste of money for your home.</p> <div className="svp-qa">
                    <h3 className="t-h4 svp-qa-h">What is TDS and pH in water?</h3>
                    <p className="t-body-sm">TDS stands for total dissolved solids: the minerals and other particles dissolved in your water, measured together. pH tells you whether the water leans acidic or alkaline. Together with hardness, they help show which kind of system your water actually needs.</p>
                  </div><div className="svp-body"></div></div><img className="svp-img svp-split-img" src="/images/service-pages-v3/owp-christian-3.webp" alt="J. Blanton plumber filling a sample vial at a kitchen faucet for a water test" loading="lazy" /></div>
            </div>
          </section>
        </div>
      </div>

      <section className="sec svp-sec" id="reviews" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hub-rev-head">
            <div style={{ maxWidth: '780px' }}><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Real Reviews</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Water Filtration Reviews</h2><p className="t-body pv-mute">The plumbing industry has a problem: over 600,000 one-star reviews on Google, nationwide. No-shows, inflated quotes, and unlicensed work happen often enough to be the norm. We set out to be the exception. Here’s what our customers say happens when we show up instead.</p></div>
            <aside className="hub-proof" aria-label="Review ratings and accreditation">{rating ? (<div className="hub-proof-row"><Icon07 /><div><div className="hub-proof-score"><strong>{rating.value}</strong><span className="pv-stars" role="img" aria-label="Google star rating">★★★★★</span></div><span className="hub-proof-sub">Google rating</span></div></div>) : null}<a className="hub-proof-row hub-proof-bbb" href="https://www.bbb.org/us/il/morton-grove/profile/plumber/j-blanton-plumbing-0654-88664305/#sealclick" target="_blank" rel="noreferrer"><img src="/images/service-pages-v3/bbb-seal.webp" alt="BBB Accredited Business seal" width="92" height="36" /><span className="hub-proof-sub">Accredited business. View our BBB profile</span></a></aside>
          </div>
          <div className="hub-reviews">
            <div className="hp-rev-main">
              <figure className="hub-quote pv-reveal" style={{ '--i': 0 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <blockquote>“Excellent service! The faucets and toilets in my house became unusable due to large amounts of sediment clogging the cold water lines. On 9/16/2026 John Hogan came for an inspection and quickly diagnosed the problem as the water softener unit. On 9/18/2026, Ty Williams came and installed the new unit. Since then my water is clear as well as my pipes. Both John and Ty were professional, knowledgeable and explained everything along the way. I would highly recommend Blanton and specifically, John and Ty. I can’t thank you enough! Lori M, Lakemoor”</blockquote>
                <figcaption>
                  <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Lori Merry</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
                </figcaption>
              </figure>
              <div className="hp-rev-ctas"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule" /></div>
            </div>
            <div className="hub-side">
              <div className="hub-rev pv-reveal" style={{ '--i': 1 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“Just had a hot water heater installed along with a water softener by Ty and it was excellent. Both appliances were installed in a timely manner and he took time to make sure my wife and I understood how to operate and maintain them both. Definitely would keep recommending!”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Will Sprehe</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
              <div className="hub-rev pv-reveal" style={{ '--i': 2 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“The plumbers working for J Blanton are excellent. Anthony did a great job installing a water softening system and reverse osmosis filtration system.”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Ted Frankel</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
              <div className="hub-rev pv-reveal" style={{ '--i': 0 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“Ronnie was great! He installed a new under sink water filtration system for us and gave us pricing for a whole home filtration system.”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Jessica Cox</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="hv-zone" id="hv-z3">
        <div className="hv-v" data-zone="z3" data-v="hoy">
          <section className="sec svp-sec" id="filtration-systems" style={{ background: '#F1E8DC' }}>
            <div className="wrap">
              <div className="svp-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Filtration Systems</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Is the Best Type of Water Filter for Home Use?</h2><p className="t-body pv-mute">The best type is the one built for what’s in your water and where you notice it. A whole-house filter treats every tap, an under-sink or reverse osmosis system improves the water you drink, and a softener takes care of hard water.</p></div>
              <div className="svp-body">
                <div className="svp-table-wrap">
                  <table className="svp-table">
                    <thead>
                      <tr>
                        <th scope="col">System</th>
                        <th scope="col">What it does</th>
                        <th scope="col">Best for</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row"><strong>Whole-house filter</strong></th>
                        <td data-label="What it does">Installed on the main water line, so every tap, shower and appliance gets filtered water.</td>
                        <td data-label="Best for">Chlorine taste and smell, sediment, better water everywhere in the house.</td>
                      </tr>
                      <tr>
                        <th scope="row"><strong>Under-sink filter</strong></th>
                        <td data-label="What it does">Filters the water at one faucet.</td>
                        <td data-label="Best for">Better-tasting drinking and cooking water.</td>
                      </tr>
                      <tr>
                        <th scope="row"><strong>Reverse osmosis system</strong></th>
                        <td data-label="What it does">Pushes water through a very fine membrane and sends it to its own faucet.</td>
                        <td data-label="Best for">The cleanest-tasting drinking water from one tap.</td>
                      </tr>
                      <tr>
                        <th scope="row"><strong>Water softener</strong></th>
                        <td data-label="What it does">Removes the minerals that cause hard water.</td>
                        <td data-label="Best for">Scale on fixtures, spots on dishes, protecting your water heater and appliances.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="t-body pv-mute">Many homes end up with a combination, like a softener for the whole house and a reverse osmosis system at the kitchen sink. We’ll recommend only what your water test shows you need.</p>
              </div>
            </div>
          </section>
          <section className="sec svp-sec" id="whole-house" style={{ background: '#F9F3EC' }}>
            <div className="wrap">
              <div className="hub-split">
                <div className="hub-sticky"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Whole House Filters</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Is It Worth Getting a Whole House Water Filter?</h2><p className="t-body pv-mute">It’s worth it when the problem shows up everywhere: a chlorine smell in the shower, sediment in every sink, water you don’t like at any tap. Because a whole-house filter sits on the main line, it treats the water before it reaches your fixtures, your water heater and your appliances.</p> <p className="t-body pv-mute">If all you want is better drinking water, an under-sink filter or a reverse osmosis system may do the job for less. We’ll tell you honestly which one makes sense, based on your water and how you use it.</p></div>
                <div className="svp-body">
                  <h3 className="t-h4 svp-label">What to know before you buy one</h3>
                  <div className="svp-cards svp-cards--3">
                    <div className="svp-card">
                      <h3 className="t-h4">Filters need to be changed.</h3>
                      <p className="t-body-sm pv-mute">A clogged cartridge filters less and can lower your water pressure.</p>
                    </div>
                    <div className="svp-card">
                      <h3 className="t-h4">Size matters.</h3>
                      <p className="t-body-sm pv-mute">A filter that’s too small for your home’s water use can cut the pressure at every tap.</p>
                    </div>
                    <div className="svp-card">
                      <h3 className="t-h4">A filter isn’t a softener.</h3>
                      <p className="t-body-sm pv-mute">If hard water is the problem, you need a softener, not just a filter.</p>
                    </div>
                  </div>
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

      <div className="hv-zone" id="hv-z4">
        <div className="hv-v" data-zone="z4" data-v="hoy">
          <section className="sec svp-sec" id="installation" style={{ background: '#F1E8DC' }}>
            <div className="wrap">
              <div className="svp-split rev"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Installation</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Do You Need a Plumber to Install a Whole House Water Filter?</h2><p className="t-body pv-mute">For a whole-house filter, a plumber is the safe choice. It goes on your main water line, so installing it means shutting off the water, cutting into the line and making sure every connection is watertight. A mistake can mean a leak or low pressure in the whole house.</p> <p className="t-body pv-mute">We find the right spot on the line, leave room to change the filters easily, and test the system before we leave so everything flows the way it should. Under-sink filters, reverse osmosis systems and softeners get the same care. You get a flat price before any work starts.</p> <div className="svp-qa">
                    <h3 className="t-h4 svp-qa-h">Can you put a filter on your main water line?</h3>
                    <p className="t-body-sm">Yes, that’s what a whole-house filter is. It goes on the main line where water comes into your home, so everything after it gets filtered water.</p>
                  </div><div className="svp-body"></div></div><img className="svp-img svp-split-img" src="/images/service-pages-v3/owp-christian-13.webp" alt="J. Blanton plumber working on the water lines under a kitchen sink" loading="lazy" /></div>
            </div>
          </section>
        </div>
      </div>

      <div className="hv-zone" id="hv-z5">
        <div className="hv-v" data-zone="z5" data-v="columna">
          <section className="sec svp-sec" id="water-softener" style={{ background: '#F9F3EC' }}>
            <div className="wrap">
              <div className="hv-cols">
                <div className="hv-cols-txt"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Hard Water</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Is a Whole House Water Softener Worth It?</h2><p className="t-body pv-mute">If hard water is leaving scale on your faucets, shower heads and dishes, yes. Hard water is full of minerals that don’t hurt you but are tough on your home. They build up as scale on fixtures, inside pipes, and at the bottom of your water heater, where they make it work harder and can shorten its life.</p><p className="t-body pv-mute">A water softener removes those minerals before they reach your plumbing. That means less scale to scrub, dishes without spots, better water pressure at shower heads that used to clog, and less buildup in your water heater.</p></div>
                <div className="hv-cols-side">
                  <div className="svp-qa">
                    <h3 className="t-h4 svp-qa-h">Is there a shower head that removes hard water?</h3>
                    <p className="t-body-sm">Filtered shower heads can help with chlorine, but they don’t remove the minerals that cause scale. If scale keeps coming back on every fixture in the house, a softener is what fixes it.</p>
                  </div>
                  <aside className="svp-navy hv-navy-in">
                    <div className="svp-navy-item"><h3 className="t-h4 svp-navy-h">Water heater already popping or running out of hot water?</h3><a className="btn btn-outline-light t-btn svp-navy-btn" href="/water-heater-repair">Water Heater Repair <span aria-hidden="true">→</span></a></div>
                  </aside>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <section className="sec svp-sec" id="what-happens-when-you-call" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="hp-why"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Why J. Blanton</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Happens When You Call</h2><p className="t-body pv-mute" style={{ margin: '0 0 32px' }}>The most common complaint about plumbing companies is simple: you called a plumber and got a salesman. Here’s how we work instead.</p><div className="hp-why-list">
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>We Test Your Water First</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>Our recommendation is based on what’s actually in your water: whole-house, under-sink, reverse osmosis or a softener, depending on your water and your goals. Not a one-size pitch.</p>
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
          <div className="svp-area-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Service Area</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Water Filtration Service Across Illinois and Ohio</h2><p className="t-body pv-mute">We have offices from Northbrook to Naperville, from Evanston to Elgin, and in Columbus. No matter where in Chicagoland or Central Ohio you are, we can get a plumber to your home.</p></div>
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
            <div className="ndc-text"><p className="t-eyebrow ndc-eyebrow"><span className="ndc-eb-d">Annual Protection Plan</span><span className="ndc-eb-m">No Drip Club</span></p><h2 className="t-h2 ndc-h2">Join the No Drip Club</h2><p className="ndc-body">A filtration system or softener protects the rest of your plumbing, and it works best when someone keeps an eye on it. Your yearly maintenance visits are a good time to check your system and your water.</p><ul className="ndc-list">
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
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">What are the disadvantages of a whole house water filter?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It’s smart to know the downsides before you buy. The filters need to be changed on a schedule, and a clogged or undersized filter can lower your water pressure. A whole-house filter also doesn’t soften water, so it won’t fix scale on its own. We size the system to your home and show you how to keep it working.</p>
                  <p className="faq-full">It’s smart to know the downsides before you buy. The filters need to be changed on a schedule, and a clogged or undersized filter can lower your water pressure. A whole-house filter also doesn’t soften water, so it won’t fix scale on its own. We size the system to your home and show you how to keep it working.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How much should a whole house water filtration system cost?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Most people want a number before they call, and that’s fair. It depends on what’s in your water, the type and size of system your home needs, and how easy it is to reach your main water line. Adding a softener or a reverse osmosis system changes the job too. We test your water, walk you through your options and give you a flat price before any work starts.</p>
                  <p className="faq-full">Most people want a number before they call, and that’s fair. It depends on what’s in your water, the type and size of system your home needs, and how easy it is to reach your main water line. Adding a softener or a reverse osmosis system changes the job too. We test your water, walk you through your options and give you a flat price before any work starts.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">What is the difference between a sediment filter and a charcoal filter?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">They catch different things, which is why many systems use both. A sediment filter traps particles like sand, rust and dirt. A charcoal (activated carbon) filter takes out chlorine and the things that affect taste and smell. In a whole-house system, the sediment filter usually goes first so the carbon filter lasts longer.</p>
                  <p className="faq-full">They catch different things, which is why many systems use both. A sediment filter traps particles like sand, rust and dirt. A charcoal (activated carbon) filter takes out chlorine and the things that affect taste and smell. In a whole-house system, the sediment filter usually goes first so the carbon filter lasts longer.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">What is reverse osmosis?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It sounds technical, but the idea is simple. Reverse osmosis pushes your water through a very fine membrane that holds back most of what’s dissolved in it, and the filtered water goes to a small tank and its own faucet, usually at the kitchen sink. It’s built for drinking and cooking water, not for the whole house.</p>
                  <p className="faq-full">It sounds technical, but the idea is simple. Reverse osmosis pushes your water through a very fine membrane that holds back most of what’s dissolved in it, and the filtered water goes to a small tank and its own faucet, usually at the kitchen sink. It’s built for drinking and cooking water, not for the whole house.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">What is a major downside of reverse osmosis water?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Reverse osmosis makes great-tasting drinking water, but it isn’t perfect. It sends some water down the drain as it filters, it fills its tank slowly, and it usually needs its own faucet. It also removes minerals along with everything else, which some people notice in the taste. We’ll tell you if it’s the right fit for how your household uses water.</p>
                  <p className="faq-full">Reverse osmosis makes great-tasting drinking water, but it isn’t perfect. It sends some water down the drain as it filters, it fills its tank slowly, and it usually needs its own faucet. It also removes minerals along with everything else, which some people notice in the taste. We’ll tell you if it’s the right fit for how your household uses water.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How often should a water filtration cartridge be changed?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Nobody wants to guess. It depends on the type of filter, how much water your home uses and what’s in your water. When we install your system, we tell you what schedule to follow, and the yearly No Drip Club visits are a good time to check it.</p>
                  <p className="faq-full">Nobody wants to guess. It depends on the type of filter, how much water your home uses and what’s in your water. When we install your system, we tell you what schedule to follow, and the yearly No Drip Club visits are a good time to check it.</p>
                </div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="book" className="sec final-cta final-cta--alt">
        <div className="wrap hub-final">
          <div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Ready When You Are</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 16px' }}>Ready to Know What’s Actually in Your Water?</h2><p className="t-body pv-mute">We’ll test your water, tell you what will fix it and give you a flat price before we start. One call gets it handled.</p></div>
          <div className="hub-final-btns" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule a Service" /></div>
        </div>
      </section>
    </>
  );
}
