import { Check, CircleHelp } from "lucide-react";
import { productConfig } from "../data/siteConfig";

export function PricingSection() {
  return (
    <section aria-labelledby="pricing-title" className="pricing-section section-pad" id="pricing">
      <div className="container">
        <div className="section-heading section-heading-center">
          <p className="eyebrow">Straight answers, no guesswork</p>
          <h2 id="pricing-title">Plans built for <span>your shop.</span></h2>
          <p>Other edition limits, license terms, and final prices are being confirmed. We’ll publish them when the product details are ready.</p>
        </div>
        <div className="pricing-grid">
          <article className="pricing-card">
            <div className="pricing-card-top"><span className="pricing-icon"><Check size={20} /></span><span className="status-badge">Up to 5 workstations</span></div>
            <h3>Free Edition</h3>
            <p className="pricing-summary">Centralized management for shops with up to five workstations.</p>
            <p className="pricing-amount">Free</p>
            <ul><li><Check size={16} /> Up to 5 workstations</li><li><CircleHelp size={16} /> Included capabilities to be confirmed</li><li><CircleHelp size={16} /> Coinslot support depends on the final free build</li></ul>
            <a className="button button-outline" href="#support">Ask about availability</a>
          </article>
          <article className="pricing-card pricing-card-featured">
            <div className="pricing-card-top"><span className="pricing-icon pricing-icon-blue"><Check size={20} /></span><span className="status-badge status-blue">Licensing details pending</span></div>
            <h3>Licensed Edition</h3>
            <p className="pricing-summary">Options for shops that need more from their setup.</p>
            <p className="pricing-amount">{productConfig.pricing.status}</p>
            <ul><li><CircleHelp size={16} /> License scope to be confirmed</li><li><CircleHelp size={16} /> Activation method to be confirmed</li><li><CircleHelp size={16} /> No final price or payment method published</li></ul>
            <a className="button button-primary" href="#support">Licensing inquiries</a>
          </article>
        </div>
        <p className="pricing-footnote">No purchase or activation can be completed through this website.</p>
      </div>
    </section>
  );
}
