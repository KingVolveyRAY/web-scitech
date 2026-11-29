export const categories = [
  { id: "sains", label: "Sains" },
  { id: "teknologi", label: "Teknologi" },
  { id: "matematika", label: "Matematika" },
] as const;

export const programs = [
  {
    id: "sains-eksperimen",
    category: "sains",
    title: "Sains Eksperimen",
    description: "Amati fenomena di sekitar, susun hipotesis, dan temukan jawabannya lewat percobaan sederhana.",
  },
  {
    id: "coding-kreatif",
    category: "teknologi",
    title: "Coding Kreatif",
    description: "Kenali logika pemrograman sambil mengubah ide menjadi proyek digital yang bisa kamu coba sendiri.",
  },
  {
    id: "matematika-terapan",
    category: "matematika",
    title: "Matematika Terapan",
    description: "Gunakan angka, pola, dan strategi pemecahan masalah untuk memahami situasi sehari-hari.",
  },
] as const;
