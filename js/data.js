// js/data.js (BLOK 2 DARI 2). Materi final: salin apa adanya.
// Semua nilai berupa teks; ubah angka dengan Number().
const baca = (kunci, teks) => teks.trim().split("\n").map(baris => {
  const isi = baris.split("|").map(s => s.trim());
  return Object.fromEntries(kunci.split(" ").map((k, i) => [k, isi[i] ?? ""]));
});

// Dunia = US$128 triliun x Rp18.442 / Rp25.000. Negara = Rp23.821,1 triliun / Rp25.000.
const TINGKAT = baca("id nama tanya gelas", `
dunia|Dunia|Kenapa kejadian di negara lain sampai ke sini?|Setara 94 triliun gelas kopi setahun
negara|Negara|Siapa yang mengatur uang dan aturan mainnya?|Setara 953 miliar gelas kopi setahun
industri|Industri|Siapa bersaing dengan siapa, dan bagaimana harga terbentuk?|Contoh: 2 miliar gelas kopi setahun
perusahaan|Perusahaan|Dari mana untungnya datang?|Contoh: 40 juta gelas kopi setahun
individu|Individu|Keputusan uang apa yang kubuat hari ini?|Contoh: gaji Rani setara 2.400 gelas setahun
transaksi|Satu transaksi|Ke mana perginya Rp25.000?|Satu gelas kopi susu
`);

