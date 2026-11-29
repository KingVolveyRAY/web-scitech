import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, CircuitBoard, Route, Trophy } from "lucide-react";
import { ProgramDirectory } from "../components/program-directory";
import { InterestForm } from "../components/interest-form";
import { MobileNavigation } from "../components/mobile-navigation";

const source = "https://scitech-academy.my.id";
const contact = "https://wa.me/6287877955526";

const navigation = [
  { href: "#program", label: "Program" },
  { href: "#sekolah", label: "Kerja Sama Sekolah" },
  { href: "#portofolio", label: "Prestasi" },
  { href: `${source}/gallery`, label: "Galeri" },
];

const features = [
  { icon: CircuitBoard, title: "Belajar berbasis proyek", text: "Rakit robot, buat game, dan rancang perangkat IoT dari dasar hingga mahir." },
  { icon: Trophy, title: "Persiapan kompetisi", text: "Berlatih bersama mentor untuk menghadapi lomba nasional dan internasional." },
  { icon: Route, title: "Kurikulum berjenjang", text: "Pilih kelas sesuai usia dan kemampuan, dengan proyek di setiap level." },
];

const partnerships = [
  { title: "Kurikulum dan silabus", text: "Rencana pembelajaran, modul, dan rubrik penilaian." },
  { title: "Mentor profesional", text: "Pengajar tersertifikasi dari SciTech Academy." },
  { title: "Peralatan dipinjamkan", text: "Perlengkapan kelas tersedia untuk program sekolah." },
];

const awards = [
  { rank: "Juara 1 · Emas", title: "Scratch Game", event: "International Robotic Competition, Malaysia 2025" },
  { rank: "Juara 1 · Emas", title: "Line Follower", event: "International Robotic Competition, Malaysia 2025" },
  { rank: "Juara Umum", title: "Pemenang Terbanyak", event: "Sukabumi Robotic Competition, 2025" },
];

const testimonials = [
  { name: "Ibu Ani", role: "Orang tua siswa", quote: "Awalnya anak saya kecanduan game, sekarang malah bikin game sendiri lewat kelas Coding di Scitech." },
  { name: "Bpk. Budi", role: "Kepala Sekolah SD Harapan", quote: "Kerja sama ekskul dengan Scitech sangat profesional. Mentornya disiplin, RPP jelas, dan sekolah kami langsung bawa pulang piala di tahun pertama." },
];

const faq = [
  { question: "Apakah pemula boleh ikut?", answer: "Boleh. Level Beginner dirancang untuk anak yang baru memulai, termasuk yang belum pernah mencoba coding atau robotik." },
  { question: "Usia berapa anak bisa mulai?", answer: "Program Beginner mencantumkan rentang usia 4–6 tahun. Hubungi SciTech untuk memilih kelas berdasarkan usia dan pengalaman anak." },
  { question: "Apakah alat harus beli?", answer: "Untuk kelas tatap muka di pusat belajar atau sekolah, alat dipinjamkan. Untuk kelas online, peserta disarankan membeli atau menyewa alat." },
  { question: "Bagaimana cara mencoba kelas?", answer: "Isi formulir minat trial atau hubungi WhatsApp SciTech Academy untuk konsultasi program dan jadwal." },
];

