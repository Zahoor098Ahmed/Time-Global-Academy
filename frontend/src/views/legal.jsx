import { useEffect, useState } from "react";
import { ContactLink, SiteSetting } from "../ContentContext.jsx";
import { SiteLink } from "../interactions.jsx";
import "./legal.css";

const icons = {
  shield: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
  document: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z M14 2v4a2 2 0 0 0 2 2h4 M16 13H8 M16 17H8 M10 9H8",
  lock: "M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75",
  eyeOff: "M2 2l20 20 M6.7 6.7C4.6 8 3 10 2 12c2 4.5 6 7 10 7 1.8 0 3.5-.5 5-1.4 M10.6 5.1C11 5 11.5 5 12 5c4 0 8 2.5 10 7-.5 1.1-1.2 2.2-2 3.1 M9.9 9.9a3 3 0 0 0 4.2 4.2",
  check: "M20 6 9 17l-5-5",
  monitor: "M3 4h18v12H3z M8 20h8 M12 16v4",
  wallet: "M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2 M3 5v14a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-4",
  bulb: "M9 18h6 M10 22h4 M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z",
  mail: "M3 5h18v14H3z M3 7l9 6 9-6",
  phone: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z",
  chat: "M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z",
  pin: "M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M12 6v6l4 2",
  calendar: "M3 5h18v16H3z M8 3v4 M16 3v4 M3 10h18",
  arrow: "M5 12h14 M13 6l6 6-6 6",
  list: "M8 6h13 M8 12h13 M8 18h13 M3 6h.01 M3 12h.01 M3 18h.01",
  print: "M6 9V2h12v7 M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2 M6 14h12v8H6z",
};

export function Icon({ name, className = "legal-icon" }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={icons[name]} />
  </svg>;
}

const formatDate = value => new Date(value + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// Highlights the contents entry for the section being read.
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const visible = new Map();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) visible.set(entry.target.id, entry.isIntersecting);
      const current = ids.find(id => visible.get(id));
      if (current) setActive(current);
    }, { rootMargin: "-120px 0px -60% 0px" });
    for (const id of ids) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [ids.join(",")]);
  return active;
}

function Contents({ sections, active }) {
  return <ol className="legal-toc-list">
    {sections.map((section, index) => <li key={section.id}>
      <a href={"#" + section.id} aria-current={active === section.id ? "location" : undefined}>
        <span className="legal-toc-number">{String(index + 1).padStart(2, "0")}</span>{section.title}
      </a>
    </li>)}
  </ol>;
}

function ContactCard() {
  return <div className="legal-contact-card">
    <p className="legal-contact-title">Questions? Talk to us</p>
    <ul>
      <li><Icon name="mail" /><ContactLink kind="email"><SiteSetting name="email" /></ContactLink></li>
      <li><Icon name="phone" /><ContactLink kind="phone"><SiteSetting name="phone" /></ContactLink></li>
      <li><Icon name="chat" /><ContactLink kind="whatsapp" target="_blank" rel="noopener noreferrer">Message us on WhatsApp</ContactLink></li>
      <li><Icon name="pin" /><span><SiteSetting name="address" /></span></li>
    </ul>
  </div>;
}

const legalPages = [
  { href: "/privacy", icon: "shield", label: "Privacy Policy" },
  { href: "/terms", icon: "document", label: "Terms and Conditions" },
];

