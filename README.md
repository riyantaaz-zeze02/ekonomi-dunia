# Jagat Ekonomi

Website belajar ekonomi untuk pemula: ikuti segelas es kopi susu Rp25.000 dari dompet Rani sampai ke ekonomi dunia, lalu kembali lagi.
Gagasan inti: pengeluaran satu pihak adalah pendapatan pihak lain.

## Cara membuka

Klik dua kali `index.html`. Tidak perlu server, build, atau library. Fon diambil dari Google Fonts; tanpa internet, fon cadangan yang dipakai.

## Isi

- **Jelajah**: enam tingkat zoom (Dunia, Negara, Industri, Perusahaan, Individu, Satu transaksi), masing-masing dengan enam titik konsep, benang hubungan, dan satu alat interaktif.
- **Perjalanan Rp25.000**: tur delapan langkah.
- **Peta cincin**: efek riak dan cari hubungan.
- **Jembatan**: apa yang mengalir di antara dua tingkat.
- **Cermin**: keuangan Rani di samping keuangan PT Seduh Raya.
- **Kuis**: soal otomatis dari hubungan sebab-akibat.
- **Belajar**: dua jalur bertahap (Dasar, Menengah, Lanjut), dengan latihan di setiap pelajaran. Pelajaran yang selesai disimpan di browser (localStorage).
  - *Jalur 1: Ekonomi* (18 pelajaran): mengikuti MIT 14.01 dan 14.02, Harvard Ec10, Stanford ECON 1, LSE EC1A1, MIT 15.501, dan Yale ECON 252.
  - *Jalur 2: Investor nilai* (15 pelajaran, gaya Graham dan Buffett): mengikuti Columbia Business School (Value Investing), NYU Stern Valuation (Damodaran), MIT 15.401, Yale ECON 252, dan surat pemegang saham Berkshire Hathaway. Ada kalkulator bunga majemuk, rasio keuangan, dan DCF dengan tabel kepekaan.

## Berkas

- `index.html`: kerangka dan semua ilustrasi SVG.
- `css/gaya.css`: gaya.
- `js/data.js`: materi ekonomi (satu-satunya sumber angka, hubungan, dan kalimat).
- `js/kurikulum.js`: jalur, bagian, sumber, dan materi Jalur Ekonomi.
- `js/kurikulum-investor.js`: materi Jalur Investor (ditambahkan ke daftar yang sama).
- `js/app.js`: mesin zoom, benang, panel, alat, dan fitur.

Saat halaman dibuka, data diperiksa; kesalahan dilaporkan lewat `console.error`.

Garis daratan bola bumi: Natural Earth 110m (domain publik), diproyeksikan sekali lalu ditanam di `index.html`.

Nama Rani dan PT Seduh Raya Tbk, beserta angkanya, adalah contoh fiktif. Untuk belajar, bukan saran investasi.
