/* eslint-disable @next/next/no-img-element */
// T-036: converted from the approved mockup (drain-cleaning/index.html). Copy, links and classes are the mockup's.
import type { CSSProperties } from 'react';
import { PhoneLink } from '@/components/PhoneLink';
import ScheduleTrigger from '@/components/schedule/ScheduleTrigger';
import type { ServicePageProps } from '../types';
import { Icon01, Icon04, Icon05, Icon07, Icon08, Icon09, Icon10, Icon11, Icon12 } from '../icons';

export const faqs = [
  {
    q: "How much does it cost to clean drains?",
    a: "Nobody wants to call a plumber without knowing what it’s going to cost. The price depends on which drain is clogged, how deep the clog is, and whether the line needs a camera inspection or hydro jetting instead of a standard cleaning. We look at it first and give you a flat price before any work starts."
  },
  {
    q: "How long does it take a plumber to unblock a drain?",
    a: "You want your sink or shower back as soon as possible. Most clogs in a single drain are cleared in one visit. A clog that’s deep in the line, or keeps coming back, can take longer if we need to run a camera or hydro jet the pipe. We’ll tell you what to expect once we’ve seen the drain."
  },
  {
    q: "Can I unblock a drain myself?",
    a: "Often, yes. A plunger or a hand snake can clear a fresh clog near the fixture. If the drain clogs again soon after, the snake doesn’t clear it, or more than one drain is slow, the clog is deeper than DIY tools can reach. That’s the point to call us, before a stuck snake or a sink full of chemicals makes the job harder."
  },
  {
    q: "What do plumbers say about baking soda and vinegar?",
    a: "It’s a popular trick, and it feels like it should work. The fizz looks impressive, but it doesn’t have the power to break up a real clog of grease, hair or wipes. At best, it can freshen a drain that’s already flowing. If your drain is slow or stopped, it needs a mechanical fix."
  },
  {
    q: "Will a toilet clog eventually dissolve?",
    a: "It’s tempting to wait and hope. A clog made of toilet paper can sometimes soften and clear on its own after a few hours. Wipes, paper towels and other items don’t dissolve, and leaving them there can turn a clog into a backup. If the plunger hasn’t worked, call us rather than flushing again."
  },
  {
    q: "Is a clogged toilet considered a sewer backup?",
    a: "Usually not, and that’s good news. If only one toilet is clogged and the rest of the house drains normally, the clog is in that toilet or its drain. If the toilet backs up when you run other fixtures, or water comes up through a floor drain or tub, the main sewer line is likely blocked. That needs sewer rodding, and it shouldn’t wait."
  },
  {
    q: "Do the sink and toilet go to the same drain?",
    a: "They have separate drains at first, then usually join a shared line on the way to the main sewer line. That’s why a clog in the shared line can make the sink and toilet act up at the same time. When that happens, we look further down the line, not just at one fixture."
  },
  {
    q: "How often do drains need to be cleaned?",
    a: "Most people only think about their drains when one stops working. If your drains flow normally, they don’t need cleaning on a schedule. If the same drain clogs again and again, or you live in an older home with years of buildup in the pipes, a professional cleaning can stop the cycle. For the main sewer line, see our guide to sewer line maintenance."
  },
  {
    q: "What do plumbers recommend to keep drains clean?",
    a: "Most clogs can be prevented. Keep grease and oil out of the kitchen sink, use a strainer to catch hair in showers and tubs, and flush nothing but toilet paper. Those three habits prevent more clogs than any product you can pour down a drain."
  }
];

