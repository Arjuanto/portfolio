// All site content lives here. Edit this file to update the portfolio.
// Leave a URL as '' to hide its link instead of showing a dead one.

export const profile = {
  name: 'Arjuanto',
  shortName: 'ArJ',
  role: 'Full-stack developer',
  location: 'Bangka, Indonesia · WIB (UTC+7)',
  openTo: 'Open to remote work',
  headline: 'I build web apps, and keep them running in production.',
  // Part of the headline shown in the accent color. Must appear in `headline` exactly.
  headlineAccent: 'running in production.',
  intro:
    'I build web apps end to end with Laravel and React, and I deploy them myself. Informatics student at ISB Atma Luhur; during my internship I built web apps for a state high school and ran the Linux server they live on.',
  email: 'arjuantoo@gmail.com',
  github: 'https://github.com/Arjuanto',
  linkedin: 'https://www.linkedin.com/in/arjuanto-0715b02a4/',
  resume: '/Arjuanto.pdf',
};

export const cases = [
  {
    meta: 'MAN 1 Bangka · 2026 · Built from scratch',
    title: 'Portal Guru',
    summary:
      'A learning portal for teachers and students: question banks, auto-graded quizzes, AI-assisted essay scoring with teacher review, and real-time notifications.',
    stack: ['Laravel', 'Reverb', 'Spatie Permission', 'PHPUnit'],
    problem: 'Teachers needed one place to store and manage their teaching materials and share them with each other',
    role: 'Sole developer: design, build, tests, deployment',
    outcome: 'Live at the school, with 42 teacher accounts registered (Nov 2026)',
    image: '/portal-guru-home-1400.webp',
    // optional smaller copies; the browser picks the smallest that is sharp enough
    imageSrcSet: '/portal-guru-home-800.webp 800w, /portal-guru-home-1400.webp 1400w',
    imageWidth: 1400,
    imageHeight: 729,
    imageAlt: 'Portal Guru home page: one platform for teachers to manage materials, share work and build question banks',
    links: [{ label: 'Live site', url: 'https://guru.man1bangka.sch.id/' }],
  },
  {
    meta: 'ASAH 2026 Capstone · Team lead · Nov–Dec 2026 · In progress',
    title: 'Kebaya Rental Booking',
    summary:
      'A booking site for a kebaya rental business. Customers pick the event date first and only see kebaya that are actually free, get size-fit suggestions from their measurements, and the owner gets a dashboard of best-selling kebaya and busiest dates.',
    stack: ['React', 'Express', 'PostgreSQL', 'JWT', 'Joi', 'node:test', 'FastAPI'],
    problem: 'Double bookings: a kebaya must stay blocked for its whole rental period once the deposit is recorded',
    role: 'Lead of a 6-person team (full-stack, data science, ML). Backend owner: API contract, Express REST API and PostgreSQL schema',
    outcome:
      'Double bookings are rejected by the database itself (PostgreSQL exclusion constraint on rental periods), covered by integration tests. Prototype in progress.',
    image: '',
    imageAlt: '',
    // Add { label: 'Live demo', url: '...' } once it is deployed.
    links: [{ label: 'Source code on GitHub', url: 'https://github.com/Arjuanto/kebaya-booking' }],
  },
];

