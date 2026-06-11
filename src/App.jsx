import React, { useState, useEffect, useRef } from "react";
import Cursor from "./Cursor";

// --- DATA ---
const NAV_LINKS = ["About", "Services", "Sustainability", "Markets", "FMCG", "Contact"];

const ABOUT_ITEMS = [
  { id: "01", title: "GLOBAL NETWORK", desc: "Strategic relationships across the Middle East, Asia, Europe, and CIS regions built on trust and long-term commitment." },
  { id: "02", title: "LOGISTICAL PRECISION", desc: "End-to-end supply chain management with board-level compliance, documentation audits, and timely transit execution." },
  { id: "03", title: "CAPITAL PROTECTION", desc: "Sophisticated risk mitigation and credit frameworks protecting global capital in high-value resource movements." },
  { id: "04", title: "MARKET INTELLIGENCE", desc: "Data-driven insights and structured commercial agreements ensuring optimal pricing terms across key demand centers." }
];

const SERVICES_ITEMS = [
  { id: "01", title: "COMMODITY SOURCING", sub: "STRATEGIC RESOURCE ACQUISITION", desc: "We identify and procure high-quality energy resources and industrial goods from vetted global suppliers, ensuring supply security and pricing optimization." },
  { id: "02", title: "TRADE FACILITATION", sub: "CROSS-BORDER CONTRACTING", desc: "Airtight negotiation, contract structuring, legal compliance, and multi-jurisdictional clearing processes for seamless international resource trades." },
  { id: "03", title: "SUPPLY CHAIN OPERATIONS", sub: "END-TO-END TRANSIT LOGISTICS", desc: "Managing complex maritime shipping, customs clearances, storage nodes, and real-time cargo tracking to ensure zero-delay operations." }
];

const PROCESS_ITEMS = [
  { id: "I", title: "REQUIREMENT ANALYSIS", desc: "Detailing volumes, delivery timelines, product specifications, and quality parameters." },
  { id: "II", title: "SOURCING & VERIFICATION", desc: "Engaging our verified producer network to secure allocation and confirm compliance." },
  { id: "III", title: "COMMERCIAL STRUCTURING", desc: "Formulating legal structures, credit facilities, risk hedging, and purchase terms." },
  { id: "IV", title: "REGULATORY COMPLIANCE", desc: "Preparing customs files, maritime documents, certificates of origin, and compliance clearing." },
  { id: "V", title: "LOGISTICS EXECUTION", desc: "Coordinating vessel booking, freight tracking, cargo inspections, and terminal handovers." }
];

// --- UTILS ---
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// --- COMPONENTS ---

const Reticle = ({ active }) => (
  <div style={{
    width: 24,
    height: 24,
    borderRadius: "50%",
    border: active ? "1px solid #1a2b3c" : "1px solid transparent",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "border 0.3s ease",
    marginRight: 16
  }}>
    <div style={{
      width: 4,
      height: 4,
      borderRadius: "50%",
      backgroundColor: "#1a2b3c",
      opacity: active ? 1 : 0,
      transition: "opacity 0.3s ease"
    }} />
  </div>
);

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed",
      top: 0, left: 0, right: 0, zIndex: 100,
      padding: "2rem 4rem",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: scrolled ? "rgba(255,255,255,0.9)" : "transparent",
      backdropFilter: scrolled ? "blur(10px)" : "none",
      transition: "all 0.4s ease",
    }}>
      <div style={{ fontSize: "0.8rem", fontWeight: 400, letterSpacing: "0.2em", color: "#1a2b3c" }}>
        TWENTY1GLOBAL
      </div>
      <div style={{ display: "flex", gap: "2.5rem", alignItems: "center" }}>
        {NAV_LINKS.map(link => (
          <a key={link} href={`#${link.toLowerCase()}`} style={{
            fontSize: "0.65rem",
            textTransform: "uppercase",
            letterSpacing: "0.15em",
            color: "#4a5b6c",
            textDecoration: "none",
            transition: "color 0.2s"
          }}>
            {link}
          </a>
        ))}
        <button style={{
          padding: "10px 24px",
          background: "transparent",
          border: "1px solid rgba(26, 43, 60, 0.2)",
          fontSize: "0.65rem",
          letterSpacing: "0.15em",
          color: "#1a2b3c",
         
        }}>
          GET IN TOUCH
        </button>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      padding: "0 4rem",
      position: "relative"
    }}>
      <div style={{ maxWidth: "1400px", width: "100%", margin: "0 auto", zIndex: 2 }}>
        <div style={{ fontSize: "0.65rem", letterSpacing: "0.2em", color: "#4a5b6c", marginBottom: "2rem" }}>
          TWENTY1GLOBAL TRADING
        </div>
        <h1 style={{
          fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
          fontWeight: 300,
          color: "#1a2b3c",
          lineHeight: 1.2,
          letterSpacing: "0.1em",
          maxWidth: "800px",
          margin: 0
        }}>
          POWERING GLOBAL TRADE.<br />
          DELIVERING TRUSTED<br />
          EXECUTION.<br />
          MANAGING STRATEGIC<br />
          ASSETS.
        </h1>
        
        <div style={{ marginTop: "4rem", maxWidth: "500px" }}>
          <p style={{ color: "#4a5b6c", fontSize: "0.9rem", lineHeight: 1.8, fontWeight: 300 }}>
            Headquartered in Dubai with a strategic presence in Geneva and Singapore. We leverage deep logistical depth, board-level risk management, and structured execution to connect critical resources with high-demand global markets.
          </p>
        </div>
      </div>
    </section>
  );
}