// Konsep tanpa label naik/turun adalah lensa berpikir, bukan sebab-akibat.
const KONSEP = baca("id tingkat nama naik turun x y wujud arti kopi", `
fed|0|Bunga The Fed|bunga The Fed naik|bunga The Fed turun|18|14|gedung bank sentral|Suku bunga bank sentral Amerika Serikat, pembanding bagi hampir semua investasi di dunia.|Investor menimbang: simpan uang di AS atau beli saham kafe di Indonesia?
modal|0|Aliran modal|modal asing masuk|modal asing keluar|50|8|kawanan koin terbang|Uang investor yang berpindah antarnegara mencari untung dan rasa aman.|Dana asing bisa membeli saham PT Seduh Raya hari ini dan menjualnya besok.
kurs|0|Nilai rupiah|rupiah menguat|rupiah melemah|82|14|timbangan dua koin|Seberapa banyak mata uang lain yang bisa dibeli dengan rupiah.|Mesin espreso impor makin mahal saat rupiah melemah.
komoditas|0|Harga komoditas|harga bahan mentah naik|harga bahan mentah turun|16|84|karung kopi dan tong minyak|Harga bahan mentah seperti kopi, minyak, dan sawit yang terbentuk di pasar dunia.|Gagal panen di Brasil bisa menaikkan harga biji kopi di Indonesia.
dagang|0|Perdagangan dunia|ekspor naik|ekspor turun|50|92|kapal peti kemas|Negara menjual yang relatif murah dibuatnya dan membeli sisanya dari negara lain.|Indonesia menjual biji kopi dan membeli mesin espreso.
pasok|0|Rantai pasok|pasokan lancar|pasokan tersendat|84|84|pabrik, kapal, dan gudang bersambung|Jaringan pabrik, kapal, dan gudang di balik satu barang jadi.|Gelas, susu, dan mesin kafe datang lewat jalur yang berbeda.
bunga|1|Suku bunga acuan|BI-Rate naik|BI-Rate turun|20|18|gedung dengan tuas besar|Tuas Bank Indonesia untuk mengerem atau mendorong ekonomi.|BI-Rate naik, pinjaman untuk membuka kafe baru lebih mahal.
anggaran|1|Anggaran negara|belanja negara naik|belanja negara turun|52|10|peti kas dengan dua pintu|Pajak yang dikumpulkan dan cara pemerintah membelanjakannya.|Pajak restoran masuk kas daerah; pajak laba perusahaan masuk kas pusat.
aturan|1|Aturan pemerintah|aturan makin ketat|aturan makin longgar|84|20|palu dan lembar undang-undang|Izin, upah minimum, tarif impor, dan perlindungan konsumen.|Upah minimum menentukan batas bawah gaji barista.
pdb|1|PDB|ekonomi tumbuh lebih cepat|ekonomi melambat|14|54|pabrik, sawah, dan toko|Nilai semua barang dan jasa akhir yang dihasilkan di dalam negeri dalam satu periode.|Kopi yang terjual dihitung; biji kopinya tidak dihitung dua kali.
inflasi|1|Inflasi|inflasi naik|inflasi turun|88|54|pasar dengan label harga melayang|Kenaikan harga secara umum dan terus-menerus.|Tahun depan Rp25.000 mungkin tidak cukup untuk kopi yang sama.
nganggur|1|Pengangguran|pengangguran naik|pengangguran turun|36|90|antrean pelamar|Orang yang sedang mencari kerja tetapi belum mendapatkannya.|Satu kafe tutup, baristanya mencari kerja, warung di sekitarnya ikut sepi.
nilai|2|Rantai nilai|pengolahan di dalam negeri bertambah|pengolahan di dalam negeri berkurang|18|24|kebun, penyangrai, dan kafe berurutan|Tahap-tahap yang mengubah bahan mentah menjadi barang jadi.|Kebun, penggilingan, penyangrai, kafe: tiap tahap menambah nilai.
pasar|2|Permintaan dan penawaran|permintaan melebihi pasokan|pasokan melebihi permintaan|52|10|tarik tambang pembeli dan penjual|Tarik-menarik pembeli dan penjual yang membentuk harga.|Kopi susu sedang ramai; harganya naik sampai jumlah pembeli pas dengan jumlah kopi.
saing|2|Persaingan|persaingan makin ketat|persaingan makin longgar|86|20|deretan kafe berhadapan|Banyaknya pilihan lain bagi pembeli; makin banyak, makin sulit menaikkan harga.|Lima kafe di satu jalan membuat semuanya ragu menaikkan harga.
bank|2|Kredit bank|kredit makin deras|kredit makin seret|14|60|gedung bank dengan dua loket|Bank menghubungkan penabung dan peminjam, dan menciptakan uang baru saat memberi kredit.|Kafe meminjam untuk membeli mesin; bunganya dibayar dari penjualan kopi.
bursa|2|Pasar modal|harga saham naik|harga saham turun|42|90|papan harga saham|Tempat perusahaan mencari dana dan orang membeli sebagian kepemilikannya.|Siapa pun bisa memiliki sepotong kecil PT Seduh Raya.
teknologi|2|Teknologi|produktivitas naik|produktivitas turun|84|82|mesin espreso otomatis|Cara menghasilkan lebih banyak dengan tenaga dan bahan yang sama.|Mesin baru membuat 60 gelas per jam, sebelumnya 40.
pendapatan|3|Pendapatan|pendapatan perusahaan naik|pendapatan perusahaan turun|26|10|kasir di lantai atas|Harga dikali jumlah yang terjual.|Rp25.000 x 200 gelas = Rp5.000.000 sehari di satu kafe.
biaya|3|Biaya|biaya perusahaan naik|biaya perusahaan turun|22|32|dapur dan gudang bahan|Semua pengorbanan untuk berproduksi; ada yang tetap, ada yang mengikuti jumlah produksi.|Sewa tetap dibayar saat sepi; biji kopi hanya terpakai kalau ada pembeli.
utang|3|Utang perusahaan|utang perusahaan bertambah|utang perusahaan berkurang|18|54|rantai di ruang arsip|Uang pinjaman yang mempercepat pertumbuhan sekaligus memperbesar risiko.|Bunga bank memakan Rp500 dari setiap gelas.
laba|3|Laba|laba naik|laba turun|24|76|lantai dasar yang sempit|Sisa pendapatan setelah semua biaya dan pajak.|Dari Rp25.000, laba bersihnya hanya Rp1.950.
kas|3|Arus kas|kas bertambah|kas menipis|56|92|brankas bawah tanah|Uang yang benar-benar masuk dan keluar; bisa berbeda dari laba.|Pesanan kantor sudah dicatat sebagai laba, tetapi belum dibayar.
ekspansi|3|Ekspansi|perusahaan membuka cabang|perusahaan menunda cabang|82|20|derek membangun kafe sebelah|Memakai uang hari ini untuk kapasitas esok hari.|Satu cabang baru berarti mesin, sewa, dan pekerja baru.
gaji|4|Gaji|gaji naik|gaji tertekan|18|18|slip gaji di papan|Harga dari tenaga dan keterampilanmu.|Gaji Rani adalah pendapatan baginya dan biaya bagi PT Seduh Raya.
skill|4|Keterampilan|keterampilan bertambah|keterampilan usang|52|8|rak buku dan kunci pas|Modal yang menempel pada dirimu: ilmu, pengalaman, dan kesehatan.|Rani belajar memperbaiki mesin espreso, lalu gajinya naik.
belanja|4|Belanja|belanja warga naik|belanja warga turun|86|20|tas belanja|Pengeluaranmu, yang sekaligus menjadi pendapatan orang lain.|Kopi yang dibeli Rani ikut membayar gaji orang lain.
tabungan|4|Tabungan|tabungan bertambah|tabungan berkurang|12|56|celengan|Pendapatan yang tidak dibelanjakan; bantalan saat keadaan buruk.|Target dana darurat Rani: tiga kali pengeluaran wajibnya sebulan.
cicilan|4|Utang pribadi|beban cicilan naik|beban cicilan turun|88|62|kalender penuh jatuh tempo|Memakai pendapatan masa depan untuk hari ini, ditambah bunga.|Cicilan motor Rani Rp500.000 sebulan.
investasi|4|Investasi|nilai investasimu naik|nilai investasimu turun|46|92|pot tanaman dan ponsel bergrafik|Membeli aset yang bisa tumbuh, dengan risiko nilainya turun.|Kalau Rani membeli saham tempatnya bekerja, gaji dan investasinya bergantung pada satu perusahaan.
harga|5|Harga|harga jual naik|harga jual turun|18|16|label harga|Satu angka yang merangkum kelangkaan dan keinginan.|Rp25.000 merangkum cuaca di kebun, sewa toko, dan seleramu.
peluang|5|Biaya peluang|||82|16|jalan bercabang|Nilai pilihan terbaik yang kamu lepaskan.|22 gelas sebulan berarti Rp550.000 yang tidak bisa dipakai untuk hal lain.
insentif|5|Insentif|||10|50|magnet|Hal yang membuat orang mengubah pilihannya.|Diskon untuk pembawa gelas sendiri mengurangi sampah gelas.
marginal|5|Berpikir marginal|||90|50|tangga gelas yang makin kecil|Menimbang satu tambahan lagi: layak atau tidak?|Buka satu jam lagi layak kalau tambahan penjualannya melebihi tambahan biayanya.
tambah|5|Nilai tambah|nilai tambah naik|nilai tambah turun|20|86|gelas berlapis|Nilai jual dikurangi nilai barang dan jasa yang dibeli dari pihak lain.|Biji kopi jadi minuman: selisih nilainya dibagi untuk pekerja, pemilik, bank, dan negara.
percaya|5|Kepercayaan|kepercayaan naik|kepercayaan turun|80|86|dua tangan bersalaman|Keyakinan tentang masa depan yang membuat uang, kredit, dan saham bekerja.|Kasir menerima uangmu karena yakin orang lain juga akan menerimanya.
`);

