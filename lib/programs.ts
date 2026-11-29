export const categories = [
  { id: "robotik", label: "Robotik" },
  { id: "coding-ai", label: "Coding & AI" },
  { id: "kompetisi", label: "Kompetisi" },
] as const;

type Program = {
  id: string;
  category: (typeof categories)[number]["id"];
  title: string;
  audience: string;
  description: string;
  topics: readonly string[];
  duration?: string;
};

const roboticsDuration = "16 pertemuan · 90 menit per sesi";

export function programAnchor(id: string) {
  return `kelas-${id}`;
}

export const programs: readonly Program[] = [
  {
    id: "beginner",
    category: "robotik",
    title: "Beginner",
    audience: "Usia 4–6 tahun",
    description: "Mengenal konstruksi dasar melalui kegiatan merakit dan bermain.",
    topics: ["Bricks & LEGO", "Aktuator"],
    duration: roboticsDuration,
  },
  {
    id: "basic-1",
    category: "robotik",
    title: "Basic 1",
    audience: "Usia 6–8 tahun",
    description: "Membangun robot sederhana yang bisa merespons lingkungan lewat sensor.",
    topics: ["Bricks & LEGO", "Aktuator & sensor"],
    duration: roboticsDuration,
  },
  {
    id: "basic-2",
    category: "robotik",
    title: "Basic 2",
    audience: "Usia 8–10 tahun",
    description: "Menggabungkan perakitan robot dengan pemrograman dasar.",
    topics: ["Coding & LEGO", "Sensor & aktuator"],
    duration: roboticsDuration,
  },
  {
    id: "basic-3",
    category: "robotik",
    title: "Basic 3",
    audience: "Usia 10–12 tahun",
    description: "Memprogram mikrokontroler Arduino dan mengendalikan berbagai sensor.",
    topics: ["PictoBlox & Arduino", "Sensor lanjutan"],
    duration: roboticsDuration,
  },
  {
    id: "intermediate",
    category: "robotik",
    title: "Intermediate",
    audience: "Usia 12–15 tahun",
    description: "Membuat perangkat pintar yang terhubung lewat Internet of Things.",
    topics: ["ESP32 & IoT", "Kontrol aktuator"],
    duration: roboticsDuration,
  },
  {
    id: "expert",
    category: "robotik",
    title: "Expert",
    audience: "Usia 15–18 tahun",
    description: "Mengembangkan sistem IoT lanjutan dan mengintegrasikan berbagai komponen.",
    topics: ["IoT lanjutan", "Sensor kompleks"],
    duration: roboticsDuration,
  },
  {
    id: "coding-for-kids",
    category: "coding-ai",
    title: "Coding for Kids",
    audience: "Usia 7–17 tahun",
    description: "Membuat game sambil beralih dari pemrograman visual ke pemrograman berbasis teks.",
    topics: ["Scratch", "Roblox Studio"],
  },
  {
    id: "ai-machine-learning",
    category: "coding-ai",
    title: "AI & Machine Learning",
    audience: "Usia 12 tahun ke atas",
    description: "Mengenal dasar AI dengan melatih komputer mengenali gambar dan suara.",
    topics: ["Pengenalan wajah", "Asisten suara"],
  },
  {
    id: "competition-class",
    category: "kompetisi",
    title: "Competition Class",
    audience: "Masuk melalui seleksi",
    description: "Mempersiapkan strategi, proyek, dan mental bertanding untuk lomba nasional dan internasional.",
    topics: ["Karantina lomba", "Mentoring khusus"],
  },
];
