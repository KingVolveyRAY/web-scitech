import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { contact, source } from "../lib/site-navigation";
import { SiteNavigation } from "./site-navigation";

function Brand() {
  return (
    <Link className="brand" href="/#beranda" aria-label="SciTech Academy, kembali ke beranda">
      <Image src="/scitech/logo.webp" width={34} height={38} alt="" />
      <span>SciTech<span className="brand-suffix"> Academy</span></span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main">Lewati ke konten</a>
      <Link className="school-banner" href="/#sekolah">
        Bawa program STEM ke sekolah Anda <ArrowRight size={14} />
      </Link>
      <header className="site-header">
        <div className="shell nav">
          <Brand />
          <SiteNavigation />
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-inner">
          <div className="footer-brand">
            <Brand />
            <p>Program robotik, coding, dan STEM untuk anak dan remaja.</p>
          </div>
          <nav aria-label="Navigasi footer">
            <Link href="/#program">Program</Link>
            <Link href="/#sekolah">Kerja sama sekolah</Link>
            <Link href="/cerita">Cerita SciTech</Link>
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
  );
}
