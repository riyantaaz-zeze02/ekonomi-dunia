/* Jagat Ekonomi: Jalur Investor (gaya Graham dan Buffett), bertahap Dasar, Menengah, Lanjut.
   Urutan dan cakupan mengikuti program Value Investing di Columbia Business School (asal ajaran
   Benjamin Graham, guru Warren Buffett), kelas Valuasi Aswath Damodaran di NYU Stern, MIT 15.401,
   Yale ECON 252, dan surat pemegang saham Berkshire Hathaway.
   Format sama dengan js/kurikulum.js. "alat" (boleh kosong) memilih kalkulator: majemuk, rasio, dcf.
   PT Seduh Raya dan semua angkanya adalah contoh fiktif. Untuk belajar, bukan saran investasi. */
"use strict";

SUMBER_BELAJAR.push(
  { kode: "columbia", singkat: "Columbia Value Investing", nama: "Columbia Business School, Heilbrunn Center: Applied Value Investing dan Security Analysis", catatan: "Pusat ajaran Graham dan Dodd tempat Buffett belajar: analisis sekuritas, nilai intrinsik, margin keamanan, keunggulan bersaing.", url: "https://business.columbia.edu/heilbrunn/curriculum-courses" },
  { kode: "damodaran", singkat: "NYU Stern Valuasi", nama: "NYU Stern, Valuation (Aswath Damodaran)", catatan: "Valuasi intrinsik dan relatif, DCF, tingkat diskonto, pertumbuhan dan reinvestasi, valuasi bank dan perusahaan siklikal. Materi dan video kuliah terbuka.", url: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/equity.html" },
  { kode: "mit401", singkat: "MIT 15.401", nama: "MIT Sloan 15.401 Finance Theory I", catatan: "Nilai waktu uang, valuasi obligasi dan saham, risiko dan imbal hasil, keuangan perusahaan.", url: "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/syllabus/" },
  { kode: "berkshire", singkat: "Surat Berkshire", nama: "Surat pemegang saham Berkshire Hathaway (Warren Buffett)", catatan: "Bahan utama cara berpikir Buffett: laba pemilik, parit ekonomi, alokasi modal, Tuan Pasar, dan kesalahan yang ia akui sendiri.", url: "https://www.berkshirehathaway.com/letters/letters.html" },
);

BAGIAN_BELAJAR.push(
  { id: "inv1", jalur: "investor", level: "Dasar", nama: "Fondasi investor" },
  { id: "inv2", jalur: "investor", level: "Menengah", nama: "Membedah bisnis" },
  { id: "inv3", jalur: "investor", level: "Lanjut", nama: "Valuasi dan portofolio" },
);

MODUL.push(
  /* ---------- Dasar ---------- */
  {
    id: "saham-bisnis", bagian: "inv1", judul: "Saham adalah sepotong bisnis", rujukan: "columbia berkshire",
    tujuan: "Memandang saham sebagai kepemilikan bisnis, membedakan investasi dari spekulasi, dan memahami perumpamaan Tuan Pasar.",
    poin: [
      "Membeli saham berarti membeli sebagian kecil perusahaan: ikut memiliki laba, aset, dan utangnya. Dalam jangka panjang, harga saham mengikuti kinerja bisnisnya.",
      "Benjamin Graham, guru Buffett di Columbia, menulis bahwa investasi adalah kegiatan yang didahului analisis menyeluruh, menjaga keamanan pokok, dan menjanjikan hasil yang memadai. Yang tidak memenuhinya adalah spekulasi.",
      "Perumpamaan Tuan Pasar: setiap hari ia menawarkan harga untuk membeli atau menjual bagianmu, kadang terlalu girang, kadang terlalu murung. Kamu tidak wajib mengikutinya; manfaatkan saja saat ia salah harga.",
      "Harga adalah yang kamu bayar, nilai adalah yang kamu dapat. Tugas investor adalah menaksir nilai, lalu membeli jauh di bawahnya.",
      "Dalam jangka pendek pasar seperti mesin pemungutan suara yang mengukur popularitas; dalam jangka panjang seperti timbangan yang mengukur nilai.",
    ],
    istilah: [
      ["Saham", "Bukti kepemilikan sebagian perusahaan."],
      ["Spekulasi", "Membeli dengan harapan harga naik, tanpa analisis nilai bisnis."],
      ["Tuan Pasar", "Perumpamaan Graham untuk pasar yang suasana hatinya berubah-ubah."],
      ["Nilai intrinsik", "Nilai sekarang dari semua uang tunai yang bisa dihasilkan bisnis sepanjang umurnya."],
    ],
    kopi: "Harga saham PT Seduh Raya turun 30% dalam sebulan karena kabar harga kopi dunia naik, padahal gerainya tetap ramai. Investor bertanya: apakah nilai bisnisnya benar-benar turun 30%, atau Tuan Pasar sedang murung?",
    konsep: ["bursa", "investasi", "percaya"],
    soal: [
      { tanya: "Harga saham sebuah perusahaan turun 20% minggu ini tanpa berita yang mengubah laba jangka panjangnya. Menurut cara berpikir Graham, ini...", pilihan: ["Tanda pasti bisnisnya memburuk, jadi segera jual", "Bisa menjadi peluang, karena harga menjauh dari nilai", "Tidak berarti apa-apa bagi siapa pun"], benar: 1, alasan: "Harga yang turun tanpa perubahan nilai adalah Tuan Pasar yang murung. Investor memeriksa nilainya, bukan ikut panik." },
      { tanya: "Mana yang paling dekat dengan investasi menurut Graham?", pilihan: ["Membeli saham karena sedang ramai dibicarakan", "Membeli setelah menganalisis bisnis, pada harga yang memberi ruang aman", "Membeli dan menjual setiap hari mengikuti grafik"], benar: 1, alasan: "Analisis menyeluruh, keamanan pokok, dan hasil memadai: tiga syarat investasi Graham." },
    ],
  },
  {
    id: "majemuk", bagian: "inv1", judul: "Bunga majemuk, waktu, dan biaya", rujukan: "mit401 berkshire", alat: "majemuk",
    tujuan: "Menghitung kekuatan bunga majemuk dan melihat bagaimana waktu, biaya, dan inflasi mengubah hasil akhir.",
    poin: [
      "Nilai waktu uang: Rp1 hari ini lebih berharga dari Rp1 tahun depan, karena bisa diinvestasikan. Nilai masa depan = nilai sekarang x (1 + r) pangkat n.",
      "Hasil majemuk bergantung pada tiga hal: modal, tingkat imbal hasil, dan lama waktu. Waktu adalah yang paling bisa kamu kendalikan, dengan mulai lebih awal.",
      "Sebagian besar kekayaan Buffett terkumpul setelah usianya 50 tahun. Bola salju majemuk butuh lereng yang panjang.",
      "Biaya juga majemuk. Imbal hasil 7% dibanding 8% setahun terlihat dekat, tetapi setelah 30 tahun hasil akhirnya sekitar seperempat lebih kecil.",
      "Yang penting adalah hasil riil: imbal hasil dikurangi biaya, pajak, dan inflasi.",
    ],
    istilah: [
      ["Nilai waktu uang", "Prinsip bahwa uang sekarang lebih berharga dari uang yang sama di masa depan."],
      ["CAGR", "Imbal hasil majemuk tahunan rata-rata selama satu periode."],
      ["Nilai sekarang", "Nilai hari ini dari uang yang akan diterima di masa depan."],
      ["Imbal hasil riil", "Imbal hasil setelah dikurangi inflasi."],
    ],
    kopi: "Rani menyisihkan Rp500.000 sebulan. Dengan imbal hasil 10% setahun selama 30 tahun, setorannya yang total Rp180 juta bisa tumbuh menjadi lebih dari Rp1 miliar sebelum biaya. Kalkulator di bawah memotong biaya 1% setahun: lihat berapa yang hilang.",
    konsep: ["tabungan", "investasi", "inflasi"],
    soal: [
      { tanya: "Rp10 juta tumbuh 10% setahun selama dua tahun menjadi...", pilihan: ["Rp12 juta", "Rp12,1 juta", "Rp11 juta"], benar: 1, alasan: "Tahun pertama Rp11 juta, tahun kedua 10% dari Rp11 juta: Rp12,1 juta. Bunga ikut berbunga." },
      { tanya: "Dua reksa dana berkinerja sama sebelum biaya; biaya A 0,5% setahun, B 2%. Setelah 30 tahun...", pilihan: ["Hasil akhirnya hampir sama", "A unggul jauh, karena selisih biaya ikut majemuk", "B unggul, karena biaya tinggi berarti manajer lebih bagus"], benar: 1, alasan: "Selisih 1,5% setahun selama 30 tahun memangkas hasil akhir B sekitar sepertiga dibanding A." },
    ],
  },
  {
    id: "instrumen", bagian: "inv1", judul: "Instrumen investasi, risiko, dan imbal hasil", rujukan: "yale mit401 berkshire",
    tujuan: "Membandingkan deposito, obligasi, saham, dan reksa dana indeks, serta memahami arti risiko menurut Buffett.",
    poin: [
      "Deposito dan obligasi pemerintah memberi imbal hasil rendah sampai menengah dengan nilai relatif stabil. Obligasi korporasi memberi bunga lebih tinggi sebagai imbalan risiko gagal bayar.",
      "Saham memberi imbal hasil jangka panjang tertinggi di antara aset umum, tetapi harganya bisa turun 30 sampai 50% saat krisis.",
      "Reksa dana indeks membeli seluruh isi sebuah indeks dengan biaya rendah. Buffett berulang kali menyarankan orang yang tidak sempat menganalisis bisnis untuk rutin membeli reksa dana indeks berbiaya rendah.",
      "Risiko sistematis (resesi, suku bunga) mengenai semua saham dan tidak hilang dengan diversifikasi. Risiko spesifik satu perusahaan bisa diredam dengan memiliki banyak perusahaan.",
      "Bagi Buffett, risiko bukan naik-turunnya harga, tetapi kemungkinan kehilangan modal atau daya beli secara permanen.",
    ],
    istilah: [
      ["Obligasi", "Surat utang: kamu meminjamkan uang dan menerima bunga."],
      ["Reksa dana indeks", "Reksa dana yang meniru isi sebuah indeks, biasanya berbiaya rendah."],
      ["Risiko sistematis", "Risiko yang mengenai seluruh pasar."],
      ["Volatilitas", "Besarnya naik-turun harga; bukan sama dengan risiko kerugian permanen."],
    ],
    kopi: "Saat krisis, harga saham PT Seduh Raya turun 40% walau labanya hanya turun 10%. Investor yang tidak butuh uangnya dalam waktu dekat bisa menunggu; yang terpaksa menjual, rugi permanen.",
    konsep: ["investasi", "bursa", "bunga"],
    soal: [
      { tanya: "Memiliki saham dari banyak industri berbeda paling efektif mengurangi...", pilihan: ["Risiko resesi yang mengenai semua perusahaan", "Risiko khusus satu perusahaan, misalnya skandal manajemen", "Semua jenis risiko"], benar: 1, alasan: "Diversifikasi meredam risiko spesifik. Risiko sistematis tetap ada." },
      { tanya: "Bagi Buffett, risiko terbesar adalah...", pilihan: ["Harga saham naik-turun setiap hari", "Kehilangan modal atau daya beli secara permanen, misalnya karena membayar terlalu mahal untuk bisnis yang buruk", "Tidak sempat menjual saat harga turun"], benar: 1, alasan: "Naik-turun harga hanya berbahaya bila kamu terpaksa menjual. Kerugian permanen tidak bisa dipulihkan." },
    ],
  },
  {
    id: "laporan-investor", bagian: "inv1", judul: "Membaca laporan keuangan seperti pemilik", rujukan: "mit501 columbia",
    tujuan: "Membaca laba rugi, neraca, dan arus kas dengan pertanyaan seorang pemilik bisnis, dan mengenali tanda bahaya.",
    poin: [
      "Laporan laba rugi menjawab: seberapa untung? Perhatikan tren penjualan, margin kotor, margin operasi, dan laba bersih selama 5 sampai 10 tahun, bukan satu tahun.",
      "Neraca menjawab: seberapa kuat? Bandingkan kas dengan utang, dan periksa apakah aset lancar cukup menutup utang jangka pendek.",
      "Laporan arus kas menjawab: apakah laba benar-benar menjadi uang? Arus kas operasi yang terus di bawah laba bersih adalah tanda bahaya.",
      "Belanja modal terbagi dua: untuk mempertahankan bisnis dan untuk tumbuh. Bisnis yang hebat butuh sedikit belanja modal untuk tetap berjalan.",
      "Baca juga catatan atas laporan keuangan dan surat direksi. Prinsip Buffett: bila tidak paham, jangan membeli.",
    ],
    istilah: [
      ["Margin kotor", "Penjualan dikurangi harga pokok, dibagi penjualan."],
      ["Arus kas operasi", "Uang tunai yang dihasilkan kegiatan usaha sehari-hari."],
      ["Belanja modal", "Uang untuk membeli atau memperbarui aset tetap seperti mesin dan gerai."],
      ["Laba per saham", "Laba bersih dibagi jumlah saham beredar."],
    ],
    kopi: "PT Seduh Raya melaporkan laba Rp200 miliar, tetapi arus kas operasinya hanya Rp60 miliar karena piutang ke mitra waralaba membengkak. Investor menandainya untuk diselidiki.",
    konsep: ["laba", "kas", "utang"],
    soal: [
      { tanya: "Laba bersih naik lima tahun berturut-turut, tetapi arus kas operasi terus turun dan piutang membengkak. Ini...", pilihan: ["Tanda sangat sehat", "Tanda bahaya: laba mungkin belum menjadi uang tunai", "Tidak relevan bagi investor"], benar: 1, alasan: "Laba yang tidak pernah menjadi kas bisa berarti pelanggan sulit membayar, atau pencatatan yang terlalu optimistis." },
      { tanya: "Laporan mana yang menunjukkan posisi kas dan utang pada satu tanggal?", pilihan: ["Laporan laba rugi", "Neraca", "Laporan arus kas"], benar: 1, alasan: "Neraca adalah potret pada satu tanggal; dua laporan lainnya merekam satu periode." },
    ],
  },
  {
    id: "lingkaran", bagian: "inv1", judul: "Lingkaran kompetensi dan jurnal investasi", rujukan: "berkshire columbia",
    tujuan: "Menentukan bisnis mana yang benar-benar kamu pahami, dan membangun kebiasaan mencatat alasan setiap keputusan.",
    poin: [
      "Lingkaran kompetensi: berinvestasilah hanya pada bisnis yang kamu pahami. Ukuran lingkarannya tidak penting; yang penting kamu tahu batasnya.",
      "Pertanyaan pertama: bagaimana bisnis ini menghasilkan uang, dari siapa, dan mengapa pelanggan kembali? Bila tidak bisa menjelaskannya dalam beberapa kalimat, lewati.",
      "Pengetahuan juga majemuk. Buffett menghabiskan sebagian besar harinya untuk membaca laporan tahunan, koran, dan buku.",
      "Simpan jurnal investasi: tulis alasan membeli, harga, asumsi kunci, dan apa yang akan membuktikanmu salah. Ini melawan ingatan yang suka membenarkan diri.",
      "Buffett memakai perumpamaan bisbol tanpa batas strike: kamu boleh membiarkan banyak lemparan lewat dan hanya memukul yang paling empuk.",
    ],
    istilah: [
      ["Lingkaran kompetensi", "Wilayah bisnis yang benar-benar kamu pahami."],
      ["Tesis investasi", "Alasan tertulis mengapa sebuah saham layak dibeli."],
      ["Jurnal investasi", "Catatan keputusan beserta alasan dan hasilnya, untuk belajar dari kesalahan."],
    ],
    kopi: "Rani bekerja di kafe dan paham berapa gelas terjual di jam sibuk, berapa harga susu, dan mengapa pelanggan setia. Industri kopi ada di dalam lingkarannya; perusahaan bioteknologi tidak.",
    konsep: ["skill", "peluang", "marginal"],
    soal: [
      { tanya: "Temanmu merekomendasikan saham perusahaan yang produknya tidak kamu pahami, tetapi harganya naik terus. Sikap yang sejalan dengan Buffett:", pilihan: ["Beli sedikit agar tidak ketinggalan", "Lewati, karena di luar lingkaran kompetensi", "Pinjam uang untuk membeli banyak"], benar: 1, alasan: "Tidak ada hukuman karena melewatkan peluang. Kerugian datang dari membeli yang tidak dipahami." },
      { tanya: "Apa isi utama jurnal investasi?", pilihan: ["Grafik harga harian", "Alasan membeli, asumsi kunci, dan apa yang akan membuktikan tesis salah", "Daftar rumor pasar"], benar: 1, alasan: "Dengan menulis sebelum hasilnya diketahui, kamu bisa menilai apakah keputusanmu bagus atau hanya beruntung." },
    ],
  },

  /* ---------- Menengah ---------- */
  {
    id: "rasio", bagian: "inv2", judul: "Rasio keuangan yang penting", rujukan: "columbia damodaran", alat: "rasio",
    tujuan: "Menghitung dan menafsirkan rasio profitabilitas, kesehatan, dan valuasi, lalu membandingkannya dengan benar.",
    poin: [
      "Profitabilitas: margin bersih = laba bersih / penjualan; ROE = laba bersih / ekuitas. ROE tinggi yang stabil bertahun-tahun tanpa utang berlebihan adalah ciri bisnis bagus.",
      "ROIC (laba operasi setelah pajak / modal yang diinvestasikan) lebih jujur dari ROE, karena tidak bisa dipompa dengan utang.",
      "Kesehatan: rasio utang terhadap ekuitas (DER) dan kemampuan membayar bunga (laba operasi / beban bunga).",
      "Valuasi: PER = harga / laba per saham; PBV = harga / nilai buku per saham; imbal hasil dividen = dividen / harga. Kebalikan PER (imbal hasil laba) bisa dibandingkan dengan bunga obligasi.",
      "Rasio hanyalah pembanding awal. Bandingkan dengan sejarah perusahaan itu sendiri dan pesaing di industri yang sama.",
    ],
    istilah: [
      ["ROE", "Laba bersih dibagi ekuitas: imbal hasil atas modal pemilik."],
      ["ROIC", "Imbal hasil atas seluruh modal yang diinvestasikan, dari utang maupun ekuitas."],
      ["PER", "Harga saham dibagi laba per saham: berapa tahun laba yang kamu bayar."],
      ["DER", "Utang dibagi ekuitas: seberapa besar bisnis dibiayai pinjaman."],
    ],
    kopi: "PT Seduh Raya: laba bersih Rp200 miliar dan ekuitas Rp1 triliun, berarti ROE 20%. Dengan harga saham Rp1.500 dan laba per saham Rp100, PER-nya 15 kali.",
    konsep: ["laba", "utang", "bursa"],
    soal: [
      { tanya: "Laba bersih Rp50 miliar dan ekuitas Rp250 miliar. ROE-nya...", pilihan: ["5%", "20%", "50%"], benar: 1, alasan: "50 / 250 = 0,2 atau 20%." },
      { tanya: "Dua perusahaan punya ROE 25%. A tanpa utang, B dengan DER 4 kali. Yang biasanya lebih berkualitas...", pilihan: ["A, karena labanya tidak dipompa utang", "B, karena berani berutang", "Sama saja"], benar: 0, alasan: "Utang besar menaikkan ROE sekaligus risiko. ROE tinggi tanpa utang menandakan bisnis yang benar-benar menguntungkan." },
      { tanya: "Harga saham Rp2.000 dan laba per saham Rp200. PER dan imbal hasil labanya...", pilihan: ["PER 10, imbal hasil laba 10%", "PER 0,1, imbal hasil laba 1%", "PER 20, imbal hasil laba 5%"], benar: 0, alasan: "2.000 / 200 = 10. Imbal hasil laba = 200 / 2.000 = 10%." },
    ],
  },
  {
    id: "laba-pemilik", bagian: "inv2", judul: "Laba pemilik dan arus kas bebas", rujukan: "berkshire damodaran",
    tujuan: "Menghitung uang yang sebenarnya bisa diambil pemilik dari sebuah bisnis, seperti yang dijelaskan Buffett pada 1986.",
    poin: [
      "Laba akuntansi bukan uang yang bisa diambil pemilik. Dalam surat pemegang saham 1986, Buffett menjelaskan laba pemilik: laba bersih ditambah penyusutan dan amortisasi, dikurangi belanja modal rata-rata yang dibutuhkan untuk mempertahankan posisi bisnis (dan tambahan modal kerja bila perlu).",
      "Arus kas bebas (FCF) = arus kas operasi - belanja modal. Inilah uang yang bisa dipakai untuk dividen, membeli kembali saham, membayar utang, atau diinvestasikan ulang.",
      "Bisnis padat modal seperti maskapai dan pabrik baja sering melaporkan laba, tetapi sebagian besar habis untuk mengganti mesin. Bisnis ringan modal seperti merek dan perangkat lunak mengubah sebagian besar laba menjadi kas.",
      "Uji satu dolar Buffett: setiap Rp1 laba yang ditahan seharusnya menciptakan paling sedikit Rp1 nilai pasar dalam jangka panjang.",
    ],
    istilah: [
      ["Laba pemilik", "Laba + penyusutan - belanja modal pemeliharaan: uang yang benar-benar milik pemilik."],
      ["Arus kas bebas", "Arus kas operasi dikurangi belanja modal."],
      ["Belanja modal pemeliharaan", "Belanja modal sekadar agar bisnis tetap berjalan seperti sekarang."],
      ["Modal kerja", "Uang yang tertanam di stok dan piutang, dikurangi utang dagang."],
    ],
    kopi: "PT Seduh Raya: laba Rp200 miliar + penyusutan Rp80 miliar - belanja modal pemeliharaan Rp90 miliar = laba pemilik Rp190 miliar. Belanja untuk gerai baru dihitung terpisah sebagai investasi pertumbuhan.",
    konsep: ["kas", "laba", "ekspansi"],
    soal: [
      { tanya: "Laba bersih Rp100 miliar, penyusutan Rp30 miliar, belanja modal pemeliharaan Rp50 miliar. Laba pemiliknya...", pilihan: ["Rp180 miliar", "Rp80 miliar", "Rp120 miliar"], benar: 1, alasan: "100 + 30 - 50 = 80." },
      { tanya: "Mengapa Buffett menyukai bisnis yang butuh sedikit belanja modal?", pilihan: ["Karena lebih banyak laba berubah menjadi kas yang bebas dipakai", "Karena tidak membayar pajak", "Karena harganya selalu murah"], benar: 0, alasan: "Kas bebas bisa dipakai untuk tumbuh atau dikembalikan ke pemilik, tanpa harus mengganti mesin terus-menerus." },
    ],
  },
  {
    id: "parit", bagian: "inv2", judul: "Parit ekonomi: keunggulan yang bertahan", rujukan: "columbia berkshire",
    tujuan: "Mengenali sumber keunggulan bersaing yang tahan lama, dan membuktikannya dengan angka.",
    poin: [
      "Buffett mencari kastel dengan parit lebar: keunggulan yang membuat pesaing sulit merebut pelanggan dan laba selama bertahun-tahun.",
      "Sumber parit: merek yang membuat orang rela membayar lebih, biaya beralih yang tinggi, efek jaringan (makin banyak pengguna makin bernilai), keunggulan biaya dari skala atau lokasi, dan izin atau aset langka.",
      "Bukti parit ada di angka: margin dan ROIC tinggi yang bertahan bertahun-tahun meski pesaing berdatangan. Laba tinggi tanpa parit akan ditarik turun oleh persaingan.",
      "Buffett menyebut kekuatan menetapkan harga sebagai hal terpenting dalam menilai bisnis. Contoh klasiknya See's Candies, yang dibeli Berkshire pada 1972 dan bisa menaikkan harga hampir setiap tahun.",
      "Parit bisa menyempit karena teknologi baru, perubahan selera, atau manajemen yang lalai. Periksa ulang setiap tahun.",
    ],
    istilah: [
      ["Parit ekonomi", "Keunggulan bersaing yang melindungi laba dari pesaing dalam jangka panjang."],
      ["Kekuatan harga", "Kemampuan menaikkan harga tanpa kehilangan banyak pelanggan."],
      ["Biaya beralih", "Repotnya atau mahalnya pelanggan pindah ke pesaing."],
      ["Efek jaringan", "Produk makin bernilai saat makin banyak orang memakainya."],
    ],
    kopi: "Pelanggan PT Seduh Raya tetap datang walau harga naik Rp2.000, karena aplikasi poin dan rasa yang konsisten. Tetapi bila kafe sebelah memberi diskon dan pelanggan langsung pindah, paritnya sempit.",
    konsep: ["saing", "harga", "percaya"],
    soal: [
      { tanya: "Mana bukti terkuat bahwa sebuah perusahaan punya parit?", pilihan: ["Laba melonjak dalam satu tahun", "ROIC tinggi yang bertahan sepuluh tahun meski banyak pesaing", "Harga sahamnya naik tajam"], benar: 1, alasan: "Persaingan biasanya menggerus laba tinggi. Bila tidak tergerus selama bertahun-tahun, ada sesuatu yang melindunginya." },
      { tanya: "Aplikasi pesan makin berguna karena semua temanmu memakainya. Ini contoh...", pilihan: ["Efek jaringan", "Keunggulan biaya", "Biaya hangus"], benar: 0, alasan: "Nilainya bagi tiap pengguna naik seiring jumlah pengguna." },
    ],
  },
  {
    id: "manajemen", bagian: "inv2", judul: "Manajemen dan alokasi modal", rujukan: "berkshire columbia",
    tujuan: "Menilai apakah direksi menggunakan laba dengan bijak dan bertindak untuk kepentingan pemegang saham.",
    poin: [
      "Tugas terpenting direksi adalah alokasi modal: ke mana laba dipakai. Pilihannya investasi ulang, akuisisi, membayar utang, dividen, atau membeli kembali saham.",
      "Investasi ulang bagus bila imbal hasilnya di atas biaya modal. Bila tidak, lebih baik uang dikembalikan ke pemegang saham.",
      "Pembelian kembali saham menguntungkan pemegang saham yang bertahan hanya bila dilakukan di bawah nilai intrinsik.",
      "Nilai manajemen dari tindakan, bukan kata-kata: kepemilikan saham pribadi, gaji dibanding kinerja, transaksi dengan pihak berelasi, dan kejujuran mengakui kesalahan.",
      "Buffett mencari tiga hal pada orang: integritas, kecerdasan, dan energi. Tanpa yang pertama, dua lainnya justru berbahaya.",
    ],
    istilah: [
      ["Alokasi modal", "Keputusan ke mana laba dan dana perusahaan dipakai."],
      ["Pembelian kembali saham", "Perusahaan membeli sahamnya sendiri sehingga jumlah saham beredar berkurang."],
      ["Biaya modal", "Imbal hasil minimal yang diminta pemberi modal."],
      ["Transaksi pihak berelasi", "Transaksi dengan perusahaan atau orang yang terkait direksi atau pemegang saham pengendali."],
    ],
    kopi: "Direksi PT Seduh Raya ingin membeli jaringan restoran mahal dengan utang besar, padahal setiap gerai kopi baru memberi imbal hasil 25%. Investor bertanya: mengapa tidak membuka lebih banyak gerai saja?",
    konsep: ["ekspansi", "utang", "insentif"],
    soal: [
      { tanya: "Kapan pembelian kembali saham menguntungkan pemegang saham yang bertahan?", pilihan: ["Kapan saja", "Saat harga saham di bawah nilai intrinsik", "Saat harga saham sedang tertinggi"], benar: 1, alasan: "Membeli di bawah nilai memindahkan nilai ke pemegang saham yang bertahan; membeli di atas nilai justru menghancurkannya." },
      { tanya: "Tanda bahaya pada manajemen adalah...", pilihan: ["Direksi memiliki banyak saham perusahaan sendiri", "Banyak transaksi dengan perusahaan milik keluarga direksi", "Laporan tahunan mengakui kesalahan dengan terbuka"], benar: 1, alasan: "Transaksi pihak berelasi membuka jalan memindahkan nilai dari pemegang saham ke orang dalam." },
    ],
  },
  {
    id: "nilai-sekarang", bagian: "inv2", judul: "Valuasi relatif dan nilai sekarang", rujukan: "damodaran mit401 berkshire",
    tujuan: "Membedakan valuasi relatif dan intrinsik, dan mendiskontokan arus kas masa depan ke nilai hari ini.",
    poin: [
      "Ada dua cara menilai: relatif (membandingkan PER atau PBV dengan pesaing) dan intrinsik (menghitung nilai sekarang dari arus kas masa depan).",
      "Valuasi relatif cepat, tetapi hanya mengatakan mahal atau murah dibanding yang lain. Bila seluruh industri kemahalan, pembandingnya ikut salah.",
      "Nilai sekarang = arus kas masa depan / (1 + tingkat diskonto) pangkat jumlah tahun. Tingkat diskonto adalah imbal hasil minimal yang kamu minta: setidaknya bunga obligasi pemerintah ditambah premi risiko.",
      "Buffett merangkumnya: nilai suatu aset adalah uang tunai yang akan dihasilkannya sepanjang umurnya, didiskontokan dengan bunga yang sesuai. Rumus ini sama untuk saham, obligasi, atau kebun.",
      "Suku bunga bekerja seperti gravitasi bagi harga aset: makin tinggi bunga, makin kecil nilai sekarang arus kas masa depan.",
    ],
    istilah: [
      ["Nilai sekarang", "Nilai hari ini dari uang yang diterima di masa depan."],
      ["Tingkat diskonto", "Imbal hasil minimal yang dipakai untuk mendiskontokan arus kas."],
      ["Premi risiko", "Tambahan imbal hasil yang diminta karena saham lebih berisiko dari obligasi pemerintah."],
      ["Valuasi relatif", "Menilai dengan membandingkan kelipatan seperti PER terhadap perusahaan sejenis."],
    ],
    kopi: "Rp100 miliar arus kas yang diterima PT Seduh Raya lima tahun lagi, didiskontokan 12% setahun, bernilai sekitar Rp56,7 miliar hari ini.",
    konsep: ["bunga", "fed", "investasi"],
    soal: [
      { tanya: "Rp121 juta yang diterima dua tahun lagi, dengan tingkat diskonto 10%, bernilai sekarang...", pilihan: ["Rp100 juta", "Rp110 juta", "Rp121 juta"], benar: 0, alasan: "121 / 1,1 / 1,1 = 100." },
      { tanya: "Suku bunga naik tajam. Dengan hal lain tetap, nilai intrinsik saham cenderung...", pilihan: ["Naik", "Turun", "Tidak berubah"], benar: 1, alasan: "Tingkat diskonto naik, sehingga nilai sekarang arus kas masa depan mengecil." },
    ],
  },

  /* ---------- Lanjut ---------- */
  {
    id: "dcf", bagian: "inv3", judul: "Model arus kas terdiskonto (DCF)", rujukan: "damodaran columbia", alat: "dcf",
    tujuan: "Membangun DCF lengkap, memahami peran nilai terminal, dan menguji kepekaan asumsi.",
    poin: [
      "Langkah DCF: (1) proyeksikan arus kas bebas 5 sampai 10 tahun, (2) hitung nilai terminal untuk tahun-tahun sesudahnya, (3) diskontokan semuanya ke hari ini, (4) tambahkan kas bersih atau kurangi utang bersih, (5) bagi dengan jumlah saham.",
      "Nilai terminal = FCF tahun terakhir x (1 + g) / (r - g). Pertumbuhan jangka panjang g tidak boleh melebihi pertumbuhan ekonomi nominal, dan harus jauh di bawah r.",
      "Tingkat diskonto perusahaan sering diwakili WACC: rata-rata biaya ekuitas dan biaya utang setelah pajak, ditimbang menurut porsinya.",
      "Nilai terminal sering menyumbang lebih dari separuh hasil. Karena itu selalu uji kepekaan: ubah r dan g, lalu lihat seberapa jauh nilai bergeser.",
      "DCF bukan mesin kebenaran. Gunanya memaksa kamu menulis asumsi secara eksplisit. DCF terbalik bertanya sebaliknya: pertumbuhan berapa yang dituntut harga pasar sekarang, dan masuk akalkah itu?",
    ],
    istilah: [
      ["Nilai terminal", "Nilai semua arus kas setelah periode proyeksi, diringkas dalam satu angka."],
      ["WACC", "Biaya modal rata-rata tertimbang dari ekuitas dan utang."],
      ["Analisis kepekaan", "Mengubah satu asumsi untuk melihat dampaknya pada hasil."],
      ["DCF terbalik", "Mencari asumsi pertumbuhan yang tersirat dari harga pasar."],
    ],
    kopi: "Isi kalkulator di bawah dengan angka PT Seduh Raya: FCF Rp190 miliar, tumbuh 12% selama lima tahun, lalu 4% selamanya, didiskontokan 12%. Perhatikan berapa persen nilai yang datang dari nilai terminal.",
    konsep: ["kas", "bunga", "ekspansi"],
    soal: [
      { tanya: "FCF tahun depan Rp100 miliar, tumbuh 3% selamanya, tingkat diskonto 13%. Nilai perusahaan menurut rumus pertumbuhan konstan...", pilihan: ["Rp1 triliun", "Rp769 miliar", "Rp3,3 triliun"], benar: 0, alasan: "100 / (0,13 - 0,03) = 1.000 miliar." },
      { tanya: "Mengapa g harus jauh lebih kecil dari r?", pilihan: ["Karena aturan bursa", "Bila g mendekati r, nilai terminal membengkak tanpa batas; tidak ada bisnis yang tumbuh lebih cepat dari ekonomi selamanya", "Karena g selalu negatif"], benar: 1, alasan: "Penyebut (r - g) mendekati nol, sehingga hasilnya meledak. Itu tanda asumsi yang tidak realistis." },
      { tanya: "Nilai terminal menyumbang 75% hasil DCF-mu. Langkah yang bijak:", pilihan: ["Abaikan, karena wajar", "Uji kepekaan r dan g, dan tuntut margin keamanan lebih besar", "Naikkan g supaya hasilnya lebih besar"], benar: 1, alasan: "Makin jauh nilai bergantung pada masa depan yang jauh, makin besar ruang salah taksir." },
    ],
  },
  {
    id: "pertumbuhan", bagian: "inv3", judul: "Pertumbuhan yang bernilai, bank, dan siklikal", rujukan: "damodaran columbia",
    tujuan: "Membedakan pertumbuhan yang menciptakan nilai dari yang menghancurkannya, dan menilai perusahaan siklikal serta bank.",
    poin: [
      "Pertumbuhan tidak otomatis menambah nilai. Pertumbuhan laba kira-kira = tingkat reinvestasi x ROIC. Bila ROIC di atas biaya modal, tumbuh menciptakan nilai; bila di bawah, tumbuh justru menghancurkannya.",
      "Bruce Greenwald di Columbia memisahkan nilai menjadi lapisan: nilai aset, nilai kekuatan laba saat ini tanpa pertumbuhan, dan nilai pertumbuhan. Bayar untuk pertumbuhan hanya bila ada parit yang melindunginya.",
      "Nilai kekuatan laba = laba operasi normal setelah pajak / biaya modal. Bila harga pasar di bawah angka ini, pertumbuhan kamu dapatkan gratis.",
      "Perusahaan siklikal seperti tambang dan semen dinilai dengan laba rata-rata satu siklus penuh, bukan laba puncak. PER terendah sering muncul tepat di puncak laba.",
      "Bank dinilai dengan membandingkan ROE dengan biaya ekuitas, dan melihat PBV, karena utang (simpanan nasabah) adalah bahan baku bisnisnya.",
    ],
    istilah: [
      ["Tingkat reinvestasi", "Porsi laba yang ditanam kembali ke bisnis."],
      ["Nilai kekuatan laba", "Nilai bisnis bila labanya sekarang bertahan tanpa pertumbuhan."],
      ["Laba ternormalisasi", "Laba rata-rata sepanjang satu siklus bisnis."],
      ["Siklikal", "Bisnis yang labanya naik-turun tajam mengikuti siklus ekonomi atau harga komoditas."],
    ],
    kopi: "PT Seduh Raya menahan 50% laba untuk gerai baru yang menghasilkan ROIC 20%. Pertumbuhan laba yang wajar kira-kira 50% x 20% = 10% setahun.",
    konsep: ["ekspansi", "laba", "teknologi"],
    soal: [
      { tanya: "Perusahaan menahan 40% laba, dan ROIC atas investasi barunya 15%. Pertumbuhan berkelanjutannya kira-kira...", pilihan: ["6%", "15%", "40%"], benar: 0, alasan: "40% x 15% = 6%." },
      { tanya: "ROIC sebuah perusahaan 6%, biaya modalnya 10%. Bila ia tumbuh lebih cepat, nilainya...", pilihan: ["Naik", "Turun", "Tetap"], benar: 1, alasan: "Setiap rupiah yang diinvestasikan menghasilkan kurang dari yang diminta pemberi modal." },
      { tanya: "Laba perusahaan semen sedang di puncak siklus dan PER-nya terlihat sangat rendah. Penilaian yang tepat memakai...", pilihan: ["Laba puncak tahun ini", "Laba rata-rata satu siklus penuh", "Laba terendah sepanjang sejarah saja"], benar: 1, alasan: "PER rendah di puncak siklus adalah jebakan klasik: laba akan turun saat siklus berbalik." },
    ],
  },
  {
    id: "margin-keamanan", bagian: "inv3", judul: "Margin keamanan dan ukuran posisi", rujukan: "columbia berkshire",
    tujuan: "Menetapkan harga beli yang aman dan menyusun portofolio yang tahan terhadap kesalahan sendiri.",
    poin: [
      "Margin keamanan adalah selisih antara nilai intrinsik dan harga beli. Graham menyebutnya inti investasi yang sehat: pelindung dari salah taksir, nasib buruk, dan hal tak terduga.",
      "Nilai intrinsik hanya bisa ditaksir dalam rentang. Belilah saat harga jauh di bawah taksiran yang konservatif, misalnya diskon 30% atau lebih.",
      "Buffett dan Munger menjalankan portofolio terkonsentrasi pada sedikit ide terbaik yang benar-benar dipahami. Bagi yang tidak menganalisis bisnis, diversifikasi luas lewat reksa dana indeks lebih aman.",
      "Ukuran posisi mengikuti keyakinan dan besarnya kemungkinan rugi permanen, bukan potensi untung semata. Jangan memakai utang yang bisa memaksamu menjual di harga terburuk.",
      "Aturan pertama: jangan kehilangan uang. Aturan kedua: jangan lupakan aturan pertama. Kerugian 50% butuh kenaikan 100% untuk kembali.",
    ],
    istilah: [
      ["Margin keamanan", "Selisih antara taksiran nilai dan harga beli."],
      ["Portofolio terkonsentrasi", "Sedikit saham dengan porsi besar masing-masing."],
      ["Ukuran posisi", "Porsi portofolio yang ditaruh di satu saham."],
      ["Kerugian permanen", "Kerugian yang tidak akan pulih karena nilai bisnisnya memang hilang."],
    ],
    kopi: "Taksiran nilai PT Seduh Raya Rp2.000 sampai Rp2.600 per saham. Dengan margin keamanan 30% dari batas bawah, harga beli maksimal Rp1.400.",
    konsep: ["investasi", "cicilan", "percaya"],
    soal: [
      { tanya: "Nilai intrinsik konservatif Rp1.000 per saham, dan kamu menuntut margin keamanan 25%. Harga beli maksimal...", pilihan: ["Rp750", "Rp1.250", "Rp975"], benar: 0, alasan: "1.000 x (1 - 0,25) = 750." },
      { tanya: "Portofolio turun 50%. Untuk kembali ke modal awal dibutuhkan kenaikan...", pilihan: ["50%", "100%", "25%"], benar: 1, alasan: "Rp100 menjadi Rp50; dari Rp50 butuh naik Rp50 lagi, yaitu 100%." },
    ],
  },
  {
    id: "psikologi", bagian: "inv3", judul: "Psikologi investor dan kesalahan berpikir", rujukan: "yale lse berkshire",
    tujuan: "Mengenali bias yang paling sering merugikan investor, dan memakai alat untuk melawannya.",
    poin: [
      "Pasar digerakkan manusia. Robert Shiller dari Yale menunjukkan harga aset bisa menyimpang jauh dari nilai karena euforia dan kepanikan bersama.",
      "Bias yang sering merugikan: terlalu percaya diri, jangkar pada harga beli, bias konfirmasi (hanya mencari berita yang mendukung), ikut-ikutan, dan takut rugi sehingga menahan saham buruk terlalu lama.",
      "Nasihat Buffett: takutlah saat orang lain serakah, dan serakahlah saat orang lain takut. Sulit dijalankan karena melawan naluri sosial.",
      "Charlie Munger memakai daftar periksa dan berpikir terbalik: tanyakan apa yang bisa membuat investasi ini gagal, lalu hindari.",
      "Pra-mortem: bayangkan tiga tahun lagi investasimu gagal total, lalu tulis penyebabnya. Daftar itu menjadi hal yang kamu pantau.",
    ],
    istilah: [
      ["Bias konfirmasi", "Kecenderungan mencari dan mempercayai informasi yang mendukung pendapat sendiri."],
      ["Jangkar", "Terpaku pada satu angka, misalnya harga beli, saat mengambil keputusan."],
      ["Berpikir terbalik", "Mencari cara gagal agar bisa menghindarinya."],
      ["Pra-mortem", "Membayangkan kegagalan sebelum terjadi untuk menemukan risikonya."],
    ],
    kopi: "Rani membeli saham PT Seduh Raya di Rp1.800, lalu harganya turun ke Rp1.200. Ia bertekad tidak menjual sebelum balik modal. Itu jangkar: pasar tidak peduli harga belinya; yang penting nilai bisnis sekarang.",
    konsep: ["insentif", "marginal", "percaya"],
    soal: [
      { tanya: "Kamu hanya membaca analisis yang mendukung saham yang sudah kamu miliki. Ini...", pilihan: ["Bias konfirmasi", "Margin keamanan", "Diversifikasi"], benar: 0, alasan: "Obatnya: sengaja cari pendapat terkuat yang berlawanan dengan tesismu." },
      { tanya: "Pasar sedang panik dan semua orang menjual, tetapi nilai bisnis pilihanmu tidak berubah. Sikap ala Buffett:", pilihan: ["Ikut menjual agar aman", "Periksa ulang tesis; bila tetap kuat, pertimbangkan membeli lebih", "Tutup aplikasi dan lupakan saham selamanya"], benar: 1, alasan: "Kepanikan memberi harga murah. Kuncinya memeriksa nilai, bukan mengikuti kerumunan." },
    ],
  },
  {
    id: "proses-riset", bagian: "inv3", judul: "Proses riset: dari ide sampai keputusan", rujukan: "columbia berkshire damodaran",
    tujuan: "Menggabungkan semua pelajaran menjadi satu proses riset yang bisa diulang, dari mencari ide sampai menjual.",
    poin: [
      "Cari ide: produk yang kamu pakai, saringan angka (ROIC tinggi, utang rendah, PER wajar), dan perusahaan bagus yang harganya jatuh karena kabar sementara.",
      "Pahami bisnis: baca laporan tahunan 5 sampai 10 tahun, paparan publik, dan laporan pesaing. Tulis cara perusahaan menghasilkan uang dalam satu paragraf.",
      "Nilai kualitas (parit, manajemen, kekuatan neraca), lalu taksir nilai dengan dua cara, relatif dan DCF, dan bandingkan hasilnya.",
      "Tulis tesis: mengapa pasar salah, apa yang harus terjadi, dan kapan kamu tahu kamu salah. Beli hanya dengan margin keamanan.",
      "Jual dengan disiplin: bila tesis rusak, ada peluang jauh lebih baik, atau harga jauh di atas nilai. Untuk bisnis yang tetap hebat, Buffett menulis bahwa periode kepemilikan favoritnya adalah selamanya.",
      "Pelajari studi kasus di surat Berkshire: See's Candies (1972), Coca-Cola (1988), dan kesalahan yang ia akui, seperti membeli Berkshire Hathaway sendiri, pabrik tekstil yang dibeli karena murah.",
    ],
    istilah: [
      ["Saringan saham", "Penyaring berdasarkan angka untuk menemukan calon yang layak diteliti."],
      ["Tesis investasi", "Alasan tertulis, asumsi kunci, dan tanda bahwa alasan itu salah."],
      ["Disiplin menjual", "Aturan jual yang ditulis sebelum emosi ikut campur."],
    ],
    kopi: "Tesis PT Seduh Raya dalam satu kalimat: gerai baru menghasilkan ROIC 20%, merek dan aplikasi poin menjaga pelanggan, dan harga sekarang 30% di bawah taksiran nilai. Tesis rusak bila penjualan per gerai turun dua tahun berturut-turut.",
    konsep: ["bursa", "investasi", "saing", "laba"],
    soal: [
      { tanya: "Alasan yang tepat untuk menjual saham adalah...", pilihan: ["Harga turun 10% minggu ini", "Tesis rusak, ada peluang jauh lebih baik, atau harga jauh di atas nilai", "Sudah untung sedikit"], benar: 1, alasan: "Keputusan jual mengikuti nilai dan tesis, bukan naik-turun harga jangka pendek." },
      { tanya: "Buffett menyebut pembelian Berkshire Hathaway (pabrik tekstil) sebagai kesalahan karena...", pilihan: ["Ia membeli bisnis yang memburuk hanya karena harganya murah", "Perusahaannya terlalu mahal", "Ia tidak membeli cukup banyak"], benar: 0, alasan: "Murah saja tidak cukup. Bisnis yang memburuk terus menggerus nilai; lebih baik bisnis hebat di harga wajar." },
    ],
  },
);
