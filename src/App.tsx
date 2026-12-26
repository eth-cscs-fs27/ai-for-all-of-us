import type { ReactNode } from 'react';
import { EthLogo } from './components/EthLogo';
import { Materials } from './components/Materials';
import { Programme } from './components/Programme';
import { WORKSHOP, blocks, optionalBlocks } from './data/workshop';
import { downloadICS, googleCalendarUrl } from './lib/calendar';

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="section" id={id}>
      <div className="container section__grid">
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

const facts: [string, string][] = [
  ['Date', WORKSHOP.date],
  ['Time', WORKSHOP.time],
  ['Place', WORKSHOP.place],
  ['Lecturer', WORKSHOP.lecturer],
];

export default function App() {
  return (
    <div className="app">
      <header className="site-header">
        <div className="container site-header__inner">
          <a href="#top" className="brand">
            <EthLogo className="brand__eth" />
            <span className="brand__divider" />
            <span className="brand__course">{WORKSHOP.title}</span>
          </a>
          <nav className="site-nav">
            <a href="#programme" className="site-nav__link">
              Programme
            </a>
            <a href="#materials" className="site-nav__link">
              Materials
            </a>
          </nav>
        </div>
      </header>

      <main className="app__main">
        <section className="hero">
          <div className="container">
            <div className="hero__inner">
              <p className="eyebrow">{WORKSHOP.eyebrow}</p>
              <h1>{WORKSHOP.title}</h1>
              <div className="hero__rule" />
              <p className="hero__lead">{WORKSHOP.lead}</p>
              <dl className="hero__meta">
                {facts.map(([name, value]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="hero__cta">
                <button type="button" className="btn" onClick={downloadICS}>
                  Add to your calendar (.ics)
                </button>
                <a className="btn" href={googleCalendarUrl} target="_blank" rel="noopener noreferrer">
                  Add to Google Calendar
                </a>
              </div>
            </div>
          </div>
        </section>

        <Section id="programme" title="Programme">
          <Programme blocks={blocks} />
        </Section>
        <Section id="optional" title="Optional blocks">
          <Programme blocks={optionalBlocks} />
        </Section>
        <Section id="materials" title="Materials">
          <Materials blocks={[...blocks, ...optionalBlocks]} />
        </Section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <span>{WORKSHOP.title}</span>
          <span>ETH Zürich for CSCS, {WORKSHOP.date}</span>
        </div>
      </footer>
    </div>
  );
}