export function LegalPage({ tone, artLabel, icon, eyebrow, title, intro, updated, readingTime, highlights, sections, related, closing }) {
  const active = useActiveSection(sections.map(section => section.id));
  return (
    <main className="legal flex-1" data-tone={tone}>
      <section className="legal-hero">
        <div aria-hidden="true" className="legal-glow legal-glow-cyan" />
        <div aria-hidden="true" className="legal-glow legal-glow-orange" />
        <div className="legal-hero-inner">
          <div>
          <nav aria-label="Breadcrumb" className="legal-breadcrumb">
            <ol><li><SiteLink href="/">Home</SiteLink></li><li aria-current="page">{title}</li></ol>
          </nav>
          <p className="legal-eyebrow"><Icon name={icon} />{eyebrow}</p>
          <h1 className="font-heading">{title}</h1>
          <p className="legal-intro">{intro}</p>
          <ul className="legal-meta">
            <li><Icon name="calendar" />Last updated <time dateTime={updated}>{formatDate(updated)}</time></li>
            <li><Icon name="clock" />{readingTime} min read</li>
            <li><Icon name="monitor" />Online and Karachi campus classes</li>
          </ul>
          <nav className="legal-switch" aria-label="Legal pages">
            {legalPages.map(page => <SiteLink key={page.href} href={page.href} aria-current={page.label === title ? "page" : undefined}>
              <Icon name={page.icon} />{page.label}
            </SiteLink>)}
          </nav>
          </div>
          <div className="legal-hero-art" aria-hidden="true">
            <Icon name={icon} />
            <span className="legal-hero-art-label">{artLabel}</span>
          </div>
        </div>
      </section>

      <div className="legal-layout">
        <aside className="legal-aside" aria-label="Page navigation">
          <nav className="legal-toc" aria-labelledby="legal-toc-heading">
            <p id="legal-toc-heading" className="legal-toc-heading"><Icon name="list" />On this page</p>
            <Contents sections={sections} active={active} />
          </nav>
          <ContactCard />
        </aside>

        <div className="legal-body">
          <details className="legal-toc-mobile">
            <summary><Icon name="list" />On this page</summary>
            <Contents sections={sections} active={active} />
          </details>

          <section className="legal-glance" aria-labelledby="legal-glance-heading">
            <h2 id="legal-glance-heading" className="font-heading">At a glance</h2>
            <ul>
              {highlights.map(item => <li key={item.title}>
                <span className="legal-glance-icon"><Icon name={item.icon} /></span>
                <div><p className="legal-glance-title">{item.title}</p><p>{item.text}</p></div>
              </li>)}
            </ul>
          </section>

          {sections.map((section, index) => <section key={section.id} id={section.id} className="legal-section" aria-labelledby={section.id + "-heading"}>
            <h2 id={section.id + "-heading"} className="font-heading">
              <span className="legal-section-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <a href={"#" + section.id}>{section.title}</a>
            </h2>
            <div className="legal-prose">{section.content}</div>
          </section>)}

          <section className="legal-closing">
            <div>
              <h2 className="font-heading">{closing.title}</h2>
              <p>{closing.text}</p>
            </div>
            <div className="legal-closing-actions">
              <ContactLink kind="email" className="legal-button legal-button-primary"><Icon name="mail" />Email the academy</ContactLink>
              <ContactLink kind="whatsapp" target="_blank" rel="noopener noreferrer" className="legal-button"><Icon name="chat" />WhatsApp</ContactLink>
              <button type="button" className="legal-button" onClick={() => window.print()}><Icon name="print" />Print or save as PDF</button>
            </div>
          </section>

          <SiteLink href={related.href} className="legal-related">
            <span className="legal-glance-icon"><Icon name={related.icon} /></span>
            <span><strong>{related.title}</strong><span>{related.text}</span></span>
            <Icon name="arrow" className="legal-icon legal-related-arrow" />
          </SiteLink>
        </div>
      </div>
    </main>
  );
}

export function Bullets({ items }) {
  return <ul className="legal-bullets">{items.map((item, index) => <li key={index}>{item}</li>)}</ul>;
}

export function Callout({ icon = "shield", title, children }) {
  return <div className="legal-callout"><Icon name={icon} /><div>{title && <p className="legal-callout-title">{title}</p>}<p>{children}</p></div></div>;
}

export function InfoCards({ items }) {
  return <div className="legal-cards">{items.map(item => <div key={item.title} className="legal-card">
    <p className="legal-card-title"><Icon name={item.icon} />{item.title}</p>
    <p>{item.text}</p>
  </div>)}</div>;
}

export function ContactDetails() {
  return <dl className="legal-contact-list">
    <div><dt>Academy</dt><dd><SiteSetting name="name" /></dd></div>
    <div><dt>Address</dt><dd><SiteSetting name="address" /></dd></div>
    <div><dt>Email</dt><dd><ContactLink kind="email"><SiteSetting name="email" /></ContactLink></dd></div>
    <div><dt>Phone / WhatsApp</dt><dd><ContactLink kind="phone"><SiteSetting name="phone" /></ContactLink></dd></div>
    <div><dt>Office hours</dt><dd><SiteSetting name="hours" /></dd></div>
  </dl>;
}