function Brand() {
  return (
    <a className="brand" href="#beranda" aria-label="SciTech Academy, kembali ke beranda">
      <Image src="/scitech/logo.webp" width={34} height={38} alt="" />
      <span>SciTech<span className="brand-suffix"> Academy</span></span>
    </a>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Lewati ke konten</a>
      <a className="school-banner" href="#sekolah">
        Bawa program STEM ke sekolah Anda <ArrowRight size={14} />
      </a>
      <header className="site-header">
        <div className="shell nav">
          <Brand />
          <nav className="desktop-nav" aria-label="Navigasi utama">
            {navigation.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <a href="#pendaftaran" className="button button-small header-cta">Daftar trial gratis <ArrowUpRight size={15} /></a>
          <MobileNavigation links={navigation} />
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="shell hero-inner">
            <div className="hero-content">
              <p className="eyebrow section-label"><span /> Robotik, Coding &amp; STEM</p>
              <h1 id="hero-title">Siapkan anak jadi <em>juara teknologi.</em></h1>
              <p className="hero-intro">Di SciTech Academy, anak belajar merakit robot, membuat game, dan mengembangkan proyek IoT lewat kelas berjenjang.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#pendaftaran">Daftar trial gratis <ArrowRight size={18} /></a>
                <a className="button button-text" href="#program">Lihat program <ArrowDown size={16} /></a>
              </div>
            </div>
            <figure className="hero-figure">
              <div className="hero-art">
                <Image src="/scitech/robotics-hero.webp" alt="Ilustrasi tangan siswa merakit rover robotik di meja kerja" fill sizes="(max-width: 1080px) 90vw, 1000px" preload />
              </div>
              <figcaption>Ilustrasi proyek robotik</figcaption>
            </figure>
          </div>
        </section>

        <section className="section learning-section" aria-labelledby="learning-title">
          <div className="shell learning">
            <div className="learning-intro">
              <h2 id="learning-title">Dari merakit hingga berlomba.</h2>
              <p>Setiap kelas memberi anak kesempatan mencoba sendiri, mengembangkan ide, dan melihat hasilnya.</p>
            </div>
            <ul className="features">
              {features.map(({ icon: Icon, title, text }) => (
                <li className="feature" key={title}>
                  <Icon size={24} strokeWidth={1.6} />
                  <div><h3>{title}</h3><p>{text}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section school-section" id="sekolah" aria-labelledby="school-title">
          <div className="shell school-panel">
            <div className="school-content">
              <p className="eyebrow section-label"><span /> Untuk sekolah dan yayasan</p>
              <h2 id="school-title">Bawa STEM<br />ke sekolah Anda.</h2>
              <p>Program robotik dan STEM untuk kegiatan intrakurikuler dan ekstrakurikuler.</p>
              <a href={`${contact}?text=Halo%20SciTech%2C%20sekolah%20kami%20tertarik%20bekerja%20sama.`} className="button button-light">Jadwalkan presentasi <ArrowUpRight size={17} /></a>
            </div>
            <ul className="school-benefits">
              {partnerships.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
            </ul>
            <ol className="school-steps" aria-label="Alur kerja sama">
              {["Asesmen", "Demo dan MoU", "Implementasi", "Laporan"].map((step) => <li key={step}>{step}</li>)}
            </ol>
          </div>
        </section>

        <section className="section programs-section" id="program" aria-labelledby="program-title">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow section-label"><span /> Kurikulum berjenjang</p>
                <h2 id="program-title">Pilihan program belajar.</h2>
              </div>
              <p>Dari konstruksi dasar hingga AI dan kompetisi. Temukan kelas sesuai usia dan minat anak.</p>
            </div>
            <ProgramDirectory />
          </div>
        </section>

        <section className="section achievements-section" id="portofolio" aria-labelledby="award-title">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow section-label"><span /> Prestasi siswa</p>
                <h2 id="award-title">Portofolio juara.</h2>
              </div>
              <a className="text-link" href={`${source}/gallery`}>Lihat galeri kegiatan <ArrowUpRight size={17} /></a>
            </div>
            <div className="awards">
              {awards.map(({ rank, title, event }) => (
                <article key={title}>
                  <Trophy size={23} strokeWidth={1.65} />
                  <p className="eyebrow">{rank}</p>
                  <h3>{title}</h3>
                  <p>{event}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section testimonials-section" aria-labelledby="testimonials-title">
          <div className="shell">
            <div className="section-heading">
              <h2 id="testimonials-title">Cerita orang tua dan sekolah.</h2>
            </div>
            <div className="testimonials">
              {testimonials.map(({ name, role, quote }) => (
                <figure key={name}>
                  <blockquote>“{quote}”</blockquote>
                  <figcaption><strong>{name}</strong><span>{role}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section signup-section" id="pendaftaran" aria-labelledby="signup-title">
          <div className="shell signup">
            <div>
              <p className="eyebrow section-label"><span /> Trial gratis</p>
              <h2 id="signup-title">Coba kelas pertama.</h2>
              <p>Sampaikan minat dan pilih program untuk anak. Untuk konsultasi atau tanya jadwal, hubungi tim SciTech.</p>
              <a className="button button-quiet" href={`${contact}?text=Halo%20Scitech%2C%20saya%20ingin%20daftar%20trial%20class`}>Hubungi WhatsApp <ArrowUpRight size={17} /></a>
            </div>
            <InterestForm />
          </div>
        </section>

        <section className="section faq-section" id="faq" aria-labelledby="faq-title">
          <div className="shell faq">
            <h2 id="faq-title">Pertanyaan yang sering diajukan.</h2>
            <div>
              {faq.map(({ question, answer }) => (
                <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="shell">
          <div className="footer-inner">
            <div className="footer-brand">
              <Brand />
              <p>Program robotik, coding, dan STEM untuk anak dan remaja.</p>
            </div>
            <nav aria-label="Navigasi footer">
              <a href="#program">Program</a>
              <a href="#sekolah">Kerja sama sekolah</a>
              <a href={`${source}/learning`}>Learning Path</a>
              <a href={`${source}/chat`}>AI Assist</a>
            </nav>
            <address>
              <a href={contact}>0878-7795-5526</a>
              <a href="mailto:scitechacademy.id@gmail.com">scitechacademy.id@gmail.com</a>
              <a href="https://www.instagram.com/scitech_id/">Instagram <ArrowUpRight size={14} /></a>
              <span>Jl. Casa Arjuna No. 12, Blok C3, Pd. Benda, Pamulang, Tangerang Selatan, Banten 15413</span>
            </address>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} SciTech Academy Indonesia</p>
            <a href="#beranda">Kembali ke atas <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </footer>
    </>
  );
}
