import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronRight } from "lucide-react";
import { StoryVideo } from "../../components/story-video";
import "./story.css";

export const metadata: Metadata = {
  title: "Cerita SciTech — SciTech Academy",
  description: "Kenali SciTech Academy lewat video singkat tentang kelas robotik, coding, dan STEM serta pengalaman peserta di kompetisi.",
};

const stories = [
  {
    title: "Dari meja praktik",
    description: "Anak belajar merakit, memprogram, dan menguji proyek secara bertahap.",
    image: "/scitech/basic-1.webp",
    link: "/#program",
    action: "Lihat program belajar",
  },
  {
    title: "Sampai arena lomba",
    description: "Lihat bagaimana keterampilan yang dilatih di kelas dibawa ke kompetisi robotik.",
    image: "/scitech/competition-class.webp",
    link: "/#portofolio",
    action: "Lihat prestasi siswa",
  },
];

export default function StoriesPage() {
  return (
    <main id="main" className="story-page">
      <div className="shell">
        <nav className="story-breadcrumb" aria-label="Jejak navigasi">
          <Link href="/">Beranda</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">Cerita SciTech</span>
        </nav>

        <section aria-labelledby="story-title">
          <div className="story-intro">
            <h1 id="story-title">Belajar dengan membuat.</h1>
            <p>Kenali SciTech Academy lewat kegiatan anak dan remaja di kelas robotik, coding, dan STEM.</p>
          </div>
          <StoryVideo />
          <details className="story-transcript">
            <summary>Ringkasan video <ChevronDown size={17} aria-hidden="true" /></summary>
            <ul>
              <li>Robotik dimulai dari konstruksi dasar, lalu berlanjut ke sensor dan Arduino.</li>
              <li>Di kelas coding, anak membuat game dengan Scratch dan Roblox Studio.</li>
              <li>Proyek IoT dan kelas kompetisi memberi ruang untuk menguji ide dan berlatih.</li>
              <li>Lewat trial gratis, orang tua bisa mengenal pilihan kelas sesuai usia dan minat anak.</li>
            </ul>
          </details>
        </section>

        <section className="section story-explore" aria-labelledby="story-explore-title">
          <h2 id="story-explore-title">Perjalanan belajar di SciTech.</h2>
          <div className="story-cards">
            {stories.map((story) => (
              <article className="story-card" key={story.title}>
                <div className="story-card-photo">
                  <Image src={story.image} alt="" fill sizes="(max-width: 650px) 95vw, 46vw" />
                </div>
                <div className="story-card-content">
                  <h3>{story.title}</h3>
                  <p>{story.description}</p>
                  <Link href={story.link} className="text-link">{story.action} <ArrowRight size={16} aria-hidden="true" /></Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