// tanda: + searah, - berlawanan, ~ tergantung keadaan (tidak dipakai di riak dan kuis)
// jenis: U uang, B barang dan tenaga, A aturan, H harapan dan informasi
const HUBUNGAN = baca("dari ke tanda jenis mekanisme", `
fed|modal|-|H|Bunga AS naik, investor memindahkan uang ke sana dan modal keluar dari Indonesia.
modal|kurs|+|U|Modal asing yang masuk ditukar ke rupiah, jadi rupiah menguat.
modal|bursa|+|U|Dana asing membeli saham dan obligasi, harganya naik.
kurs|inflasi|-|U|Rupiah melemah, barang impor lebih mahal, harga lain ikut terdorong.
kurs|biaya|-|U|Rupiah melemah, mesin dan bahan impor lebih mahal.
kurs|dagang|-|B|Rupiah melemah, barang Indonesia lebih murah bagi pembeli asing.
kurs|bunga|-|A|Rupiah tertekan, BI cenderung menaikkan bunga untuk menopangnya.
komoditas|biaya|+|B|Biji kopi mahal, biaya bahan kafe naik.
komoditas|inflasi|+|B|Minyak dan pangan dunia mahal, harga di dalam negeri terdorong.
komoditas|gaji|+|U|Harga kopi naik, pendapatan petani dan pekerja kebun bisa ikut naik.
komoditas|dagang|+|U|Indonesia menjual banyak bahan mentah; harganya naik, nilai ekspornya naik.
pasok|komoditas|-|B|Jalur kapal terganggu, pasokan seret, harga bahan mentah naik.
pasok|biaya|-|B|Kiriman terlambat dan ongkos kapal naik, biaya perusahaan naik.
dagang|pdb|+|B|Ekspor naik, produksi dalam negeri bertambah.
dagang|saing|~|B|Pasar yang terbuka membawa masuk produk luar sebagai pesaing.
pdb|nganggur|-|B|Ekonomi tumbuh, perusahaan merekrut, pengangguran turun.
pdb|anggaran|+|U|Ekonomi tumbuh, pajak yang terkumpul bertambah.
inflasi|bunga|+|A|Inflasi melewati sasaran, BI cenderung menaikkan bunga.
inflasi|belanja|-|U|Harga naik lebih cepat dari gaji, daya beli turun.
inflasi|gaji|+|U|Biaya hidup naik, pekerja menuntut upah lebih tinggi, biasanya belakangan.
inflasi|percaya|-|H|Inflasi tinggi mengikis kepercayaan orang pada uangnya.
bunga|bank|-|U|Bunga kredit ikut naik, orang dan perusahaan menahan pinjaman.
bunga|kurs|+|U|Bunga lebih tinggi menarik modal dan menopang rupiah.
bunga|cicilan|+|U|Cicilan berbunga mengambang ikut naik.
bunga|tabungan|+|U|Bunga simpanan naik, menabung lebih menarik.
anggaran|pdb|+|U|Belanja negara menjadi pendapatan kontraktor, guru, dan pemasok.
anggaran|skill|+|B|Anggaran pendidikan dan kesehatan menaikkan kemampuan warga.
nganggur|gaji|-|U|Banyak pencari kerja, daya tawar pekerja melemah.
nganggur|belanja|-|U|Orang yang kehilangan gaji mengurangi belanja.
aturan|biaya|+|A|Upah minimum, standar, dan izin menambah biaya; mutu bisa ikut naik.
aturan|saing|~|A|Izin dan tarif menentukan siapa yang boleh masuk pasar.
aturan|insentif|~|A|Pajak dan subsidi bekerja dengan mengubah insentif.
pasar|harga|+|U|Pembeli berebut barang terbatas, harga naik.
saing|laba|-|U|Pesaing bertambah, harga tertekan, untung menipis.
saing|teknologi|+|B|Takut kalah, perusahaan mencari cara yang lebih hemat.
nilai|tambah|+|B|Biji mentah disangrai lalu diseduh; tiap tahap menambah nilai.
bank|ekspansi|+|U|Kredit mudah didapat, perusahaan berani membuka cabang.
bank|cicilan|+|U|Kredit mudah didapat, makin banyak orang punya cicilan.
bursa|ekspansi|+|U|Harga saham tinggi, perusahaan lebih mudah mencari dana di pasar modal.
bursa|investasi|+|U|Harga saham naik, nilai reksa dana sahammu naik.
teknologi|biaya|-|B|Mesin yang lebih baik menurunkan biaya per gelas.
teknologi|pdb|+|B|Hasil per pekerja naik, ekonomi tumbuh.
teknologi|skill|~|B|Teknologi mengubah keterampilan yang dicari perusahaan.
pendapatan|laba|+|U|Penjualan naik, sisa setelah biaya bisa lebih besar.
biaya|laba|-|U|Biaya naik, sisa untuk pemilik mengecil.
biaya|harga|+|U|Biaya naik, sebagian diteruskan ke harga jual.
laba|kas|+|U|Laba menambah kas, asalkan pelanggan benar-benar membayar.
laba|bursa|+|H|Laba tumbuh, investor menaikkan taksiran nilai saham.
laba|anggaran|+|U|Pajak penghasilan perusahaan dihitung dari laba.
kas|ekspansi|+|U|Kas cukup, cabang baru bisa dibayar.
utang|kas|-|U|Bunga dan cicilan pokok menyedot kas setiap bulan.
ekspansi|utang|+|U|Cabang baru sering dibiayai pinjaman.
ekspansi|nganggur|-|B|Cabang baru membuka lowongan.
ekspansi|pdb|+|B|Membeli mesin dan membangun cabang adalah investasi yang dihitung dalam PDB.
gaji|belanja|+|U|Gaji naik, belanja naik.
gaji|tabungan|+|U|Sisa gaji lebih besar, tabungan bertambah.
gaji|anggaran|+|U|Gaji di atas batas tertentu dipotong pajak penghasilan.
gaji|biaya|+|U|Gajimu adalah biaya bagi perusahaan.
belanja|pendapatan|+|U|Uang yang kamu belanjakan menjadi pendapatan perusahaan.
belanja|pdb|+|U|Belanja rumah tangga adalah bagian terbesar PDB Indonesia.
belanja|pasar|+|H|Makin banyak yang ingin membeli, makin kuat permintaan.
tabungan|bank|+|U|Simpanan menjadi sumber dana bank.
tabungan|investasi|+|U|Setelah dana darurat aman, sisanya bisa diinvestasikan.
cicilan|belanja|-|U|Cicilan besar menyisakan lebih sedikit untuk belanja.
investasi|bursa|+|U|Uangmu ikut menjadi modal perusahaan.
skill|gaji|+|B|Keterampilan yang langka dan berguna dibayar lebih tinggi.
skill|teknologi|+|B|Orang terampil menciptakan dan memakai teknologi.
harga|inflasi|+|U|Banyak harga naik bersamaan dan terus-menerus; itulah inflasi.
harga|belanja|-|U|Harga naik, sebagian orang mengurangi pembelian.
harga|pendapatan|~|U|Harga naik menambah uang per gelas, tetapi bisa mengurangi jumlah pembeli.
harga|insentif|~|H|Harga tinggi mengundang penjual baru dan mendorong pembeli mencari pengganti.
peluang|belanja|~|H|Uang untuk jajan tidak bisa dipakai untuk pilihan lain.
peluang|investasi|~|H|Imbal hasil saham selalu ditimbang terhadap pilihan aman seperti deposito.
insentif|skill|~|H|Orang mempelajari keterampilan yang dihargai pasar.
marginal|ekspansi|~|H|Cabang ditambah selama tambahan pendapatannya melebihi tambahan biayanya.
marginal|belanja|~|H|Gelas ketiga memberi kepuasan lebih kecil daripada gelas pertama.
tambah|pdb|+|B|Jumlah nilai tambah semua usaha di dalam negeri adalah PDB.
tambah|gaji|+|U|Nilai tambah dibagi menjadi upah, sewa, bunga, pajak, dan laba.
percaya|modal|+|H|Investor yakin ekonomi stabil, modal masuk.
percaya|bank|+|H|Nasabah yakin, simpanan bertahan, kredit berjalan.
percaya|bursa|+|H|Harga saham adalah taksiran tentang masa depan.
percaya|belanja|+|H|Orang yang yakin pekerjaannya aman lebih berani belanja.
`);

