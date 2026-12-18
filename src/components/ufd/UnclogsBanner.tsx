'use client';

import dynamic from 'next/dynamic';
import { UFD_BANNER_ENABLED } from '@/lib/ufd';

const UfdStyles = dynamic(() => import('./UfdStyles'));

/*
  UFD-01 — the approved "1A" bar. Copy is exact, supplied by Marketing. The photo is the CloudFront file as is
  (plain <img>, no re-optimisation; file served from /public as supplied); the crop is CSS only. Reused as-is on the home page, the Tier 1 city hubs
  and the sewer hub; the master switch is UFD_BANNER_ENABLED (src/lib/ufd.ts).
*/
const IMG = '/images/ufd/employees-pickup-truck.jpg';
const HREF = 'https://i.jblantonplumbing.com/clogs-for-dogs';
const ALT = 'Two J. Blanton team members and a colleague standing beside a truck bed loaded with bags of dog food';

export default function UnclogsBanner() {
  if (!UFD_BANNER_ENABLED) return null;
  return (
    <div className="ufd-scope">
      <UfdStyles />
      <section className="ufd ufd-a" aria-labelledby="ufd-h">
        <div className="ufd-a-copy">
          <p className="ufd-eyebrow">UNCLOGS FOR DOGS</p>
          <h2 id="ufd-h" className="ufd-title">Clear your main sewer line for $93.</h2>
          <p className="ufd-pill">Camera inspection included</p>
          <p className="ufd-text">Every booking sends 10 lbs of dog food to a local animal shelter.</p>
          <a className="ufd-btn ufd-btn--cream" href={HREF} rel="noopener">
            Book online now <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
        <div className="ufd-a-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMG} alt={ALT} loading="lazy" decoding="async" />
        </div>
      </section>
    </div>
  );
}