export const moreProjects = [
  {
    meta: 'Windows · Python · v1.0.0',
    title: 'transcrip-live',
    body: 'Real-time Indonesian transcription that runs on your own laptop: YouTube Live, or a Meet, Zoom or Discord call with separate labels for you and the other participants. Skips your voice while you are muted, and can send audio to Groq with automatic fallback to the local model.',
    stack: ['Python', 'faster-whisper', 'Groq API'],
    links: [
      { label: 'Source', url: 'https://github.com/Arjuanto/transcrip-live' },
      { label: 'Download (Windows)', url: 'https://github.com/Arjuanto/transcrip-live/releases/latest' },
    ],
  },
  {
    meta: 'Android · Flutter · v1.0.0',
    title: 'Nyawit',
    body: 'Palm-oil plantation records: blocks, harvests, expenses and a profit dashboard, with PDF reports, CSV export and scheduled backups. Works fully offline.',
    stack: ['Flutter', 'Dart', 'SQLite'],
    links: [
      { label: 'Source', url: 'https://github.com/Arjuanto/nyawit' },
      { label: 'Download APK', url: 'https://github.com/Arjuanto/nyawit/releases' },
    ],
  },
  {
    meta: 'Android & web · Flutter · v1.0.0',
    title: 'Finance Tracker',
    body: 'Offline-first income and expense tracker with monthly filters, category budgets, charts, CSV export, backup and dark mode.',
    stack: ['Flutter', 'Dart', 'SQLite', 'fl_chart'],
    links: [
      { label: 'Live demo', url: 'https://financial-tracker-tau-henna.vercel.app' },
      { label: 'Source', url: 'https://github.com/Arjuanto/financial_tracker' },
    ],
  },
  {
    meta: 'INDONERIS 2026 · Mobile · In progress',
    title: 'Pulih',
    body: 'Competition entry: an app for reporting, mapping and monitoring post-mining land, with recovery progress tracking.',
    stack: ['Flutter', 'Dart'],
    links: [{ label: 'Source', url: 'https://github.com/Arjuanto/pulih' }],
  },
];

export const deployment = [
  { tag: 'Nginx · Supervisor', body: 'Six Laravel apps served behind Nginx, with background processes and Reverb WebSockets kept running.' },
  { tag: 'UFW · Fail2ban', body: 'Firewall, brute-force protection, SSH off the default port and a non-root sudo user.' },
  { tag: 'Certbot', body: 'SSL certificates for the school’s apps via Let’s Encrypt.' },
  { tag: 'MariaDB', body: 'Database administered over SSH tunnels with a dedicated admin user.' },
];

export const certs = [
  { skill: 'Back-End · JavaScript', title: 'Belajar Back-End Pemula dengan JavaScript', date: 'Nov 2026', url: 'https://www.dicoding.com/certificates/RVZKMWL7NXD5' },
  { skill: 'React', title: 'Belajar Fundamental Aplikasi Web dengan React', date: 'Oct 2026', url: 'https://www.dicoding.com/certificates/53XEMQ139PRN' },
  { skill: 'React', title: 'Belajar Membuat Aplikasi Web dengan React', date: 'Oct 2026', url: 'https://www.dicoding.com/certificates/JMZVLDY5OXN9' },
  { skill: 'Front-End', title: 'Belajar Membuat Front-End Web untuk Pemula', date: 'Sep 2026', url: 'https://www.dicoding.com/certificates/53XEM41G9PRN' },
  { skill: 'AI · Machine Learning', title: 'Belajar Dasar AI', date: 'Aug 2026', url: 'https://www.dicoding.com/certificates/ERZR74MEMZYV' },
  { skill: 'Git · GitHub', title: 'Belajar Dasar Git dengan GitHub', date: 'Aug 2026', url: 'https://www.dicoding.com/certificates/JMZVLMLOOXN9' },
  { skill: 'JavaScript', title: 'Belajar Dasar Pemrograman JavaScript', date: 'Sep 2026', url: 'https://www.dicoding.com/certificates/MRZMVQWELZYQ' },
  { skill: 'Web · HTML', title: 'Belajar Dasar Pemrograman Web', date: 'Sep 2026', url: 'https://www.dicoding.com/certificates/JMZVLGL0JXN9' },
  { skill: 'Programming Logic', title: 'Pengenalan ke Logika Pemrograman (Programming Logic 101)', date: 'Aug 2026', url: 'https://www.dicoding.com/certificates/KEXLME66RZG2' },
  { skill: 'Programming Fundamentals', title: 'Memulai Dasar Pemrograman untuk Menjadi Pengembang Software', date: 'Aug 2026', url: 'https://www.dicoding.com/certificates/RVZKM9QDEXD5' },
];
