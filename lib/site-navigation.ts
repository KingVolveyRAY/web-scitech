import { programAnchor, programs } from "./programs";

export const source = "https://scitech-academy.my.id";
export const contact = "https://wa.me/6287877955526";
export const schoolPresentation = `${contact}?text=Halo%20SciTech%2C%20sekolah%20kami%20tertarik%20bekerja%20sama.`;

type NavigationLink = {
  href: string;
  label: string;
  description?: string;
};

type NavigationGroup = {
  title: string;
  links: readonly NavigationLink[];
};

export type NavigationMenu = {
  id: string;
  label: string;
  groups: readonly NavigationGroup[];
  feature: NavigationLink & { image: string };
};

const roboticsLevels = programs.filter(({ category }) => category === "robotik").map((program) => ({
  href: `#${programAnchor(program.id)}`,
  label: program.title,
  description: program.audience,
}));

export const navigationMenus: readonly NavigationMenu[] = [
  {
    id: "program",
    label: "Program",
    groups: [
      {
        title: "Pilihan bidang",
        links: [
          { href: "#kelas-beginner", label: "Robotik", description: "Merakit dan memprogram robot dari dasar." },
          { href: "#kelas-coding-for-kids", label: "Coding for Kids", description: "Membuat game dengan Scratch dan Roblox Studio." },
          { href: "#kelas-ai-machine-learning", label: "AI & Machine Learning", description: "Melatih komputer mengenali gambar dan suara." },
        ],
      },
      {
        title: "Cara belajar",
        links: [
          { href: "#kelas-competition-class", label: "Competition Class", description: "Persiapan lomba dengan bimbingan mentor." },
          { href: "#cara-belajar", label: "Belajar berbasis proyek", description: "Anak berlatih lewat proyek robot, game, dan IoT." },
          { href: "#program", label: "Semua program" },
        ],
      },
    ],
    feature: { href: "#pendaftaran", label: "Coba kelas pertama", description: "Pilih kelas untuk trial gratis.", image: "/scitech/robotics-hero.webp" },
  },
  {
    id: "jenjang",
    label: "Jenjang",
    groups: [
      { title: "Fondasi robotik", links: roboticsLevels.slice(0, 3) },
      { title: "Tingkat lanjut", links: roboticsLevels.slice(3) },
    ],
    feature: { href: `${source}/learning`, label: "Lihat jalur belajar", description: "Telusuri kurikulum dari Beginner sampai Expert.", image: "/scitech/basic-3.webp" },
  },
  {
    id: "sekolah",
    label: "Sekolah & Prestasi",
    groups: [
      {
        title: "Kerja sama sekolah",
        links: [
          { href: "#sekolah", label: "Ekskul dan intrakurikuler", description: "Kurikulum, mentor, dan perlengkapan untuk sekolah." },
          { href: "#alur-kerja-sama", label: "Alur kerja sama", description: "Dari asesmen awal hingga laporan kegiatan." },
        ],
      },
      {
        title: "Pengalaman siswa",
        links: [
          { href: "#portofolio", label: "Portofolio juara", description: "Prestasi siswa di kompetisi robotik." },
          { href: "#testimoni", label: "Cerita orang tua dan sekolah" },
        ],
      },
    ],
    feature: { href: schoolPresentation, label: "Jadwalkan presentasi", description: "Diskusikan kebutuhan sekolah dengan tim SciTech.", image: "/scitech/beginner.webp" },
  },
  {
    id: "informasi",
    label: "Informasi",
    groups: [
      {
        title: "Eksplorasi",
        links: [
          { href: `${source}/learning`, label: "Learning Path", description: "Kenali jenjang dan materi belajar." },
          { href: `${source}/chat`, label: "AI Assist", description: "Buka asisten belajar di situs SciTech." },
        ],
      },
      {
        title: "Bantuan",
        links: [
          { href: "#faq", label: "Pertanyaan yang sering diajukan", description: "Informasi usia, peralatan, dan trial." },
          { href: contact, label: "Hubungi WhatsApp" },
          { href: "mailto:scitechacademy.id@gmail.com", label: "Kirim email" },
        ],
      },
    ],
    feature: { href: `${source}/gallery`, label: "Galeri kegiatan", description: "Lihat dokumentasi kelas dan kompetisi.", image: "/scitech/competition-class.webp" },
  },
];