const JEMBATAN = baca("a b aKeB bKeA salah benar", `
dunia|negara|pasar ekspor, barang impor, modal, dan guncangan harga|barang ekspor, tenaga kerja, dan aturan dagang|Impor selalu merugikan.|Banyak impor berupa mesin dan bahan baku yang dipakai untuk berproduksi dan mengekspor.
dunia|industri|harga bahan mentah, teknologi, dan pesaing dari luar|produk ekspor dan permintaan bahan|Kafe bebas menentukan harga kopinya.|Harga biji mengikuti pasar dunia, dan pesaing membatasi sisanya.
dunia|perusahaan|bahan impor, investor asing, dan pinjaman dolar|barang ekspor dan pembayaran dolar|Rupiah melemah merugikan semua perusahaan.|Importir dan peminjam dolar tertekan; eksportir bisa diuntungkan.
dunia|individu|harga BBM, pangan, gawai, dan peluang kerja jarak jauh|belanja barang impor, jasa lepas, dan kiriman uang pekerja migran|Keputusan The Fed bukan urusanku.|Keputusan itu ikut menggerakkan rupiah, lalu harga barang dan bunga kredit di sini.
negara|industri|izin, tarif, standar, infrastruktur, dan pengawasan persaingan|lapangan kerja, pajak, dan ekspor|Makin sedikit aturan makin baik.|Tergantung masalahnya: monopoli dan polusi butuh aturan, izin berbelit menghambat.
negara|perusahaan|kepastian hukum, jalan, pekerja terdidik, dan suku bunga acuan|pajak, lapangan kerja, dan produksi yang dihitung dalam PDB|Bagi perusahaan, pajak hanya beban.|Pajak membiayai jalan, hukum, dan sekolah yang dipakai perusahaan; tarif yang terlalu tinggi atau sering berubah memang bisa menahan investasi.
negara|individu|layanan publik, perlindungan, dan nilai uang yang dijaga|pajak, tenaga kerja, dan suara dalam pemilu|Cetak uang saja supaya semua orang kaya.|Kalau jumlah barang tidak bertambah, uang tambahan hanya menaikkan harga.
industri|perusahaan|pelanggan, pemasok, dan tekanan pesaing|produk baru, lowongan, dan acuan harga|Penjualan besar pasti untung besar.|Di pasar yang sesak, untung bisa tipis walau penjualan besar.
industri|individu|pilihan barang dan lowongan kerja|selera, tenaga, dan keterampilan|Gaji hanya soal kerja keras.|Kelangkaan keterampilan, produktivitas, dan daya tawar juga menentukan.
perusahaan|individu|gaji, barang, dan dividen|tenaga, uang belanja, dan modal|Perusahaan bagus pasti sahamnya bagus.|Tergantung harga yang kamu bayar dibanding nilai perusahaannya.
`);

