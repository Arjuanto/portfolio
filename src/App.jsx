import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { profile, cases, moreProjects, deployment, certs } from './data.js';
// Decorative effects load separately from the main bundle, so they never slow the first paint.
// Until one arrives its Suspense fallback shows the plain version (digits, image, button).
const SplitFlapText = lazy(() => import('./components/SplitFlapText.jsx'));
const Magnet = lazy(() => import('./components/Magnet.jsx'));
const GlareHover = lazy(() => import('./components/GlareHover.jsx'));
const DotGrid = lazy(() => import('./components/DotGrid.jsx'));
const ClickSpark = lazy(() => import('./components/ClickSpark.jsx'));
const Crosshair = lazy(() => import('./components/Crosshair.jsx'));

// True once the page has loaded and the browser is idle.
function useAfterLoad() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 300));
    const go = () => idle(() => setReady(true));
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
  }, []);
  return ready;
}

// Lenis smooth scrolling (wheel and trackpad; touch keeps native scroll). Loaded after the page, skipped under reduced motion.
let lenis = null;
function useSmoothScroll(ready) {
  useEffect(() => {
    if (!ready || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    let cancelled = false;
    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({ autoRaf: true });
    });
    return () => { cancelled = true; lenis?.destroy(); lenis = null; };
  }, [ready]);
}

