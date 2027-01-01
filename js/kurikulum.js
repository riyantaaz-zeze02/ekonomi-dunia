/* Jagat Ekonomi: materi halaman Belajar.
   Urutan dan cakupan mengikuti mata kuliah pengantar ekonomi di kampus top dunia
   (MIT, Harvard, Stanford, LSE, Yale).
   - "rujukan": kode di SUMBER_BELAJAR, dipisah spasi.
   - "konsep": id di KONSEP (js/data.js), untuk tautan ke Jelajah.
   - "soal.benar": indeks pilihan yang benar, mulai dari 0.
   Angka di "kopi" adalah contoh fiktif. */
"use strict";

const SUMBER_BELAJAR = [
  { kode: "mit1", singkat: "MIT 14.01", nama: "MIT 14.01 Principles of Microeconomics", catatan: "Permintaan dan penawaran, teori konsumen, produksi dan biaya, struktur pasar, kesejahteraan, eksternalitas, ekonomi perilaku.", url: "https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/" },
  { kode: "mit2", singkat: "MIT 14.02", nama: "MIT 14.02 Principles of Macroeconomics", catatan: "Pengukuran ekonomi, pasar barang dan pasar uang, IS-LM, kebijakan moneter dan fiskal, ekonomi terbuka.", url: "https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2023/pages/syllabus" },
  { kode: "harvard", singkat: "Harvard Ec10", nama: "Harvard Economics 10a/10b Principles of Economics", catatan: "Cara kerja pasar, efisiensi dan kegagalan pasar, perilaku konsumen dan perusahaan, pajak, perdagangan, distribusi pendapatan, lalu makroekonomi.", url: "https://mankiw.scholars.harvard.edu/class/economics-10a-principles-economics" },
  { kode: "stanford", singkat: "Stanford ECON 1", nama: "Stanford ECON 1 Principles of Economics", catatan: "Inti ilmu ekonomi, model keseimbangan kompetitif, perusahaan dan industri, sampai makroekonomi dasar.", url: "https://bulletin.stanford.edu/courses/econ-1" },
  { kode: "lse", singkat: "LSE EC1A1", nama: "LSE EC1A1 Microeconomics I", catatan: "Keputusan konsumen, ekonomi perilaku, dan keputusan perusahaan dalam berbagai struktur pasar.", url: "https://www.lse.ac.uk/resources/calendar2025-2026/courseGuides/EC/2025_EC1A1.htm" },
  { kode: "mit501", singkat: "MIT 15.501", nama: "MIT Sloan 15.501 Introduction to Financial and Managerial Accounting", catatan: "Membaca laporan keuangan dari sudut pengguna: neraca, laba rugi, arus kas, dan konsep biaya.", url: "https://ocw.mit.edu/courses/15-501-introduction-to-financial-and-managerial-accounting-spring-2004/" },
  { kode: "yale", singkat: "Yale ECON 252", nama: "Yale ECON 252 Financial Markets (Robert Shiller)", catatan: "Risiko dan diversifikasi, bank dan asuransi, pasar saham dan obligasi, keuangan perilaku, bank sentral.", url: "https://oyc.yale.edu/economics/econ-252-11" },
];

const JALUR_BELAJAR = [
  { id: "ekonomi", nama: "Jalur 1: Ekonomi", ket: "Cara kerja ekonomi dari pilihan satu orang sampai ekonomi dunia. Fondasi untuk dua jalur berikutnya.", contoh: "Di kafe Rani" },
  { id: "investor", nama: "Jalur 2: Investor nilai", ket: "Cara berpikir Benjamin Graham dan Warren Buffett, bertahap dari dasar sampai lanjut: membaca bisnis, menaksir nilai, dan mengelola portofolio. Untuk belajar, bukan saran investasi.", contoh: "Studi kasus PT Seduh Raya", peringatan: "Untuk belajar, bukan saran investasi." },
  { id: "bisnis", nama: "Jalur 3: Membangun bisnis", ket: "Membangun dan membesarkan usaha sendiri: dari ide pertama, laporan keuangan, dan pajak, sampai menentukan harga saham untuk investor, ekspansi, dan IPO. Aturannya memakai aturan Indonesia.", contoh: "Di Kedai Rani", peringatan: "Untuk belajar, bukan nasihat hukum, pajak, atau investasi. Aturan bisa berubah, jadi cek sumber resminya sebelum mengambil keputusan." },
];

const BAGIAN_BELAJAR = [
  { id: "dasar", jalur: "ekonomi", level: "Dasar", nama: "Dasar berpikir ekonomi" },
  { id: "mikro", jalur: "ekonomi", level: "Dasar", nama: "Mikroekonomi" },
  { id: "makro", jalur: "ekonomi", level: "Menengah", nama: "Makroekonomi" },
  { id: "global", jalur: "ekonomi", level: "Menengah", nama: "Ekonomi internasional" },
  { id: "keuangan", jalur: "ekonomi", level: "Menengah", nama: "Akuntansi dan keuangan" },
];