// Cabang dipisah titik koma. "fed:naik" adalah kejadian awal; arah berikutnya dihitung dari tanda hubungan.
const RIAK = baca("judul jalur catatan", `
The Fed menaikkan bunga|fed:naik>modal>kurs>biaya>laba>bursa>investasi; kurs>inflasi>belanja|Dampaknya lebih kecil kalau cadangan devisa kuat atau BI ikut menyesuaikan bunga.
Panen kopi Brasil gagal|komoditas:naik>biaya>laba; biaya>harga>belanja; komoditas>gaji>tabungan|Satu kejadian, dua nasib: kafe tertekan, petani kopi di Indonesia bisa diuntungkan.
BI menaikkan bunga acuan|bunga:naik>bank>ekspansi>nganggur>belanja>pasar>harga>inflasi; bunga>cicilan>belanja; bunga>kurs>inflasi|Begini cara rem bekerja: pelan, biasanya baru terasa penuh setelah beberapa kuartal, dan ada ongkosnya.
Semua orang berhemat bersamaan|belanja:turun>pendapatan>laba>kas>ekspansi>nganggur>gaji>tabungan|Berhemat tetap baik untukmu. Masalah muncul kalau semua orang melakukannya bersamaan saat ekonomi lesu.
Pemerintah membangun jalan ke kebun kopi|anggaran:naik>pdb>nganggur>belanja>pendapatan>laba>anggaran; belanja>pasar>harga>inflasi|Kalau ekonomi sudah berjalan penuh atau proyeknya tidak berguna, yang tersisa bisa jadi inflasi dan utang.
Sejuta orang menambah keterampilan|skill:naik>teknologi>pdb>anggaran>skill; skill>gaji>belanja>pendapatan|Butuh bertahun-tahun, dan harus ada pekerjaan yang memakai keterampilan itu.
Kisah nyata 2026: dari Selat Hormuz ke cicilan|pasok:turun>komoditas>inflasi>bunga>cicilan>belanja; fed:naik>modal>kurs>bunga|Tampilkan bersama FAKTA harga minyak, bunga The Fed, dan BI-Rate. Rantai ini cara membaca berita; banyak faktor lain ikut bekerja.
`);

