import { useEffect } from 'react';
import { profile, cases, moreProjects, deployment, certs } from './data.js';

const isExternal = (url) => url.startsWith('http');

function ExtLink({ href, children, className = 'link', label }) {
  return (
    <a
      href={href}
      className={className}
      aria-label={label}
      {...(isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}

function Tags({ items }) {
  return (
    <ul className="tags" aria-label="Tech stack">
      {items.map((t) => (
        <li key={t} className="tag">{t}</li>
      ))}
    </ul>
  );
}

function Header() {
  const nav = [
    ['#work', 'Work'],
    ['#deployment', 'Deployment'],
    ['#about', 'About'],
    ['#certs', 'Certifications'],
    ['#contact', 'Contact'],
  ];
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a href="#top" className="logo link">
          {profile.shortName}<span className="accent">_</span>
        </a>
        <nav aria-label="Main" className="nav">
          {nav.map(([href, label]) => (
            <a key={href} href={href} className="link">{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="wrap hero">
      <div className="hero-meta">
        <span className="badge"><span className="dot" aria-hidden="true" />{profile.openTo}</span>
        <span className="muted">{profile.location}</span>
      </div>
      <p className="hero-name">
        {profile.name} <span className="muted-strong">· {profile.role}</span>
      </p>
      <h1 className="hero-title">{profile.headline}</h1>
      <p className="hero-intro">{profile.intro}</p>
      <div className="hero-cta">
        <a href="#work" className="btn btn-dark">See selected work</a>
        <a href="#contact" className="btn btn-outline">Get in touch</a>
      </div>
      <div className="terminal" aria-label="Example server commands">
        <div><span className="t-type" style={{ '--n': 33, '--t': '0.6s' }}><span className="t-user">arj@vps</span>:<span className="t-path">~</span>$ systemctl status nginx</span></div>
        <div className="t-out" style={{ '--t': '1.6s' }}>● nginx.service — active (running)</div>
        <div><span className="t-type" style={{ '--n': 32, '--t': '2s' }}><span className="t-user">arj@vps</span>:<span className="t-path">~</span>$ php artisan --version</span></div>
        <div className="t-out" style={{ '--t': '3s' }}>Laravel Framework 13.x · PHP 8.3 · MariaDB · Reverb</div>
        <div className="t-out" style={{ '--t': '3.3s' }} aria-hidden="true"><span className="t-user">arj@vps</span>:<span className="t-path">~</span>$ <span className="t-cursor">▋</span></div>
      </div>
    </section>
  );
}

function CaseStudy({ c }) {
  return (
    <article className="case">
      <div>
        <p className="eyebrow muted">{c.meta}</p>
        <h3 className="case-title">{c.title}</h3>
        <p className="case-summary">{c.summary}</p>
        <Tags items={c.stack} />
        <dl className="facts">
          <dt>Problem</dt><dd>{c.problem}</dd>
          <dt>My role</dt><dd>{c.role}</dd>
          <dt>Outcome</dt><dd>{c.outcome}</dd>
        </dl>
        {c.links.length > 0 && (
          <div className="link-row">
            {c.links.map((l) => (
              <ExtLink key={l.url} href={l.url} label={`${c.title}: ${l.label}`}>{l.label} →</ExtLink>
            ))}
          </div>
        )}
      </div>
      {c.image ? (
        <img className="shot" src={c.image} alt={c.imageAlt} loading="lazy" />
      ) : (
        <div className="shot-placeholder">Screenshot coming soon</div>
      )}
    </article>
  );
}

function Work() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <p className="eyebrow accent-text">01 / Selected work</p>
        <h2 className="h2 h2-gap">Selected projects, told as case studies.</h2>
        {cases.map((c) => <CaseStudy key={c.title} c={c} />)}

        <div className="more">
          <h3 className="more-title">More projects</h3>
          <p className="more-sub">Mobile apps I built on my own, with releases you can install.</p>
          <div className="grid-3">
            {moreProjects.map((m) => (
              <div key={m.title} className="card">
                <p className="eyebrow muted">{m.meta}</p>
                <h4 className="card-title">{m.title}</h4>
                <p className="card-body">{m.body}</p>
                <Tags items={m.stack} />
                <div className="link-row card-links">
                  {m.links.map((l) => (
                    <ExtLink key={l.url} href={l.url} label={`${m.title}: ${l.label}`}>{l.label} →</ExtLink>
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
          <p className="eyebrow accent-text">02 / Deployment</p>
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
          <p className="eyebrow accent-text">03 / About</p>
          <h2 className="h2">Developer who also teaches.</h2>
        </div>
        <div className="about-text">
          <p>
            I study Informatics at ISB Atma Luhur (since 2023) and spent my internship as the school's de-facto dev and sysadmin at MAN 1 Bangka.
            I also teach Python to high-school students — which taught me to explain systems as clearly as I build them.
          </p>
          <p>
            Currently in the ASAH 2026 independent study program — AI Full-Stack Developer path, led by Dicoding and supported by GoTo — where I lead my team’s capstone project.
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
        <p className="eyebrow accent-text">04 / Certifications</p>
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
              <ExtLink href={c.url} label={`Verify credential: ${c.title}`}>Verify →</ExtLink>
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
        <h2 className="contact-title">Have a project or a role? Let’s talk.</h2>
        <a href={`mailto:${profile.email}`} className="email link">{profile.email}</a>
        <div className="link-row contact-links">
          <ExtLink href={profile.github}>GitHub</ExtLink>
          <ExtLink href={profile.linkedin}>LinkedIn</ExtLink>
          {profile.resume && <ExtLink href={profile.resume}>Resume (PDF)</ExtLink>}
        </div>
        <footer className="footer">
          <span>© {new Date().getFullYear()} {profile.name} · Bangka, Indonesia</span>
          <span className="mono">built with React + Vite · deployed on Vercel</span>
        </footer>
      </div>
    </section>
  );
}

const REVEAL = '.h2, .h2-sm, .section-intro, .case, .more-title, .card, .deploy-item, .about-text, .cert, .contact-title';

// Fade sections in as they scroll into view. Skipped entirely when the user prefers reduced motion.
function useReveal() {
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll(REVEAL).forEach((el) => {
      // stagger siblings in grids so cards don't all pop at once
      el.style.setProperty('--d', `${([...el.parentNode.children].indexOf(el) % 4) * 90}ms`);
      el.classList.add('reveal');
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
}

export default function App() {
  useReveal();
  return (
    <>
      <a href="#work" className="skip-link">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Work />
        <Deployment />
        <About />
        <Certifications />
        <Contact />
      </main>
    </>
  );
}
