import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Atom, FlaskConical, Lightbulb, Menu, Orbit, Telescope } from "lucide-react";
import { ProgramDirectory } from "../components/program-directory";
import { InterestForm } from "../components/interest-form";

const navigation = [
  { href: "#program", label: "Program" },
  { href: "#cara-belajar", label: "Cara belajar" },
  { href: "#faq", label: "FAQ" },
];

const steps = [
  { icon: Telescope, title: "Mulai dengan pertanyaan", text: "Pilih topik yang menarik perhatianmu. Apa yang ingin kamu pahami atau coba?" },
  { icon: FlaskConical, title: "Coba lewat praktik", text: "Uji idemu lewat percobaan, latihan, atau proyek kecil." },
  { icon: Lightbulb, title: "Ceritakan temuanmu", text: "Lihat kembali prosesnya, lalu bagikan apa yang kamu temukan." },
];

const faq = [
  { question: "Apakah saya perlu pengalaman sebelumnya?", answer: "Kamu bisa mulai dari topik yang membuatmu penasaran. Saat mengirim minat, pilih bidang yang ingin kamu pelajari." },
  { question: "Apa yang terjadi setelah saya mengisi formulir?", answer: "Pilihan dan email kamu disimpan untuk tindak lanjut informasi program. Formulir minat ini belum merupakan konfirmasi keikutsertaan." },
  { question: "Bisakah saya memilih lebih dari satu program?", answer: "Bisa. Kirim satu formulir untuk setiap program yang ingin kamu pelajari." },
];

function Brand() {
  return <a className="brand" href="#beranda"><span className="brand-mark"><Atom size={23} strokeWidth={1.8} /></span>SciTech<span className="brand-suffix">Academy</span></a>;
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Lewati ke konten</a>
      <header id="beranda" className="site-header">
        <div className="shell nav">
          <Brand />
          <nav className="desktop-nav" aria-label="Navigasi utama">
            {navigation.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          </nav>
          <a href="#pendaftaran" className="button button-small header-cta">Daftar minat <ArrowUpRight size={16} /></a>
          <details className="mobile-nav">
            <summary aria-label="Menu navigasi"><Menu size={23} /></summary>
            <nav aria-label="Navigasi seluler">
              {navigation.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
              <a href="#pendaftaran">Daftar minat <ArrowUpRight size={16} /></a>
            </nav>
          </details>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="shell hero-inner">
            <div className="hero-art" aria-hidden="true">
              <Image src="/orbit.webp" alt="" fill sizes="(max-width: 780px) 100vw, 62vw" preload />
            </div>
            <div className="hero-content">
              <p className="eyebrow hero-label"><Orbit size={17} /> Sains, teknologi &amp; matematika</p>
              <h1 id="hero-title">Rasa ingin tahu.<br /><span>Jadi karya nyata.</span></h1>
              <p className="hero-intro">Jelajahi ide, uji lewat praktik, dan bangun sesuatu sendiri bersama SciTech Academy.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#program">Jelajahi program <ArrowUpRight size={19} /></a>
                <a className="button button-quiet" href="#cara-belajar">Cara belajar <ArrowDown size={17} /></a>
              </div>
            </div>
          </div>
        </section>

        <section className="section programs-section" id="program" aria-labelledby="program-title">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow section-label"><span /> Program belajar</p>
                <h2 id="program-title">Mau mulai dari mana?</h2>
              </div>
              <p>Pilih bidang yang ingin kamu eksplorasi. Setiap jalur dimulai dengan ide yang bisa diuji lewat praktik.</p>
            </div>
            <ProgramDirectory />
          </div>
        </section>

        <section className="section method-section" id="cara-belajar" aria-labelledby="method-title">
          <div className="shell method">
            <div>
              <p className="eyebrow section-label"><span /> Cara belajar</p>
              <h2 id="method-title">Dari pertanyaan<br />ke percobaan.</h2>
              <a href="#pendaftaran" className="text-link">Pilih programmu <ArrowRight size={17} /></a>
            </div>
            <ol className="steps">
              {steps.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <span className="step-icon"><Icon size={22} /></span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section signup-section" id="pendaftaran" aria-labelledby="signup-title">
          <div className="shell signup">
            <div>
              <p className="eyebrow section-label"><span /> Daftar minat</p>
              <h2 id="signup-title">Siap mencoba?</h2>
              <p>Tinggalkan email dan pilih program yang ingin kamu pelajari.</p>
            </div>
            <InterestForm />
          </div>
        </section>

        <section className="section faq-section" id="faq" aria-labelledby="faq-title">
          <div className="shell faq">
            <div>
              <p className="eyebrow section-label"><span /> FAQ</p>
              <h2 id="faq-title">Pertanyaan umum</h2>
            </div>
            <div>
              {faq.map(({ question, answer }) => (
                <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <Brand />
          <nav aria-label="Navigasi footer">
            {navigation.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          </nav>
          <a href="#beranda" className="back-to-top">Kembali ke atas <ArrowUpRight size={16} /></a>
        </div>
      </footer>
    </>
  );
}