const CERITA = baca("konsep teks", `
harga|Rani membeli segelas kopi seharga Rp25.000. Kecil, tetapi ikuti uangnya.
belanja|Bagi Rani ini belanja. Uangnya datang dari gaji, dan tidak bisa dipakai lagi untuk hal lain.
pendapatan|Bagi kafe, belanja Rani adalah pendapatan. Dari Rp25.000, laba bersihnya hanya Rp1.950.
nilai|Rp9.000 mengalir ke pemasok bahan: petani, penyangrai, pabrik gelas. Mereka juga menggaji orang.
pdb|Kopi Rani ikut dihitung dalam PDB, dan pajaknya ikut membiayai jalan yang dilewati truk biji kopi.
komoditas|Harga bijinya terbentuk jauh dari sini. Panen yang gagal di Brasil bisa sampai ke harga kopi Rani.
fed|Di belahan lain dunia, bunga The Fed naik. Modal keluar dari Indonesia dan rupiah melemah.
cicilan|Kembali ke Rani: BI-Rate bisa ikut naik, dan kredit yang ingin ia ambil jadi lebih mahal. Satu lingkaran penuh.
`);

// Contoh fiktif. PT Seduh Raya menjual 40 juta gelas setahun dan punya 1 miliar lembar saham.
const CERMIN = baca("topik rani perusahaan tanya", `
Pemasukan|gaji Rp5.000.000 sebulan|pendapatan Rp1 triliun setahun|Datang dari berapa sumber, dan apakah akan berulang tahun depan?
Sisa|Rp800.000, yaitu 16% gaji|laba bersih Rp78 miliar, yaitu 7,8% pendapatan|Berapa persen yang tersisa, dan kenapa segitu?
Daya tahan|tabungan Rp7.000.000 : pengeluaran wajib Rp3.500.000 = 2 bulan|kas Rp90 miliar : biaya tunai Rp75 miliar sebulan = 1,2 bulan|Tahan berapa lama kalau pemasukan berhenti?
Beban utang|cicilan Rp500.000 = 10% gaji|laba usaha Rp120 miliar : bunga Rp20 miliar = 6 kali|Masih sanggup membayar kalau bunga naik?
Kekayaan bersih|harta Rp19 juta - utang Rp6 juta = Rp13 juta|aset Rp800 miliar - utang Rp320 miliar = Rp480 miliar|Bertambah dari tahun ke tahun?
Keunggulan|bisa memperbaiki mesin espreso|merek, lokasi, dan biaya rendah|Kenapa tidak mudah digantikan?
Harga dan manfaat|kursus Rp1.200.000 : kenaikan gaji Rp200.000 = balik modal 6 bulan|harga saham Rp1.170 : laba per saham Rp78 = 15 kali|Layakkah harganya dibanding manfaat di masa depan?
`);
const URUTAN_SEHAT = "Sebelum membeli saham: sisa uang bulanan positif, utang berbunga tinggi lunas, dana darurat 3 sampai 6 bulan aman, baru selidiki perusahaannya. Jangan menaruh semua uang di satu perusahaan, apalagi tempatmu bekerja.";

// Delapan baris pertama berjumlah Rp25.000. Baris terakhir ditambahkan di kasir: total Rp27.500.
const STRUK = baca("baris rupiah konsep arti", `
Biji kopi|3000|komoditas|Sampai ke petani; harganya mengikuti pasar dunia.
Susu, gula, gelas|6000|nilai|Menjadi pendapatan pemasok, yang juga punya pekerja.
Gaji|5500|gaji|Menjadi pendapatan Rani dan rekan kerjanya.
Sewa dan listrik|5000|biaya|Tetap dibayar walau kafe sepi.
Pemasaran dan lainnya|2500|saing|Ongkos supaya pelanggan tidak pindah ke kafe sebelah.
Bunga bank|500|bank|Sebagian sampai ke penabung sebagai bunga simpanan.
Pajak penghasilan 22%|550|anggaran|Dihitung dari laba sebelum pajak Rp2.500, masuk kas pusat.
Laba bersih|1950|laba|Milik pemegang saham; bisa dibagikan atau dipakai membuka cabang.
Pajak restoran 10%|2500|anggaran|Dibayar pembeli di atas harga, masuk kas daerah.
`);

