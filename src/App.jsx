import { profile, cases, moreProjects, deployment, certs } from './data.js';
import {
  useAfterLoad, useSmoothScroll, useSectionLinks, useTheme, useReveal,
  Header, HeroBand, CaseStudy, SectionNum, LazyMagnet, ExtLink, Tags, BackToTop, ClickSparks,
} from './shared.jsx';

// [id, label, short label for the phone section marker on very narrow screens]
const nav = [
  ['work', 'Work'],
  ['deployment', 'Deployment', 'Deploy'],
  ['about', 'About'],
  ['certs', 'Certifications', 'Certs'],
  ['contact', 'Contact'],
];
const headerText = {
  contents: 'Contents', nowReading: 'Sections, now reading', mainNav: 'Main',
  darkMode: 'Dark mode', on: 'On', off: 'Off',
};

function Hero({ fx, dark }) {
  return (
    <HeroBand fx={fx} dark={dark}>
      <div className="hero-meta">
        <span className="status"><span className="dot" aria-hidden="true" />{profile.openTo}</span>
        <span className="muted">{profile.location}</span>
      </div>
      <p className="hero-name">
        {profile.name} <span className="muted-strong">· {profile.role}</span>
      </p>
      <h1 className="hero-title">
        {profile.headline.split(profile.headlineAccent)[0]}
        <span className="hl">{profile.headline.includes(profile.headlineAccent) ? profile.headlineAccent : ''}</span>
        {profile.headline.split(profile.headlineAccent)[1]}
      </h1>
      <p className="hero-intro">{profile.intro}</p>
      <div className="hero-cta">
        {/* the two main actions lean toward the pointer a few px (mouse only; off under reduced motion) */}
        <LazyMagnet><a href="#work" className="btn btn-dark">See selected work</a></LazyMagnet>
        <LazyMagnet><a href="#contact" className="btn btn-outline">Get in touch</a></LazyMagnet>
      </div>
    </HeroBand>
  );
}

function Work() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <p className="label"><SectionNum n="01" />Selected work</p>
        <h2 className="h2 h2-gap">Selected projects, told as case studies.</h2>
        {cases.map((c) => (
          <CaseStudy key={c.title} c={c} placeholder="Screenshot coming soon"
            facts={[['Problem', c.problem], ['My role', c.role], ['Outcome', c.outcome]]} />
        ))}

        <div className="more">
          <h3 className="more-title">More projects</h3>
          <p className="more-sub">Apps I built on my own, with releases you can install.</p>
          {/* four cards: two per row, so none is left alone on a row */}
          <div className="grid-2">
            {moreProjects.map((m) => (
              <div key={m.title} className="card">
                <p className="eyebrow muted">{m.meta}</p>
                <h4 className="card-title">{m.title}</h4>
                <p className="card-body">{m.body}</p>
                <Tags items={m.stack} />
                <div className="link-row card-links">
                  {m.links.map((l) => (
                    <ExtLink key={l.url} href={l.url} label={`${m.title}: ${l.label}`}>{l.label}</ExtLink>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Deployment() {
  return (
    <section id="deployment" className="deploy-section">
      <div className="wrap">
        <div className="panel">
          <p className="label"><SectionNum n="02" />Deployment</p>
          <h2 className="h2-sm">I deploy what I build.</h2>
          <p className="panel-intro">
            Besides writing the apps, I set up and maintained the school’s Linux server (KVM VPS) during my internship, Mar–Jul 2026.
          </p>
          <div className="grid-4">
            {deployment.map((d) => (
              <div key={d.tag} className="deploy-item">
                <p className="deploy-tag">{d.tag}</p>
                <p className="deploy-body">{d.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="wrap section-plain">
      <div className="split">
        <div>
          <p className="label"><SectionNum n="03" />About</p>
          <h2 className="h2">Developer who also teaches.</h2>
        </div>
        <div className="about-text">
          <p>
            I study Informatics at ISB Atma Luhur (since 2023) and spent my internship as the school's de-facto dev and sysadmin at MAN 1 Bangka.
            I also teach Python to high-school students, which taught me to explain systems as clearly as I build them.
          </p>
          <p>
            Currently in the ASAH 2026 independent study program (AI Full-Stack Developer path, led by Dicoding and supported by GoTo), where I lead my team’s capstone project.
          </p>
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section id="certs" className="section">
      <div className="wrap">
        <p className="label"><SectionNum n="04" />Certifications</p>
        <h2 className="h2">Verified coursework.</h2>
        <p className="section-intro">
          Dicoding Indonesia courses completed Aug–Nov 2026, alongside the ASAH program. Each one links to its official credential.
        </p>
        <ul className="grid-2 cert-list">
          {certs.map((c) => (
            <li key={c.url} className="cert">
              <div className="cert-text">
                <p className="cert-skill">{c.skill}</p>
                <h3 className="cert-title">{c.title}</h3>
                <p className="muted small">Dicoding Indonesia · {c.date}</p>
              </div>
              <ExtLink href={c.url} label={`Verify credential: ${c.title}`}>Verify</ExtLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <p className="label"><SectionNum n="05" />Contact</p>
        <h2 className="contact-title">Have a project or a role? Let’s talk.</h2>
        <a href={`mailto:${profile.email}`} className="email link">{profile.email}</a>
        {/* GitHub and LinkedIn as icons (name in aria-label and title); the resume stays a text link */}
        <div className="link-row contact-links">
          {profile.github && (
            <ExtLink href={profile.github} className="icon-link" label="GitHub" title="GitHub">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
                <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .3" />
              </svg>
            </ExtLink>
          )}
          {profile.linkedin && (
            <ExtLink href={profile.linkedin} className="icon-link" label="LinkedIn" title="LinkedIn">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
              </svg>
            </ExtLink>
          )}
          {profile.resume && <ExtLink href={profile.resume} className="link resume-link">Resume (PDF)</ExtLink>}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="wrap site-footer">
      <div className="footer">
        <span>© {new Date().getFullYear()} {profile.name} · Bangka, Indonesia</span>
        <span>Built with React and Vite, deployed on Vercel</span>
      </div>
    </footer>
  );
}

export default function App() {
  useReveal();
  const fx = useAfterLoad();
  const [dark, toggleTheme] = useTheme();
  useSmoothScroll(fx);
  useSectionLinks();
  return (
    <>
      <a href="#work" className="skip-link">Skip to content</a>
      <Header nav={nav} t={headerText} shortName={profile.shortName} dark={dark} onToggleTheme={toggleTheme}
        action={profile.resume && <a href={profile.resume} className="btn btn-dark btn-sm">Resume</a>} />
      <main>
        <Hero fx={fx} dark={dark} />
        <Work />
        <Deployment />
        <About />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <ClickSparks fx={fx} />
    </>
  );
}