const MODUL = [
  {
    id: "kelangkaan", bagian: "dasar", judul: "Kelangkaan dan biaya peluang", rujukan: "harvard stanford",
    tujuan: "Menjelaskan mengapa setiap pilihan ada harganya, lalu menimbang pilihan dengan biaya peluang dan skala prioritas.",
    poin: [
      "Kebutuhan manusia terus bertambah, sedangkan waktu, uang, tenaga, dan bahan terbatas. Inilah kelangkaan, masalah inti ilmu ekonomi.",
      "Karena langka, kita harus memilih. Biaya sebenarnya dari sebuah pilihan adalah hal terbaik yang kita lepaskan: biaya peluang.",
      "Orang rasional menimbang di margin: apakah manfaat satu tambahan lebih besar dari biaya tambahannya? Keputusan jarang berupa semua atau tidak sama sekali.",
      "Orang menanggapi insentif. Saat harga atau imbalan berubah, perilaku ikut berubah.",
      "Skala prioritas membantu memilih: kebutuhan pokok dulu, lalu yang penting, baru keinginan.",
    ],
    istilah: [
      ["Kelangkaan", "Keadaan ketika sumber daya tidak cukup untuk memenuhi semua keinginan."],
      ["Biaya peluang", "Nilai pilihan terbaik yang dilepaskan saat memilih sesuatu."],
      ["Berpikir marginal", "Menimbang manfaat dan biaya dari satu tambahan kecil."],
      ["Kurva kemungkinan produksi", "Batas kombinasi barang yang bisa dibuat dengan sumber daya dan teknologi yang ada."],
    ],
    kopi: "Rani punya Rp25.000. Kalau dipakai untuk es kopi susu, biaya peluangnya adalah makan siang yang batal ia beli, bukan sekadar angka di struk.",
    konsep: ["peluang", "marginal", "insentif"],
    soal: [
      { tanya: "Rani memilih shift tambahan empat jam (upah Rp60.000) daripada ikut kelas desain gratis di jam yang sama. Biaya peluang shift itu adalah...", pilihan: ["Rp60.000 yang ia terima", "Kelas desain yang ia lewatkan", "Tidak ada, karena kelasnya gratis"], benar: 1, alasan: "Biaya peluang adalah pilihan terbaik yang dilepas. Kelas gratis tetap punya nilai: ilmu yang ia lewatkan." },
      { tanya: "Kafe menimbang menambah satu barista di jam sepi. Pertanyaan marginal yang tepat adalah...", pilihan: ["Apakah total penjualan sehari sudah besar?", "Apakah tambahan penjualan dari barista itu lebih besar dari tambahan gajinya?", "Apakah kafe lain juga punya banyak barista?"], benar: 1, alasan: "Berpikir marginal membandingkan tambahan manfaat dengan tambahan biaya, bukan total." },
    ],
  },
  {
    id: "sistem", bagian: "dasar", judul: "Sistem ekonomi dan arus melingkar", rujukan: "harvard stanford",
    tujuan: "Membedakan sistem ekonomi dan melihat bagaimana rumah tangga, perusahaan, pemerintah, dan luar negeri saling terhubung.",
    poin: [
      "Setiap masyarakat harus menjawab tiga pertanyaan: apa yang diproduksi, bagaimana memproduksinya, dan untuk siapa.",
      "Sistem tradisional menjawabnya lewat adat, sistem komando lewat perintah pemerintah, sistem pasar lewat harga dan pilihan bebas. Kebanyakan negara, termasuk Indonesia, memakai campuran.",
      "Arus melingkar: rumah tangga menjual tenaga kerja ke perusahaan dan menerima gaji, lalu gaji itu dibelanjakan untuk barang buatan perusahaan. Pengeluaran satu pihak adalah pendapatan pihak lain.",
      "Pemerintah memungut pajak dan membelanjakannya. Luar negeri masuk lewat ekspor dan impor. Bank menyalurkan tabungan menjadi pinjaman.",
    ],
    istilah: [
      ["Pelaku ekonomi", "Rumah tangga, perusahaan, pemerintah, dan masyarakat luar negeri."],
      ["Ekonomi campuran", "Pasar menjadi penggerak utama, pemerintah mengatur dan mengisi celah."],
      ["Pasar faktor produksi", "Tempat tenaga kerja, tanah, dan modal diperjualbelikan."],
      ["Pasar barang", "Tempat barang dan jasa jadi diperjualbelikan."],
    ],
    kopi: "Rp25.000 dari Rani masuk kas kafe, sebagian kembali menjadi gaji barista, lalu dibelanjakan di warung sebelah. Uangnya berputar, tidak hilang.",
    konsep: ["belanja", "gaji", "pendapatan"],
    soal: [
      { tanya: "Dalam arus melingkar, gaji yang diterima Rani dari kafe adalah...", pilihan: ["Pengeluaran rumah tangga di pasar barang", "Pendapatan rumah tangga dari pasar faktor produksi", "Pajak yang dipungut pemerintah"], benar: 1, alasan: "Rani menjual tenaga kerjanya (faktor produksi) dan menerima gaji sebagai pendapatan." },
      { tanya: "Harga kopi ditentukan pasar, tetapi pemerintah menetapkan upah minimum dan memiliki BUMN. Ini ciri sistem ekonomi...", pilihan: ["Tradisional", "Komando", "Campuran"], benar: 2, alasan: "Pasar bekerja, tetapi pemerintah ikut mengatur dan memiliki usaha: ekonomi campuran." },
    ],
  },
  {
    id: "spesialisasi", bagian: "dasar", judul: "Spesialisasi dan untung dari berdagang", rujukan: "mit1 harvard",
    tujuan: "Memakai keunggulan komparatif untuk menjelaskan mengapa perdagangan bisa menguntungkan kedua pihak.",
    poin: [
      "Orang dan negara menjadi lebih makmur bila berspesialisasi pada hal yang biaya peluangnya paling rendah, lalu berdagang.",
      "Keunggulan absolut berarti mampu membuat lebih banyak dengan sumber daya yang sama. Keunggulan komparatif berarti mampu membuat dengan biaya peluang lebih rendah. Perdagangan ditentukan oleh yang kedua.",
      "Pihak yang lebih jago dalam segala hal pun tetap untung berdagang, karena waktunya lebih berharga di bidang terkuatnya.",
      "Perdagangan membesarkan kue, tetapi tidak semua orang langsung untung: pekerja di industri yang kalah bersaing bisa dirugikan dan perlu dibantu menyesuaikan diri.",
    ],
    istilah: [
      ["Keunggulan absolut", "Mampu menghasilkan lebih banyak dengan sumber daya yang sama."],
      ["Keunggulan komparatif", "Mampu menghasilkan dengan biaya peluang yang lebih rendah."],
      ["Spesialisasi", "Memusatkan tenaga pada sedikit jenis pekerjaan atau barang."],
    ],
    kopi: "Indonesia relatif murah menanam kopi dan relatif mahal membuat mesin espreso presisi. Menjual biji kopi dan membeli mesin membuat kedua negara mendapat lebih banyak.",
    konsep: ["dagang", "nilai", "komoditas"],
    soal: [
      { tanya: "Dalam satu jam, Rani bisa membuat 30 gelas kopi atau 10 roti. Budi bisa membuat 20 gelas kopi atau 10 roti. Siapa yang punya keunggulan komparatif membuat roti?", pilihan: ["Rani, karena ia lebih cepat", "Budi, karena satu roti hanya mengorbankan 2 gelas baginya, sedangkan bagi Rani 3 gelas", "Keduanya sama, karena sama-sama 10 roti"], benar: 1, alasan: "Bandingkan biaya peluangnya. Budi melepas lebih sedikit kopi untuk setiap roti, jadi ia sebaiknya membuat roti dan Rani membuat kopi." },
      { tanya: "Mengapa perdagangan bisa menguntungkan kedua pihak?", pilihan: ["Karena satu pihak selalu lebih pintar menawar", "Karena masing-masing fokus pada yang biaya peluangnya lebih rendah, sehingga total produksi bertambah", "Karena barang impor selalu lebih murah"], benar: 1, alasan: "Spesialisasi menurut keunggulan komparatif menambah total hasil, lalu hasil itu dibagi lewat perdagangan." },
    ],
  },
  {
    id: "permintaan", bagian: "mikro", judul: "Permintaan, penawaran, dan harga", rujukan: "mit1 stanford",
    tujuan: "Menebak arah harga dan jumlah barang saat terjadi sebuah kejadian, dengan menggeser kurva permintaan atau penawaran.",
    poin: [
      "Hukum permintaan: bila harga naik, jumlah yang diminta turun, dengan hal lain tetap. Hukum penawaran: bila harga naik, jumlah yang ditawarkan naik.",
      "Harga keseimbangan terbentuk saat jumlah yang diminta sama dengan jumlah yang ditawarkan. Di atas harga itu ada kelebihan barang; di bawahnya ada antrean.",
      "Bedakan pergerakan sepanjang kurva (karena harga barang itu sendiri berubah) dengan pergeseran kurva (karena pendapatan, selera, harga barang lain, harga bahan, teknologi, atau jumlah penjual berubah).",
      "Cara menebak dampak sebuah kejadian: tentukan kurva mana yang bergeser, ke arah mana, lalu baca harga dan jumlah yang baru.",
    ],
    istilah: [
      ["Keseimbangan pasar", "Titik ketika jumlah yang diminta sama dengan jumlah yang ditawarkan."],
      ["Barang substitusi", "Barang pengganti, misalnya teh untuk kopi."],
      ["Barang komplementer", "Barang pelengkap, misalnya gula untuk kopi."],
      ["Kelebihan permintaan", "Jumlah yang diminta melebihi yang ditawarkan; tanda harga terlalu rendah."],
    ],
    kopi: "Gagal panen di Brasil menggeser penawaran biji kopi ke kiri: harga biji naik dan jumlah yang diperdagangkan turun. Kafe Rani merasakannya sebagai biaya bahan yang naik.",
    konsep: ["pasar", "harga", "komoditas"],
    soal: [
      { tanya: "Harga teh susu turun drastis. Teh susu adalah pengganti es kopi susu. Yang terjadi di pasar es kopi susu:", pilihan: ["Kurva permintaan kopi bergeser ke kiri", "Kurva permintaan kopi bergeser ke kanan", "Tidak ada; hanya pasar teh yang berubah"], benar: 0, alasan: "Pengganti yang makin murah menarik sebagian pembeli kopi. Pada setiap harga, kopi yang diminta berkurang." },
      { tanya: "Mesin espreso baru membuat kopi lebih murah diproduksi. Di pasar kopi susu:", pilihan: ["Penawaran bergeser ke kanan; harga cenderung turun dan jumlah naik", "Permintaan bergeser ke kanan; harga naik", "Penawaran bergeser ke kiri; harga naik"], benar: 0, alasan: "Teknologi menurunkan biaya, jadi penjual mau menawarkan lebih banyak pada setiap harga." },
    ],
  },
  {
    id: "elastisitas", bagian: "mikro", judul: "Elastisitas dan campur tangan harga", rujukan: "mit1 harvard",
    tujuan: "Mengukur kepekaan pembeli terhadap harga dan menimbang dampak harga maksimum, harga minimum, dan pajak.",
    poin: [
      "Elastisitas mengukur seberapa peka jumlah yang diminta atau ditawarkan terhadap perubahan harga. Elastis berarti berubah banyak; inelastis berarti berubah sedikit.",
      "Permintaan cenderung elastis bila banyak pengganti, barangnya bukan kebutuhan pokok, dan waktunya panjang. Beras dan bensin cenderung inelastis dalam jangka pendek.",
      "Bila permintaan inelastis, menaikkan harga menambah pendapatan penjual. Bila elastis, justru mengurangi.",
      "Harga maksimum di bawah harga keseimbangan menimbulkan kekurangan barang. Harga minimum di atas keseimbangan, misalnya upah minimum yang terlalu tinggi, bisa menimbulkan kelebihan.",
      "Beban pajak dibagi antara pembeli dan penjual. Pihak yang kurang peka terhadap harga menanggung bagian lebih besar.",
    ],
    istilah: [
      ["Elastisitas harga", "Persentase perubahan jumlah dibagi persentase perubahan harga."],
      ["Harga maksimum", "Batas atas harga yang ditetapkan pemerintah, misalnya HET."],
      ["Harga minimum", "Batas bawah harga, misalnya harga pembelian gabah atau upah minimum."],
      ["Beban pajak", "Siapa yang sebenarnya menanggung pajak, bukan siapa yang menyetorkannya."],
    ],
    kopi: "Di jalan dengan lima kafe, permintaan kopi di kafe Rani sangat elastis: naik Rp3.000 saja, pembeli pindah ke sebelah.",
    konsep: ["saing", "aturan", "harga"],
    soal: [
      { tanya: "Kafe menaikkan harga 10% dan jumlah gelas terjual turun 25%. Permintaannya...", pilihan: ["Elastis, dan pendapatan kafe turun", "Inelastis, dan pendapatan kafe naik", "Elastis, dan pendapatan kafe naik"], benar: 0, alasan: "Jumlah turun lebih besar dari kenaikan harga. Pendapatan menjadi 1,1 x 0,75 = 0,825 kali semula, atau turun 17,5%." },
      { tanya: "Pemerintah menetapkan harga maksimum minyak goreng jauh di bawah harga keseimbangan. Dampak yang paling mungkin:", pilihan: ["Barang melimpah di toko", "Antrean dan kelangkaan barang", "Tidak ada dampak"], benar: 1, alasan: "Pada harga yang terlalu rendah, pembeli ingin lebih banyak sedangkan penjual menawarkan lebih sedikit." },
    ],
  },
  {
    id: "konsumen", bagian: "mikro", judul: "Pilihan konsumen dan ekonomi perilaku", rujukan: "mit1 lse",
    tujuan: "Menjelaskan cara konsumen memilih dengan anggaran terbatas, dan mengenali bias yang membuat pilihan melenceng.",
    poin: [
      "Konsumen memilih kombinasi barang yang memberi kepuasan (utilitas) terbesar dengan anggaran yang ada.",
      "Kepuasan tambahan cenderung menurun: gelas kopi pertama sangat berharga, gelas ketiga di hari yang sama tidak lagi.",
      "Pilihan terbaik tercapai saat kepuasan tambahan per rupiah sama untuk semua barang yang dibeli. Kalau belum sama, pindahkan uang ke barang yang memberi lebih.",
      "Ekonomi perilaku menunjukkan manusia tidak selalu rasional: kita menunda menabung, terpancing harga coret, dan lebih takut rugi daripada senang untung dengan jumlah yang sama.",
    ],
    istilah: [
      ["Utilitas", "Kepuasan yang didapat dari mengonsumsi barang atau jasa."],
      ["Utilitas marginal menurun", "Tambahan kepuasan dari setiap unit berikutnya makin kecil."],
      ["Garis anggaran", "Semua kombinasi barang yang bisa dibeli dengan uang yang ada."],
      ["Bias saat ini", "Kecenderungan lebih menghargai kesenangan sekarang daripada nanti."],
    ],
    kopi: "Promo beli dua gratis satu bisa membuat Rani membeli gelas ketiga yang tidak ia butuhkan. Harga per gelas turun, tetapi uang yang keluar naik.",
    konsep: ["marginal", "belanja", "insentif"],
    soal: [
      { tanya: "Mengapa orang mau membayar mahal untuk sebotol air di gurun, tetapi murah di kota?", pilihan: ["Karena air di gurun lebih bersih", "Karena utilitas marginal satu botol tambahan jauh lebih tinggi saat air langka", "Karena penjual di gurun lebih serakah"], benar: 1, alasan: "Harga yang mau dibayar mengikuti manfaat tambahan, bukan manfaat total. Di gurun, satu botol lagi sangat berharga." },
      { tanya: "Rani selalu berniat menabung mulai bulan depan, tetapi tidak pernah mulai. Ekonomi perilaku menyebutnya...", pilihan: ["Bias saat ini", "Biaya tetap", "Keunggulan komparatif"], benar: 0, alasan: "Kesenangan hari ini terasa lebih berat. Trik yang terbukti membantu: tabungan otomatis yang terpotong di hari gajian." },
    ],
  },
  {
    id: "produksi", bagian: "mikro", judul: "Produksi dan biaya", rujukan: "mit1 stanford",
    tujuan: "Membedakan jenis biaya dan memakai biaya marginal untuk mengambil keputusan produksi.",
    poin: [
      "Perusahaan mengubah input (tenaga kerja, mesin, bahan) menjadi output. Menambah satu input sambil input lain tetap lama-lama memberi tambahan hasil yang makin kecil.",
      "Biaya tetap dibayar berapa pun produksinya, misalnya sewa dan cicilan mesin. Biaya variabel mengikuti jumlah produksi, misalnya biji kopi, susu, dan gelas.",
      "Biaya marginal adalah tambahan biaya untuk membuat satu unit lagi. Biaya rata-rata adalah total biaya dibagi jumlah unit.",
      "Biaya yang sudah dikeluarkan dan tidak bisa kembali (biaya hangus) tidak relevan untuk keputusan berikutnya.",
      "Skala ekonomi: makin besar produksi, biaya per unit bisa turun karena biaya tetap terbagi ke lebih banyak unit.",
    ],
    istilah: [
      ["Biaya tetap", "Biaya yang tidak berubah oleh jumlah produksi dalam jangka pendek."],
      ["Biaya variabel", "Biaya yang naik-turun mengikuti jumlah produksi."],
      ["Biaya marginal", "Tambahan biaya dari satu unit produksi tambahan."],
      ["Hasil yang makin berkurang", "Tambahan output makin kecil saat satu input terus ditambah."],
    ],
    kopi: "Sewa kafe Rp15 juta sebulan tetap dibayar walau sepi. Pada 3.000 gelas sebulan, sewa membebani Rp5.000 per gelas; pada 6.000 gelas, hanya Rp2.500.",
    konsep: ["biaya", "teknologi", "laba"],
    soal: [
      { tanya: "Mana yang termasuk biaya variabel kafe?", pilihan: ["Sewa tempat", "Susu dan biji kopi", "Cicilan mesin espreso"], benar: 1, alasan: "Susu dan biji kopi hanya terpakai bila ada gelas yang dibuat." },
      { tanya: "Sewa bulan ini sudah dibayar. Saat memutuskan buka satu jam lebih lama, sewa itu...", pilihan: ["Harus dihitung penuh", "Tidak relevan, karena tidak berubah oleh keputusan itu", "Harus dibagi dua"], benar: 1, alasan: "Bandingkan tambahan penjualan dengan tambahan biaya (listrik, gaji, bahan). Sewa sudah hangus." },
    ],
  },
  {
    id: "struktur", bagian: "mikro", judul: "Struktur pasar dan persaingan", rujukan: "mit1 lse harvard",
    tujuan: "Membandingkan persaingan sempurna, persaingan monopolistik, oligopoli, dan monopoli, serta dampaknya bagi konsumen.",
    poin: [
      "Persaingan sempurna: banyak penjual, barang sama, mudah masuk. Tidak ada yang bisa mengatur harga, dan laba ekonomi tertekan ke nol dalam jangka panjang.",
      "Persaingan monopolistik: banyak penjual dengan produk yang dibedakan, seperti kafe dengan rasa dan suasana khas.",
      "Oligopoli: sedikit penjual besar yang saling memperhatikan. Mereka tergoda bersekongkol mengatur harga; di Indonesia praktik ini diawasi KPPU.",
      "Monopoli: satu penjual tanpa pengganti dekat. Ia bisa memasang harga di atas biaya marginal, sehingga jumlah yang dijual lebih sedikit dari yang efisien.",
      "Teori permainan membantu memahami pilihan strategis: keputusan terbaik bagi satu perusahaan bergantung pada pilihan pesaingnya.",
    ],
    istilah: [
      ["Kekuatan pasar", "Kemampuan menaikkan harga tanpa kehilangan semua pembeli."],
      ["Hambatan masuk", "Hal yang menyulitkan pesaing baru masuk: izin, paten, modal besar."],
      ["Kartel", "Kesepakatan antarpesaing untuk mengatur harga atau produksi."],
      ["Teori permainan", "Cara menganalisis keputusan yang hasilnya bergantung pada keputusan pihak lain."],
    ],
    kopi: "Kafe-kafe di satu jalan adalah persaingan monopolistik: masing-masing punya ciri khas, tetapi tidak bisa menaikkan harga terlalu jauh.",
    konsep: ["saing", "laba", "harga"],
    soal: [
      { tanya: "Tiga produsen semen besar diam-diam sepakat menaikkan harga bersama. Ini disebut...", pilihan: ["Kartel dalam pasar oligopoli", "Persaingan sempurna", "Skala ekonomi"], benar: 0, alasan: "Sedikit penjual yang bersekongkol mengatur harga adalah kartel, dan dilarang undang-undang persaingan usaha." },
      { tanya: "Mengapa monopoli cenderung merugikan konsumen dibanding persaingan?", pilihan: ["Karena barangnya pasti berkualitas buruk", "Karena harga lebih tinggi dan jumlah yang dijual lebih sedikit dari tingkat efisien", "Karena monopoli tidak membayar pajak"], benar: 1, alasan: "Tanpa pesaing, penjual untung dengan menjual lebih sedikit pada harga lebih tinggi." },
    ],
  },
  {
    id: "kegagalan", bagian: "mikro", judul: "Kegagalan pasar dan peran pemerintah", rujukan: "mit1 harvard",
    tujuan: "Mengenali kapan pasar tidak menghasilkan hasil terbaik, dan alat apa yang bisa dipakai pemerintah.",
    poin: [
      "Pasar efisien bila harga mencerminkan semua manfaat dan biaya. Bila tidak, terjadi kegagalan pasar.",
      "Eksternalitas negatif adalah biaya yang ditanggung pihak lain, seperti asap pabrik. Eksternalitas positif adalah manfaat bagi pihak lain, seperti vaksinasi dan pendidikan.",
      "Barang publik, seperti lampu jalan dan pertahanan, sulit dijual di pasar karena orang bisa ikut menikmati tanpa membayar.",
      "Informasi asimetris terjadi bila satu pihak tahu lebih banyak, misalnya penjual mobil bekas. Ini salah satu alasan ada aturan perlindungan konsumen dan asuransi wajib.",
      "Pemerintah bisa memperbaiki lewat pajak, subsidi, aturan, atau penyediaan langsung. Tetapi pemerintah juga bisa gagal, jadi setiap kebijakan perlu ditimbang manfaat dan biayanya.",
    ],
    istilah: [
      ["Eksternalitas", "Dampak transaksi pada pihak ketiga yang tidak ikut bertransaksi."],
      ["Barang publik", "Barang yang bisa dinikmati banyak orang sekaligus dan sulit membatasi siapa yang memakainya."],
      ["Penumpang gelap", "Orang yang menikmati manfaat tanpa ikut membayar."],
      ["Informasi asimetris", "Satu pihak dalam transaksi tahu lebih banyak dari pihak lain."],
    ],
    kopi: "Gelas plastik sekali pakai menimbulkan sampah yang ditanggung kota, bukan pembeli. Potongan harga bagi pembawa tumbler adalah cara kecil memasukkan biaya itu ke harga.",
    konsep: ["aturan", "anggaran", "insentif"],
    soal: [
      { tanya: "Pabrik membuang limbah ke sungai dan nelayan di hilir dirugikan. Ini contoh...", pilihan: ["Eksternalitas negatif", "Barang publik", "Keunggulan komparatif"], benar: 0, alasan: "Biaya limbah ditanggung nelayan, bukan pabrik atau pembeli produknya." },
      { tanya: "Mengapa lampu jalan jarang disediakan swasta?", pilihan: ["Karena listrik mahal", "Karena orang bisa menikmatinya tanpa membayar, jadi sulit menagih", "Karena dilarang undang-undang"], benar: 1, alasan: "Inilah masalah penumpang gelap pada barang publik, sehingga biasanya dibiayai pajak." },
    ],
  },
  {
    id: "tenagakerja", bagian: "mikro", judul: "Pasar tenaga kerja dan ketimpangan", rujukan: "mit1 harvard",
    tujuan: "Menjelaskan bagaimana upah terbentuk, jenis-jenis pengangguran, dan cara mengukur ketimpangan.",
    poin: [
      "Upah ditentukan permintaan dan penawaran tenaga kerja. Perusahaan mau membayar sampai sebesar tambahan hasil yang diberikan seorang pekerja.",
      "Keterampilan (modal manusia) menaikkan produktivitas, dan karena itu upah. Pendidikan dan pelatihan adalah investasi.",
      "Pengangguran punya beberapa jenis: friksional (sedang pindah kerja), struktural (keterampilan tidak cocok dengan lowongan), dan siklis (ekonomi sedang lesu).",
      "Ketimpangan pendapatan sering diukur dengan rasio Gini: 0 berarti merata sempurna, 1 berarti timpang sempurna. Pajak progresif, bantuan sosial, dan akses pendidikan adalah alat untuk menguranginya.",
    ],
    istilah: [
      ["Modal manusia", "Pengetahuan dan keterampilan yang membuat pekerja lebih produktif."],
      ["Angkatan kerja", "Penduduk usia kerja yang bekerja atau sedang mencari kerja."],
      ["Upah minimum", "Batas bawah upah yang ditetapkan pemerintah."],
      ["Rasio Gini", "Ukuran ketimpangan pendapatan dari 0 sampai 1."],
    ],
    kopi: "Barista yang menguasai latte art dan pengelolaan stok lebih produktif, sehingga lebih mudah naik gaji atau pindah ke kafe yang membayar lebih.",
    konsep: ["gaji", "skill", "nganggur"],
    soal: [
      { tanya: "Pabrik tekstil beralih ke mesin otomatis; penjahit lama tidak bisa mengoperasikannya dan menganggur. Jenis pengangguran ini...", pilihan: ["Friksional", "Struktural", "Siklis"], benar: 1, alasan: "Keterampilan pekerja tidak lagi cocok dengan kebutuhan. Solusinya pelatihan ulang, bukan sekadar menunggu ekonomi pulih." },
      { tanya: "Rasio Gini suatu negara naik dari 0,38 ke 0,42. Artinya...", pilihan: ["Pendapatan makin merata", "Pendapatan makin timpang", "Ekonomi pasti tumbuh lebih cepat"], benar: 1, alasan: "Makin mendekati 1, makin besar bagian pendapatan yang dikuasai sedikit orang." },
    ],
  },
  {
    id: "pdb", bagian: "makro", judul: "Mengukur ekonomi: PDB dan pertumbuhan", rujukan: "mit2 harvard",
    tujuan: "Menghitung dan menafsirkan PDB, membedakan PDB nominal dan riil, serta melihat batas PDB sebagai ukuran kesejahteraan.",
    poin: [
      "PDB adalah nilai pasar semua barang dan jasa akhir yang diproduksi di dalam negeri dalam satu periode. Barang antara tidak dihitung agar tidak ganda.",
      "PDB bisa dihitung dari tiga sisi dengan hasil yang sama: pengeluaran (konsumsi + investasi + belanja pemerintah + ekspor - impor), pendapatan (upah, sewa, bunga, laba), dan produksi (nilai tambah tiap sektor).",
      "PDB nominal memakai harga berjalan; PDB riil memakai harga tahun dasar, sehingga kenaikan harga tidak dikira kenaikan produksi.",
      "Pertumbuhan jangka panjang bersumber dari bertambahnya modal, tenaga kerja terampil, dan terutama teknologi.",
      "PDB per kapita bukan ukuran kesejahteraan yang sempurna: kemiskinan, kesenjangan, kerja rumah tangga tanpa upah, dan kerusakan lingkungan tidak terlihat langsung.",
    ],
    istilah: [
      ["PDB riil", "PDB yang sudah dibersihkan dari pengaruh kenaikan harga."],
      ["PDB per kapita", "PDB dibagi jumlah penduduk."],
      ["Nilai tambah", "Nilai output dikurangi nilai bahan yang dibeli dari pihak lain."],
      ["Pertumbuhan ekonomi", "Persentase kenaikan PDB riil dari periode sebelumnya."],
    ],
    kopi: "Segelas kopi Rp25.000 masuk PDB satu kali. Biji kopi, susu, dan gula di dalamnya tidak dihitung lagi, karena sudah termasuk dalam harga gelas itu.",
    konsep: ["pdb", "tambah", "teknologi"],
    soal: [
      { tanya: "PDB nominal naik 8% dan inflasi 3%. Kira-kira berapa pertumbuhan PDB riil?", pilihan: ["11%", "5%", "8%"], benar: 1, alasan: "Pertumbuhan riil kira-kira sama dengan pertumbuhan nominal dikurangi inflasi: 8% - 3% = 5%." },
      { tanya: "Mana yang masuk perhitungan PDB Indonesia tahun ini?", pilihan: ["Rumah bekas yang dijual kembali", "Kopi yang dibuat dan dijual kafe di Jakarta tahun ini", "Saham yang dibeli di bursa"], benar: 1, alasan: "Rumah bekas diproduksi di tahun lain, dan saham hanya perpindahan kepemilikan. Kopi adalah produksi baru tahun ini." },
    ],
  },
  {
    id: "inflasi", bagian: "makro", judul: "Inflasi dan pengangguran", rujukan: "mit2 harvard",
    tujuan: "Menjelaskan penyebab dan akibat inflasi, cara mengukur pengangguran, dan tarik-ulur di antara keduanya.",
    poin: [
      "Inflasi adalah kenaikan harga secara umum dan terus-menerus, biasanya diukur dengan Indeks Harga Konsumen (IHK).",
      "Penyebabnya: tarikan permintaan (belanja tumbuh lebih cepat dari kemampuan produksi), dorongan biaya (bahan atau upah naik), dan dalam jangka panjang uang beredar yang tumbuh lebih cepat dari produksi.",
      "Inflasi menggerus daya beli, terutama bagi penabung dan orang berpenghasilan tetap. Inflasi yang rendah dan stabil lebih baik daripada inflasi tinggi atau deflasi.",
      "Tingkat pengangguran adalah persentase angkatan kerja yang sedang mencari kerja. Saat ekonomi lesu, angka ini naik.",
      "Dalam jangka pendek sering ada tarik-ulur: mendorong ekonomi menekan pengangguran tetapi bisa menaikkan inflasi (kurva Phillips). Dalam jangka panjang tarik-ulur ini melemah.",
    ],
    istilah: [
      ["IHK", "Indeks harga sekeranjang barang dan jasa yang biasa dibeli rumah tangga."],
      ["Bunga riil", "Bunga nominal dikurangi inflasi; ukuran kenaikan daya beli sebenarnya."],
      ["Deflasi", "Penurunan harga secara umum."],
      ["Kurva Phillips", "Hubungan jangka pendek antara inflasi dan pengangguran."],
    ],
    kopi: "Bila inflasi 4% dan gaji Rani tidak naik, kopi Rp25.000 tahun depan kira-kira seharga Rp26.000, dan daya beli gajinya turun.",
    konsep: ["inflasi", "nganggur", "tabungan"],
    soal: [
      { tanya: "Tabungan Rani diberi bunga 3% setahun, sedangkan inflasi 5%. Bunga riilnya...", pilihan: ["Plus 8%", "Minus 2%: daya beli tabungannya turun", "Plus 3%"], benar: 1, alasan: "Bunga riil = 3% - 5% = -2%. Saldo bertambah, tetapi barang yang bisa dibeli berkurang." },
      { tanya: "Harga BBM naik sehingga ongkos produksi hampir semua barang naik. Ini inflasi...", pilihan: ["Tarikan permintaan", "Dorongan biaya", "Deflasi"], benar: 1, alasan: "Kenaikan harga berasal dari sisi biaya produsen, bukan dari belanja pembeli yang membengkak." },
    ],
  },
  {
    id: "uang", bagian: "makro", judul: "Uang, bank, dan bank sentral", rujukan: "mit2 yale",
    tujuan: "Menjelaskan fungsi uang, peran lembaga jasa keuangan, dan cara Bank Indonesia menjalankan kebijakan moneter.",
    poin: [
      "Uang berfungsi sebagai alat tukar, satuan hitung, dan penyimpan nilai. Kini sebagian besar uang berupa saldo di bank dan dompet digital.",
      "Bank menerima simpanan dan memberi kredit. Setiap kali bank memberi pinjaman, saldo baru tercipta, sehingga uang beredar bertambah.",
      "Lembaga jasa keuangan meliputi bank dan bukan bank: asuransi, dana pensiun, pegadaian, perusahaan pembiayaan, pasar modal, dan fintech. Semuanya diatur dan diawasi OJK.",
      "Bank Indonesia sebagai bank sentral menjaga stabilitas nilai rupiah, yaitu inflasi dan kurs. Tuas utamanya BI-Rate: naik untuk mengerem ekonomi, turun untuk mendorongnya.",
      "Kebijakan moneter bekerja dengan jeda: bunga kredit berubah, lalu belanja dan investasi, lalu harga. Prosesnya butuh berbulan-bulan.",
    ],
    istilah: [
      ["Uang beredar", "Uang tunai ditambah simpanan yang bisa dipakai bertransaksi."],
      ["Kebijakan moneter", "Pengaturan suku bunga dan jumlah uang oleh bank sentral."],
      ["Lembaga keuangan bukan bank", "Asuransi, pegadaian, dana pensiun, pembiayaan, dan sejenisnya."],
      ["OJK", "Otoritas Jasa Keuangan, pengatur dan pengawas sektor jasa keuangan."],
    ],
    kopi: "Saat BI-Rate naik, bunga kredit kafe ikut naik. Rencana membuka cabang kedua bisa ditunda, dan itu memang tujuannya: belanja yang melambat meredam inflasi.",
    konsep: ["bank", "bunga", "inflasi"],
    soal: [
      { tanya: "Inflasi naik jauh di atas sasaran. Langkah Bank Indonesia yang paling mungkin:", pilihan: ["Menurunkan BI-Rate", "Menaikkan BI-Rate", "Mencetak uang lebih banyak"], benar: 1, alasan: "Bunga lebih tinggi membuat kredit lebih mahal, belanja melambat, dan tekanan harga mereda." },
      { tanya: "Lembaga yang mengatur dan mengawasi pinjaman online dan asuransi di Indonesia adalah...", pilihan: ["Bank Indonesia", "OJK", "Badan Pusat Statistik"], benar: 1, alasan: "OJK mengawasi bank, asuransi, pasar modal, dan fintech. Bank Indonesia mengurus kebijakan moneter dan sistem pembayaran." },
    ],
  },
  {
    id: "fiskal", bagian: "makro", judul: "Kebijakan fiskal, APBN, dan pajak", rujukan: "mit2 harvard",
    tujuan: "Menjelaskan fungsi anggaran negara dan daerah, jenis pajak, serta kapan pemerintah menambah atau mengurangi belanja.",
    poin: [
      "Kebijakan fiskal adalah pengaturan pendapatan dan belanja pemerintah. Di pusat dituangkan dalam APBN, di daerah dalam APBD.",
      "Anggaran punya tiga fungsi ekonomi: alokasi (menyediakan barang publik), distribusi (mengurangi ketimpangan), dan stabilisasi (meredam naik-turun ekonomi).",
      "Sumber utama pendapatan negara adalah pajak: pajak penghasilan, PPN, cukai, dan bea masuk. Pajak daerah antara lain pajak restoran dan pajak kendaraan bermotor.",
      "Saat resesi, pemerintah bisa menambah belanja atau memangkas pajak (ekspansif). Saat ekonomi terlalu panas, sebaliknya (kontraktif).",
      "Bila belanja melebihi pendapatan, terjadi defisit yang dibiayai utang. Undang-Undang Keuangan Negara membatasi defisit APBN 3% dari PDB; batas ini pernah dilonggarkan sementara saat pandemi.",
    ],
    istilah: [
      ["APBN", "Anggaran Pendapatan dan Belanja Negara, disusun pemerintah dan disetujui DPR."],
      ["Pajak progresif", "Tarif makin tinggi untuk penghasilan makin besar."],
      ["Defisit anggaran", "Belanja pemerintah lebih besar dari pendapatannya."],
      ["Efek pengganda", "Satu rupiah belanja bisa memicu lebih dari satu rupiah kegiatan ekonomi karena berputar."],
    ],
    kopi: "Pajak restoran dari kopi Rani masuk kas daerah. Pajak penghasilan dari laba PT Seduh Raya dan gaji karyawannya masuk kas pusat.",
    konsep: ["anggaran", "aturan", "pdb"],
    soal: [
      { tanya: "Ekonomi sedang resesi dan pengangguran naik. Contoh kebijakan fiskal ekspansif adalah...", pilihan: ["Menaikkan tarif pajak", "Menambah belanja infrastruktur dan bantuan sosial", "Memotong gaji pegawai negeri"], benar: 1, alasan: "Belanja pemerintah menambah permintaan, dan lewat efek pengganda mendorong produksi dan lapangan kerja." },
      { tanya: "Pajak dengan tarif makin tinggi untuk penghasilan makin besar disebut...", pilihan: ["Pajak regresif", "Pajak progresif", "Pajak proporsional"], benar: 1, alasan: "Pajak penghasilan orang pribadi di Indonesia memakai lapisan tarif progresif." },
    ],
  },
  {
    id: "siklus", bagian: "makro", judul: "Siklus bisnis: jangka pendek dan panjang", rujukan: "mit2 harvard stanford",
    tujuan: "Membedakan apa yang menggerakkan ekonomi dalam jangka pendek (permintaan) dan jangka panjang (kemampuan produksi).",
    poin: [
      "Ekonomi naik-turun di sekitar tren jangka panjangnya: ekspansi, puncak, resesi, lembah, lalu pemulihan.",
      "Dalam jangka pendek, belanja total (permintaan agregat) menentukan produksi. Bila rumah tangga dan perusahaan menahan belanja, pabrik mengurangi produksi dan pekerja.",
      "Model IS-LM dan AD-AS menghubungkan pasar barang dan pasar uang: bunga turun mendorong investasi, investasi menambah pendapatan, pendapatan menambah konsumsi.",
      "Dalam jangka panjang, kemampuan produksi (penawaran agregat) yang menentukan: jumlah dan keterampilan tenaga kerja, modal, dan teknologi.",
      "Ekspektasi penting: bila orang yakin ekonomi membaik, mereka belanja dan berinvestasi, yang ikut membuat ekonomi membaik. Kekhawatiran bekerja sebaliknya.",
    ],
    istilah: [
      ["Resesi", "Penurunan kegiatan ekonomi yang luas; sering ditandai PDB riil turun dua kuartal berturut-turut."],
      ["Permintaan agregat", "Total belanja barang dan jasa di sebuah negara."],
      ["Penawaran agregat", "Total barang dan jasa yang mampu dan mau diproduksi."],
      ["IS-LM", "Model yang menggabungkan keseimbangan pasar barang (IS) dan pasar uang (LM)."],
    ],
    kopi: "Saat orang khawatir terkena PHK, mereka mengganti kopi kafe dengan kopi sachet. Kafe sepi, menunda merekrut, dan kekhawatiran itu menyebar.",
    konsep: ["pdb", "bunga", "ekspansi"],
    soal: [
      { tanya: "Bank sentral menurunkan suku bunga. Urutan dampak menurut alur IS-LM:", pilihan: ["Investasi naik, lalu pendapatan naik, lalu konsumsi naik", "Investasi turun, lalu pendapatan turun", "Pajak naik, lalu belanja negara naik"], benar: 0, alasan: "Pinjaman lebih murah mendorong investasi; pendapatan yang tercipta dibelanjakan lagi." },
      { tanya: "Apa sumber utama kenaikan standar hidup dalam jangka panjang?", pilihan: ["Mencetak uang", "Kenaikan produktivitas dari teknologi dan keterampilan", "Menaikkan harga barang"], benar: 1, alasan: "Mencetak uang hanya menaikkan harga. Hidup membaik bila tiap jam kerja menghasilkan lebih banyak." },
    ],
  },
  {
    id: "terbuka", bagian: "global", judul: "Ekonomi terbuka: kurs dan aliran modal", rujukan: "mit2 harvard",
    tujuan: "Menjelaskan neraca pembayaran, apa yang menggerakkan kurs rupiah, dan bagaimana kebijakan negara lain sampai ke Indonesia.",
    poin: [
      "Neraca pembayaran mencatat semua transaksi dengan luar negeri: perdagangan barang dan jasa (transaksi berjalan) serta aliran investasi dan pinjaman (transaksi finansial).",
      "Kurs rupiah ditentukan permintaan dan penawaran valuta asing. Ekspor dan modal masuk menambah permintaan rupiah; impor dan modal keluar menambah penawarannya.",
      "Rupiah melemah membuat ekspor lebih murah bagi pembeli asing, tetapi barang impor dan utang dalam dolar menjadi lebih mahal.",
      "Bunga di Amerika Serikat memengaruhi Indonesia: bila The Fed menaikkan bunga, investor cenderung menarik dana ke sana, dan rupiah tertekan.",
      "Tarif dan kuota melindungi produsen dalam negeri, tetapi konsumen membayar lebih mahal. Kerja sama seperti ASEAN dan WTO mengurangi hambatan itu.",
    ],
    istilah: [
      ["Kurs", "Harga satu mata uang dalam mata uang lain."],
      ["Neraca pembayaran", "Catatan semua transaksi ekonomi penduduk dengan luar negeri."],
      ["Tarif", "Pajak atas barang impor."],
      ["Cadangan devisa", "Simpanan valuta asing milik bank sentral, dipakai antara lain untuk menstabilkan kurs."],
    ],
    kopi: "Saat rupiah melemah, eksportir biji kopi senang, tetapi kafe yang membeli mesin espreso impor harus membayar lebih banyak rupiah.",
    konsep: ["kurs", "modal", "fed", "dagang"],
    soal: [
      { tanya: "The Fed menaikkan suku bunga. Dampak yang cenderung terjadi pada rupiah:", pilihan: ["Menguat, karena dolar ditinggalkan", "Melemah, karena modal cenderung keluar ke Amerika Serikat", "Tidak berpengaruh"], benar: 1, alasan: "Imbal hasil di AS lebih menarik, investor menjual aset rupiah dan membeli dolar." },
      { tanya: "Rupiah melemah terhadap dolar. Siapa yang paling diuntungkan?", pilihan: ["Importir mesin", "Eksportir kopi yang dibayar dalam dolar", "Perusahaan yang berutang dalam dolar"], benar: 1, alasan: "Setiap dolar hasil ekspor kini ditukar menjadi lebih banyak rupiah." },
    ],
  },
  {
    id: "akuntansi", bagian: "keuangan", judul: "Akuntansi dasar", rujukan: "mit501",
    tujuan: "Memakai persamaan dasar akuntansi dan membaca tiga laporan keuangan untuk menilai kondisi sebuah usaha.",
    poin: [
      "Akuntansi adalah bahasa bisnis: mencatat, menggolongkan, dan melaporkan transaksi agar keputusan keuangan diambil berdasarkan data.",
      "Persamaan dasar akuntansi: Aset = Utang + Modal. Setiap transaksi mengubah dua sisi sekaligus, sehingga persamaan tetap seimbang.",
      "Laporan laba rugi menunjukkan pendapatan dikurangi beban dalam satu periode. Neraca menunjukkan posisi aset, utang, dan modal pada satu tanggal. Laporan arus kas menunjukkan uang tunai yang benar-benar masuk dan keluar.",
      "Laba belum tentu kas. Usaha bisa untung di atas kertas tetapi kehabisan uang tunai bila pembelinya belum membayar atau uangnya tertahan di stok.",
    ],
    istilah: [
      ["Aset", "Sumber daya yang dimiliki usaha: kas, stok, mesin, gedung."],
      ["Utang", "Kewajiban kepada pihak lain yang harus dibayar."],
      ["Modal", "Hak pemilik atas aset setelah dikurangi utang."],
      ["Beban", "Pengorbanan untuk memperoleh pendapatan dalam satu periode."],
    ],
    kopi: "Kafe membeli mesin Rp40 juta dengan pinjaman bank: aset naik Rp40 juta, utang naik Rp40 juta. Persamaan tetap seimbang.",
    konsep: ["kas", "laba", "utang"],
    soal: [
      { tanya: "Pemilik menyetor Rp10 juta tunai ke kafe. Dalam persamaan akuntansi:", pilihan: ["Aset naik Rp10 juta, modal naik Rp10 juta", "Aset naik Rp10 juta, utang naik Rp10 juta", "Utang turun Rp10 juta, modal naik Rp10 juta"], benar: 0, alasan: "Kas (aset) bertambah, dan karena uangnya dari pemilik, modal ikut bertambah." },
      { tanya: "Kafe untung Rp5 juta bulan ini, tetapi kasnya justru berkurang. Bagaimana bisa?", pilihan: ["Pasti ada kesalahan catat", "Misalnya uang dipakai membayar pokok utang atau membeli stok, yang tidak masuk beban bulan ini", "Karena laba selalu sama dengan kas"], benar: 1, alasan: "Pembayaran pokok utang dan pembelian stok mengurangi kas tanpa mengurangi laba bulan itu." },
    ],
  },
  {
    id: "literasi", bagian: "keuangan", judul: "Literasi keuangan pribadi dan digital", rujukan: "yale lse",
    tujuan: "Menyusun urutan keuangan pribadi yang sehat, memahami bunga majemuk dan risiko, serta mengenali penipuan keuangan digital.",
    poin: [
      "Urutan yang sehat: catat pengeluaran, sisihkan tabungan di awal bulan, siapkan dana darurat 3 sampai 6 bulan pengeluaran, lunasi utang berbunga tinggi, baru berinvestasi.",
      "Bunga majemuk bekerja untuk penabung dan melawan peminjam: bunga yang ditambahkan ke pokok ikut berbunga.",
      "Risiko dan imbal hasil berjalan bersama. Tawaran untung tinggi yang dijamin tanpa risiko hampir selalu penipuan.",
      "Cek izin lembaga keuangan, investasi, dan pinjaman online di OJK sebelum memakainya. Jangan pernah membagikan kode OTP atau PIN kepada siapa pun.",
      "Diversifikasi: jangan menaruh semua uang di satu tempat, apalagi di perusahaan tempatmu bekerja.",
    ],
    istilah: [
      ["Dana darurat", "Simpanan yang mudah dicairkan untuk kejadian tak terduga."],
      ["Bunga majemuk", "Bunga yang dihitung dari pokok ditambah bunga sebelumnya."],
      ["Aturan 72", "Bagi 72 dengan bunga tahunan (dalam persen) untuk menaksir berapa tahun uang menjadi dua kali lipat."],
      ["Diversifikasi", "Menyebar uang ke beberapa jenis aset agar risiko tidak menumpuk."],
    ],
    kopi: "Rp25.000 sehari untuk kopi berarti sekitar Rp750.000 sebulan. Bila separuhnya ditabung, Rani mengumpulkan Rp4,5 juta setahun, cukup untuk memulai dana darurat.",
    konsep: ["tabungan", "cicilan", "investasi", "percaya"],
    soal: [
      { tanya: "Rp10 juta ditabung dengan bunga majemuk 6% setahun. Menurut aturan 72, kira-kira menjadi Rp20 juta setelah...", pilihan: ["6 tahun", "12 tahun", "72 tahun"], benar: 1, alasan: "72 dibagi 6 sama dengan 12 tahun." },
      { tanya: "Sebuah aplikasi menjanjikan untung 30% per bulan, dijamin tanpa risiko, dan tidak terdaftar di OJK. Sikap yang tepat:", pilihan: ["Coba dengan uang kecil dulu", "Hindari, dan anggap sebagai tanda penipuan", "Ajak teman supaya dapat bonus"], benar: 1, alasan: "Untung tinggi yang dijamin, tanpa izin, dan bonus mengajak teman adalah ciri skema investasi bodong." },
    ],
  },
];