const FAKTA = baca("nama nilai per sumber url", `
PDB dunia|lebih dari US$128 triliun|proyeksi 2026|IMF, dikutip CEOWORLD|https://ceoworld.biz/2026/11/05/global-gdp-2026-every-major-economy-ranked-by-the-imf/
PDB Indonesia|Rp23.821,1 triliun|2025|BPS|https://www.bps.go.id/id/pressrelease/2026/02/05/2546/ekonomi-indonesia-tahun-2025-tumbuh-5-11-persen
PDB per orang|Rp83,7 juta|2025|BPS|https://www.bps.go.id/id/pressrelease/2026/02/05/2546/ekonomi-indonesia-tahun-2025-tumbuh-5-11-persen
Porsi belanja rumah tangga|53,88% dari PDB|2025|BPS, dikutip Bisnis.com|https://ekonomi.bisnis.com/read/20260205/9/1950397/konsumsi-masih-jadi-mesin-utama-pertumbuhan-ekonomi-indonesia-2025
Inflasi|3,01% setahun|November 2026|BPS, dikutip Katadata|https://katadata.co.id/finansial/makro/6b0e571947a22/inflasi-tahunan-november-2026-naik-jadi-3-01-harga-pangan-jadi-pemicunya
Pengangguran|4,75%, atau 7,38 juta orang|Agustus 2026|BPS, dikutip InfoPublik|https://infopublik.id/kategori/nasional-ekonomi-bisnis/996078/bps-tingkat-pengangguran-terbuka-agustus-2026-turun-menjadi-475-persen
BI-Rate|6,25%, naik dari 4,75% pada Desember 2025|16 Desember 2026|CNA Indonesia|https://www.cna.id/indonesia/bi-rate-suku-bunga-desember-2026-rupiah-kpr-54361
Bunga The Fed|4,00% sampai 4,25%|9 Desember 2026|Advisor Perspectives|https://www.advisorperspectives.com/dshort/updates/2026/12/09/feds-interest-rate-decision-december-9-2026
Kurs acuan JISDOR|Rp18.442 per dolar AS|23 Desember 2026|Bank Indonesia|https://www.bi.go.id/id/statistik/informasi-kurs/jisdor/default.aspx
Harga minyak|rata-rata US$96 per barel|proyeksi 2026|IMF|https://www.imf.org/-/media/files/publications/weo/2026/october/english/ch1.pdf
Pajak penghasilan badan|tarif umum 22%|berlaku 2026|DDTCNews|https://news.ddtc.co.id/berita/nasional/1820052/bukan-pph-final-umkm-pt-dan-cv-masih-bisa-pakai-tarif-pph-11
Pajak restoran (PBJT)|10% di Jakarta|2026|DDTCNews|https://news.ddtc.co.id/berita/daerah/1823677/siapa-yang-bayar-pajak-restoran-pemprov-dki-beri-penjelasan
PPh final UMKM|0,5% dari omzet|orang pribadi, PT Perorangan, dan koperasi beromzet sampai Rp4,8 miliar setahun; koperasi baru paling lama empat tahun pajak; PP 20/2026|Direktorat Jenderal Pajak|https://www.pajak.go.id/id/siaran-pers/pph-final-umkm-tetap-05-persen-djp-perkuat-ketepatan-sasaran
Omzet bebas PPh final|sampai Rp500 juta setahun|khusus orang pribadi; PP 20/2026|Kementerian UMKM|https://umkm.go.id/news/hrbsepuznsigv7yhhguv7j0j
PPh badan usaha kecil|11%, separuh dari 22%|atas laba dari bagian omzet sampai Rp4,8 miliar, bila omzet setahun tidak lebih dari Rp50 miliar; Pasal 31E UU PPh|DDTCNews|https://news.ddtc.co.id/berita/nasional/1820052/bukan-pph-final-umkm-pt-dan-cv-masih-bisa-pakai-tarif-pph-11
PPN|tarif 12%, setara 11% untuk barang dan jasa bukan mewah|dihitung dari 11/12 harga jual; 2026|Direktorat Jenderal Pajak|https://www.pajak.go.id/en/press-releases/pemerintah-terbitkan-aturan-dpp-nilai-lain-dan-besaran-tertentu-ppn
Wajib menjadi PKP|omzet di atas Rp4,8 miliar setahun|2026|DDTCNews|https://news.ddtc.co.id/berita/nasional/1825102/pengusaha-wajib-cek-lagi-total-omzet-2026-ini-alasannya
Pajak dividen orang pribadi|10% final|bebas bila diinvestasikan di Indonesia minimal tiga tahun pajak; dividen 2026|DDTCNews|https://news.ddtc.co.id/berita/nasional/1825128/terima-dividen-sepanjang-2026-penuhi-ketentuan-ini-agar-bebas-pajak
Pajak jual saham di bursa|0,1% dari nilai jual|pemilik saham pendiri kena tambahan 0,5% dari nilai saham saat IPO; 2026|DDTCNews|https://news.ddtc.co.id/berita/nasional/1815456/perusahaan-ipo-tapi-pendiri-tak-jual-sahamnya-kena-tambahan-pph-05
PT Perorangan|satu pendiri, modal sampai Rp5 miliar|khusus usaha mikro dan kecil; modal di luar tanah dan bangunan tempat usaha|Hukumonline|https://www.hukumonline.com/klinik/a/syarat-dan-cara-pendirian-pt-perorangan-lt614883c49b5bb/
Biaya resmi mendirikan PT|Rp300 ribu sampai Rp5 juta|mengikuti besar modal, belum termasuk notaris; sejak 1 Agustus 2026|CNBC Indonesia|https://www.cnbcindonesia.com/news/20260715140853-4-751022/bikin-pt-baru-biayanya-naik-hingga-233-mulai-1-agustus
Batas ukuran UMKM|mikro sampai Rp2 miliar, kecil sampai Rp15 miliar, menengah sampai Rp50 miliar|penjualan setahun; PP 7/2021|UKMIndonesia.id|https://ukmindonesia.id/baca-deskripsi-posts/apa-itu-umkm-ini-definisi-dan-kriteria-umkm-terbaru-menurut-peraturan-pemerintah-no-7-tahun-2021
KUR|bunga mulai 6% setahun, pinjaman sampai Rp500 juta|KUR mikro dan kecil; 2026|Bisnis.com|https://finansial.bisnis.com/read/20260923/90/2006630/kur-bri-vs-mandiri-2026-daftar-bunga-plafon-hingga-simulasi-angsuran
Urun dana efek (SCF)|sampai Rp10 miliar dalam 12 bulan|lewat penyelenggara berizin OJK; POJK 17/2025|Pasal.id|https://pasal.id/peraturan/pojk/peraturan-ojk-no-17-tahun-2025/pasal-81
Syarat waralaba|sistem bisnis, terbukti untung, kekayaan intelektual tercatat, dan dukungan berkelanjutan|PP 35/2024|BPK|https://peraturan.bpk.go.id/Details/297489/pp-no-35-tahun-2024
Lapor akuisisi ke KPPU|paling lambat 30 hari kerja|bila aset gabungan lebih dari Rp2,5 triliun atau penjualan gabungan lebih dari Rp5 triliun|LegalMP|https://legalmp.id/artikel/hukum/notifikasi-merger-kppu-syarat-batas-waktu-dan-prosedurnya/
UU Pelindungan Ketenagakerjaan|mengatur kontrak kerja, upah minimum, dan pesangon|UU 27/2026, diundangkan 28 Oktober 2026|CNBC Indonesia|https://www.cnbcindonesia.com/entrepreneur/20261107145202-25-783186/uu-pelindungan-ketenagakerjaan-terbit-ada-aturan-baru-cuti-pesangon
Free float saat IPO|minimal 25%, 20%, atau 15% saham|untuk kapitalisasi di bawah Rp5 triliun, Rp5 sampai Rp50 triliun, dan di atas Rp50 triliun; sejak 31 Maret 2026|ANTARA|https://www.antaranews.com/berita/5397902/perketat-ipo-bei-resmi-rilis-aturan-free-float-bagi-calon-emiten
Syarat papan utama BEI|sudah beroperasi 36 bulan dan punya laporan auditan 3 tahun|papan pengembangan dan akselerasi lebih ringan; syarat keuangan diperketat sejak 9 Oktober 2026|BEI|https://gopublic.idx.co.id/how-to-ipo/
Lama proses IPO|sekitar 3 sampai 4 bulan sejak pendaftaran|persiapan internal 3 sampai 12 bulan; panduan BEI 2024|BEI|https://gopublic.idx.co.id/media/1463/bei_panduanipo_bahasa_rev-may-2024.pdf
IPO di BEI|9 perusahaan dengan dana Rp2,57 triliun|sepanjang 2026; tahun 2025 ada 26 perusahaan dengan Rp18,11 triliun|periskop.id|https://periskop.id/pasar-modal/20261229/target-ipo-bei-dipangkas-70-realisasi-2026-tetap-tak-capai-sasaran
Usaha yang bertahan 10 tahun|34,7%|usaha di Amerika Serikat yang berdiri 2013 dan masih berjalan pada 2023|BLS|https://www.bls.gov/opub/ted/2024/34-7-percent-of-business-establishments-born-in-2013-were-still-operating-in-2023.htm
Penyebab startup tutup|kehabisan modal 70%, produk tidak cocok dengan pasar 43%|satu startup bisa punya beberapa sebab; 431 startup yang tutup sejak 2023|CB Insights|https://www.cbinsights.com/research/startup-failure-reasons-top
Sritex|pailit 21 Oktober 2024, tutup 1 Maret 2025|lebih dari 10.000 pekerja terkena PHK|detikFinance|https://finance.detik.com/berita-ekonomi-bisnis/d-7800897/raksasa-tekstil-sritex-tumbang-lebih-dari-10-ribu-pekerja-kena-phk
WeWork|dari nilai US$47 miliar menjadi pailit|Januari 2019 sampai November 2023|NPR|https://www.npr.org/2023/11/06/1209917988/wework-bankruptcy
eFishery|melaporkan pendapatan US$752 juta, diperkirakan hanya US$157 juta|sembilan bulan pertama 2024, draf audit forensik|TechNode Global|https://technode.global/2025/01/22/indonesias-efishery-unicorn-allegedly-faked-most-of-its-sales-report/
Kodak|purwarupa kamera digital 1975, pailit Januari 2012|dibuat insinyurnya sendiri, tetapi tidak dijadikan bisnis utama|IPWatchdog|https://ipwatchdog.com/2014/11/01/the-rise-and-fall-of-the-company-that-invented-digital-cameras/
Theranos|pernah dinilai sekitar US$9 miliar, mengumumkan pembubaran September 2018|alat tes darahnya tidak bekerja seperti yang dijanjikan|Al Jazeera|https://www.aljazeera.com/news/2022/1/4/elizabeth-holmes-the-rise-and-fall-of-the-theranos-founder
`);
