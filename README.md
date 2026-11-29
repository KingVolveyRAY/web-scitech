# SciTech Academy

Situs berbahasa Indonesia dengan katalog program dan formulir minat. Dibangun dengan Next.js dan PostgreSQL di Neon.

## Pengembangan lokal

Gunakan Node.js 24 dan jalankan:

```sh
npm ci
npm run dev
```

Beranda dapat dibuka tanpa database. Penyimpanan formulir tersedia setelah Neon dikonfigurasi. Untuk mengaktifkannya, buat `.env.local` dari `.env.example`, isi `DATABASE_URL` dengan connection string Neon, lalu jalankan:

```sh
npm run db:migrate
npm run build
npm run check
```

Skema awal ada di `db/001_program_interests.sql`. Migrasi dapat dijalankan kembali. Satu alamat email hanya dicatat sekali per program.

## Vercel

Import repositori sebagai proyek Next.js. Build pertama bisa berjalan tanpa variabel rahasia. Setelah database tersedia, jalankan migrasi dan tambahkan `DATABASE_URL` sebagai variabel server untuk target Production, lalu buat deployment baru agar fungsi Production memakai nilai itu. Jangan gunakan awalan `NEXT_PUBLIC_` untuk connection string.

Katalog kelas, kerja sama sekolah, prestasi, dan kontak bersumber dari [SciTech Academy](https://scitech-academy.my.id/). Katalog dikelola di `lib/programs.ts`. Foto program dan logo berasal dari situs SciTech Academy. Gambar rover pada hero adalah ilustrasi.
