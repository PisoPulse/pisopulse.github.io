import { ArrowRight, Check, ChevronDown, ChevronRight, Download, Monitor, Radar } from "lucide-react";

export function ConnectSection() {
  return (
    <section aria-labelledby="connect-title" className="connect-section section-pad" id="connect">
      <div className="container">
        <div className="section-heading section-heading-center">
          <p className="eyebrow">Standalone edition</p>
          <h2 id="connect-title">Meet PisoPulse <span>Connect.</span></h2>
          <p>Designed for operators who want a simple coin-operated timer on each PC, without a dedicated centralized server.</p>
        </div>
        <div className="connect-layout">
          <div className="connect-info">
            <div className="connect-icon"><Monitor size={24} aria-hidden="true" /></div>
            <h3>Simple local workstation control</h3>
            <ul>
              <li><Check size={18} aria-hidden="true" /> Independent timer and direct coinslot setup</li>
              <li><Check size={18} aria-hidden="true" /> Streamlined Connect dashboard</li>
              <li><Check size={18} aria-hidden="true" /> Discover and manage compatible Connect PCs individually</li>
            </ul>
            <button className="button button-secondary" type="button" disabled><Download size={17} aria-hidden="true" /> Download Installer — Coming Soon</button>
            <p className="connect-note">Windows installer not yet available. No download link is active.</p>
          </div>
          <figure className="connect-preview">
            <div className="connect-dashboard" aria-label="Illustrative PisoPulse Connect dashboard">
              <div className="connect-dashboard-header"><span><b>Piso<span className="connect-cyan">Pulse</span></b><small>CONNECT</small></span></div>
              <div className="connect-dashboard-body">
                <div className="connect-dashboard-manage">
                  <div><small>Managing workstation</small><span className="connect-dashboard-control">PISO-PC01 <ChevronDown size={17} aria-hidden="true" /></span></div>
                  <span className="connect-dashboard-control connect-discover"><Radar size={20} aria-hidden="true" /> Discover PCs</span>
                </div>
                <div className="connect-workstation-card">
                  <div className="connect-workstation-header">
                    <Monitor size={28} className="connect-cyan" aria-hidden="true" />
                    <div><strong>PISO-PC01</strong><small>piso-pc01.local:3210</small></div>
                    <span className="connect-online"><i aria-hidden="true" /> Online</span>
                  </div>
                  <div className="connect-dashboard-metrics">
                    <div><small>Today's sales</small><strong className="connect-cyan">₱345</strong></div>
                    <div><small>Available time</small><strong>00:24:15</strong></div>
                    <div><small>Session</small><span className="connect-online">In use</span></div>
                    <div><small>Coinslot</small><span className="connect-online"><i aria-hidden="true" /> Always ON</span></div>
                  </div>
                </div>
                <div className="connect-dashboard-tabs"><span>Overview</span><span>Rates</span><span>Security</span></div>
                <div className="connect-services">
                  <strong>Local workstation services</strong>
                  {["Timer engine", "JCOM listener", "Security service", "Local database"].map(service => (
                    <div key={service}><span>{service}</span><span className="connect-online"><i aria-hidden="true" /> Running</span></div>
                  ))}
                </div>
                <div className="connect-my-workstations">
                  <div className="connect-my-workstations-heading"><strong>My workstations</strong><small>1 added</small></div>
                  <div className="connect-workstation-row"><Monitor size={22} className="connect-cyan" aria-hidden="true" /><div><strong>PISO-PC01</strong><small>Session active</small></div><span className="connect-cyan">₱345</span><ChevronRight size={19} aria-hidden="true" /></div>
                </div>
              </div>
            </div>
            <figcaption>Dashboard preview based on the approved design · Simulated workstation data.</figcaption>
          </figure>
        </div>
        <div className="connect-upgrade">
          <div>
            <h3>Want more features?</h3>
            <p>Upgrade to PisoPulse Centralized — <strong>FREE for up to 5 workstations!</strong></p>
            <p>Access the centralized management experience and its additional features.</p>
          </div>
          <a href="#features" className="button button-primary">Explore Centralized <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
