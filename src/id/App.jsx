// Versi Indonesia untuk pemilik usaha lokal, tayang di /id. Isinya di data.js, tampilannya memakai
// bagian yang sama dengan versi Inggris (../shared.jsx dan ../styles.css).
import { profil, contoh, paket, ketentuan, langkah, sertifikat, linkWa, pesanUmum, pesanPaket } from './data.js';
import {
  useAfterLoad, useSmoothScroll, useSectionLinks, useTheme, useReveal,
  Header, HeroBand, CaseStudy, SectionNum, LazyMagnet, ExtLink, BackToTop, ClickSparks,
} from '../shared.jsx';

const nav = [
  ['contoh', 'Contoh'],
  ['harga', 'Harga'],
  ['cara-kerja', 'Cara kerja', 'Cara'],
  ['tentang', 'Tentang'],
  ['kontak', 'Kontak'],
];
const headerText = {
  contents: 'Daftar isi', nowReading: 'Daftar isi, sedang dibaca', mainNav: 'Utama',
  darkMode: 'Mode gelap', on: 'Aktif', off: 'Mati',
};

// WhatsApp glyph: Simple Icons (CC0)
function WaIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

// Green means WhatsApp on this page: every solid green button opens a chat.
function WaButton({ pesan = pesanUmum, children, className = '', label }) {
  return (
    <ExtLink href={linkWa(pesan)} className={`btn btn-wa ${className}`} label={label}>
      <WaIcon />{children}
    </ExtLink>
  );
}

function Hero({ fx, dark }) {
  const [awal, akhir] = profil.judul.split(profil.judulAksen);
  return (
    <HeroBand fx={fx} dark={dark}>
      <div className="hero-meta">
        <span className="status"><span className="dot" aria-hidden="true" />{profil.status}</span>
        <span className="muted">{profil.lokasi}</span>
      </div>
      <p className="hero-name">
        {profil.nama} <span className="muted-strong">· {profil.peran}</span>
      </p>
      <h1 className="hero-title">{awal}<span className="hl">{profil.judulAksen}</span>{akhir}</h1>
      <p className="hero-intro">{profil.intro}</p>
      <div className="hero-cta">
        <LazyMagnet><WaButton>Chat di WhatsApp</WaButton></LazyMagnet>
        <LazyMagnet><a href="#harga" className="btn btn-outline">Lihat harga</a></LazyMagnet>
      </div>
    </HeroBand>
  );
}

function Contoh() {
  return (
    <section id="contoh" className="section">
      <div className="wrap">
        <p className="label"><SectionNum n="01" />Contoh</p>
        <h2 className="h2 h2-gap">Semua sudah online dan bisa Anda buka sekarang.</h2>
        {contoh.map((c) => <CaseStudy key={c.title} c={c} facts={c.facts} badge={c.badge} />)}
      </div>
    </section>
  );
}

// A printed price list: one row per package, price on the right where the eye looks for it.
function Harga() {
  return (
    <section id="harga" className="section">
      <div className="wrap">
        <p className="label"><SectionNum n="02" />Harga</p>
        <h2 className="h2">Anda tahu harganya sebelum mulai.</h2>
        <p className="section-intro">
          Ini harga patokan. Harga pasti kita sepakati dulu sesuai isi website, sebelum Anda membayar DP.
        </p>
        <ul className="prices">
          {paket.map((p) => (
            <li key={p.nama} className="price">
              <div className="price-what">
                <h3 className="price-name">{p.nama}</h3>
                <p className="price-body">{p.isi}</p>
                <p className="price-fit"><span className="muted">Cocok untuk:</span> {p.cocok}</p>
                {p.domain && <p className="price-fit"><span className="muted">Sudah termasuk:</span> {p.domain}</p>}
              </div>
              <div className="price-ask">
                {p.promo && <p className="badge">{p.promo}</p>}
                <p className="price-amount">{p.harga}</p>
                <p className="muted small">{p.catatan}</p>
                <ExtLink href={linkWa(pesanPaket(p.nama))} className="btn btn-outline" label={`Tanya paket ${p.nama} lewat WhatsApp`}>
                  <WaIcon />Tanya paket ini
                </ExtLink>
              </div>
            </li>
          ))}
        </ul>
        <ul className="price-terms">
          {ketentuan.map((k) => <li key={k}>{k}</li>)}
        </ul>
      </div>
    </section>
  );
}

function CaraKerja() {
  return (
    <section id="cara-kerja" className="deploy-section">
      <div className="wrap">
        <p className="label"><SectionNum n="03" />Cara kerja</p>
        <h2 className="h2-sm steps-title">Empat langkah sampai website Anda online.</h2>
        <ol className="grid-4 steps">
          {langkah.map((l, i) => (
            <li key={l.judul} className="deploy-item">
              <h3 className="step-title">{i + 1}. {l.judul}</h3>
              <p className="deploy-body">{l.isi}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Tentang() {
  return (
    <section id="tentang" className="wrap section-plain">
      <div className="split">
        <div>
          <p className="label"><SectionNum n="04" />Tentang</p>
          <h2 className="h2">Anda berurusan langsung dengan saya.</h2>
        </div>
        <div className="about-text">
          <p>
            Saya mahasiswa Teknik Informatika di ISB Atma Luhur. Saat magang di MAN 1 Bangka, Maret sampai Juli 2026,
            saya membuat aplikasi web untuk sekolah dan mengurus server tempat aplikasi itu berjalan.
          </p>
          <p>
            Saya lulus 10 kelas Dicoding, termasuk{' '}
            <ExtLink href={sertifikat.react} className="text-link">React tingkat menengah</ExtLink> dan{' '}
            <ExtLink href={sertifikat.backend} className="text-link">Back-End JavaScript tingkat pemula</ExtLink>.
            Kalau kebutuhan Anda di luar kemampuan saya, saya katakan dari awal.
          </p>
        </div>
      </div>
    </section>
  );
}

function Kontak() {
  return (
    <section id="kontak" className="section contact">
      <div className="wrap">
        <p className="label"><SectionNum n="05" />Kontak</p>
        <h2 className="contact-title">Ceritakan usaha Anda, saya bantu pilihkan paketnya.</h2>
        <div className="contact-wa"><WaButton>Chat di WhatsApp</WaButton></div>
        <p className="contact-alt">
          Lebih nyaman lewat email? <a href={`mailto:${profil.email}`}>{profil.email}</a>
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="wrap site-footer">
      <div className="footer">
        <span>© {new Date().getFullYear()} {profil.nama} · Bangka, Indonesia</span>
        <a href="/" hrefLang="en" lang="en" className="link">English portfolio</a>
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
      <a href="#contoh" className="skip-link">Langsung ke isi</a>
      <Header nav={nav} t={headerText} shortName={profil.namaPendek} dark={dark} onToggleTheme={toggleTheme}
        action={<WaButton className="btn-sm" label="Chat di WhatsApp">Chat</WaButton>} />
      <main>
        <Hero fx={fx} dark={dark} />
        <Contoh />
        <Harga />
        <CaraKerja />
        <Tentang />
        <Kontak />
      </main>
      <Footer />
      <BackToTop label="Kembali ke atas" />
      <ClickSparks fx={fx} />
    </>
  );
}