export default function DrainCleaning({ phone, rating }: ServicePageProps) {
  return (
    <>
      <section className="hub-hero hub-hero--photo svp-hero"><img className="hero-photo" src="/images/service-pages-v3/svc-drain-cleaning.webp" alt="J. Blanton plumber clearing a clogged drain" fetchPriority="high" /><div className="hub-hero-in">
          <nav className="crumb" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a></li>
              <li><a href="/services">Services</a></li>
              <li aria-current="page">Drain Cleaning Services</li>
            </ol>
          </nav>
          <h1 className="t-h1 hub-h1 pv-in" style={{ '--i': 1, color: '#F9F3EC', margin: '14px 0 16px' } as CSSProperties}>Drain Cleaning Services</h1>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 10px', maxWidth: '56ch' } as CSSProperties}>A slow drain is usually the first warning before a full clog. We clear it, tell you what caused it, and let you know if it’s a one-time fix or a sign of something further down the line.</p>
          <p className="t-body pv-in" style={{ '--i': 2, color: '#F9F3EC', margin: '0 0 26px', fontWeight: 700 } as CSSProperties}>Upfront pricing, every time.</p>
          <div className="pv-in" style={{ '--i': 3 } as CSSProperties}>
            <div className="hero-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline-light t-btn" label="Schedule Service" /></div>
          </div>
          <nav className="hub-pills pv-in" style={{ '--i': 4 } as CSSProperties} aria-label="Services on this page"><a href="#warning-signs">Warning Signs</a><a href="#bathroom-drains">Bathroom Drains</a><a href="#kitchen-sink-drain">Kitchen Sinks</a><a href="#sewer-drain-clearing">Main Line Clogs</a></nav>
        </div></section>

      <section className="trust-stripe" aria-label="Why homeowners trust J. Blanton">
        <ul className="wrap trust-stripe-list">
          <li><Icon04 /><span>250+ homeowners rated our drain cleaning 5 stars on Google</span></li>
          <li><Icon04 /><span>Upfront Pricing</span></li>
          <li><Icon04 /><span>In Business Since 1993</span></li>
        </ul>
      </section>

      <section className="sec svp-sec" id="warning-signs-group" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="svp-pair svp-pair--2">
            <div className="svp-panel" id="warning-signs"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Warning Signs</span><h2 className="hub-h2 t-h2 svp-panel-h" style={{ margin: '12px 0 18px' }}>How Do I Tell If My Drains Are Clogged?</h2><p className="t-body pv-mute">A clogged drain almost always warns you before it stops completely. Watch for these signs:</p><div className="svp-body">
                <ul className="svp-list">
                  <li><span className="chk"><Icon04 /></span><span><strong>Water drains slowly</strong> in a sink, tub or shower, or stands for a while before it goes down.</span></li>
                  <li><span className="chk"><Icon04 /></span><span><strong>Gurgling sounds</strong> from a drain or toilet when you run water somewhere else in the house.</span></li>
                  <li><span className="chk"><Icon04 /></span><span><strong>A bad smell</strong> coming up from the drain, even when the water still goes down.</span></li>
                  <li><span className="chk"><Icon04 /></span><span><strong>The same drain keeps clogging</strong> a few days or weeks after you cleared it.</span></li>
                  <li><span className="chk"><Icon04 /></span><span><strong>More than one drain is slow or backing up at the same time.</strong> That usually points to the main line, not a single fixture (see <a href="#sewer-drain-clearing">Sewer Drain Clearing</a>).</span></li>
                </ul>
              </div></div>
            <div className="svp-panel" id="causes"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Common Causes</span><h2 className="hub-h2 t-h2 svp-panel-h" style={{ margin: '12px 0 18px' }}>What Is the Number One Cause of Clogged Drains?</h2><p className="t-body pv-mute">It depends on the room: grease in the kitchen, and hair mixed with soap scum in the shower, tub and bathroom sink. Every drain has its usual suspect:</p><div className="svp-body">
                <ul className="svp-list">
                  <li><span className="chk"><Icon04 /></span><span><strong>Kitchen sinks:</strong> grease, oil and food scraps. Grease goes down as a liquid, then cools and hardens on the inside of the pipe.</span></li>
                  <li><span className="chk"><Icon04 /></span><span><strong>Showers, tubs and bathroom sink drains:</strong> hair and soap scum, which build up together until the water can barely get through.</span></li>
                  <li><span className="chk"><Icon04 /></span><span><strong>Toilets:</strong> too much toilet paper, and anything that isn’t toilet paper. &quot;Flushable&quot; wipes are one of the most common causes we see.</span></li>
                  <li><span className="chk"><Icon04 /></span><span><strong>Laundry drains:</strong> lint and fibers that build up in the drain line over time.</span></li>
                  <li><span className="chk"><Icon04 /></span><span><strong>Older pipes:</strong> older cast iron and galvanized pipes get rough on the inside as they age, so buildup catches on them faster.</span></li>
                </ul>
                <div className="svp-qa">
                  <h3 className="t-h4 svp-qa-h">Why is my sink clogged if the pipes look clear?</h3>
                  <p className="t-body-sm">The part of the drain you can see is only a few feet long. Most stubborn clogs sit further down, in the line inside the wall or under the floor that several fixtures share.</p>
                </div>
              </div></div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="reviews" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="hub-rev-head">
            <div style={{ maxWidth: '780px' }}><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Real Reviews</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Drain Cleaning Reviews</h2><p className="t-body pv-mute">The plumbing industry has a problem: over 600,000 one-star reviews on Google, nationwide. No-shows, inflated quotes, and unlicensed work happen often enough to be the norm. We set out to be the exception. Here’s what our customers say happens when we show up instead.</p></div>
            <aside className="hub-proof" aria-label="Review ratings and accreditation">{rating ? (<div className="hub-proof-row"><Icon07 /><div><div className="hub-proof-score"><strong>{rating.value}</strong><span className="pv-stars" role="img" aria-label="Google star rating">★★★★★</span></div><span className="hub-proof-sub">Google rating</span></div></div>) : null}<a className="hub-proof-row hub-proof-bbb" href="https://www.bbb.org/us/il/morton-grove/profile/plumber/j-blanton-plumbing-0654-88664305/#sealclick" target="_blank" rel="noreferrer"><img src="/images/service-pages-v3/bbb-seal.webp" alt="BBB Accredited Business seal" width="92" height="36" /><span className="hub-proof-sub">Accredited business. View our BBB profile</span></a></aside>
          </div>
          <div className="hub-reviews">
            <div className="hp-rev-main">
              <figure className="hub-quote pv-reveal" style={{ '--i': 0 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <blockquote>“Matthew was totally amazing. He did a great job on my inspections and clearing the drain that I’ve been having problems with for months. Thank you Matthew for cleaning my bathroom drain out. Matthew was very professional and very knowledgeable. I feel I was in good hands for my plumbing needs. Please send Matthew again on my next six month check up.”</blockquote>
                <figcaption>
                  <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Jeanette Fowlks</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
                </figcaption>
              </figure>
              <div className="hp-rev-ctas"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule" /></div>
            </div>
            <div className="hub-side">
              <div className="hub-rev pv-reveal" style={{ '--i': 1 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“Thumbs up to Ron Thomas for coming out quickly to rod out my clogged drain. He demonstrated to me how the &quot;old guys&quot; can still get the job done. Another A+ job from J Blanton plumbers!”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Robert Strelzyk</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
              <div className="hub-rev pv-reveal" style={{ '--i': 2 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“John Hogan fixed a clogged kitchen sink for us. He was timely, professional, and fixed our issue. Highly recommend him to others”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>Chris Moncer</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
              <div className="hub-rev pv-reveal" style={{ '--i': 0 } as CSSProperties}>
                <div aria-label="5 out of 5 stars" className="pv-stars" role="img">★★★★★</div>
                <p className="t-body-sm" style={{ margin: '0 0 14px' }}>“Christian and Mike O. were fantastic. They quickly fixed a clog impacting multiple sinks and offered expert advice on continued general maintenance.”</p>
                <div className="review-author"><span className="review-avatar"><Icon08 /></span><div><strong className="t-label" style={{ fontSize: '14px' }}>RJ Bruce</strong><div className="t-caption pv-cap">Verified Customer</div></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="clogged-drains" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="svp-vsplit">
            <div className="svp-vsplit-txt"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>How We Clear It</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>How Does a Plumber Clean a Drain?</h2><p className="t-body pv-mute">It depends on how deep and how stubborn the clog is. Store-bought cleaners and plungers can handle a fresh, simple clog near the fixture. When a clog is deeper in the pipe, or keeps coming back, it needs the right tool for the job:</p><div className="svp-body">
                <ol className="svp-ladder">
                  <li><span><strong>A drain snake (auger)</strong> clears most clogs in sinks, tubs and showers.</span></li>
                  <li><span><strong>A rodding machine</strong> reaches clogs deeper in the line that a handheld snake can’t get to.</span></li>
                  <li><span><strong><a href="/hydro-jetting">Hydro jetting</a></strong> scours grease and buildup off the pipe walls when clearing a path through the middle isn’t enough.</span></li>
                  <li><span><strong>A camera inspection</strong> when the same drain keeps clogging, so you can see what’s actually going on inside the pipe.</span></li>
                </ol>
                <p className="t-body pv-mute">We clear the drain first, then check whether it’s a one-time clog or part of a bigger pattern.</p>
              </div></div>
            <figure className="svp-vphoto"><img src="/images/service-pages-v3/drain-cleaning-17.webp" alt="J. Blanton plumber running a drain machine into a bathtub drain" loading="lazy" /></figure>
          </div>
          <div className="svp-duo svp-duo--2">
            <div className="svp-qa">
              <h3 className="t-h4 svp-qa-h">Tried a snake and it didn’t work?</h3>
              <p className="t-body-sm">A hardware-store snake is short and doesn’t have much cutting power. If it didn’t clear the drain, or got stuck, the clog is usually further down the line than it can reach. Stop there and call us before you push it further.</p>
            </div>
            <aside className="svp-tip"><span className="svp-ico svp-ico--tip"><Icon10 /></span><div>
                <h3 className="t-h4 svp-co-h">Toilet Clogs</h3>
                <p className="t-body pv-mute">A plunger fixes most toilet clogs. When it doesn’t, the clog is usually stuck in the toilet itself or further down the drain. Don’t keep flushing to &quot;push it through&quot;: every flush adds more water to a bowl that can’t drain, and that’s how a clog turns into an overflow. If the toilet backs up when you run the sink, shower or washing machine, the problem is likely in the main line, not the toilet.</p>
              </div></aside>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="bathroom-drains-group" style={{ background: '#F9F3EC' }}>
        <div className="wrap">
          <div className="svp-folds">
            <details className="svp-fold" id="bathroom-drains" open>
              <summary><span className="svp-fold-sum"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Bathroom Drains</span><h2 className="hub-h2 t-h2 svp-panel-h">Clogged Shower, Tub and Bathroom Sink Drains</h2></span><span className="svp-fold-chev" aria-hidden="true"></span></summary>
              <div className="svp-fold-body">
                <div className="svp-vsplit svp-vsplit--fold">
                  <div className="svp-body">
                    <p className="t-body pv-mute">Hair and soap scum cause most clogs in showers, tubs and bathroom sink drains. They bind together a little past the drain opening, where you can’t see them, and the water takes a bit longer to go down every week. The signs:</p>
                    <ul className="svp-list">
                      <li><span className="chk"><Icon04 /></span><span><strong>Water pools around your feet</strong> in the shower, or the tub takes minutes to empty.</span></li>
                      <li><span className="chk"><Icon04 /></span><span><strong>The sink fills up</strong> while you wash your hands or brush your teeth.</span></li>
                      <li><span className="chk"><Icon04 /></span><span><strong>The drain smells</strong>, even though the water still goes down.</span></li>
                      <li><span className="chk"><Icon04 /></span><span><strong>You pull hair out of the strainer</strong> and the drain is slow again within days.</span></li>
                    </ul>
                    <p className="t-body pv-mute">We take out the stopper or strainer, clear the hair and buildup from the drain and the trap, and run water to make sure it drains the way it should. If the clog sits deeper in the line, we use a rodding machine to reach it.</p>
                    <p className="t-body pv-mute">If the tub or shower backs up when you flush the toilet or run the washing machine, the clog isn’t in that drain. It’s in the main line (see <a href="#sewer-drain-clearing">Sewer Drain Clearing</a>).</p>
                    <div className="svp-qa">
                      <h3 className="t-h4 svp-qa-h">What can I pour down my shower drain to make it drain faster?</h3>
                      <p className="t-body-sm">Nothing you pour will remove a hair clog. Liquids run past it or open a small path, and the drain slows down again. Hair has to be pulled out or cut through.</p>
                    </div>
                    <p className="t-body pv-mute">Water drains fine, but the shower drips or won’t hold its temperature? That’s the valve or the fixture, not the drain. See <a href="/services/plumbing#shower">Shower Repair</a>.</p>
                  </div>
                  <figure className="svp-vphoto"><img src="/images/service-pages-v3/drain-cleaning-18.webp" alt="Hair clog pulled out of a bathtub drain on the end of a drain snake" loading="lazy" /></figure>
                </div>
                <div className="svp-fold-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink></div>
              </div>
            </details>
            <details className="svp-fold" id="kitchen-sink-drain">
              <summary><span className="svp-fold-sum"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Kitchen Sinks</span><h2 className="hub-h2 t-h2 svp-panel-h">My Kitchen Sink Is Clogged. How Can I Unclog It?</h2></span><span className="svp-fold-chev" aria-hidden="true"></span></summary>
              <div className="svp-fold-body">
                <div className="svp-vsplit svp-vsplit--fold"><div className="svp-body">
                    <p className="t-body pv-mute">Start with a plunger, and skip the chemical cleaner. If the sink is still slow, or it clogs again a few days later, the clog is further down the line and needs a professional cleaning.</p>
                    <p className="t-body pv-mute">Grease is the most common cause of a clogged kitchen sink. It hardens inside the pipe long after it goes down the drain, then catches food scraps and coffee grounds until the water stops moving. If your kitchen sink and the sink next to it are both slow, the clog is probably in the line they share.</p>
                    <p className="t-body pv-mute">We clear the line, not just the trap under the sink. When grease has coated the pipe walls, we can hydro jet the kitchen line so the clog doesn’t come right back. And we’ll walk you through what to keep out of the sink going forward. If the problem is the disposal itself, see <a href="/services/plumbing#garbage-disposal">Garbage Disposal Repair</a>.</p>
                  </div><img className="svp-img svp-vphoto" src="/images/service-pages-v3/kitchen-sink-rodding.webp" alt="J. Blanton plumber clearing a kitchen sink drain with a drain machine" loading="lazy" /></div>
                <div className="svp-fold-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink></div>
              </div>
            </details>
            <details className="svp-fold" id="sewer-drain-clearing">
              <summary><span className="svp-fold-sum"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Main Line Clogs</span><h2 className="hub-h2 t-h2 svp-panel-h">Sewer Drain Clearing</h2></span><span className="svp-fold-chev" aria-hidden="true"></span></summary>
              <div className="svp-fold-body">
                <div className="svp-vsplit svp-vsplit--fold"><div className="svp-body">
                    <p className="t-body pv-mute">When more than one drain in the house is slow or backing up, the problem is usually in the main sewer line, not a single fixture. Watch for:</p>
                    <ul className="svp-list">
                      <li><span className="chk"><Icon04 /></span><span>Water coming up through a <strong>basement floor drain</strong>.</span></li>
                      <li><span className="chk"><Icon04 /></span><span>The <strong>toilet or tub backing up when the washing machine drains</strong>.</span></li>
                      <li><span className="chk"><Icon04 /></span><span><strong>Toilets gurgling</strong> when you run water somewhere else.</span></li>
                    </ul>
                    <p className="t-body pv-mute">A main line clog needs professional equipment. We can run a camera to show you what’s blocking the line before we clear it. See <a href="/sewer-rodding">Sewer Rodding</a> for how we clear main lines, and <a href="/sewer-repair">Sewer Repair</a> if the camera shows a damaged pipe.</p>
                    <div className="svp-qa">
                      <h3 className="t-h4 svp-qa-h">Can a sewer backup come up into the washing machine?</h3>
                      <p className="t-body-sm">Yes. The washer drains into the same main line as the rest of the house. When that line is blocked, the water it pumps out has nowhere to go and comes back up at the lowest drain, often a floor drain or a tub.</p>
                    </div>
                    <div className="svp-warn" role="note"><span className="svp-ico svp-ico--warn"><Icon05 /></span><p className="t-body">If sewage is already coming up into the house, stop running water and call us now. Not sure if it counts as an emergency? See <a href="/emergency-plumbing">Emergency Plumbing</a>.</p></div>
                  </div><img className="svp-img svp-vphoto" src="/images/service-pages-v3/sewer-cleanout-rodding.webp" alt="Drain machine and sewer camera set up at an open sewer cleanout in a front yard" loading="lazy" /></div>
                <div className="svp-fold-cta"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink></div>
              </div>
            </details>
          </div>
        </div>
      </section>

      <section className="fin2">
        <div className="fin2-in">
          <p className="fin2-stat"><small>As low as</small><span className="fin2-num">0%</span></p>
          <div className="fin2-copy"><span className="t-eyebrow fin2-eyebrow">Financing</span><h2 className="t-h2 fin2-h"><span className="fin2-h-d">Fix It With Financing As Low As 0%</span><span className="fin2-h-m">Fix It With Financing As Low As 0%</span></h2><p className="fin2-body">We’ve partnered with trusted lenders, so you can get the service you need now and pay on your terms.</p><div className="fin2-row"><PhoneLink href={phone.href} display={phone.display} className="btn btn-onred t-btn hub-fin-cta">Ask about financing options</PhoneLink><p className="fin2-fine">Subject to credit approval. Rates and terms vary.</p></div></div>
        </div>
      </section>

      <section className="sec svp-sec" id="chemical-cleaners" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="svp-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Chemical Cleaners</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Why Don’t Plumbers Like Drano?</h2><p className="t-body pv-mute">Because Drano and other chemical drain cleaners can damage your pipes, and they rarely remove the whole clog. They’re the first thing most people reach for, and they do work, but chemically, not mechanically:</p></div>
          <div className="svp-versus">
            <div className="svp-panel svp-versus-no">
              <ul className="svp-vrows">
                <li><span className="svp-ico svp-ico--no"><Icon11 /></span><div>
                    <h3 className="t-h4 svp-co-h">They can damage your pipes.</h3>
                    <p className="t-body-sm">They work by burning through the clog with harsh chemicals, and repeated use is hard on seals and can corrode older pipes over time, especially cast iron and clay lines.</p>
                  </div></li>
                <li><span className="svp-ico svp-ico--no"><Icon11 /></span><div>
                    <h3 className="t-h4 svp-co-h">They usually clear a path, not the clog.</h3>
                    <p className="t-body-sm">The buildup on the pipe walls stays there, so the drain slows down again. For a recurring clog, they hide a problem that needs a real diagnosis.</p>
                  </div></li>
                <li><span className="svp-ico svp-ico--no"><Icon11 /></span><div>
                    <h3 className="t-h4 svp-co-h">They make the next step harder.</h3>
                    <p className="t-body-sm">If the cleaner doesn’t work, you’re left with a sink full of chemicals that you, or your plumber, now have to work around.</p>
                  </div></li>
              </ul>
            </div>
            <div className="svp-panel svp-versus-yes">
              <div className="svp-vrow"><span className="svp-ico svp-ico--yes"><Icon12 /></span><div>
                  <h3 className="t-h4 svp-co-h">What do plumbers use instead of Drano?</h3>
                  <p className="t-body-sm">Mechanical tools: a plunger or snake for simple clogs, and professional rodding machines or hydro jetting for clogs deeper in the line. To keep drains clear between visits, the best habit is simple: keep grease, wipes and food scraps out of them.</p>
                </div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec svp-band" id="worth-it">
        <div className="wrap">
          <div className="svp-band-in">
            <div className="svp-band-head"><span className="t-eyebrow" style={{ color: '#F9F3EC' }}>Professional Drain Cleaning</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Is Professional Drain Cleaning Worth It?</h2><p className="t-body pv-mute">For a single fresh clog that a plunger clears and stays clear, you probably don’t need us. Professional drain cleaning is worth it when:</p></div>
            <div className="svp-body svp-band-body">
              <ul className="svp-list">
                <li><span className="chk"><Icon04 /></span><span><strong>The same drain keeps clogging</strong>, which means buildup is still in the pipe.</span></li>
                <li><span className="chk"><Icon04 /></span><span><strong>Store-bought cleaners or a snake didn’t work.</strong></span></li>
                <li><span className="chk"><Icon04 /></span><span><strong>More than one drain is slow</strong>, which points to the main line.</span></li>
                <li><span className="chk"><Icon04 /></span><span><strong>You live in an older home</strong> with years of buildup in the pipes.</span></li>
              </ul>
              <p className="t-body pv-mute">A professional cleaning clears the buildup along the pipe, not just a small hole through the clog, so the drain stays clear much longer.</p>
            </div>
            <div className="svp-ctas svp-band-ctas"><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline-light t-btn" label="Schedule Service" /></div>
          </div>
        </div>
      </section>

      <section className="sec svp-sec" id="what-happens-when-you-call" style={{ background: '#F1E8DC' }}>
        <div className="wrap">
          <div className="hp-why"><div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Why J. Blanton</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>What Happens When You Call</h2><p className="t-body pv-mute" style={{ margin: '0 0 32px' }}>The most common complaint about plumbing companies is simple: you called a plumber and got a salesman. Here’s how we work instead.</p><div className="hp-why-list">
                <div className="hp-why-item">
                  <h3 className="t-h4" style={{ margin: '0 0 8px' }}>We Find the Real Cause</h3>
                  <p className="t-body-sm pv-mute" style={{ margin: '0' }}>We don’t just clear the symptom. When it’s needed, we run a camera down the line so you see what we see instead of taking our word for it.</p>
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
          <div className="svp-area-head"><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Service Area</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 18px' }}>Drain Cleaning Across Illinois and Ohio</h2><p className="t-body pv-mute">We have offices from Northbrook to Naperville, from Evanston to Elgin, and in Columbus. No matter where in Chicagoland or Central Ohio you are, we can get a plumber to your drain.</p></div>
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
            <div className="ndc-text"><p className="t-eyebrow ndc-eyebrow"><span className="ndc-eb-d">Annual Protection Plan</span><span className="ndc-eb-m">No Drip Club</span></p><h2 className="t-h2 ndc-h2">Join the No Drip Club</h2><p className="ndc-body">A slow drain rarely fixes itself. Your yearly maintenance visits give a plumber the chance to spot a drain that’s starting to slow down before it turns into a backup.</p><ul className="ndc-list">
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
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How much does it cost to clean drains?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Nobody wants to call a plumber without knowing what it’s going to cost. The price depends on which drain is clogged, how deep the clog is, and whether the line needs a camera inspection or hydro jetting instead of a standard cleaning. We look at it first and give you a flat price before any work starts.</p>
                  <p className="faq-full">Nobody wants to call a plumber without knowing what it’s going to cost. The price depends on which drain is clogged, how deep the clog is, and whether the line needs a camera inspection or hydro jetting instead of a standard cleaning. We look at it first and give you a flat price before any work starts.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How long does it take a plumber to unblock a drain?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">You want your sink or shower back as soon as possible. Most clogs in a single drain are cleared in one visit. A clog that’s deep in the line, or keeps coming back, can take longer if we need to run a camera or hydro jet the pipe. We’ll tell you what to expect once we’ve seen the drain.</p>
                  <p className="faq-full">You want your sink or shower back as soon as possible. Most clogs in a single drain are cleared in one visit. A clog that’s deep in the line, or keeps coming back, can take longer if we need to run a camera or hydro jet the pipe. We’ll tell you what to expect once we’ve seen the drain.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Can I unblock a drain myself?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Often, yes. A plunger or a hand snake can clear a fresh clog near the fixture. If the drain clogs again soon after, the snake doesn’t clear it, or more than one drain is slow, the clog is deeper than DIY tools can reach. That’s the point to call us, before a stuck snake or a sink full of chemicals makes the job harder.</p>
                  <p className="faq-full">Often, yes. A plunger or a hand snake can clear a fresh clog near the fixture. If the drain clogs again soon after, the snake doesn’t clear it, or more than one drain is slow, the clog is deeper than DIY tools can reach. That’s the point to call us, before a stuck snake or a sink full of chemicals makes the job harder.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">What do plumbers say about baking soda and vinegar?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It’s a popular trick, and it feels like it should work. The fizz looks impressive, but it doesn’t have the power to break up a real clog of grease, hair or wipes. At best, it can freshen a drain that’s already flowing. If your drain is slow or stopped, it needs a mechanical fix.</p>
                  <p className="faq-full">It’s a popular trick, and it feels like it should work. The fizz looks impressive, but it doesn’t have the power to break up a real clog of grease, hair or wipes. At best, it can freshen a drain that’s already flowing. If your drain is slow or stopped, it needs a mechanical fix.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Will a toilet clog eventually dissolve?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">It’s tempting to wait and hope. A clog made of toilet paper can sometimes soften and clear on its own after a few hours. Wipes, paper towels and other items don’t dissolve, and leaving them there can turn a clog into a backup. If the plunger hasn’t worked, call us rather than flushing again.</p>
                  <p className="faq-full">It’s tempting to wait and hope. A clog made of toilet paper can sometimes soften and clear on its own after a few hours. Wipes, paper towels and other items don’t dissolve, and leaving them there can turn a clog into a backup. If the plunger hasn’t worked, call us rather than flushing again.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Is a clogged toilet considered a sewer backup?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Usually not, and that’s good news. If only one toilet is clogged and the rest of the house drains normally, the clog is in that toilet or its drain. If the toilet backs up when you run other fixtures, or water comes up through a floor drain or tub, the main sewer line is likely blocked. That needs <a href="/sewer-rodding">sewer rodding</a>, and it shouldn’t wait.</p>
                  <p className="faq-full">Usually not, and that’s good news. If only one toilet is clogged and the rest of the house drains normally, the clog is in that toilet or its drain. If the toilet backs up when you run other fixtures, or water comes up through a floor drain or tub, the main sewer line is likely blocked. That needs <a href="/sewer-rodding">sewer rodding</a>, and it shouldn’t wait.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">Do the sink and toilet go to the same drain?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">They have separate drains at first, then usually join a shared line on the way to the main sewer line. That’s why a clog in the shared line can make the sink and toilet act up at the same time. When that happens, we look further down the line, not just at one fixture.</p>
                  <p className="faq-full">They have separate drains at first, then usually join a shared line on the way to the main sewer line. That’s why a clog in the shared line can make the sink and toilet act up at the same time. When that happens, we look further down the line, not just at one fixture.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">How often do drains need to be cleaned?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Most people only think about their drains when one stops working. If your drains flow normally, they don’t need cleaning on a schedule. If the same drain clogs again and again, or you live in an older home with years of buildup in the pipes, a professional cleaning can stop the cycle. For the main sewer line, see our guide to <a href="/sewer-rodding#sewer-maintenance">sewer line maintenance</a>.</p>
                  <p className="faq-full">Most people only think about their drains when one stops working. If your drains flow normally, they don’t need cleaning on a schedule. If the same drain clogs again and again, or you live in an older home with years of buildup in the pipes, a professional cleaning can stop the cycle. For the main sewer line, see our guide to <a href="/sewer-rodding#sewer-maintenance">sewer line maintenance</a>.</p>
                </div></div>
              <div className="faq-item2"><button className="faq-q" type="button" aria-expanded="false"><span className="faq-q-text">What do plumbers recommend to keep drains clean?</span><span className="faq-plus" aria-hidden="true">+</span></button><div className="faq-panel">
                  <p className="faq-preview">Most clogs can be prevented. Keep grease and oil out of the kitchen sink, use a strainer to catch hair in showers and tubs, and flush nothing but toilet paper. Those three habits prevent more clogs than any product you can pour down a drain.</p>
                  <p className="faq-full">Most clogs can be prevented. Keep grease and oil out of the kitchen sink, use a strainer to catch hair in showers and tubs, and flush nothing but toilet paper. Those three habits prevent more clogs than any product you can pour down a drain.</p>
                </div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="book" className="sec final-cta final-cta--alt">
        <div className="wrap hub-final">
          <div><span className="t-eyebrow" style={{ color: '#BC0E0E' }}>Ready When You Are</span><h2 className="hub-h2 t-h2" style={{ margin: '12px 0 16px' }}>Slow Drain? Let’s Clear It Before It Backs Up.</h2><p className="t-body pv-mute">Call now. We’ll find what’s causing it, clear it, and give you a flat price before we start.</p></div>
          <div className="hub-final-btns" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}><PhoneLink href={phone.href} display={phone.display} className="btn btn-hero-cta t-btn"><Icon01 />Call Now</PhoneLink><ScheduleTrigger as="button" className="btn btn-outline t-btn" label="Schedule a Service" /></div>
        </div>
      </section>
    </>
  );
}