function Section({ id, label, title, children }) {
  const [ref, inView] = useInView();
  return (
    <section id={id} ref={ref} style={{
      padding: "8rem 4rem",
      background: "linear-gradient(to bottom, rgba(255,255,255,0.7), rgba(255,255,255,0.95))",
      borderTop: "1px solid rgba(0,0,0,0.03)"
    }}>
      <div style={{
        maxWidth: "1400px",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "4rem",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(20px)",
        transition: "all 0.8s ease"
      }}>
        <div>
          <div style={{ fontSize: "0.65rem", letterSpacing: "0.2em", color: "#4a5b6c", marginBottom: "2rem", textTransform: "uppercase" }}>
            {label}
          </div>
          <h2 style={{
            fontSize: "clamp(2rem, 3vw, 3rem)",
            fontWeight: 300,
            color: "#1a2b3c",
            lineHeight: 1.3,
            letterSpacing: "0.1em",
            margin: "0 0 2rem 0",
            maxWidth: "500px"
          }}>
            {title}
          </h2>
          {id === "about" && (
            <div style={{ color: "#4a5b6c", fontSize: "0.9rem", lineHeight: 1.8, maxWidth: "450px", fontWeight: 300 }}>
              <p style={{ marginBottom: "1.5rem" }}>Twenty1Global Trading is an international commodity facilitator built on reliability, transparency, and structural depth. We coordinate high-value global resources, connecting supply nodes with key trading hubs through airtight execution at every stage of the trade cycle.</p>
              <p>Our expertise navigates complex cross-border logistics, customs documentation, and trade compliance, ensuring seamless trade flows across regions.</p>
            </div>
          )}
        </div>
        <div style={{ paddingTop: "4rem" }}>
          {children}
        </div>
      </div>
    </section>
  );
}

function ListItem({ id, title, sub, desc }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div 
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ display: "flex", marginBottom: "3rem", }}
    >
      <div style={{ display: "flex", width: "100%" }}>
        <div style={{ width: "200px", flexShrink: 0, display: "flex", alignItems: "flex-start" }}>
          {id && <span style={{ fontSize: "0.6rem", letterSpacing: "0.1em", color: "#4a5b6c", marginRight: "2rem", marginTop: "4px" }}>{id}</span>}
          <Reticle active={hovered} />
        </div>
        <div>
          <h3 style={{ fontSize: "1rem", fontWeight: 400, letterSpacing: "0.15em", color: "#1a2b3c", margin: "0 0 0.5rem 0" }}>{title}</h3>
          {sub && <div style={{ fontSize: "0.6rem", letterSpacing: "0.1em", color: "#7a8b9c", marginBottom: "1rem" }}>{sub}</div>}
          <p style={{ fontSize: "0.85rem", color: "#4a5b6c", lineHeight: 1.6, fontWeight: 300, margin: 0, maxWidth: "500px" }}>{desc}</p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500&display=swap');
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { 
          margin: 0; 
          font-family: 'Montserrat', sans-serif; 
          background-color: #f0f4f8; 
          /* Replace this URL with your actual mountain background image */
          background-image: url('/mountain-bg.gif'); 
          background-size: cover;
          background-position: center top;
          background-attachment: fixed;
        }
      `}</style>
      <Cursor />
      <Nav />
      <Hero />
      
      <Section id="about" label="About Us" title="WHERE MARKETS CONNECT WITH PRECISION.">
        {ABOUT_ITEMS.map(item => <ListItem key={item.id} {...item} />)}
      </Section>

      <Section id="services" label="Services" title="STRUCTURAL TRADE MANAGEMENT.">
        <p style={{ fontSize: "0.85rem", color: "#4a5b6c", lineHeight: 1.6, fontWeight: 300, margin: "0 0 4rem 0", maxWidth: "500px" }}>
          We offer institutional trade capability. From negotiation structure and customs clearing to maritime transit compliance, our systems secure seamless resource movements across major continents.
        </p>
        {SERVICES_ITEMS.map(item => <ListItem key={item.id} {...item} />)}
      </Section>

      <Section id="process" label="Our Process" title="FIVE STAGES OF FLAWLESS EXECUTION">
        {PROCESS_ITEMS.map(item => <ListItem key={item.id} {...item} />)}
      </Section>

    </>
  );
}