// In-page navigation through Lenis. The phone menu collapses with an animation, and while it does the
// header (which takes up space in the page) is still shrinking, so wait until its height stops changing;
// measuring earlier puts the target too low and the scroll overshoots.
function afterHeaderSettles(cb) {
  const header = document.querySelector('.site-header');
  let last = -1, stable = 0, frames = 0;
  const tick = () => {
    const h = header ? header.offsetHeight : 0;
    stable = h === last ? stable + 1 : 0;
    last = h;
    if (stable >= 2 || ++frames > 60) cb(); else requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
function goToSection(hash) {
  afterHeaderSettles(() => {
    const el = hash === '#top' ? null : document.querySelector(hash);
    if (lenis) lenis.scrollTo(el ?? 0); // Lenis honours each section's scroll-margin-top
    else if (el) el.scrollIntoView();
    else window.scrollTo({ top: 0 });
    history.pushState(null, '', hash);
    // move keyboard focus too, so Tab continues from the section (matters for the skip link)
    if (el) { el.tabIndex = -1; el.focus({ preventScroll: true }); }
  });
}
// One handler for every in-page link (nav, logo, hero buttons, skip link), so nothing else
// starts a competing scroll. Links that handle themselves call preventDefault first.
function useSectionLinks() {
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      goToSection(a.getAttribute('href'));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}

// Theme: follows the system until the visitor picks one; the choice is saved and applied before paint (index.html).
const systemDark = () => window.matchMedia('(prefers-color-scheme: dark)').matches;
const currentDark = () => {
  const t = document.documentElement.dataset.theme;
  return t ? t === 'dark' : systemDark();
};
function useTheme() {
  // starts false on the server and in the first client render (so hydration matches), then syncs;
  // the page colours themselves are already right from the inline script in index.html
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(currentDark());
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => setDark(currentDark());
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  const toggle = () => {
    const next = !dark;
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    try { localStorage.setItem('theme', next ? 'dark' : 'light'); } catch { /* private mode: choice lasts this visit */ }
    setDark(next);
  };
  return [dark, toggle];
}

// `inMenu`: the copy inside the phone menu panel, shown as a labelled row instead of an icon button
function ThemeToggle({ dark, onToggle, inMenu = false }) {
  return (
    <button type="button" className={inMenu ? 'theme-btn theme-row' : 'theme-btn theme-bar'} aria-label="Dark mode" aria-pressed={dark} onClick={onToggle}>
      {dark ? (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
        </svg>
      )}
      {inMenu && <><span>Dark mode</span><span className="theme-state" aria-hidden="true">{dark ? 'On' : 'Off'}</span></>}
    </button>
  );
}

// The dot grid and crosshair react to a mouse; on touch screens they'd only cost load time.
const hasMouse = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// layout effects only exist in the browser; on the server (prerender) fall back to useEffect, which never runs there
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const isExternal = (url) => url.startsWith('http');

function ExtLink({ href, children, className = 'link', label, ...rest }) {
  return (
    <a
      {...rest}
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

// [id, label, short label for the phone section marker on very narrow screens]
const nav = [
  ['work', 'Work'],
  ['deployment', 'Deployment', 'Deploy'],
  ['about', 'About'],
  ['certs', 'Certifications', 'Certs'],
  ['contact', 'Contact'],
];

// Which section is in the middle of the screen, so the nav shows where the reader is on a long page.
function useActiveSection() {
  const [active, setActive] = useState('');
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    const top = document.getElementById('top');
    [top, ...nav.map(([id]) => document.getElementById(id))].forEach((el) => el && io.observe(el));
    // the last section is too short to reach mid-screen, so mark it once the page is scrolled to the bottom
    const atEnd = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) setActive(nav[nav.length - 1][0]);
    };
    window.addEventListener('scroll', atEnd, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', atEnd); };
  }, []);
  return active;
}

// Places the bar under the current nav link; CSS animates the move. Re-measured when fonts load or the window resizes.
function useNavBar(navRef, active) {
  const [bar, setBar] = useState({ x: 0, w: 0 });
  useIsoLayoutEffect(() => {
    const measure = () => {
      const link = navRef.current?.querySelector(`a[href="#${active}"]`);
      setBar(link ? { x: link.offsetLeft, w: link.offsetWidth } : { x: 0, w: 0 });
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [navRef, active]);
  return bar;
}

// One segment per section, filled by how far the reader is through it. Written straight to CSS vars, no re-render per scroll.
function useReadProgress() {
  const ref = useRef(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const segs = ref.current?.children;
      if (!segs) return;
      const mid = window.scrollY + window.innerHeight / 2;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      nav.forEach(([id], i) => {
        const el = document.getElementById(id);
        if (!el || !segs[i]) return;
        const top = el.getBoundingClientRect().top + window.scrollY;
        const p = atEnd ? 1 : Math.min(1, Math.max(0, (mid - top) / el.offsetHeight));
        segs[i].style.setProperty('--p', p.toFixed(3));
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return ref;
}

function Header({ dark, onToggleTheme }) {
  const hydrated = useHydrated();
  const active = useActiveSection();
  const navRef = useRef(null);
  const bar = useNavBar(navRef, active);
  // phone menu panel; the button is hidden on desktop, where the links are always shown
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  const progressRef = useReadProgress();
  const idx = nav.findIndex(([id]) => id === active);
  const current = idx >= 0 ? nav[idx][1] : 'Contents';
  const currentShort = (idx >= 0 && nav[idx][2]) || current;
  return (
    <header className={`site-header${open ? ' is-open' : ''}`}>
      {/* added after hydration: at the top of the page nothing is behind the header yet, and leaving the
          four blur layers out of the first paint makes the page show sooner on slow phones */}
      {hydrated && <div className="header-blur" aria-hidden="true"><span /><span /><span /><span /></div>}
      <div className="wrap header-inner">
        <a href="#top" className="logo link" onClick={() => setOpen(false)}>
          {profile.shortName}<span className="accent">_</span>
        </a>
        {/* phones: the header names the section you're in, like a page marker in a printed report; tap for the contents */}
        <button type="button" className="section-btn" aria-expanded={open} aria-controls="main-nav"
          aria-label={`Sections, now reading: ${current}`} onClick={() => setOpen((o) => !o)}>
          <span key={current} className="section-now">
            {idx >= 0 && <span className="nav-num">0{idx + 1}</span>}
            <span className="label-full">{current}</span><span className="label-short">{currentShort}</span>
          </span>
          <span className="chev" aria-hidden="true" />
        </button>
        <nav id="main-nav" aria-label="Main" className="nav" ref={navRef}
          onClick={(e) => e.target.closest('a') && setOpen(false)}>
          {nav.map(([id, label], i) => (
            <a key={id} href={`#${id}`} className="link" aria-current={active === id ? 'true' : undefined}>
              <span className="nav-label"><span className="nav-num" aria-hidden="true">0{i + 1}</span>{label}</span>
            </a>
          ))}
          <span className="nav-bar" aria-hidden="true" style={{ '--x': `${bar.x}px`, '--w': `${bar.w}px` }} />
          {/* phones: the theme switch lives in the menu, which leaves the header room for the section name */}
          <ThemeToggle dark={dark} onToggle={onToggleTheme} inMenu />
        </nav>
        <ThemeToggle dark={dark} onToggle={onToggleTheme} />
        {profile.resume && <a href={profile.resume} className="btn btn-dark btn-sm">Resume</a>}
      </div>
      <div className="read-progress" aria-hidden="true" ref={progressRef}>
        {nav.map(([id]) => <span key={id} />)}
      </div>
    </header>
  );
}

// Section number that flips once, like a departure board, when its section scrolls into view.
// The split-flap tiles exist only during the flip; before and after, the digits are plain text in
// same-size boxes, so nothing shifts and no flap seam is left on the resting number.
const FLIP_MS = 1400;
function SectionNum({ n }) {
  const ref = useRef(null);
  const [phase, setPhase] = useState('still'); // still -> flip -> done
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      setPhase('flip');
      timer = setTimeout(() => setPhase('done'), FLIP_MS);
    }, { rootMargin: '0px 0px -15% 0px' });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, []);
  const digits = <span className="num-digits">{n.split('').map((d, i) => <span key={i}>{d}</span>)}</span>;
  return (
    <span className="num" ref={ref}>
      {phase === 'flip' ? (
        <Suspense fallback={digits}>
          <SplitFlapText text={n} intro loop={false} padTo={n.length}
            charset="numeric" tileStyle="minimal" depth={0} gap={0} fontSize="1em" textColor="currentColor"
            flipsPerChar={6} flipDuration={0.09} stagger={0.12} />
        </Suspense>
      ) : digits}
    </span>
  );
}

// true only after hydration. Lazy effects mount from then on, so the prerendered HTML and the first
// client render both show the plain version and nothing suspends during hydration (React error #419).
function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}

function LazyMagnet({ children }) {
  const hydrated = useHydrated();
  if (!hydrated) return children;
  return (
    <Suspense fallback={children}>
      <Magnet padding={60} magnetStrength={6} maxOffset={6}>{children}</Magnet>
    </Suspense>
  );
}

function Hero({ fx, dark }) {
  const bandRef = useRef(null);
  const pointerFx = fx && hasMouse();
  return (
    // full-width band so the dot grid and crosshair span the screen, not just the text column
    <section id="top" className="hero-band" ref={bandRef}>
      {pointerFx && (
        <Suspense fallback={null}>
          <div className="hero-bg" aria-hidden="true">
            {/* key: the effects read their colours once, so remount them when the theme changes */}
            <DotGrid key={dark ? 'dark' : 'light'} dotSize={3} gap={24} baseColor={dark ? '#34352f' : '#d6d4cc'} activeColor={dark ? '#3fbf7f' : '#1f8a55'} proximity={130}
              strength={0.8} glow={0.2} fade={0.35} clickShock={false} />
          </div>
          {/* thin measuring-tool crosshair over the hero only; the normal pointer stays visible */}
          <Crosshair key={dark ? 'dark' : 'light'} containerRef={bandRef} color={dark ? '#5ccf93' : '#1f6b45'} opacity={0.35} showCoordinates={false} smoothing={0.25} />
        </Suspense>
      )}
      <div className="wrap hero">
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
      </div>
    </section>
  );
}

// Moves the screenshot's link label next to the mouse pointer, kept inside the picture's edges.
function followPointer(e) {
  if (e.pointerType !== 'mouse') return;
  const box = e.currentTarget.getBoundingClientRect();
  const tag = e.currentTarget.querySelector('.shot-cta');
  const x = Math.min(e.clientX - box.left + 14, box.width - tag.offsetWidth - 8);
  const y = Math.min(e.clientY - box.top + 14, box.height - tag.offsetHeight - 8);
  e.currentTarget.style.setProperty('--cx', `${Math.max(8, x)}px`);
  e.currentTarget.style.setProperty('--cy', `${Math.max(8, y)}px`);
}

// sizes matches the layout: full width minus gutters on phones, about 660px in the desktop column
function Shot({ c }) {
  return (
    <img className="shot" src={c.image} srcSet={c.imageSrcSet} sizes="(max-width: 820px) calc(100vw - 40px), 660px"
      alt={c.imageAlt} width={c.imageWidth} height={c.imageHeight} loading="lazy" />
  );
}

function CaseStudy({ c }) {
  const hydrated = useHydrated();
  // when there's a screenshot, it already links to the first link (the live site), so that one isn't repeated as text
  const textLinks = c.image ? c.links.slice(1) : c.links;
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
        {textLinks.length > 0 && (
          <div className="link-row">
            {textLinks.map((l) => (
              <ExtLink key={l.url} href={l.url} label={`${c.title}: ${l.label}`}>{l.label}</ExtLink>
            ))}
          </div>
        )}
      </div>
      {c.image ? (
        // the screenshot opens the case's first link (the live site), so clicking the picture does what people expect
        c.links[0] ? (
          <ExtLink href={c.links[0].url} className="shot-link" label={`${c.title}: ${c.links[0].label}`}
            onPointerEnter={followPointer} onPointerMove={followPointer}>
            {/* one soft light sweep as the pointer enters, like glass over the screenshot */}
            {hydrated ? (
              <Suspense fallback={<Shot c={c} />}>
                <GlareHover width="100%" borderRadius="0" glareOpacity={0.35} glareSize={40} rimGlint={false} className="shot-glare">
                  <Shot c={c} />
                </GlareHover>
              </Suspense>
            ) : <Shot c={c} />}
            <span className="shot-cta" aria-hidden="true">{c.links[0].label} ↗</span>
          </ExtLink>
        ) : (
          <Shot c={c} />
        )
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
        <p className="label"><SectionNum n="01" />Selected work</p>
        <h2 className="h2 h2-gap">Selected projects, told as case studies.</h2>
        {cases.map((c) => <CaseStudy key={c.title} c={c} />)}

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

// Shown once the hero is off screen; most useful on phones, where the header doesn't stick.
function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.getElementById('top');
    if (!hero || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting));
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  return (
    // scroll to 0 so the header shows too; html's scroll-behavior already respects reduced motion
    <a href="#top" className="to-top" aria-label="Back to top" hidden={!show}
      onClick={(e) => { e.preventDefault(); lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0 }); }}>
      <span aria-hidden="true">↑</span>
    </a>
  );
}

// Reveal the evidence blocks (case studies, server work) as they arrive, so attention lands on them one at a time.
// Off entirely under prefers-reduced-motion; content is visible without JS.
function useReveal() {
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('.case, .deploy-item').forEach((el) => {
      el.style.setProperty('--d', `${[...el.parentNode.children].indexOf(el) % 4 * 100}ms`);
      el.classList.add('reveal');
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
}

export default function App() {
  useReveal();
  const fx = useAfterLoad();
  const [dark, toggleTheme] = useTheme();
  useSmoothScroll(fx);
  useSectionLinks();
  // ClickSpark sits in its own click-through layer; page clicks are forwarded to it
  const sparkRef = useRef(null);
  useEffect(() => {
    if (!fx) return;
    const onDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      sparkRef.current?.spark(e.clientX, e.clientY);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [fx]);
  return (
    <>
      <a href="#work" className="skip-link">Skip to content</a>
      <Header dark={dark} onToggleTheme={toggleTheme} />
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
      {fx && (
        <Suspense fallback={null}>
          {/* small green sparks where you click, anywhere on the page */}
          <ClickSpark ref={sparkRef} sparkColor="#1f8a55" sparkSize={10} sparkRadius={18} sparkCount={8} duration={400}
            style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 60 }} />
        </Suspense>
      )}
    </>
  );
}
