/* Jagat Ekonomi: aplikasi.
   Satu cerita di semua tingkat: segelas es kopi susu Rp25.000 buatan PT Seduh Raya Tbk (fiktif),
   tempat Rani bekerja sebagai barista. Materi ada di js/data.js; berkas ini tidak menambah angka atau hubungan. */
"use strict";

(() => {
  /* =====================================================================
     1. Alat bantu
     ===================================================================== */
  const NS = "http://www.w3.org/2000/svg";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const kapital = s => s.charAt(0).toUpperCase() + s.slice(1);
  const ribuan = n => Math.round(n).toLocaleString("id-ID");
  const rp = n => "Rp" + ribuan(n);
  const tunggu = ms => new Promise(r => setTimeout(r, ms));
  const tenang = matchMedia("(prefers-reduced-motion: reduce)");
  const acak = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* =====================================================================
     2. Data
     ===================================================================== */
  const URUT = TINGKAT.map(t => t.id);
  const WARNA = [
    { utama: "#14532D", tinta: "#111111", kertas: "#FFFFFF" },
    { utama: "#15803D", tinta: "#111111", kertas: "#FFFFFF" },
    { utama: "#1E9E50", tinta: "#111111", kertas: "#FFFFFF" },
    { utama: "#4D7C0F", tinta: "#111111", kertas: "#FFFFFF" },
    { utama: "#047857", tinta: "#111111", kertas: "#FFFFFF" },
    { utama: "#262626", tinta: "#111111", kertas: "#FFFFFF" },
  ];
  const KELOPAK = [36, 28, 20, 14, 9, 5];
  const PINTU = [[60, 56], [56, 58], [62, 50], [66, 62], [54, 60]]; // letak pintu tiap adegan, persen
  const K = 0.2;
  const R_PINTU = 13.6;

  const K_ID = {};
  const PER_TINGKAT = URUT.map(() => []);
  KONSEP.forEach(k => {
    k.t = Number(k.tingkat);
    k.px = Number(k.x);
    k.py = Number(k.y);
    const daftar = PER_TINGKAT[k.t];
    k.urutan = daftar ? daftar.length : 0;
    if (daftar) daftar.push(k);
    K_ID[k.id] = k;
  });
  const KELUAR_DARI = {}, MASUK_KE = {};
  HUBUNGAN.forEach(h => {
    (KELUAR_DARI[h.dari] ||= []).push(h);
    (MASUK_KE[h.ke] ||= []).push(h);
  });
  const cariHub = (a, b) => HUBUNGAN.find(h => h.dari === a && h.ke === b);
  const angkaTanda = t => (t === "+" ? 1 : t === "-" ? -1 : 0);
  const punyaLabel = id => !!(K_ID[id] && K_ID[id].naik && K_ID[id].turun);
  const label = (id, arah) => (arah > 0 ? K_ID[id].naik : K_ID[id].turun);
  const TANDA_TEKS = { "+": "+ searah", "-": "− berlawanan", "~": "~ tergantung keadaan" };
  const JENIS_TEKS = { U: "uang", B: "barang dan tenaga", A: "aturan", H: "harapan dan informasi" };

  // Angka nyata (FAKTA) yang menempel pada konsep, dicocokkan dengan nama baris FAKTA.
  const FAKTA_KONSEP = {
    fed: ["Bunga The Fed"], kurs: ["Kurs acuan JISDOR"], komoditas: ["Harga minyak"],
    pdb: ["PDB Indonesia", "PDB per orang"], inflasi: ["Inflasi"], nganggur: ["Pengangguran"],
    bunga: ["BI-Rate"], belanja: ["Porsi belanja rumah tangga"],
    anggaran: ["Pajak penghasilan badan", "Pajak restoran (PBJT)"], laba: ["Pajak penghasilan badan"],
  };
  const fakta = nama => FAKTA.find(f => f.nama.toLowerCase() === nama.toLowerCase());
  const htmlFakta = f => f ? `<p class="fakta"><strong>${esc(f.nama)}: ${esc(f.nilai)}</strong> (${esc(f.per)}). ` +
    `<a href="${esc(f.url)}" target="_blank" rel="noopener">Sumber: ${esc(f.sumber)}</a></p>` : "";
  const FIKTIF = ' <span class="tanda-fiktif">contoh fiktif</span>';

  // RIAK: "a:naik>b>c; b>d". Arah berikutnya = arah sekarang x tanda hubungan.
  function uraiRiak(r) {
    const arah = {}, langkah = [];
    r.jalur.split(";").forEach(cabang => {
      const token = cabang.trim().split(">").map(s => s.trim());
      token.forEach((tok, i) => {
        const [id, awal] = tok.split(":");
        if (i === 0) {
          if (awal) { const a = awal === "naik" ? 1 : -1; arah[id] = a; langkah.push({ awal: true, ke: id, arah: a }); }
          return;
        }
        const dari = token[i - 1].split(":")[0];
        const h = cariHub(dari, id);
        const arahDari = arah[dari] ?? 1;
        const a = arahDari * angkaTanda(h && h.tanda);
        const tutup = id in arah; // konsep yang muncul lagi tidak dihitung ulang
        if (!tutup) arah[id] = a;
        langkah.push({ awal: false, dari, ke: id, h, arah: a, arahDari, tutup });
      });
    });
    return langkah;
  }

  function periksaData() {
    const salah = [];
    const ids = new Set();
    KONSEP.forEach(k => {
      if (ids.has(k.id)) salah.push(`KONSEP: id ganda "${k.id}"`);
      ids.add(k.id);
      if (!(k.t >= 0 && k.t < URUT.length)) salah.push(`KONSEP "${k.id}": tingkat "${k.tingkat}" tidak dikenal`);
      if (Number.isNaN(k.px) || Number.isNaN(k.py)) salah.push(`KONSEP "${k.id}": koordinat bukan angka`);
      if (!!k.naik !== !!k.turun) salah.push(`KONSEP "${k.id}": label naik dan turun harus ada berdua`);
    });
    PER_TINGKAT.forEach((d, i) => { if (d.length !== 6) salah.push(`Tingkat "${URUT[i]}" punya ${d.length} konsep, seharusnya 6`); });
    const ada = (id, asal) => { if (!ids.has(id)) salah.push(`${asal}: id "${id}" tidak ada di KONSEP`); };
    HUBUNGAN.forEach((h, i) => {
      ada(h.dari, `HUBUNGAN baris ${i + 1}`);
      ada(h.ke, `HUBUNGAN baris ${i + 1}`);
      if (!["+", "-", "~"].includes(h.tanda)) salah.push(`HUBUNGAN ${h.dari}>${h.ke}: tanda "${h.tanda}" tidak dikenal`);
      if (!JENIS_TEKS[h.jenis]) salah.push(`HUBUNGAN ${h.dari}>${h.ke}: jenis "${h.jenis}" tidak dikenal`);
    });
    RIAK.forEach(r => r.jalur.split(";").forEach(c => {
      const tok = c.trim().split(">").map(s => s.trim().split(":")[0]);
      tok.forEach(id => ada(id, `RIAK "${r.judul}"`));
      for (let i = 1; i < tok.length; i++) {
        const h = cariHub(tok[i - 1], tok[i]);
        if (!h) salah.push(`RIAK "${r.judul}": langkah ${tok[i - 1]} > ${tok[i]} tidak ada di HUBUNGAN`);
        else if (h.tanda === "~") salah.push(`RIAK "${r.judul}": langkah ${tok[i - 1]} > ${tok[i]} bertanda ~`);
      }
    }));
    CERITA.forEach((c, i) => ada(c.konsep, `CERITA langkah ${i + 1}`));
    STRUK.forEach(s => ada(s.konsep, `STRUK "${s.baris}"`));
    JEMBATAN.forEach(j => [j.a, j.b].forEach(t => { if (!URUT.includes(t)) salah.push(`JEMBATAN: tingkat "${t}" tidak dikenal`); }));
    Object.values(FAKTA_KONSEP).flat().forEach(n => { if (!fakta(n)) salah.push(`FAKTA "${n}" tidak ditemukan`); });
    BAGIAN_BELAJAR.forEach(b => {
      if (!JALUR_BELAJAR.some(j => j.id === b.jalur)) salah.push(`BAGIAN_BELAJAR "${b.id}": jalur "${b.jalur}" tidak dikenal`);
      if (!["Dasar", "Menengah", "Lanjut"].includes(b.level)) salah.push(`BAGIAN_BELAJAR "${b.id}": level "${b.level}" tidak dikenal`);
    });
    const idModul = new Set();
    MODUL.forEach(m => {
      if (idModul.has(m.id)) salah.push(`MODUL: id ganda "${m.id}"`);
      idModul.add(m.id);
      if (m.alat && !ALAT_BELAJAR[m.alat]) salah.push(`MODUL "${m.id}": alat "${m.alat}" tidak dikenal`);
      if (!BAGIAN_BELAJAR.some(b => b.id === m.bagian)) salah.push(`MODUL "${m.id}": bagian "${m.bagian}" tidak dikenal`);
      m.rujukan.split(" ").forEach(k => { if (!SUMBER_BELAJAR.some(x => x.kode === k)) salah.push(`MODUL "${m.id}": rujukan "${k}" tidak ada di SUMBER_BELAJAR`); });
      m.konsep.forEach(id => ada(id, `MODUL "${m.id}"`));
      (m.fakta || []).forEach(n => { if (!fakta(n)) salah.push(`MODUL "${m.id}": FAKTA "${n}" tidak ditemukan`); });
      m.soal.forEach((q, i) => { if (!(q.benar >= 0 && q.benar < q.pilihan.length)) salah.push(`MODUL "${m.id}" soal ${i + 1}: indeks benar di luar pilihan`); });
    });
    salah.forEach(s => console.error("Pemeriksaan data:", s));
    if (!salah.length) console.info(`Pemeriksaan data: tidak ada kesalahan (${KONSEP.length} konsep, ${HUBUNGAN.length} hubungan, ${RIAK.length} riak, ${MODUL.length} pelajaran).`);
    return salah;
  }

  /* =====================================================================
     3. Elemen
     ===================================================================== */
  const akar = document.documentElement;
  const panggung = $(".panggung");
  const adegan = $$(".adegan");
  const panelEl = $("#panel");
  const panelIsi = $("#panel-isi");
  const namaTingkat = $("#nama-tingkat");
  const skalaGelas = $("#skala-gelas");
  const skalaFiktif = $("#skala-fiktif");
  const menu = $("#menu");
  const tombolMenu = $("#tombol-menu");

  /* =====================================================================
     4. Hiasan: roset, anyaman tepi, bola bumi, struk
     ===================================================================== */
  // Kurva r = r0 + a cos(k t + f); n kurva, f bergeser 360/n derajat (8 kurva: 45 derajat). Persen adegan.
  function roset(cx, cy, k, r0 = 12.2, a = 1.3, n = 8) {
    const langkah = Math.max(240, k * 14);
    let hasil = "";
    for (let j = 0; j < n; j++) {
      const f = j * 2 * Math.PI / n;
      let d = "";
      for (let s = 0; s < langkah; s++) {
        const t = s / langkah * 2 * Math.PI;
        const r = r0 + a * Math.cos(k * t + f);
        d += (s ? "L" : "M") + (cx + r * Math.cos(t)).toFixed(2) + " " + (cy + r * Math.sin(t)).toFixed(2);
      }
      hasil += `<path d="${d}Z"/>`;
    }
    return hasil;
  }

  const RAD = Math.PI / 180, R_BUMI = 36, C8 = Math.cos(8 * RAD), S8 = Math.sin(8 * RAD);
  function proyeksi(lat, lon) {
    const f = lat * RAD, l = (lon - 100) * RAD;
    return {
      x: 50 + R_BUMI * Math.cos(f) * Math.sin(l),
      y: 50 - R_BUMI * (C8 * Math.sin(f) - S8 * Math.cos(f) * Math.cos(l)),
      tampak: S8 * Math.sin(f) + C8 * Math.cos(f) * Math.cos(l) > 0,
    };
  }
  function garisBumi(titik) {
    let d = "", pena = false;
    for (const [lat, lon] of titik) {
      const p = proyeksi(lat, lon);
      if (!p.tampak) { pena = false; continue; }
      d += (pena ? "L" : "M") + p.x.toFixed(2) + " " + p.y.toFixed(2);
      pena = true;
    }
    return d;
  }

  function hias() {
    adegan.forEach((el, i) => {
      $(".anyaman", el).innerHTML = roset(50, 50, KELOPAK[i] * 3, 48.2, .7, 4);
      const pintu = $(".pintu", el);
      if (!pintu || !PINTU[i]) return;
      const [x, y] = PINTU[i];
      $(".roset", el).innerHTML = roset(x, y, KELOPAK[i + 1]) + `<circle class="bingkai" cx="${x}" cy="${y}" r="10.35"/>`;
      pintu.style.left = (x - R_PINTU) + "%";
      pintu.style.top = (y - R_PINTU) + "%";
      pintu.addEventListener("click", () => { if (!baruCubit()) ke(i + 1); });
    });

    const dunia = adegan[0];
    $(".cincin-bumi", dunia).innerHTML = roset(50, 50, KELOPAK[0], 40.6, 1.4, 8);
    let jaring = "";
    for (let lat = -75; lat <= 75; lat += 15) {
      const titik = [];
      for (let lon = -180; lon <= 180; lon += 2) titik.push([lat, lon]);
      jaring += `<path${lat === 0 ? ' class="khatulistiwa"' : ""} d="${garisBumi(titik)}"/>`;
    }
    for (let lon = -180; lon < 180; lon += 15) {
      const titik = [];
      for (let lat = -90; lat <= 90; lat += 2) titik.push([lat, lon]);
      jaring += `<path d="${garisBumi(titik)}"/>`;
    }
    $(".jaring", dunia).innerHTML = jaring;

    const KOTA = [["Tokyo", 35.7, 139.7], ["Shanghai", 31.2, 121.5], ["Mumbai", 19.1, 72.9],
      ["Dubai", 25.2, 55.3], ["Nairobi", -1.3, 36.8], ["Sydney", -33.9, 151.2]];
    $(".kota", dunia).innerHTML = KOTA.map(([nama, lat, lon]) => {
      const p = proyeksi(lat, lon);
      if (!p.tampak) return "";
      const kiri = p.x > 62;
      return `<circle cx="${p.x.toFixed(2)}" cy="${p.y.toFixed(2)}" r=".8"/>` +
        `<text x="${(p.x + (kiri ? -1.4 : 1.4)).toFixed(2)}" y="${(p.y + .8).toFixed(2)}"${kiri ? ' text-anchor="end"' : ""}>${nama}</text>`;
    }).join("");
  }

  // Struk besar di adegan transaksi, langsung dari STRUK.
  const BARIS_Y = [];
  const JUMLAH_8 = STRUK.slice(0, 8).reduce((a, s) => a + Number(s.rupiah), 0);
  const JUMLAH_SEMUA = STRUK.reduce((a, s) => a + Number(s.rupiah), 0);
  function gambarStruk() {
    let s = `<text x="50" y="12.5" text-anchor="middle" class="tebal-teks">PT Seduh Raya Tbk</text>` +
      `<text x="50" y="16.5" text-anchor="middle">Es kopi susu, 1 gelas (contoh fiktif)</text>` +
      `<line x1="33" x2="67" y1="19.5" y2="19.5"/>`;
    let y = 24.5;
    STRUK.forEach((b, i) => {
      if (i === 8) {
        s += `<line x1="33" x2="67" y1="${y - 3}" y2="${y - 3}"/>` +
          `<text x="33" y="${y}" class="tebal-teks">Harga kopi</text><text x="67" y="${y}" text-anchor="end" class="tebal-teks">${ribuan(JUMLAH_8)}</text>`;
        y += 5.6;
      }
      s += `<text x="33" y="${y}">${esc(b.baris)}</text><text x="67" y="${y}" text-anchor="end">${ribuan(Number(b.rupiah))}</text>`;
      BARIS_Y[i] = y - .9;
      y += 5.2;
    });
    s += `<line x1="33" x2="67" y1="${y - 2.6}" y2="${y - 2.6}"/>` +
      `<text x="33" y="${y + .6}" class="tebal-teks">Total dibayar</text><text x="67" y="${y + .6}" text-anchor="end" class="tebal-teks">${ribuan(JUMLAH_SEMUA)}</text>`;
    $("#transaksi .struk-teks").innerHTML = s;
  }

  /* =====================================================================
     5. Titik konsep di adegan
     ===================================================================== */
  function buatTitik() {
    adegan.forEach((el, i) => {
      PER_TINGKAT[i].forEach(k => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "titik" + (k.py > 78 ? " label-atas" : "");
        b.dataset.id = k.id;
        b.style.left = k.px + "%";
        b.style.top = k.py + "%";
        b.setAttribute("aria-pressed", "false");
        b.innerHTML = `<span class="titik-label">${esc(k.nama)}</span>`;
        b.addEventListener("click", () => {
          location.hash = konsepAktif === k.id && tampilan() === "jelajah" ? `#/${URUT[i]}` : `#/${URUT[i]}/${k.id}`;
        });
        el.insertBefore(b, $(".pintu", el));
      });
    });
  }

  // Label paling lebar 104px; digeser ke dalam kalau akan terpotong.
  function geserLabel(wadah, selektor, lebarWadah) {
    $$(selektor, wadah).forEach(lab => {
      lab.style.setProperty("--gx", "0px");
      const tombol = lab.parentElement;
      const w = lab.offsetWidth;
      const cx = parseFloat(tombol.style.left) / 100 * lebarWadah;
      let gx = 0;
      if (cx - w / 2 < 4) gx = 4 - (cx - w / 2);
      else if (cx + w / 2 > lebarWadah - 4) gx = lebarWadah - 4 - (cx + w / 2);
      lab.style.setProperty("--gx", gx.toFixed(1) + "px");
    });
  }
  function aturLabel() {
    adegan.forEach(el => { if (el.offsetWidth) geserLabel(el, ".titik-label", el.offsetWidth); });
    const wp = $("#peta-wadah");
    if (wp.offsetWidth) geserLabel(wp, ".peta-label", wp.offsetWidth);
  }

  /* =====================================================================
     6. Rel kedalaman dan tombol zoom
     ===================================================================== */
  const rel = $("#rel-titik");
  rel.innerHTML = TINGKAT.map((t, i) =>
    `<li><button class="rel-tombol" type="button" data-i="${i}" style="--warna:${WARNA[i].utama}">` +
    `<span class="butir" aria-hidden="true"></span><span class="rel-nama">${esc(t.nama)}</span></button></li>`).join("");
  const relTombol = $$(".rel-tombol", rel);
  relTombol.forEach(b => b.addEventListener("click", () => ke(Number(b.dataset.i))));
  const tombolMasuk = $("#masuk"), tombolKeluar = $("#keluar");
  tombolMasuk.addEventListener("click", () => geser(1));
  tombolKeluar.addEventListener("click", () => geser(-1));

  /* =====================================================================
     7. Mesin zoom
     ===================================================================== */
  const BIASA = "cubic-bezier(.65,0,.2,1)";
  const MASUK = "linear(0,.056,.124,.207,.309,.434,.586,.772,1)";   // laju tetap saat melompat
  const KELUAR = "linear(0,.228,.414,.566,.691,.793,.876,.944,1)";
  let kini = 0, sibuk = false;

  function letak(i, n) { // transform adegan i saat kamera di tingkat n
    n = Math.max(i - 2, Math.min(n, i + 1));
    let x = 0, y = 0, s = 1;
    for (let k = i - 1; k >= n; k--) { x = PINTU[k][0] - 50 + x * K; y = PINTU[k][1] - 50 + y * K; s *= K; }
    for (let k = i; k < n; k++) { x = (x - PINTU[k][0] + 50) / K; y = (y - PINTU[k][1] + 50) / K; s /= K; }
    return `translate(${x}%, ${y}%) scale(${s})`;
  }

  function pasang(n) {
    adegan.forEach((el, i) => {
      el.style.transform = letak(i, n);
      el.classList.toggle("kini", i === n);
      el.classList.toggle("tutup", i < n || i > n + 1);
      el.inert = i !== n;
    });
    panggung.dataset.tingkat = adegan[n].id;
    akar.dataset.tingkat = adegan[n].id; // dipakai CSS untuk --kertas dan --lebar
    kini = n;

    const t = TINGKAT[n];
    namaTingkat.textContent = t.nama;
    skalaGelas.textContent = t.gelas;
    skalaFiktif.hidden = !(n >= 2 && n <= 4);
    relTombol.forEach((b, i) => {
      if (i === n) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
      b.setAttribute("aria-label", `${TINGKAT[i].nama}${i === n ? " (sekarang)" : ""}`);
    });
    tombolKeluar.disabled = n === 0;
    tombolMasuk.disabled = n === URUT.length - 1;
    $('#menu a[data-fitur="jelajah"]').href = "#/" + URUT[n];
    perbaruiJudul();
  }

  async function keTingkat(tujuan) {
    if (sibuk || tujuan === kini || !adegan[tujuan]) return;
    sibuk = true;
    const fokusDiPanggung = panggung.contains(document.activeElement);
    const lompat = Math.abs(tujuan - kini) > 1;
    const ms = tenang.matches ? 200 : lompat ? 480 : 900;
    akar.style.setProperty("--t", ms + "ms");
    akar.style.setProperty("--laju", !lompat ? BIASA : tujuan > kini ? MASUK : KELUAR);
    while (kini !== tujuan) {
      pasang(kini + Math.sign(tujuan - kini));
      if (tenang.matches) adegan[kini].animate([{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: "linear" });
      await tunggu(ms);
    }
    sibuk = false;
    if (fokusDiPanggung) ($(".pintu", adegan[kini]) || panggung).focus({ preventScroll: true });
  }

  /* =====================================================================
     8. Benang
     ===================================================================== */
  let nomorTirai = 0;
  const TEPI = { x: 50, y: 0 };
  const pintuAtas = i => ({ x: PINTU[i][0], y: PINTU[i][1] - 10 }); // = tepi atas adegan berikutnya
  const posKonsep = k => ({ x: k.px, y: k.py });
  const satuan = el => 100 / (el.offsetWidth || 400); // satuan SVG per piksel

  function kurva(a, b, lengkung = .18) {
    const dx = b.x - a.x, dy = b.y - a.y;
    const cx = (a.x + b.x) / 2 - dy * lengkung, cy = (a.y + b.y) / 2 + dx * lengkung;
    return `M${a.x.toFixed(2)} ${a.y.toFixed(2)}Q${cx.toFixed(2)} ${cy.toFixed(2)} ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
  }

  // Gaya garis menandai jenis hubungan. Ukuran dalam piksel layar, dikali u (satuan per piksel).
  function goresan(d, jenis, warna, u, kertas) {
    const w = 2 * u;
    if (jenis === "A") return `<path d="${d}" style="stroke:${warna}" stroke-width="${4.6 * u}"/><path d="${d}" style="stroke:${kertas}" stroke-width="${1.8 * u}"/>`;
    if (jenis === "B") return `<path d="${d}" style="stroke:${warna}" stroke-width="${w}" stroke-dasharray="${14 * u} ${8 * u}"/>`;
    if (jenis === "H") return `<path d="${d}" style="stroke:${warna}" stroke-width="${2.8 * u}" stroke-dasharray="${1 * u} ${9 * u}"/>`;
    return `<path d="${d}" style="stroke:${warna}" stroke-width="${w}"/>`;
  }
  const contohGaris = (jenis, warna = "currentColor") =>
    `<svg class="contoh-garis jenis-${jenis}" viewBox="0 0 34 10" aria-hidden="true">${goresan("M1 5H33", jenis, warna, 1, "var(--kertas)")}</svg>`;

  // Benang ditarik 700 ms. Garis putus dan titik-titik ditarik lewat mask supaya polanya tetap.
  function tarik(wadah, d, jenis, warna, { u, kertas, animasi = !tenang.matches, ms = 700, balik = false } = {}) {
    const g = document.createElementNS(NS, "g");
    g.setAttribute("class", "jenis-" + jenis);
    const id = "tirai-" + (++nomorTirai);
    let isi = "";
    if (animasi) {
      isi += `<mask id="${id}" maskUnits="userSpaceOnUse" x="-60" y="-60" width="220" height="220">` +
        `<path d="${d}" fill="none" stroke="#fff" stroke-width="${12 * u}" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="1"/></mask>`;
    }
    isi += `<g${animasi ? ` mask="url(#${id})"` : ""}>${goresan(d, jenis, warna, u, kertas)}</g>`;
    g.innerHTML = isi;
    wadah.appendChild(g);
    const selesai = () => { if (jenis === "U" && g.isConnected) koin(g, d, warna, u, balik); };
    if (!animasi) { selesai(); return Promise.resolve(); }
    const tirai = $("mask path", g);
    const anim = tirai.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
      { duration: ms, easing: "cubic-bezier(.65,0,.2,1)", fill: "forwards" });
    return anim.finished.then(selesai, () => {});
  }

  // Titik koin berjalan searah aliran uang.
  function koin(g, d, warna, u, balik) {
    if (tenang.matches) {
      const p = $("path", g);
      const t = p.getPointAtLength(p.getTotalLength() / 2);
      g.insertAdjacentHTML("beforeend", `<circle cx="${t.x}" cy="${t.y}" r="${2.8 * u}" style="fill:${warna}" stroke="#fff" stroke-width="${.9 * u}"/>`);
      return;
    }
    const arah = balik ? ' keyPoints="1;0" keyTimes="0;1" calcMode="linear"' : "";
    let s = "";
    for (let j = 0; j < 2; j++) {
      s += `<circle r="${2.8 * u}" style="fill:${warna}" stroke="#fff" stroke-width="${.9 * u}">` +
        `<animateMotion dur="2.6s" repeatCount="indefinite" begin="${(j * 1.3).toFixed(1)}s" path="${d}"${arah}/></circle>`;
    }
    g.insertAdjacentHTML("beforeend", s);
  }

  const wadahBenang = i => $(".benang", adegan[i]);
  const opsiAdegan = i => ({ u: satuan(adegan[i]), kertas: WARNA[i].kertas });
  function bersihkanBenang() {
    $$(".benang").forEach(g => g.replaceChildren());
    $$(".titik.terhubung").forEach(b => b.classList.remove("terhubung"));
  }

  // Ketuk satu titik: benang tertarik ke semua konsep yang terhubung.
  // Ke tingkat lebih dalam masuk ke pintu; ke tingkat lebih luar keluar lewat tepi atas.
  function benangKonsep(id) {
    bersihkanBenang();
    const k = K_ID[id], i = k.t;
    const hub = [
      ...(KELUAR_DARI[id] || []).map(h => [h, h.ke, false]),
      ...(MASUK_KE[id] || []).map(h => [h, h.dari, true]),
    ];
    hub.forEach(([h, lain, masuk]) => {
      const o = K_ID[lain];
      const ujung = o.t === i ? posKonsep(o) : o.t > i ? pintuAtas(i) : TEPI;
      if (o.t === i) { const b = $(`.titik[data-id="${lain}"]`, adegan[i]); if (b) b.classList.add("terhubung"); }
      tarik(wadahBenang(i), kurva(posKonsep(k), ujung, masuk ? -.2 : .2), h.jenis, WARNA[o.t].utama, { ...opsiAdegan(i), balik: masuk });
    });
  }

  // Terbang antar tingkat: benang ke pintu atau tepi, kamera berpindah, lalu benang dilanjutkan ke tujuan.
  async function terbang(rencana, tujuanId) {
    const k = K_ID[tujuanId];
    const dari = rencana.adegan ?? K_ID[rencana.asal].t;
    const p0 = rencana.titik ?? posKonsep(K_ID[rencana.asal]);
    const jenis = rencana.jenis || "U";
    const warna = WARNA[k.t].utama;
    bersihkanBenang();
    if (kini !== dari) await keTingkat(dari);
    if (k.t === dari) {
      await tarik(wadahBenang(dari), kurva(p0, posKonsep(k)), jenis, warna, opsiAdegan(dari));
      await tunggu(200);
      return;
    }
    const arah = Math.sign(k.t - dari), masuk = arah > 0;
    await tarik(wadahBenang(dari), kurva(p0, masuk ? pintuAtas(dari) : TEPI), jenis, warna, opsiAdegan(dari));
    for (let s = dari + arah; s !== k.t; s += arah) { // benang menyambung lewat adegan di antaranya
      tarik(wadahBenang(s), kurva(masuk ? TEPI : pintuAtas(s), masuk ? pintuAtas(s) : TEPI, .05), jenis, warna, { ...opsiAdegan(s), animasi: false });
    }
    await keTingkat(k.t);
    await tarik(wadahBenang(k.t), kurva(masuk ? TEPI : pintuAtas(k.t), posKonsep(k)), jenis, warna, opsiAdegan(k.t));
    await tunggu(250);
  }

  // "Tarik benangnya": kamera mundur tanpa henti dari struk sampai Dunia.
  async function tarikBenangnya() {
    bersihkanBenang();
    const warna = WARNA[0].utama;
    await tarik(wadahBenang(5), kurva({ x: 50, y: 84 }, TEPI, .22), "U", warna, opsiAdegan(5));
    for (let s = 4; s >= 0; s--) tarik(wadahBenang(s), kurva(pintuAtas(s), TEPI, .1), "U", warna, { ...opsiAdegan(s), animasi: false });
    jagaBenang = true;
    location.hash = "#/dunia";
  }

  /* =====================================================================
     9. Panel
     ===================================================================== */
  let konsepAktif = null, rencanaTerbang = null, jagaBenang = false, langkahCerita = 1, jelajahSendiri = false;
  const nilaiAlat = { kurs: 18400, bunga: 9, pasok: 100, biji: 0, gaji: 5000000, kebutuhan: 3000000, cicilan: 500000, keinginan: 700000, tabungan: 7000000 };
  const tampilan = () => document.body.dataset.tampilan;

  function htmlHub(h, lain) {
    const o = K_ID[lain], w = WARNA[o.t];
    return `<li><button type="button" class="hub" data-aksi="hub" data-ke="${o.id}" data-jenis="${h.jenis}" style="--warna:${w.utama};--tinta-h:${w.tinta}">` +
      `<span class="hub-kepala">${contohGaris(h.jenis, w.utama)}<span class="hub-nama">${esc(o.nama)}</span><span class="hub-tingkat">${esc(TINGKAT[o.t].nama)}</span></span>` +
      `<span class="hub-tanda">${TANDA_TEKS[h.tanda]} · ${JENIS_TEKS[h.jenis]}</span>` +
      `<span class="hub-mek">${esc(h.mekanisme)}</span></button></li>`;
  }
  const htmlLegenda = () => `<p class="legenda">${Object.entries(JENIS_TEKS).map(([j, t]) => `<span>${contohGaris(j)}${t}</span>`).join("")}</p>`;

  function htmlKonsep(k) {
    const t = TINGKAT[k.t];
    let h = `<button type="button" class="tombol panel-tutup" data-aksi="tutup">Tutup</button>` +
      `<h2 id="judul-konsep" tabindex="-1" style="color:${WARNA[k.t].tinta}">${esc(k.nama)}</h2>` +
      `<p class="di-tingkat">di tingkat ${esc(t.nama)}</p>` +
      `<p>${esc(k.arti)}</p>` +
      `<h3>Contoh kopi</h3><p>${esc(k.kopi)}${/\d/.test(k.kopi) ? FIKTIF : ""}</p>`;
    if (k.naik) h += `<p class="arah-label">Arah naik: <strong>${esc(k.naik)}</strong>. Arah turun: <strong>${esc(k.turun)}</strong>.</p>`;
    else h += `<p class="lensa">Konsep ini lensa berpikir, bukan sebab-akibat.</p>`;
    const mod = MODUL.filter(m => m.konsep.includes(k.id));
    if (mod.length) h += `<h3>Pelajari</h3><ul class="tautan-modul">${mod.map(m => `<li><a href="#/belajar/${m.id}">${esc(m.judul)}</a></li>`).join("")}</ul>`;
    const fk = (FAKTA_KONSEP[k.id] || []).map(fakta).filter(Boolean);
    if (fk.length) h += `<h3>Angka nyata</h3>${fk.map(htmlFakta).join("")}`;
    const keluar = KELUAR_DARI[k.id] || [], masuk = MASUK_KE[k.id] || [];
    h += `<h3>Memengaruhi</h3>` + (keluar.length ? `<ul>${keluar.map(x => htmlHub(x, x.ke)).join("")}</ul>` : `<p>Tidak ada hubungan keluar di peta ini.</p>`);
    h += `<h3>Dipengaruhi oleh</h3>` + (masuk.length ? `<ul>${masuk.map(x => htmlHub(x, x.dari)).join("")}</ul>` : `<p>Tidak ada hubungan masuk di peta ini.</p>`);
    h += `<p class="kecil">Ketuk satu hubungan untuk terbang ke konsep itu.</p>` + htmlLegenda();
    return h;
  }

  function htmlTur() {
    const n = langkahCerita, c = CERITA[n - 1];
    return `<div class="tur"><p class="tur-langkah">Perjalanan Rp25.000 · langkah ${n} dari ${CERITA.length}</p>` +
      `<p class="tur-teks">${esc(c.teks)}</p>` +
      `<div class="baris-tombol"><button type="button" class="tombol" data-aksi="tur-kembali"${n === 1 ? " disabled" : ""}>Kembali</button>` +
      `<button type="button" class="tombol utama" data-aksi="tur-lanjut">${n === CERITA.length ? "Selesai" : "Lanjut"}</button></div></div>`;
  }

  function htmlTingkat(i) {
    const t = TINGKAT[i];
    let h = "";
    if (i === 0 && !jelajahSendiri) {
      h += `<p class="pembuka">Pengeluaranmu adalah pendapatan orang lain. Ikuti uangnya.</p>` +
        `<div class="baris-tombol"><a class="tombol utama" href="#/cerita/1">Mulai dari segelas kopi</a>` +
        `<button type="button" class="tombol" data-aksi="sendiri">Jelajahi sendiri</button></div>`;
    }
    h += `<h2>${esc(t.tanya)}</h2>`;
    h += `<p>Ketuk salah satu dari enam titik untuk membuka penjelasannya${i < 5 ? ", atau ketuk pintu bercincin untuk masuk lebih dalam" : ""}. Roda tetikus, cubitan, tombol + dan −, dan rel kedalaman juga bisa dipakai.</p>`;
    h += ALAT[i].html();
    if (i === 0) {
      h += `<h3>Dari mana skala gelasnya?</h3><p class="kecil">PDB dunia dikali kurs, lalu dibagi Rp25.000 per gelas.</p>` +
        htmlFakta(fakta("PDB dunia")) + htmlFakta(fakta("Kurs acuan JISDOR"));
    }
    if (i === 1) {
      h += `<h3>Dari mana skala gelasnya?</h3><p class="kecil">PDB Indonesia dibagi Rp25.000 per gelas.</p>` + htmlFakta(fakta("PDB Indonesia"));
    }
    return h;
  }

  function renderPanel() {
    let h = "";
    if (tampilan() === "cerita") h += htmlTur();
    h += konsepAktif ? htmlKonsep(K_ID[konsepAktif]) : htmlTingkat(kini);
    panelIsi.innerHTML = h;
    if (!konsepAktif) ALAT[kini].pasang(panelIsi);
    panelEl.scrollTop = 0;
    panelIsi.classList.remove("masuk");
    void panelIsi.offsetWidth;
    panelIsi.classList.add("masuk");
  }

  panelIsi.addEventListener("click", e => {
    const el = e.target.closest("[data-aksi]");
    if (!el) return;
    const aksi = el.dataset.aksi;
    if (aksi === "tutup") location.hash = "#/" + URUT[kini];
    else if (aksi === "hub") {
      const o = K_ID[el.dataset.ke];
      rencanaTerbang = { asal: konsepAktif, jenis: el.dataset.jenis };
      location.hash = `#/${URUT[o.t]}/${o.id}`;
    } else if (aksi === "sendiri") {
      jelajahSendiri = true;
      renderPanel();
      const pertama = $(".titik", adegan[kini]);
      if (pertama) pertama.focus();
    } else if (aksi === "tarik") tarikBenangnya();
    else if (aksi === "struk") {
      const b = STRUK[Number(el.dataset.i)], k = K_ID[b.konsep];
      rencanaTerbang = { adegan: 5, titik: { x: 58, y: BARIS_Y[Number(el.dataset.i)] }, jenis: "U" };
      location.hash = `#/${URUT[k.t]}/${k.id}`;
    } else if (aksi === "tur-lanjut" || aksi === "tur-kembali") {
      const n = langkahCerita, c = CERITA[n - 1];
      const m = aksi === "tur-lanjut" ? n + 1 : n - 1;
      if (m > CERITA.length) { location.hash = `#/${URUT[K_ID[c.konsep].t]}/${c.konsep}`; return; }
      const lain = CERITA[m - 1].konsep;
      const h = cariHub(c.konsep, lain) || cariHub(lain, c.konsep);
      rencanaTerbang = { asal: c.konsep, jenis: h ? h.jenis : "U" };
      location.hash = `#/cerita/${m}`;
    }
  });

  /* =====================================================================
     10. Alat interaktif, satu per tingkat
     ===================================================================== */
  const pasangGeser = (root, id, kunci, tulis) => {
    const input = $("#" + id, root);
    const perbarui = () => { nilaiAlat[kunci] = Number(input.value); tulis(nilaiAlat[kunci], input); };
    input.addEventListener("input", perbarui);
    perbarui();
  };

  function cicilanBulanan(bungaTahun, pokok = 300e6, bulan = 180) {
    const i = bungaTahun / 100 / 12;
    return pokok * i / (1 - Math.pow(1 + i, -bulan));
  }
  function labaPerGelas(perubahan) { // perubahan harga biji, pecahan (0,5 = +50%)
    const sebelumPajak = 2500 - 3000 * perubahan;
    const pajak = sebelumPajak > 0 ? sebelumPajak * .22 : 0;
    return { sebelumPajak, pajak, bersih: sebelumPajak - pajak };
  }
  function anggaranRani(n) {
    const sisa = n.gaji - n.kebutuhan - n.cicilan - n.keinginan;
    const target = 3 * (n.kebutuhan + n.cicilan);
    let bulan = null;
    if (sisa > 0) bulan = n.tabungan >= target ? 0 : Math.ceil((target - n.tabungan) / sisa);
    return { sisa, target, bulan };
  }

  const ALAT = [
    { // 0 Kurs
      html: () => `<div class="alat"><h3>Coba: geser kurs rupiah</h3>
        <label for="alat-kurs">Kurs: <span class="angka" id="kurs-nilai"></span> per dolar AS</label>
        <input type="range" id="alat-kurs" min="15000" max="21000" step="100" value="${nilaiAlat.kurs}">
        <div class="keluaran"><p>Mesin espreso impor US$3.000: <span class="angka" id="kurs-mesin"></span></p>
        <p>Biji kopi ekspor US$5 per kg: <span class="angka" id="kurs-biji"></span></p></div>
        <p class="kecil">Harga mesin dan biji di sini${FIKTIF}. Rupiah melemah: mesin impor makin mahal, eksportir biji menerima lebih banyak rupiah.</p>
        ${htmlFakta(fakta("Kurs acuan JISDOR"))}</div>`,
      pasang: root => pasangGeser(root, "alat-kurs", "kurs", (v, input) => {
        $("#kurs-nilai", root).textContent = rp(v);
        $("#kurs-mesin", root).textContent = rp(3000 * v);
        $("#kurs-biji", root).textContent = rp(5 * v);
        input.setAttribute("aria-valuetext", rp(v) + " per dolar");
      }),
    },
    { // 1 Bunga
      html: () => `<div class="alat"><h3>Coba: geser suku bunga</h3>
        <label for="alat-bunga">Bunga pinjaman: <span class="angka" id="bunga-nilai"></span> setahun</label>
        <input type="range" id="alat-bunga" min="4" max="14" step="0.25" value="${nilaiAlat.bunga}">
        <div class="keluaran"><p>Cicilan bulanan pinjaman Rp300 juta selama 15 tahun: <span class="angka" id="bunga-cicilan"></span></p></div>
        <p class="kecil">Pinjaman ini${FIKTIF}. Rumus: P × i / (1 − (1 + i)<sup>−180</sup>), dengan i = bunga ÷ 12.</p>
        ${htmlFakta(fakta("BI-Rate"))}</div>`,
      pasang: root => pasangGeser(root, "alat-bunga", "bunga", (v, input) => {
        const teks = v.toLocaleString("id-ID", { maximumFractionDigits: 2 }) + "%";
        $("#bunga-nilai", root).textContent = teks;
        $("#bunga-cicilan", root).textContent = rp(cicilanBulanan(v));
        input.setAttribute("aria-valuetext", teks);
      }),
    },
    { // 2 Harga pasar
      html: () => `<div class="alat"><h3>Coba: harga pasar segelas kopi</h3>
        <p class="kecil">Diminta = 500 − 12P, ditawarkan = S + 4P, P dalam ribu rupiah.${FIKTIF}</p>
        <svg class="grafik-pasar" id="grafik-pasar" viewBox="0 0 230 170" role="img" aria-label="Grafik permintaan dan penawaran"></svg>
        <label for="alat-pasok">Pasokan dasar S: <span class="angka" id="pasok-nilai"></span></label>
        <input type="range" id="alat-pasok" min="20" max="180" step="10" value="${nilaiAlat.pasok}">
        <div class="baris-tombol"><button type="button" class="tombol" id="panen-gagal">Panen gagal (S = 60)</button>
        <button type="button" class="tombol" id="panen-normal">Normal (S = 100)</button></div>
        <div class="keluaran"><p>Harga pas: <span class="angka" id="pasar-harga"></span>, <span class="angka" id="pasar-jumlah"></span> gelas</p></div></div>`,
      pasang: root => {
        const input = $("#alat-pasok", root);
        const gambar = S => {
          const P = (500 - S) / 16, Q = 500 - 12 * P;
          const gx = q => 34 + q * .37, gy = p => 146 - p * 3;
          const qs = p => Math.min(500, S + 4 * p);
          const pAtas = Math.min(45, (500 - S) / 4);
          $("#grafik-pasar", root).innerHTML =
            `<path d="M34 6V146H222" fill="none" stroke="currentColor" stroke-width="1"/>` +
            [0, 10, 20, 30, 40].map(p => `<text x="28" y="${gy(p) + 3}" text-anchor="end">${p}</text>`).join("") +
            [0, 100, 200, 300, 400, 500].map(q => `<text x="${gx(q)}" y="158" text-anchor="middle">${q}</text>`).join("") +
            `<text x="36" y="10">harga (ribu Rp)</text><text x="222" y="168" text-anchor="end">gelas</text>` +
            `<path d="M${gx(500)} ${gy(0)}L${gx(0)} ${gy(500 / 12)}" stroke="${WARNA[2].tinta}" stroke-width="2" fill="none"/>` +
            `<path d="M${gx(S)} ${gy(0)}L${gx(qs(pAtas))} ${gy(pAtas)}" stroke="${WARNA[2].utama}" stroke-width="2" stroke-dasharray="7 4" fill="none"/>` +
            `<text x="${gx(40)}" y="${gy(500 / 12) + 12}">diminta</text>` +
            `<text x="${gx(qs(pAtas)) - 4}" y="${gy(pAtas) - 4}" text-anchor="end">ditawarkan</text>` +
            `<path d="M34 ${gy(P)}H${gx(Q)}V146" fill="none" stroke="currentColor" stroke-width=".8" stroke-dasharray="2 3"/>` +
            `<circle cx="${gx(Q)}" cy="${gy(P)}" r="4" fill="#fff" stroke="${WARNA[2].tinta}" stroke-width="2"/>`;
          $("#pasok-nilai", root).textContent = S;
          $("#pasar-harga", root).textContent = rp(P * 1000);
          $("#pasar-jumlah", root).textContent = ribuan(Q);
          input.setAttribute("aria-valuetext", `S ${S}, harga ${rp(P * 1000)}, ${ribuan(Q)} gelas`);
        };
        const perbarui = () => { nilaiAlat.pasok = Number(input.value); gambar(nilaiAlat.pasok); };
        input.addEventListener("input", perbarui);
        $("#panen-gagal", root).addEventListener("click", () => { input.value = 60; perbarui(); });
        $("#panen-normal", root).addEventListener("click", () => { input.value = 100; perbarui(); });
        perbarui();
      },
    },
    { // 3 Laba per gelas
      html: () => `<div class="alat"><h3>Coba: harga biji kopi dan laba per gelas</h3>
        <label for="alat-biji">Perubahan harga biji kopi: <span class="angka" id="biji-nilai"></span></label>
        <input type="range" id="alat-biji" min="-50" max="100" step="10" value="${nilaiAlat.biji}">
        <div class="keluaran"><p>Laba sebelum pajak: <span class="angka" id="laba-sebelum"></span></p>
        <p>Pajak 22%: <span class="angka" id="laba-pajak"></span></p>
        <p>Laba bersih per gelas: <span class="angka" id="laba-bersih"></span></p>
        <p id="laba-ubah"></p></div>
        <p class="kecil">Angka PT Seduh Raya${FIKTIF}. Laba sebelum pajak = Rp2.500 − Rp3.000 × perubahan; pajak hanya kalau hasilnya positif.</p></div>`,
      pasang: root => pasangGeser(root, "alat-biji", "biji", (v, input) => {
        const l = labaPerGelas(v / 100), dasar = labaPerGelas(0).bersih;
        const tanda = v > 0 ? "+" : "";
        $("#biji-nilai", root).textContent = tanda + v + "%";
        $("#laba-sebelum", root).textContent = l.sebelumPajak < 0 ? "rugi " + rp(-l.sebelumPajak) : rp(l.sebelumPajak);
        $("#laba-pajak", root).textContent = rp(l.pajak);
        $("#laba-bersih", root).textContent = l.bersih < 0 ? "rugi " + rp(-l.bersih) : rp(l.bersih);
        const ubah = Math.round((l.bersih - dasar) / dasar * 100);
        $("#laba-ubah", root).textContent = v === 0 ? "Keadaan biasa." : l.bersih < 0 ? "Setiap gelas yang terjual menambah rugi." :
          ubah < 0 ? `Laba turun ${-ubah}% dibanding keadaan biasa.` : `Laba naik ${ubah}% dibanding keadaan biasa.`;
        input.setAttribute("aria-valuetext", `${tanda}${v}%`);
      }),
    },
    { // 4 Anggaran Rani
      html: () => {
        const isian = [["gaji", "Gaji sebulan"], ["kebutuhan", "Kebutuhan"], ["cicilan", "Cicilan"], ["keinginan", "Keinginan"], ["tabungan", "Tabungan awal"]];
        return `<div class="alat"><h3>Coba: anggaran Rani</h3>
          <div class="empat-isian">${isian.map(([k, l]) => `<label>${l}<input type="number" inputmode="numeric" min="0" step="100000" id="ang-${k}" value="${nilaiAlat[k]}"></label>`).join("")}</div>
          <div class="keluaran" id="ang-hasil"></div>
          <p class="kecil">Angka Rani${FIKTIF}. Target dana darurat = 3 × (kebutuhan + cicilan).</p></div>`;
      },
      pasang: root => {
        const kunci = ["gaji", "kebutuhan", "cicilan", "keinginan", "tabungan"];
        const perbarui = () => {
          kunci.forEach(k => { const v = Number($("#ang-" + k, root).value); nilaiAlat[k] = Number.isFinite(v) ? v : 0; });
          const a = anggaranRani(nilaiAlat);
          $("#ang-hasil", root).innerHTML =
            `<p>Sisa sebulan: <span class="angka">${a.sisa < 0 ? "−" + rp(-a.sisa) : rp(a.sisa)}</span></p>` +
            `<p>Target dana darurat: <span class="angka">${rp(a.target)}</span></p>` +
            `<p><strong>${a.bulan === null ? "Target belum bisa dicapai dengan anggaran ini" : a.bulan === 0 ? "Target sudah tercapai." : `Target tercapai dalam ${a.bulan} bulan.`}</strong></p>`;
        };
        kunci.forEach(k => $("#ang-" + k, root).addEventListener("input", perbarui));
        perbarui();
      },
    },
    { // 5 Struk
      html: () => `<div class="alat"><h3>Struk: ketuk satu baris</h3>
        <p class="kecil">Benangnya terbang ke konsep yang menerima uang itu. Struk PT Seduh Raya${FIKTIF}</p>
        <ul class="struk-daftar">${STRUK.map((b, i) => {
          const k = K_ID[b.konsep], w = WARNA[k.t];
          const sela = i === 8 ? `<li class="struk-jumlah"><span>Harga kopi</span><span>${rp(JUMLAH_8)}</span></li>` : "";
          return sela + `<li><button type="button" class="struk-baris" data-aksi="struk" data-i="${i}" style="--warna:${w.utama};--tinta-h:${w.tinta}">` +
            `<span class="nama">${esc(b.baris)}</span><span class="angka">${rp(Number(b.rupiah))}</span>` +
            `<span class="arti">${esc(b.arti)} <span class="ke">Ke ${esc(k.nama)}, ${esc(TINGKAT[k.t].nama)}</span></span></button></li>`;
        }).join("")}<li class="struk-jumlah"><span>Total dibayar</span><span>${rp(JUMLAH_SEMUA)}</span></li></ul>
        <h3>Tarik benangnya</h3><p>Kamera mundur tanpa henti dari struk ini sampai ke Dunia.</p>
        <button type="button" class="tombol utama" data-aksi="tarik">Tarik benangnya</button></div>`,
      pasang: () => {},
    },
  ];

  /* =====================================================================
     11. Alamat dan tampilan
     ===================================================================== */
  const HALAMAN = ["peta", "jembatan", "cermin", "kuis", "belajar"];

  function perbaruiJudul() {
    const t = tampilan();
    const nama = { peta: "Peta cincin", jembatan: "Jembatan", cermin: "Cermin", kuis: "Kuis", cerita: "Perjalanan Rp25.000", belajar: modulAktif === null ? "Belajar" : MODUL[modulAktif].judul }[t];
    const sub = konsepAktif && (t === "jelajah" || t === "cerita") ? K_ID[konsepAktif].nama : TINGKAT[kini].nama;
    document.title = `${nama && t !== "cerita" ? nama : sub} · Jagat Ekonomi`;
  }

  function setTampilan(nama) {
    const lama = tampilan();
    document.body.dataset.tampilan = nama;
    $$(".halaman").forEach(h => { h.hidden = h.id !== "hal-" + nama; });
    $$("#menu a").forEach(a => {
      if (a.dataset.fitur === nama) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    tutupMenu();
    if (lama === "peta" && nama !== "peta") jedaRiak();
    if (lama !== nama) {
      if (HALAMAN.includes(nama)) {
        const j = $(`#hal-${nama} h1`);
        if (j) j.focus({ preventScroll: true });
      } else requestAnimationFrame(aturLabel);
    }
    perbaruiJudul();
  }

  let antrean = Promise.resolve();
  const jadwalkan = () => { antrean = antrean.then(terapkanAlamat).catch(e => console.error(e)); };
  addEventListener("hashchange", jadwalkan);

  const bagianAlamat = () => location.hash.replace(/^#\/?/, "").split("/").map(s => decodeURIComponent(s));

  async function terapkanAlamat() {
    const [a = "", b = "", c = ""] = bagianAlamat();
    if (URUT.includes(a)) {
      let konsep = b && K_ID[b] ? b : null;
      if (b && !konsep) history.replaceState(null, "", "#/" + a);
      if (konsep && URUT[K_ID[konsep].t] !== a) history.replaceState(null, "", `#/${URUT[K_ID[konsep].t]}/${konsep}`);
      setTampilan("jelajah");
      await keJelajah(konsep ? K_ID[konsep].t : URUT.indexOf(a), konsep);
    } else if (a === "cerita") {
      let n = Number(b);
      if (!(n >= 1 && n <= CERITA.length)) { n = 1; history.replaceState(null, "", "#/cerita/1"); }
      langkahCerita = n;
      setTampilan("cerita");
      const id = CERITA[n - 1].konsep;
      await keJelajah(K_ID[id].t, id);
    } else if (HALAMAN.includes(a)) {
      rencanaTerbang = null;
      if (a === "belajar") {
        if (b && M_ID[b] === undefined) history.replaceState(null, "", "#/belajar");
        renderBelajar(M_ID[b]);
      }
      setTampilan(a);
      if (a === "jembatan") tampilJembatan(b, c);
      if (a === "kuis" && !kuis) mulaiKuis();
    } else {
      history.replaceState(null, "", "#/" + URUT[kini]);
      setTampilan("jelajah");
      await keJelajah(kini, null);
    }
  }

  async function keJelajah(i, konsep) {
    const rencana = rencanaTerbang;
    rencanaTerbang = null;
    if (konsep && rencana) await terbang(rencana, konsep);
    else {
      if (!jagaBenang) bersihkanBenang();
      await keTingkat(i);
    }
    jagaBenang = false;
    setKonsep(konsep);
  }

  function setKonsep(id) {
    konsepAktif = id;
    $$(".titik").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.id === id)));
    if (id) benangKonsep(id);
    renderPanel();
    perbaruiJudul();
  }

  function ke(i) {
    if (i < 0 || i >= URUT.length) return;
    const alamat = "#/" + URUT[i];
    if (location.hash !== alamat) location.hash = alamat; else jadwalkan();
  }
  function geser(d) { // dihitung dari alamat, supaya ketukan beruntun tetap terkumpul
    const [a] = bagianAlamat();
    const dasar = URUT.indexOf(a);
    ke((dasar < 0 ? kini : dasar) + d);
  }

  /* Menu (ponsel) */
  function tutupMenu() { menu.classList.remove("buka"); tombolMenu.setAttribute("aria-expanded", "false"); }
  tombolMenu.addEventListener("click", () => {
    const buka = !menu.classList.contains("buka");
    menu.classList.toggle("buka", buka);
    tombolMenu.setAttribute("aria-expanded", String(buka));
    if (buka) $("a", menu).focus();
  });
  menu.addEventListener("click", e => { if (e.target.closest("a")) tutupMenu(); });

  /* =====================================================================
     12. Kendali zoom: roda, cubit, papan ketik
     ===================================================================== */
  let kumpulan = 0, kunciRoda = false, jedaRoda = 0;
  panggung.addEventListener("wheel", e => {
    e.preventDefault();
    clearTimeout(jedaRoda);
    jedaRoda = setTimeout(() => { kunciRoda = false; kumpulan = 0; }, 200);
    if (kunciRoda || sibuk) return;
    kumpulan += e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? 800 : 1);
    if (Math.abs(kumpulan) >= 120) {
      geser(kumpulan < 0 ? 1 : -1); // roda ke atas = masuk
      kumpulan = 0;
      kunciRoda = true;
    }
  }, { passive: false });

  const jari = new Map();
  let jarakAwal = 0, waktuCubit = -1e9;
  const jarak = () => { const [a, b] = [...jari.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  const baruCubit = () => performance.now() - waktuCubit < 400;
  panggung.addEventListener("pointerdown", e => {
    jari.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (jari.size === 2) { jarakAwal = jarak(); waktuCubit = performance.now(); }
  });
  panggung.addEventListener("pointermove", e => {
    if (!jari.has(e.pointerId)) return;
    jari.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (jari.size !== 2 || !jarakAwal) return;
    waktuCubit = performance.now();
    const rasio = jarak() / jarakAwal;
    if (rasio > 1.25 || rasio < 0.8) {
      if (!sibuk) geser(rasio > 1 ? 1 : -1);
      jarakAwal = jarak();
    }
  });
  const lepasJari = e => { jari.delete(e.pointerId); if (jari.size < 2) jarakAwal = 0; };
  panggung.addEventListener("pointerup", lepasJari);
  panggung.addEventListener("pointercancel", lepasJari);
  panggung.addEventListener("click", e => { if (baruCubit()) { e.stopPropagation(); e.preventDefault(); } }, true);

  addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (menu.classList.contains("buka")) { tutupMenu(); tombolMenu.focus(); return; }
      if (konsepAktif && tampilan() === "jelajah") location.hash = "#/" + URUT[kini];
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (tampilan() !== "jelajah" && tampilan() !== "cerita") return;
    if (e.target.closest && e.target.closest("input, textarea, select, [contenteditable]")) return;
    if (e.key === "+" || e.key === "=") { e.preventDefault(); geser(1); }
    else if (e.key === "-" || e.key === "_") { e.preventDefault(); geser(-1); }
  });

  /* =====================================================================
     13. Peta cincin, efek riak, cari hubungan
     ===================================================================== */
  const R_CINCIN = [46, 39.5, 33, 26.5, 20, 13];
  const posPeta = k => {
    const a = (60 * k.urutan + (k.t % 2 ? 30 : 0)) * RAD, r = R_CINCIN[k.t];
    return { x: 50 + r * Math.sin(a), y: 50 - r * Math.cos(a) };
  };
  const wadahPeta = $("#peta-wadah");
  const sorotPeta = $(".peta-sorot", wadahPeta);
  const tombolPeta = {};
  let modePeta = "riak";

  function siapkanPeta() {
    $(".peta-cincin", wadahPeta).innerHTML = R_CINCIN.map((r, i) =>
      `<circle cx="50" cy="50" r="${r}" style="stroke:${WARNA[i].utama}"/>`).join("");
    $(".peta-semua", wadahPeta).innerHTML = HUBUNGAN.map(h =>
      `<path d="${kurva(posPeta(K_ID[h.dari]), posPeta(K_ID[h.ke]), .1)}"/>`).join("");
    KONSEP.forEach(k => {
      const p = posPeta(k);
      const b = document.createElement("button");
      b.type = "button";
      b.className = "peta-titik" + (p.y > 75 ? " label-atas" : "");
      b.dataset.id = k.id;
      b.style.left = p.x + "%";
      b.style.top = p.y + "%";
      b.style.setProperty("--warna", WARNA[k.t].utama);
      b.setAttribute("aria-label", `${k.nama}, ${TINGKAT[k.t].nama}`);
      b.innerHTML = `<span class="peta-label">${esc(k.nama)}</span>`;
      b.addEventListener("click", () => ketukPeta(k.id));
      wadahPeta.appendChild(b);
      tombolPeta[k.id] = b;
    });
    $("#peta-legenda").innerHTML = TINGKAT.map((t, i) =>
      `<span><i style="border-color:${WARNA[i].utama}"></i>${esc(t.nama)}</span>`).join("");

    $("#daftar-riak").innerHTML = RIAK.map((r, i) =>
      `<li><button type="button" data-riak="${i}" aria-pressed="false">${esc(r.judul)}</button></li>`).join("");
    $("#daftar-riak").addEventListener("click", e => { const b = e.target.closest("[data-riak]"); if (b) pilihRiak(Number(b.dataset.riak)); });
    $("#riak-jeda").addEventListener("click", () => { if (!riak) return; if (riak.berjalan) jedaRiak(); else { riak.berjalan = riak.idx < riak.langkah.length; perbaruiPemutar(); jadwalRiak(); } });
    $("#riak-langkah").addEventListener("click", () => { if (!riak) return; jedaRiak(); jalankanLangkah(); });
    $("#riak-ulang").addEventListener("click", () => { if (riak) pilihRiak(riak.i); });

    const opsi = TINGKAT.map((t, i) => `<optgroup label="${esc(t.nama)}">${PER_TINGKAT[i].map(k => `<option value="${k.id}">${esc(k.nama)}</option>`).join("")}</optgroup>`).join("");
    $("#cari-a").innerHTML = `<option value="">Pilih konsep</option>` + opsi;
    $("#cari-b").innerHTML = `<option value="">Pilih konsep</option>` + opsi;
    $("#cari-a").addEventListener("change", jalankanCari);
    $("#cari-b").addEventListener("change", jalankanCari);
    $("#mode-riak").addEventListener("click", () => gantiMode("riak"));
    $("#mode-cari").addEventListener("click", () => gantiMode("cari"));
  }

  function gantiMode(m) {
    modePeta = m;
    $("#mode-riak").setAttribute("aria-pressed", String(m === "riak"));
    $("#mode-cari").setAttribute("aria-pressed", String(m === "cari"));
    $("#peta-riak").hidden = m !== "riak";
    $("#peta-cari").hidden = m !== "cari";
    jedaRiak();
    bersihPeta();
    if (m === "cari") jalankanCari();
  }

  function bersihPeta() {
    sorotPeta.replaceChildren();
    Object.values(tombolPeta).forEach(b => {
      b.classList.remove("sorot", "terpilih", "menutup", "denyut", "tampil-label");
      const panah = $(".peta-arah", b);
      if (panah) panah.remove();
    });
  }
  const sorot = (id, kelas = "sorot") => { const b = tombolPeta[id]; b.classList.add(kelas, "tampil-label"); return b; };
  function garisPeta(dari, ke, jenis, animasi = !tenang.matches, ms = 600) {
    return tarik(sorotPeta, kurva(posPeta(K_ID[dari]), posPeta(K_ID[ke]), .1), jenis, WARNA[K_ID[ke].t].utama,
      { u: satuan(wadahPeta), kertas: "var(--kertas)", animasi, ms });
  }
  function denyut(b) { b.classList.remove("denyut"); void b.offsetWidth; b.classList.add("denyut"); }
  function pasangArah(id, arah) {
    const b = tombolPeta[id];
    let panah = $(".peta-arah", b);
    if (!panah) { panah = document.createElement("span"); panah.className = "peta-arah"; panah.setAttribute("aria-hidden", "true"); b.appendChild(panah); }
    panah.textContent = arah > 0 ? "▲" : "▼";
  }

  function ketukPeta(id) {
    if (modePeta === "cari") {
      const a = $("#cari-a"), b = $("#cari-b");
      if (!a.value || b.value) { a.value = id; b.value = ""; } else b.value = id;
      jalankanCari();
    } else {
      tombolPeta[id].classList.toggle("tampil-label");
    }
  }

  // Efek riak: 900 ms per langkah; titik berdenyut sekali, lalu tanda naik atau turun muncul.
  let riak = null;
  function pilihRiak(i) {
    jedaRiak();
    bersihPeta();
    riak = { i, langkah: uraiRiak(RIAK[i]), idx: 0, berjalan: true, timer: 0 };
    $$("#daftar-riak [data-riak]").forEach(b => b.setAttribute("aria-pressed", String(Number(b.dataset.riak) === i)));
    $("#log-riak").innerHTML = "";
    $("#catatan-riak").hidden = true;
    $("#pemutar").hidden = false;
    jalankanLangkah();
    jadwalRiak();
  }
  function jadwalRiak() {
    if (!riak) return;
    clearTimeout(riak.timer);
    if (riak.berjalan && riak.idx < riak.langkah.length) riak.timer = setTimeout(() => { jalankanLangkah(); jadwalRiak(); }, 900);
  }
  function jedaRiak() { if (riak) { riak.berjalan = false; clearTimeout(riak.timer); perbaruiPemutar(); } }
  function perbaruiPemutar() {
    if (!riak) return;
    const habis = riak.idx >= riak.langkah.length;
    $("#riak-jeda").textContent = riak.berjalan ? "Jeda" : "Lanjutkan";
    $("#riak-jeda").disabled = habis;
    $("#riak-langkah").disabled = habis;
  }
  function jalankanLangkah() {
    if (!riak || riak.idx >= riak.langkah.length) return;
    const L = riak.langkah[riak.idx++];
    const li = document.createElement("li");
    const munculkan = () => {
      const b = sorot(L.ke);
      denyut(b);
      setTimeout(() => {
        if (L.tutup) b.classList.add("menutup"); else pasangArah(L.ke, L.arah);
      }, tenang.matches ? 0 : 400);
    };
    if (L.awal) {
      li.innerHTML = `<strong>Kejadian awal:</strong> ${esc(kapital(label(L.ke, L.arah)))}.`;
      munculkan();
    } else {
      li.innerHTML = `${esc(kapital(label(L.dari, L.arahDari)))}, cenderung <strong>${esc(label(L.ke, L.arah))}</strong>. ` +
        `<span class="kecil">${esc(L.h.mekanisme)}</span>` +
        (L.tutup ? ` <span class="menutup-teks">Lingkaran menutup: ${esc(K_ID[L.ke].nama)} sudah terkena di langkah sebelumnya, jadi tidak dihitung ulang.</span>` : "");
      garisPeta(L.dari, L.ke, L.h.jenis, !tenang.matches, 450).then(munculkan);
    }
    $("#log-riak").appendChild(li);
    li.scrollIntoView({ block: "nearest" });
    if (riak.idx >= riak.langkah.length) {
      riak.berjalan = false;
      tampilCatatan(RIAK[riak.i]);
    }
    perbaruiPemutar();
  }
  // Catatan riak. Kalimat "Tampilkan bersama FAKTA ..." dibaca sebagai perintah: FAKTA yang disebut ditampilkan.
  function tampilCatatan(r) {
    let catatan = r.catatan, faktaIkut = [];
    const m = catatan.match(/^Tampilkan bersama FAKTA (.+?)\.\s*/);
    if (m) {
      catatan = catatan.slice(m[0].length);
      faktaIkut = m[1].split(/,\s*(?:dan\s+)?|\s+dan\s+/).map(s => fakta(s.trim())).filter(Boolean);
    }
    const el = $("#catatan-riak");
    el.innerHTML = `<p><strong>Catatan:</strong> ${esc(catatan)}</p>` + faktaIkut.map(htmlFakta).join("");
    el.hidden = false;
  }

  // Cari hubungan: BFS searah A ke B dan B ke A, pilih yang lebih pendek (seri: A ke B). Kalau gagal, abaikan arah.
  function bfs(a, b, searah = true) {
    const asal = { [a]: null }, antri = [a];
    while (antri.length) {
      const n = antri.shift();
      if (n === b) break;
      const tetangga = (KELUAR_DARI[n] || []).map(h => [h.ke, h]);
      if (!searah) tetangga.push(...(MASUK_KE[n] || []).map(h => [h.dari, h]));
      for (const [m, h] of tetangga) if (!(m in asal)) { asal[m] = { n, h }; antri.push(m); }
    }
    if (!(b in asal)) return null;
    const jalur = [];
    for (let m = b; m !== a; m = asal[m].n) jalur.unshift({ dari: asal[m].n, ke: m, h: asal[m].h });
    return jalur;
  }
  function cariJalur(a, b) {
    const ab = bfs(a, b), ba = bfs(b, a);
    if (ab && (!ba || ab.length <= ba.length)) return { jalur: ab, searah: true, terbalik: false };
    if (ba) return { jalur: ba, searah: true, terbalik: true, abAda: !!ab };
    const bebas = bfs(a, b, false);
    return bebas ? { jalur: bebas, searah: false, terbalik: false } : null;
  }
  function kalimatJalur(hasil) {
    const { jalur, searah } = hasil;
    const simpul = [jalur[0].dari, ...jalur.map(s => s.ke)];
    if (searah && punyaLabel(simpul[0]) && jalur.every(s => s.h.tanda !== "~" && punyaLabel(s.ke))) {
      let arah = 1;
      const teks = [label(simpul[0], 1)];
      jalur.forEach(s => { arah *= angkaTanda(s.h.tanda); teks.push(label(s.ke, arah)); });
      return { teks: kapital(teks.join(", ")) + ".", simpul };
    }
    return { teks: simpul.map(id => K_ID[id].nama).join(searah ? " → " : " — "), simpul };
  }
  function jalankanCari() {
    bersihPeta();
    const a = $("#cari-a").value, b = $("#cari-b").value, out = $("#hasil-cari");
    if (a) sorot(a, "terpilih");
    if (b) sorot(b, "terpilih");
    if (!a || !b) { out.innerHTML = ""; return; }
    if (a === b) { out.innerHTML = "<p>Pilih dua konsep yang berbeda.</p>"; return; }
    const hasil = cariJalur(a, b);
    if (!hasil) { out.innerHTML = "<p>Tidak ada jalur di antara keduanya di peta ini.</p>"; return; }
    const { teks, simpul } = kalimatJalur(hasil);
    const A = K_ID[a].nama, B = K_ID[b].nama;
    let catatan = "";
    if (hasil.terbalik) catatan = hasil.abAda ? `Jalur searah dari ${B} ke ${A} lebih pendek, jadi itu yang ditampilkan.` : `Tidak ada jalur searah dari ${A} ke ${B}. Yang ada justru dari ${B} ke ${A}.`;
    if (!hasil.searah) catatan = "Tidak ada jalur searah di antara keduanya. Ini jalur tanpa memperhatikan arah.";
    out.innerHTML = `<h3>${hasil.jalur.length} langkah</h3>` + (catatan ? `<p class="kecil">${esc(catatan)}</p>` : "") +
      `<p class="rantai">${esc(teks)}</p>` +
      `<p class="kecil">Simpul: ${simpul.map(id => esc(K_ID[id].nama)).join(", ")}.</p>` +
      `<ol class="langkah-cari">${hasil.jalur.map(s => `<li><strong>${esc(K_ID[s.h.dari].nama)} → ${esc(K_ID[s.h.ke].nama)}</strong> (${TANDA_TEKS[s.h.tanda]}): ${esc(s.h.mekanisme)}</li>`).join("")}</ol>` +
      `<p class="kecil">Buka di Jelajah: <a href="#/${URUT[K_ID[a].t]}/${a}">${esc(A)}</a>, <a href="#/${URUT[K_ID[b].t]}/${b}">${esc(B)}</a></p>`;
    simpul.forEach(id => sorot(id));
    hasil.jalur.forEach((s, i) => setTimeout(() => garisPeta(s.h.dari, s.h.ke, s.h.jenis), tenang.matches ? 0 : i * 300));
  }

  /* =====================================================================
     14. Jembatan
     ===================================================================== */
  function siapkanJembatan() {
    const opsi = TINGKAT.map(t => `<option value="${t.id}">${esc(t.nama)}</option>`).join("");
    const a = $("#jembatan-a"), b = $("#jembatan-b");
    a.innerHTML = opsi;
    b.innerHTML = opsi;
    const ubah = () => { location.hash = `#/jembatan/${a.value}/${b.value}`; };
    a.addEventListener("change", ubah);
    b.addEventListener("change", ubah);
    $("#hasil-jembatan").addEventListener("click", e => {
      const el = e.target.closest("[data-ke]");
      if (el) location.hash = `#/${URUT[K_ID[el.dataset.ke].t]}/${el.dataset.ke}`;
    });
  }
  function tampilJembatan(a, b) {
    if (!URUT.includes(a)) a = "negara";
    if (!URUT.includes(b)) b = "perusahaan";
    $("#jembatan-a").value = a;
    $("#jembatan-b").value = b;
    const out = $("#hasil-jembatan");
    if (a === b) { out.innerHTML = "<p>Pilih dua tingkat yang berbeda.</p>"; return; }
    const ia = URUT.indexOf(a), ib = URUT.indexOf(b), ta = TINGKAT[ia], tb = TINGKAT[ib], wa = WARNA[ia], wb = WARNA[ib];
    const j = JEMBATAN.find(x => (x.a === a && x.b === b) || (x.a === b && x.b === a));
    if (!j) { out.innerHTML = "<p>Belum ada jembatan untuk pasangan ini.</p>"; return; }
    const aKeB = j.a === a ? j.aKeB : j.bKeA, bKeA = j.a === a ? j.bKeA : j.aKeB;
    const gantungan = [72, 100, 130, 160, 190, 220, 248].map(x => { const t = (x - 32) / 256, y = 18 + 112 * t * (1 - t); return `<path d="M${x} ${y.toFixed(1)}V50"/>`; }).join("");
    const gambar = `<svg class="gambar-jembatan" viewBox="0 0 320 120" role="img" aria-label="Jembatan dua lajur antara ${esc(ta.nama)} dan ${esc(tb.nama)}">
      <g fill="none" stroke-width="1">
        <path d="M32 18Q160 74 288 18" stroke="${wa.tinta}" stroke-width=".8"/>
        <g stroke="${wa.tinta}" stroke-width=".5">${gantungan}</g>
        <rect x="20" y="14" width="24" height="96" fill="#fff" stroke="${wa.tinta}"/>
        <rect x="276" y="14" width="24" height="96" fill="#fff" stroke="${wb.tinta}"/>
        <path d="M44 50H276M44 90H276" stroke="${wa.tinta}"/>
        <path d="M44 70H276" stroke="${wa.tinta}" stroke-dasharray="6 5" stroke-width=".7"/>
        <path d="M60 60H252" stroke="${wb.utama}" stroke-width="3"/><path d="M252 54l12 6-12 6z" fill="${wb.utama}" stroke="none"/>
        <path d="M260 80H68" stroke="${wa.utama}" stroke-width="3"/><path d="M68 74l-12 6 12 6z" fill="${wa.utama}" stroke="none"/>
      </g>
      <text x="32" y="10" text-anchor="start" fill="${wa.tinta}">${esc(ta.nama)}</text>
      <text x="300" y="10" text-anchor="end" fill="${wb.tinta}">${esc(tb.nama)}</text></svg>`;
    const melintas = HUBUNGAN.filter(h => {
      const td = K_ID[h.dari].t, tk = K_ID[h.ke].t;
      return (td === ia && tk === ib) || (td === ib && tk === ia);
    });
    out.innerHTML = gambar +
      `<div class="lajur" style="--warna:${wb.utama}"><p><strong>${esc(ta.nama)} memberi ${esc(tb.nama)}:</strong> ${esc(aKeB)}.</p></div>` +
      `<div class="lajur" style="--warna:${wa.utama}"><p><strong>${esc(tb.nama)} memberi ${esc(ta.nama)}:</strong> ${esc(bKeA)}.</p></div>` +
      `<div class="salah-paham"><h2>Salah paham umum</h2><p class="salah">${esc(j.salah)}</p><p><strong>Sebenarnya:</strong> ${esc(j.benar)}</p></div>` +
      `<h2>Hubungan yang melintas</h2>` +
      (melintas.length ? `<ul>${melintas.map(h => {
        const d = K_ID[h.dari], k = K_ID[h.ke], w = WARNA[k.t];
        return `<li><button type="button" class="hub" data-ke="${k.id}" style="--warna:${w.utama};--tinta-h:${w.tinta}">` +
          `<span class="hub-kepala">${contohGaris(h.jenis, w.utama)}<span class="hub-nama">${esc(d.nama)} → ${esc(k.nama)}</span>` +
          `<span class="hub-tingkat">${esc(TINGKAT[d.t].nama)} ke ${esc(TINGKAT[k.t].nama)}</span></span>` +
          `<span class="hub-tanda">${TANDA_TEKS[h.tanda]} · ${JENIS_TEKS[h.jenis]}</span><span class="hub-mek">${esc(h.mekanisme)}</span></button></li>`;
      }).join("")}</ul>` : `<p>Tidak ada hubungan langsung di antara dua tingkat ini. Coba cari jalurnya di Peta cincin.</p>`) +
      htmlLegenda();
  }

  /* =====================================================================
     15. Cermin
     ===================================================================== */
  function renderCermin() {
    $("#isi-cermin").innerHTML = CERMIN.map(c =>
      `<div class="cermin-baris"><div class="kepala"><h2>${esc(c.topik)}</h2><p class="cermin-tanya">${esc(c.tanya)}</p></div>` +
      `<div class="cermin-dua"><div style="--warna:${WARNA[4].utama}"><span class="siapa">Rani</span><span class="nilai">${esc(c.rani)}</span></div>` +
      `<div style="--warna:${WARNA[3].utama}"><span class="siapa">PT Seduh Raya</span><span class="nilai">${esc(c.perusahaan)}</span></div></div></div>`).join("") +
      `<div class="urutan-sehat"><h2>Urutan yang sehat</h2><p>${esc(URUTAN_SEHAT)}</p></div>`;
  }

  /* =====================================================================
     16. Kuis: soal otomatis dari HUBUNGAN bertanda + atau -
     ===================================================================== */
  const SOAL = HUBUNGAN.filter(h => h.tanda !== "~" && punyaLabel(h.dari) && punyaLabel(h.ke));
  const SUMBER_TURUN = ["kurs", "pasok"]; // untuk sumber kurs dan pasok, pakai label turun
  let kuis = null;
  function mulaiKuis() { kuis = { urut: acak(SOAL.map((_, i) => i)), idx: 0, benar: 0, dijawab: 0 }; soalBaru(); }
  function soalBaru() {
    const h = SOAL[kuis.urut[kuis.idx % SOAL.length]];
    const arahSumber = SUMBER_TURUN.includes(h.dari) ? -1 : 1;
    kuis.soal = { h, arahSumber, benar: arahSumber * angkaTanda(h.tanda), pilihan: acak([1, -1]), jawab: null };
    renderKuis();
  }
  function renderKuis() {
    const s = kuis.soal, h = s.h, tujuan = K_ID[h.ke];
    let html = `<p class="kuis-status">Soal ${kuis.idx + 1} · benar ${kuis.benar} dari ${kuis.dijawab}</p>` +
      `<p class="kuis-soal">Kalau <strong>${esc(label(h.dari, s.arahSumber))}</strong>, yang cenderung terjadi:</p>` +
      `<div class="kuis-pilihan">${s.pilihan.map(a => {
        const hasil = s.jawab === null ? "" : a === s.benar ? ' data-hasil="benar"' : a === s.jawab ? ' data-hasil="salah"' : "";
        return `<button type="button" data-arah="${a}"${hasil}${s.jawab !== null ? " disabled" : ""}>${esc(kapital(label(h.ke, a)))}</button>`;
      }).join("")}</div>`;
    if (s.jawab !== null) {
      const tepat = s.jawab === s.benar;
      html += `<div class="kuis-umpan"><p><strong>${tepat ? "Tepat." : `Belum tepat. Yang cenderung terjadi: ${esc(label(h.ke, s.benar))}.`}</strong></p>` +
        `<p>${esc(h.mekanisme)}</p><p class="kecil"><a href="#/${URUT[tujuan.t]}/${tujuan.id}">Buka ${esc(tujuan.nama)} di Jelajah</a></p></div>` +
        `<button type="button" class="tombol utama" id="kuis-lanjut">Soal berikutnya</button>`;
    }
    const wadah = $("#isi-kuis");
    wadah.innerHTML = html;
    $$(".kuis-pilihan button", wadah).forEach(b => b.addEventListener("click", () => {
      if (s.jawab !== null) return;
      s.jawab = Number(b.dataset.arah);
      kuis.dijawab++;
      if (s.jawab === s.benar) kuis.benar++;
      renderKuis();
      $("#kuis-lanjut").focus();
    }));
    const lanjut = $("#kuis-lanjut", wadah);
    if (lanjut) lanjut.addEventListener("click", () => { kuis.idx++; soalBaru(); $(".kuis-pilihan button", wadah).focus(); });
  }

  /* =====================================================================
     16b. Belajar: jalur, pelajaran, dan kalkulator (materi di js/kurikulum*.js)
     ===================================================================== */
  const M_ID = Object.fromEntries(MODUL.map((m, i) => [m.id, i]));
  const S_ID = Object.fromEntries(SUMBER_BELAJAR.map(x => [x.kode, x]));
  const KUNCI_BELAJAR = "jagat-ekonomi:belajar-selesai";
  const coba = {}; // id modul -> per soal, pilihan yang sudah dicoba
  let modulAktif = null;
  let selesai = new Set();
  try { selesai = new Set(JSON.parse(localStorage.getItem(KUNCI_BELAJAR)) || []); } catch { /* penyimpanan tidak tersedia */ }
  const simpanSelesai = () => { try { localStorage.setItem(KUNCI_BELAJAR, JSON.stringify([...selesai])); } catch { /* abaikan */ } };
  const kodeRujukan = m => m.rujukan.split(" ");

  const B_ID = Object.fromEntries(BAGIAN_BELAJAR.map(b => [b.id, b]));
  const jalurDari = m => JALUR_BELAJAR.find(j => j.id === B_ID[m.bagian].jalur);
  const modulJalur = j => MODUL.filter(m => B_ID[m.bagian].jalur === j.id);
  const TINGKAT_LEVEL = { Dasar: 1, Menengah: 2, Lanjut: 3 };
  const htmlLevel = level => `<span class="level" data-n="${TINGKAT_LEVEL[level]}"><span class="level-batang" aria-hidden="true"><i></i><i></i><i></i></span>${esc(level)}</span>`;

  function htmlDaftarBelajar() {
    let h = `<h1 tabindex="-1">Belajar</h1>` +
      `<p>${JALUR_BELAJAR.length} jalur dan ${MODUL.length} pelajaran berurutan, disusun dari silabus kampus dan sumber terbaik dunia. Setiap pelajaran ditutup latihan dan tersambung ke peta di Jelajah.</p>` +
      `<p class="baris-tombol">${JALUR_BELAJAR.map(j => `<button type="button" class="tombol" data-lompat="jalur-${j.id}">${esc(j.nama)}</button>`).join("")}</p>`;
    JALUR_BELAJAR.forEach(j => {
      const daftar = modulJalur(j), n = daftar.filter(m => selesai.has(m.id)).length;
      let no = 0;
      h += `<section class="jalur" id="jalur-${j.id}" aria-labelledby="judul-jalur-${j.id}">` +
        `<h2 class="judul-jalur" id="judul-jalur-${j.id}" tabindex="-1">${esc(j.nama)}</h2><p>${esc(j.ket)}</p>` +
        `<div class="kemajuan"><label for="kemajuan-${j.id}">${n} dari ${daftar.length} pelajaran selesai</label><progress id="kemajuan-${j.id}" max="${daftar.length}" value="${n}"></progress></div>`;
      BAGIAN_BELAJAR.filter(b => b.jalur === j.id).forEach(b => {
        h += `<h3 class="judul-bagian">${esc(b.nama)} ${htmlLevel(b.level)}</h3><ol class="daftar-modul">` + MODUL.filter(m => m.bagian === b.id).map(m => {
          no++;
          const ok = selesai.has(m.id);
          return `<li><a href="#/belajar/${m.id}"${ok ? " data-selesai" : ""}><span class="no" aria-hidden="true">${no}</span>` +
            `<span class="modul-teks"><span class="modul-judul">${esc(m.judul)}</span>` +
            `<span class="chip-baris">${kodeRujukan(m).map(k => `<span class="chip">${esc(S_ID[k].singkat)}</span>`).join("")}${m.alat ? `<span class="chip chip-alat">Kalkulator</span>` : ""}</span></span>` +
            `<span class="status">${ok ? "Selesai" : ""}</span></a></li>`;
        }).join("") + `</ol>`;
      });
      h += `</section>`;
    });
    h += `<h2>Sumber kurikulum</h2><p class="kecil">Topik dan urutannya diambil dari silabus resmi dan tulisan asli berikut. Penjelasan, contoh, dan soal ditulis ulang dalam bahasa Indonesia.</p><ul class="daftar-sumber">` +
      SUMBER_BELAJAR.map(x => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.nama)}</a><span>${esc(x.catatan)}</span></li>`).join("") + `</ul>` +
      `<p class="peringatan">Untuk belajar, bukan saran investasi, hukum, atau pajak.</p>`;
    if (selesai.size) h += `<p><button type="button" class="tombol" id="ulang-belajar">Hapus tanda selesai</button></p>`;
    return h;
  }

  /* Kalkulator di pelajaran. Angka masukan dalam rupiah, juta atau miliar rupiah, atau persen. */
  const rpBesar = n => {
    const t = Math.abs(n), tanda = n < 0 ? "−" : "";
    const f = (x, s) => `${tanda}Rp${x.toLocaleString("id-ID", { maximumFractionDigits: x < 10 ? 2 : 1 })} ${s}`;
    if (t >= 1e12) return f(t / 1e12, "triliun");
    if (t >= 1e9) return f(t / 1e9, "miliar");
    if (t >= 1e6) return f(t / 1e6, "juta");
    return tanda + rp(t);
  };
  const persen = (x, d = 1) => Number.isFinite(x) ? `${(x * 100).toLocaleString("id-ID", { maximumFractionDigits: d })}%` : "–";
  const kali = x => Number.isFinite(x) && x > 0 ? `${x.toLocaleString("id-ID", { maximumFractionDigits: 1 })} kali` : "–";

  function nilaiMajemuk(awal, bulanan, r, tahun) {
    const i = Math.pow(1 + r, 1 / 12) - 1, n = 12 * tahun;
    return awal * Math.pow(1 + r, tahun) + bulanan * (Math.abs(i) < 1e-12 ? n : (Math.pow(1 + i, n) - 1) / i);
  }

  function nilaiDcf({ fcf, g1, tahun, gt, r, kas, saham }) { // fcf dan kas dalam miliar, saham dalam juta lembar
    if (r <= gt) return null;
    let pvProyeksi = 0, arus = fcf;
    for (let t = 1; t <= tahun; t++) { arus *= 1 + g1; pvProyeksi += arus / Math.pow(1 + r, t); }
    const pvTerminal = arus * (1 + gt) / (r - gt) / Math.pow(1 + r, tahun);
    const ekuitas = pvProyeksi + pvTerminal + kas;
    return { pvProyeksi, pvTerminal, ekuitas, perSaham: ekuitas * 1e9 / (saham * 1e6) };
  }

  /* Hitungan untuk kalkulator di pelajaran bisnis. Persen sudah berupa pecahan. */
  function titikImpas({ harga, variabel, tetap, jual }) {
    const margin = harga - variabel;
    return { margin, unit: margin > 0 ? tetap / margin : Infinity, laba: margin * jual - tetap };
  }

  function untungPelanggan({ belanja, baru, bayar, margin, henti }) {
    const cac = belanja / baru, perBulan = bayar * margin, ltv = perBulan / henti;
    return { cac, ltv, rasio: ltv / cac, balik: cac / perBulan, lama: 1 / henti };
  }

  function tigaLaporan(v) {
    const kotor = v.jual - v.hpp, operasi = kotor - v.beban - v.susut, bersih = operasi - v.bunga - v.pajak;
    const kasOperasi = bersih + v.susut - v.piutang - v.stok + v.dagang;
    const tambahKas = kasOperasi - v.mesin + v.pinjam - v.ambil;
    return {
      kotor, operasi, bersih, kasOperasi, tambahKas, kasAkhir: v.kasAwal + tambahKas,
      aset: tambahKas + v.piutang + v.stok + v.mesin - v.susut, utang: v.dagang + v.pinjam, modal: bersih - v.ambil,
    };
  }

  function napasUsaha({ kas, masuk, keluar, stok, piutang, dagang }) {
    const bakar = keluar - masuk, siklus = stok + piutang - dagang;
    return { bakar, napas: bakar > 0 ? kas / bakar : Infinity, siklus, tertahan: masuk / 30 * siklus };
  }

  function pajakUsaha(omzet, laba) { // null berarti PPh final tidak tersedia
    const a = ATURAN_USAHA, final = omzet <= a.batasFinal;
    const separuh = final ? 1 : omzet <= a.batasFasilitas ? a.batasFinal / omzet : 0; // bagian laba yang kena separuh tarif
    return {
      pribadi: final ? Math.max(0, omzet - a.bebasPribadi) * a.tarifFinal : null,
      perorangan: final ? omzet * a.tarifFinal : null,
      badan: Math.max(0, laba) * a.tarifBadan * (1 - separuh / 2),
    };
  }

  function nilaiPrivat(v) {
    return {
      aset: v.aset,
      kelipatan: v.ebitda * v.kelipatan * (1 - v.diskon) - v.utang,
      ventura: v.labaKeluar * v.per / Math.pow(1 + v.imbal, v.tahun) - v.uang,
    };
  }

  // Jatah opsi dibuat sebelum uang masuk, jadi yang menanggungnya pemilik lama, bukan investor baru.
  function rondeInvestasi({ pra, saham, uang, opsi }) {
    const pasca = pra + uang, porsi = uang / pasca, total = saham / (1 - porsi - opsi);
    return { pasca, porsi, total, harga: pasca / total, baru: total * porsi, jatah: total * opsi };
  }

  const arusCabang = ({ kas, pindah, awal, umur, sisa }) =>
    Array.from({ length: umur }, (_, i) => kas * (1 - pindah) * (i ? 1 : awal) + (i === umur - 1 ? sisa : 0));
  const npv = (r, modal, arus) => arus.reduce((n, a, i) => n + a / Math.pow(1 + r, i + 1), -modal);
  function irr(modal, arus) { // null bila tidak ada jawaban antara -99% dan 1.000%
    let a = -0.99, b = 10;
    if (npv(a, modal, arus) < 0 || npv(b, modal, arus) > 0) return null;
    for (let i = 0; i < 80; i++) { const t = (a + b) / 2; if (npv(t, modal, arus) > 0) a = t; else b = t; }
    return (a + b) / 2;
  }
  function balikModal(modal, arus) { // tahun; Infinity bila tidak pernah kembali
    for (let i = 0; i < arus.length; i++) { if (arus[i] > 0 && arus[i] >= modal) return i + Math.max(0, modal) / arus[i]; modal -= arus[i]; }
    return Infinity;
  }

  function hitungIpo({ laba, per, diskon, lama, baru, biaya }) {
    const nilai = laba * per * (1 - diskon), harga = nilai / lama, dana = harga * baru, kap = harga * (lama + baru);
    const f = ATURAN_USAHA.freeFloat;
    return {
      nilai, harga, dana, bersih: dana * (1 - biaya), kap, perSesudah: kap / laba,
      publik: baru / (lama + baru), minimal: f.porsi[kap < f.kecil ? 0 : kap <= f.besar ? 1 : 2],
    };
  }

  // Daftar label dan angka; unsur ketiga menandai baris jumlah.
  const htmlBaris = daftar => `<div class="tabel-rasio">${daftar.map(([a, b, jumlah]) => `<p${jumlah ? ' class="jumlah"' : ""}><span>${a}</span><span class="angka">${b}</span></p>`).join("")}</div>`;
  // Tabel dengan kolom pertama sebagai judul baris; "berjumlah" menebalkan baris terakhir.
  const htmlTabel = (judul, kepala, baris, berjumlah) => `<table class="kepekaan kiri${berjumlah ? " berjumlah" : ""}"><caption>${judul}</caption><thead><tr>${kepala.map(k => `<th scope="col">${k}</th>`).join("")}</tr></thead><tbody>` +
    baris.map(([a, ...sel]) => `<tr><th scope="row">${a}</th>${sel.map(x => `<td>${x}</td>`).join("")}</tr>`).join("") + `</tbody></table>`;
  const juta = x => rpBesar(x * 1e6);
  const angka = (x, d = 1) => x.toLocaleString("id-ID", { maximumFractionDigits: d });
  const PERLU_ISI = `<p><strong>Isi semua angka utama dengan nilai lebih dari nol.</strong></p>`;
  const CATATAN_KEDAI = "Angka awal adalah contoh fiktif Kedai Rani. Ubah sesuai usahamu.";

  // "catatan" boleh kosong; bawaannya ada di htmlAlatBelajar.
  const ALAT_BELAJAR = {
    majemuk: {
      judul: "Kalkulator bunga majemuk",
      isian: [["awal", "Modal awal (Rp)", 0, 100000], ["bulanan", "Setoran per bulan (Rp)", 500000, 50000], ["imbal", "Imbal hasil per tahun (%)", 10, 0.5], ["tahun", "Lama (tahun)", 30, 1], ["biaya", "Biaya per tahun (%)", 1, 0.1]],
      hitung: v => {
        const tahun = Math.max(0, Math.round(v.tahun));
        const setor = v.awal + v.bulanan * 12 * tahun;
        const bersih = nilaiMajemuk(v.awal, v.bulanan, (v.imbal - v.biaya) / 100, tahun);
        const tanpa = nilaiMajemuk(v.awal, v.bulanan, v.imbal / 100, tahun);
        return `<p>Nilai akhir setelah biaya: <span class="angka">${rpBesar(bersih)}</span></p>` +
          `<p>Total setoran: <span class="angka">${rpBesar(setor)}</span>. Hasil investasi: <span class="angka">${rpBesar(bersih - setor)}</span></p>` +
          `<p>Biaya ${v.biaya.toLocaleString("id-ID")}% setahun memakan <span class="angka">${rpBesar(tanpa - bersih)}</span>, atau ${persen(tanpa > 0 ? (tanpa - bersih) / tanpa : NaN, 0)} dari hasil tanpa biaya.</p>`;
      },
    },
    rasio: {
      judul: "Kalkulator rasio keuangan",
      isian: [["penjualan", "Penjualan (miliar Rp)", 2000, 10], ["laba", "Laba bersih (miliar Rp)", 200, 10], ["ekuitas", "Ekuitas (miliar Rp)", 1000, 10], ["utang", "Utang berbunga (miliar Rp)", 300, 10], ["harga", "Harga saham (Rp)", 1500, 50], ["saham", "Jumlah saham (juta lembar)", 2000, 100]],
      hitung: v => {
        const eps = v.laba * 1e9 / (v.saham * 1e6), bvps = v.ekuitas * 1e9 / (v.saham * 1e6);
        return htmlBaris([
          ["Margin bersih", persen(v.laba / v.penjualan)], ["ROE", persen(v.laba / v.ekuitas)], ["Utang terhadap ekuitas (DER)", kali(v.utang / v.ekuitas)],
          ["Laba per saham", Number.isFinite(eps) ? rp(eps) : "–"], ["Nilai buku per saham", Number.isFinite(bvps) ? rp(bvps) : "–"],
          ["PER", kali(v.harga / eps)], ["PBV", kali(v.harga / bvps)], ["Imbal hasil laba", persen(eps / v.harga)],
        ]);
      },
    },
    dcf: {
      judul: "Kalkulator DCF dan margin keamanan",
      isian: [["fcf", "Arus kas bebas tahun ini (miliar Rp)", 190, 10], ["g1", "Pertumbuhan tahap awal (%)", 12, 0.5], ["tahun", "Lama tahap awal (tahun)", 5, 1], ["gt", "Pertumbuhan jangka panjang (%)", 4, 0.5], ["r", "Tingkat diskonto (%)", 12, 0.5], ["kas", "Kas bersih, minus bila utang bersih (miliar Rp)", 100, 10], ["saham", "Jumlah saham (juta lembar)", 2000, 100], ["harga", "Harga pasar (Rp)", 1500, 50], ["mos", "Margin keamanan yang diminta (%)", 30, 5]],
      hitung: v => {
        const p = { fcf: v.fcf, g1: v.g1 / 100, tahun: Math.max(1, Math.round(v.tahun)), gt: v.gt / 100, r: v.r / 100, kas: v.kas, saham: v.saham };
        const d = nilaiDcf(p);
        if (!d || !(v.saham > 0)) return `<p><strong>Tingkat diskonto harus lebih besar dari pertumbuhan jangka panjang, dan jumlah saham harus lebih dari nol.</strong></p>`;
        const batas = d.perSaham * (1 - v.mos / 100), selisih = 1 - v.harga / d.perSaham;
        const kepekaan = [-2, 0, 2].map(dr => [-1, 0, 1].map(dg => { const x = nilaiDcf({ ...p, r: p.r + dr / 100, gt: p.gt + dg / 100 }); return x ? rp(x.perSaham) : "–"; }));
        return `<p>Nilai intrinsik per saham: <span class="angka">${rp(d.perSaham)}</span> (nilai ekuitas ${rpBesar(d.ekuitas * 1e9)})</p>` +
          `<p>Porsi dari nilai terminal: <span class="angka">${persen(d.pvTerminal / (d.pvProyeksi + d.pvTerminal), 0)}</span></p>` +
          `<p>Harga beli maksimal dengan margin keamanan ${v.mos.toLocaleString("id-ID")}%: <span class="angka">${rp(batas)}</span></p>` +
          `<p><strong>${v.harga <= batas ? "Harga pasar di bawah batas beli." : selisih > 0 ? `Harga pasar ${persen(selisih, 0)} di bawah nilai, tetapi belum memenuhi margin keamanan.` : `Harga pasar ${persen(-selisih, 0)} di atas nilai.`}</strong></p>` +
          `<table class="kepekaan"><caption>Kepekaan nilai per saham</caption><thead><tr><th scope="col">Diskonto \\ pertumbuhan</th>${[-1, 0, 1].map(dg => `<th scope="col">${(v.gt + dg).toLocaleString("id-ID")}%</th>`).join("")}</tr></thead><tbody>` +
          [-2, 0, 2].map((dr, a) => `<tr><th scope="row">${(v.r + dr).toLocaleString("id-ID")}%</th>${kepekaan[a].map((x, b) => `<td${a === 1 && b === 1 ? ' class="pusat"' : ""}>${x}</td>`).join("")}</tr>`).join("") + `</tbody></table>`;
      },
    },
    impas: {
      judul: "Kalkulator titik impas",
      isian: [["harga", "Harga jual per unit (Rp)", 20000, 500], ["variabel", "Biaya variabel per unit (Rp)", 8000, 500], ["tetap", "Biaya tetap per bulan (Rp)", 24000000, 500000], ["jual", "Terjual per bulan (unit)", 3000, 50]],
      catatan: CATATAN_KEDAI,
      hitung: v => {
        const d = titikImpas(v);
        if (!(d.margin > 0)) return `<p><strong>Harga harus lebih besar dari biaya variabel. Dengan angka ini, setiap unit yang terjual menambah rugi.</strong></p>`;
        const unit = Math.ceil(d.unit - 1e-9);
        return htmlBaris([
          ["Margin kontribusi per unit", `${rp(d.margin)} (${persen(d.margin / v.harga, 0)})`],
          ["Titik impas per bulan", `${ribuan(unit)} unit`],
          ["Titik impas per hari, buka 30 hari", `${ribuan(Math.ceil(unit / 30))} unit`],
          ["Omzet di titik impas", rpBesar(unit * v.harga)],
          ["Laba per bulan", rpBesar(d.laba), true],
          ["Laba bila harga naik 10%", rpBesar(titikImpas({ ...v, harga: v.harga * 1.1 }).laba)],
          ["Laba bila penjualan naik 10%", rpBesar(titikImpas({ ...v, jual: v.jual * 1.1 }).laba)],
        ]) + `<p><strong>${d.laba < 0 ? `Kurang ${ribuan(unit - v.jual)} unit sebulan untuk impas.` : `Penjualan boleh turun ${persen(1 - d.unit / v.jual, 0)} sebelum usaha merugi.`}</strong></p>`;
      },
    },
    unit: {
      judul: "Kalkulator untung per pelanggan",
      isian: [["belanja", "Belanja pemasaran dan penjualan (Rp)", 20000000, 500000], ["baru", "Pelanggan baru dari belanja itu", 10, 1], ["bayar", "Bayaran per pelanggan per bulan (Rp)", 500000, 10000], ["margin", "Margin kotor (%)", 80, 1], ["henti", "Pelanggan yang berhenti per bulan (%)", 5, 0.5]],
      catatan: "Angka awal adalah contoh fiktif usaha data Budi. Ubah sesuai usahamu.",
      hitung: v => {
        if (!(v.belanja > 0 && v.baru > 0 && v.bayar > 0 && v.margin > 0 && v.henti > 0)) return PERLU_ISI;
        const d = untungPelanggan({ ...v, margin: v.margin / 100, henti: v.henti / 100 });
        return htmlBaris([
          ["Biaya mendapat satu pelanggan (CAC)", rpBesar(d.cac)],
          ["Rata-rata lama berlangganan", `${angka(d.lama)} bulan`],
          ["Margin selama berlangganan (LTV)", rpBesar(d.ltv)],
          ["LTV dibanding CAC", kali(d.rasio), true],
          ["CAC kembali dalam", `${angka(d.balik)} bulan`],
        ]) + `<p><strong>${d.rasio < 1 ? "Setiap pelanggan baru menambah rugi. Perbaiki harga, margin, atau angka berhenti sebelum menambah iklan."
          : d.rasio >= 3 && d.balik <= 12 ? "Memenuhi patokan umum: LTV paling sedikit tiga kali CAC, dan CAC kembali dalam setahun."
          : "Untung, tetapi belum memenuhi patokan umum: LTV tiga kali CAC, dan CAC kembali dalam setahun."}</strong></p>`;
      },
    },
    laporan: {
      judul: "Kalkulator tiga laporan keuangan",
      isian: [["jual", "Penjualan (juta Rp)", 720, 10], ["hpp", "Harga pokok penjualan (juta Rp)", 288, 10], ["beban", "Beban usaha tunai (juta Rp)", 264, 10], ["susut", "Penyusutan (juta Rp)", 24, 1], ["bunga", "Bunga pinjaman (juta Rp)", 12, 1], ["pajak", "Pajak penghasilan (juta Rp)", 1.1, 0.1],
        ["piutang", "Kenaikan piutang (juta Rp)", 30, 5], ["stok", "Kenaikan stok (juta Rp)", 10, 5], ["dagang", "Kenaikan utang dagang (juta Rp)", 8, 1], ["mesin", "Beli mesin dan aset tetap (juta Rp)", 80, 5], ["pinjam", "Pinjaman baru dikurangi cicilan pokok (juta Rp)", 50, 5], ["ambil", "Diambil pemilik (juta Rp)", 60, 5], ["kasAwal", "Kas awal tahun (juta Rp)", 40, 5]],
      catatan: CATATAN_KEDAI,
      hitung: v => {
        const d = tigaLaporan(v);
        return `<div class="tiga-laporan"><div><h4>Laba rugi</h4>` + htmlBaris([
          ["Penjualan", juta(v.jual)], ["Harga pokok penjualan", juta(-v.hpp)], ["Laba kotor", juta(d.kotor), true],
          ["Beban usaha", juta(-v.beban)], ["Penyusutan", juta(-v.susut)], ["Laba operasi", juta(d.operasi), true],
          ["Bunga", juta(-v.bunga)], ["Pajak", juta(-v.pajak)], ["Laba bersih", juta(d.bersih), true],
        ]) + `</div><div><h4>Arus kas</h4>` + htmlBaris([
          ["Laba bersih", juta(d.bersih)], ["Penyusutan, tidak keluar uang", juta(v.susut)], ["Kenaikan piutang", juta(-v.piutang)], ["Kenaikan stok", juta(-v.stok)], ["Kenaikan utang dagang", juta(v.dagang)], ["Kas dari operasi", juta(d.kasOperasi), true],
          ["Investasi: beli aset tetap", juta(-v.mesin)], ["Pendanaan: pinjaman baru", juta(v.pinjam)], ["Pendanaan: diambil pemilik", juta(-v.ambil)], ["Perubahan kas", juta(d.tambahKas), true], ["Kas akhir tahun", juta(d.kasAkhir)],
        ]) + `</div><div><h4>Neraca: perubahan setahun</h4>` + htmlBaris([
          ["Kas", juta(d.tambahKas)], ["Piutang", juta(v.piutang)], ["Stok", juta(v.stok)], ["Aset tetap setelah penyusutan", juta(v.mesin - v.susut)], ["Aset", juta(d.aset), true],
          ["Utang dagang dan pinjaman", juta(d.utang)], ["Laba yang ditahan", juta(d.modal)], ["Utang dan modal", juta(d.utang + d.modal), true],
        ]) + `</div></div><p><strong>${d.bersih > 0 && d.tambahKas < 0 ? "Usaha ini untung, tetapi kasnya berkurang."
          : d.bersih < 0 && d.tambahKas > 0 ? "Usaha ini rugi, tetapi kasnya bertambah. Periksa dari mana uangnya."
          : d.tambahKas >= 0 && d.tambahKas < d.bersih ? `Dari laba bersih ${juta(d.bersih)}, hanya ${juta(d.tambahKas)} yang menjadi tambahan kas.`
          : `Laba bersih ${juta(d.bersih)}, dan kas berubah ${juta(d.tambahKas)}.`}` +
          `${d.kasAkhir < 0 ? " Kas akhirnya di bawah nol: butuh dana tambahan sebelum akhir tahun." : ""}</strong></p>`;
      },
    },
    kas: {
      judul: "Kalkulator napas usaha dan siklus kas",
      isian: [["kas", "Kas sekarang (juta Rp)", 120, 10], ["masuk", "Uang masuk per bulan (juta Rp)", 60, 5], ["keluar", "Uang keluar per bulan (juta Rp)", 75, 5], ["stok", "Lama stok tersimpan (hari)", 10, 1], ["piutang", "Lama menagih pelanggan (hari)", 45, 5], ["dagang", "Tempo bayar ke pemasok (hari)", 15, 5]],
      catatan: CATATAN_KEDAI,
      hitung: v => {
        const d = napasUsaha(v);
        return htmlBaris([
          [d.bakar > 0 ? "Kas terbakar per bulan" : "Kas bertambah per bulan", juta(Math.abs(d.bakar))],
          ["Napas usaha", d.bakar > 0 ? `${angka(d.napas)} bulan` : "tidak terbatas", true],
          ["Siklus kas", `${angka(d.siklus)} hari`],
          [d.siklus >= 0 ? "Uang yang tertahan, taksiran kasar" : "Uang pemasok yang bisa dipakai dulu", juta(Math.abs(d.tertahan))],
          ["Kas yang lepas bila tagihan 10 hari lebih cepat", juta(v.masuk / 3)],
        ]) + `<p><strong>${d.bakar <= 0 ? "Usaha ini hidup dari kasnya sendiri." : d.napas <= 6 ? "Napas tinggal enam bulan atau kurang: potong pengeluaran dan cari dana sekarang." : "Masih ada waktu. Mulai mencari dana sebelum napas tinggal enam bulan."}</strong></p>`;
      },
    },
    pajak: {
      judul: "Kalkulator pajak penghasilan usaha",
      isian: [["omzet", "Omzet setahun (juta Rp)", 3000, 50], ["laba", "Laba kena pajak setahun (juta Rp)", 600, 10]],
      catatan: "Taksiran untuk belajar dengan aturan yang berlaku Januari 2027. PPh final tidak berlaku untuk pekerjaan bebas, dan untuk koperasi baru hanya empat tahun pajak. Belum termasuk pajak dividen dan gaji, PPN, dan pajak daerah. Angka awal adalah contoh fiktif.",
      hitung: v => {
        if (!(v.omzet > 0)) return PERLU_ISI;
        const d = pajakUsaha(v.omzet * 1e6, v.laba * 1e6), a = ATURAN_USAHA;
        const isi = x => x === null ? ["tidak berlaku", "–"] : [rpBesar(x), v.laba > 0 ? persen(x / (v.laba * 1e6)) : "–"];
        const seimbang = persen(a.tarifFinal / (a.tarifBadan / 2)), margin = persen(v.laba / v.omzet);
        return htmlTabel("Pajak penghasilan setahun menurut bentuk usaha", ["Bentuk usaha", "Pajak", "Dari laba"], [
          ["Orang pribadi, PPh final", ...isi(d.pribadi)],
          ["PT Perorangan atau koperasi, PPh final", ...isi(d.perorangan)],
          ["PT biasa atau CV, tarif umum", ...isi(d.badan)],
        ]) + `<p><strong>${d.pribadi === null ? `Omzet di atas ${rpBesar(a.batasFinal)}: PPh final tidak berlaku lagi, dan usaha wajib menjadi PKP.`
          : v.laba <= 0 ? "Usaha yang rugi tetap membayar PPh final, sedangkan tarif umum tidak memungut apa-apa."
          : d.perorangan <= d.badan ? `Margin labanya ${margin}. Di atas ${seimbang}, PPh final lebih ringan daripada tarif umum.`
          : `Margin labanya ${margin}. Di bawah ${seimbang}, tarif umum lebih ringan daripada PPh final.`}</strong></p>`;
      },
    },
    nilai: {
      judul: "Kalkulator nilai perusahaan privat",
      isian: [["aset", "Nilai wajar aset dikurangi semua utang (juta Rp)", 3000, 100], ["ebitda", "EBITDA setahun (juta Rp)", 1500, 50], ["kelipatan", "Kelipatan EBITDA perusahaan sejenis", 8, 0.5], ["diskon", "Potongan karena saham sulit dijual (%)", 25, 5], ["utang", "Utang bersih (juta Rp)", 1000, 100],
        ["labaKeluar", "Laba bersih saat investor keluar (juta Rp)", 6000, 500], ["per", "PER saat investor keluar", 12, 1], ["tahun", "Lama sampai investor keluar (tahun)", 5, 1], ["imbal", "Imbal hasil yang diminta per tahun (%)", 50, 5], ["uang", "Uang yang disetor investor (juta Rp)", 2000, 100]],
      catatan: CATATAN_KEDAI,
      hitung: v => {
        const d = nilaiPrivat({ ...v, diskon: v.diskon / 100, imbal: v.imbal / 100 });
        const urut = [d.aset, d.kelipatan, d.ventura].sort((a, b) => a - b);
        return htmlBaris([
          ["Cara aset", juta(d.aset)],
          ["Cara kelipatan EBITDA", juta(d.kelipatan)],
          ["Cara modal ventura, sebelum uang masuk", juta(d.ventura)],
        ]) + `<p>Dengan imbal hasil ${angka(v.imbal)}% setahun selama ${angka(v.tahun)} tahun, investor ingin uangnya menjadi ${kali(Math.pow(1 + v.imbal / 100, v.tahun))} lipat.</p>` +
          `<p><strong>${urut[0] < 0 ? "Ada cara yang hasilnya di bawah nol: utang atau tuntutan investor lebih besar dari nilai usahanya." : `Rentangnya ${juta(urut[0])} sampai ${juta(urut[2])}. Pakai sebagai bahan tawar-menawar, bukan jawaban tunggal.`}</strong></p>`;
      },
    },
    ronde: {
      judul: "Kalkulator harga saham dan dilusi",
      isian: [["pra", "Nilai sebelum uang masuk (juta Rp)", 8000, 100], ["saham", "Jumlah saham sekarang (lembar)", 800000, 10000], ["uang", "Uang investor (juta Rp)", 2000, 100], ["opsi", "Jatah opsi karyawan sesudah ronde (%)", 0, 1]],
      catatan: CATATAN_KEDAI,
      hitung: v => {
        if (!(v.pra > 0 && v.saham > 0 && v.uang > 0)) return PERLU_ISI;
        const d = rondeInvestasi({ ...v, opsi: v.opsi / 100 });
        if (v.opsi < 0 || d.porsi + v.opsi / 100 >= 1) return `<p><strong>Porsi investor dan jatah opsi harus kurang dari 100%.</strong></p>`;
        const baris = [["Pemilik lama", v.saham], ["Investor baru", d.baru]];
        if (v.opsi > 0) baris.push(["Opsi karyawan", d.jatah]);
        baris.push(["Jumlah", d.total]);
        return htmlBaris([
          ["Harga per saham", rp(d.harga * 1e6), true],
          ["Saham baru untuk investor", `${ribuan(d.baru)} lembar`],
          ["Nilai setelah uang masuk", juta(d.pasca)],
        ]) + htmlTabel("Tabel kepemilikan sesudah ronde", ["Pemilik", "Saham", "Porsi", "Nilai"], baris.map(([nama, n]) => [nama, ribuan(n), persen(n / d.total), juta(n * d.harga)]), true) +
          (v.uang < v.pra ? `<p>Bandingkan: bila ${juta(v.uang)} itu dipakai membeli saham milik pemilik lama, investor mendapat ${persen(v.uang / v.pra)}, tidak ada saham baru, dan kas perusahaan tidak bertambah.</p>` : "");
      },
    },
    ekspansi: {
      judul: "Kalkulator kelayakan cabang baru",
      isian: [["modal", "Modal membuka cabang (juta Rp)", 300, 10], ["kas", "Kas bersih per tahun saat ramai (juta Rp)", 120, 5], ["pindah", "Pindahan dari cabang lama (%)", 10, 5], ["awal", "Hasil tahun pertama dibanding saat ramai (%)", 50, 5], ["umur", "Lama sewa (tahun)", 5, 1], ["sisa", "Nilai sisa di akhir sewa (juta Rp)", 50, 10], ["r", "Tingkat diskonto (%)", 15, 1]],
      catatan: CATATAN_KEDAI,
      hitung: v => {
        if (!(v.modal > 0 && v.kas > 0 && v.r > -100)) return PERLU_ISI;
        const p = { kas: v.kas, pindah: v.pindah / 100, awal: v.awal / 100, umur: Math.min(50, Math.max(1, Math.round(v.umur))), sisa: v.sisa };
        const r = v.r / 100, arus = arusCabang(p), nilai = npv(r, v.modal, arus), balik = balikModal(v.modal, arus), hasil = irr(v.modal, arus);
        // Pindahan dari cabang lama yang membuat NPV tepat nol.
        const batas = 1 - (v.modal - v.sisa / Math.pow(1 + r, p.umur)) / npv(r, 0, arusCabang({ ...p, pindah: 0, sisa: 0 }));
        return htmlBaris([
          ["Tambahan kas per tahun saat ramai", juta(p.kas * (1 - p.pindah))],
          ["Balik modal", Number.isFinite(balik) ? `${angka(balik)} tahun` : "tidak kembali selama sewa"],
          ["Imbal hasil tahunan (IRR)", hasil === null ? "–" : persen(hasil)],
          ["Nilai sekarang bersih (NPV)", juta(nilai), true],
        ]) + `<p><strong>${nilai > 0 ? "Layak dengan angka ini." : "Belum layak dengan angka ini."}${batas > 0 && batas < 1 ? ` NPV menjadi nol bila pindahan dari cabang lama mencapai ${persen(batas, 0)}.` : batas <= 0 ? " Tanpa pindahan pun hasilnya belum menutup modal." : ""}</strong></p>`;
      },
    },
    ipo: {
      judul: "Kalkulator harga IPO",
      isian: [["laba", "Laba bersih setahun (miliar Rp)", 20, 1], ["per", "PER perusahaan sejenis", 20, 1], ["diskon", "Diskon IPO (%)", 20, 5], ["lama", "Jumlah saham lama (juta lembar)", 800, 50], ["baru", "Saham baru yang dijual (juta lembar)", 300, 10], ["biaya", "Biaya IPO (% dari dana)", 5, 0.5]],
      catatan: "Angka awal adalah contoh fiktif Kedai Rani di tahun ke-12. Di dunia nyata, harga akhirnya ditentukan minat investor saat bookbuilding.",
      hitung: v => {
        if (!(v.laba > 0 && v.per > 0 && v.lama > 0 && v.baru > 0 && v.diskon < 100)) return PERLU_ISI;
        const d = hitungIpo({ laba: v.laba * 1e9, per: v.per, diskon: v.diskon / 100, lama: v.lama * 1e6, baru: v.baru * 1e6, biaya: v.biaya / 100 });
        return htmlBaris([
          ["Nilai sebelum dana masuk", rpBesar(d.nilai)],
          ["Harga penawaran per saham", rp(d.harga), true],
          ["Dana dari publik", rpBesar(d.dana)],
          ["Dana bersih setelah biaya", rpBesar(d.bersih)],
          ["Kapitalisasi saat dicatat", rpBesar(d.kap)],
          ["PER di harga penawaran", kali(d.perSesudah)],
          ["Porsi publik", persen(d.publik)],
        ]) + `<p><strong>${d.publik >= d.minimal ? `Porsi publik memenuhi batas minimal BEI, yaitu ${persen(d.minimal, 0)} untuk kapitalisasi ini.`
          : `Porsi publik belum memenuhi batas minimal BEI, yaitu ${persen(d.minimal, 0)} untuk kapitalisasi ini. Dengan saham lama yang sama, perlu sekitar ${ribuan(Math.ceil(v.lama * d.minimal / (1 - d.minimal)))} juta saham baru.`}</strong></p>`;
      },
    },
  };

  function bacaAlat(kotak) {
    const nama = kotak.dataset.alat, v = {};
    ALAT_BELAJAR[nama].isian.forEach(([k]) => { const x = parseFloat($(`[data-isian="${k}"]`, kotak).value); v[k] = Number.isFinite(x) ? x : 0; });
    $(".keluaran", kotak).innerHTML = ALAT_BELAJAR[nama].hitung(v);
  }

  function htmlAlatBelajar(nama) {
    const a = ALAT_BELAJAR[nama];
    return `<div class="alat alat-belajar" data-alat="${nama}"><h3>${esc(a.judul)}</h3><div class="empat-isian">` +
      a.isian.map(([k, label, awal, langkah]) => `<label>${esc(label)}<input type="number" inputmode="decimal" data-isian="${k}" value="${awal}" step="${langkah}"></label>`).join("") +
      `</div><div class="keluaran" aria-live="polite"></div><p class="kecil">${esc(a.catatan || "Angka awal adalah contoh fiktif PT Seduh Raya. Ubah sesuai perusahaan yang kamu teliti.")}</p></div>`;
  }

  function htmlSoal(m, qi) {
    const q = m.soal[qi], dicoba = coba[m.id][qi], beres = dicoba.includes(q.benar);
    let h = `<p class="kuis-soal" id="soal-${m.id}-${qi}">${qi + 1}. ${esc(q.tanya)}</p>` +
      `<div class="kuis-pilihan" role="group" aria-labelledby="soal-${m.id}-${qi}">` + q.pilihan.map((p, pi) => {
        const hasil = beres && pi === q.benar ? ' data-hasil="benar"' : dicoba.includes(pi) ? ' data-hasil="salah"' : "";
        return `<button type="button" data-pilih="${pi}"${hasil}${beres || dicoba.includes(pi) ? " disabled" : ""}>${esc(p)}</button>`;
      }).join("") + `</div>`;
    if (beres) h += `<div class="kuis-umpan" tabindex="-1"><p><strong>Tepat.</strong> ${esc(q.alasan)}</p></div>`;
    else if (dicoba.length) h += `<div class="kuis-umpan" tabindex="-1"><p><strong>Belum tepat.</strong> Coba pilihan lain.</p></div>`;
    return h;
  }

  function htmlModul(i) {
    const m = MODUL[i], bag = B_ID[m.bagian], jalur = jalurDari(m), daftar = modulJalur(jalur);
    const sebelum = MODUL[i - 1], sesudah = MODUL[i + 1];
    coba[m.id] ||= m.soal.map(() => []);
    return `<p class="jejak"><a href="#/belajar">Belajar</a> · ${esc(jalur.nama)} · ${esc(bag.nama)} · Pelajaran ${daftar.indexOf(m) + 1} dari ${daftar.length}</p>` +
      `<h1 tabindex="-1">${esc(m.judul)}</h1>` +
      `<p class="jejak">${htmlLevel(bag.level)}</p>` +
      `<p class="rujukan">Setara materi ${kodeRujukan(m).map(k => `<a class="chip" href="${esc(S_ID[k].url)}" target="_blank" rel="noopener" title="${esc(S_ID[k].nama)}">${esc(S_ID[k].singkat)}</a>`).join("")}</p>` +
      `<p class="tujuan"><strong>Tujuan.</strong> ${esc(m.tujuan)}</p>` +
      `<h2>Pokok bahasan</h2><ol class="poin">${m.poin.map(p => `<li>${esc(p)}</li>`).join("")}</ol>` +
      `<h2>Istilah kunci</h2><dl class="istilah">${m.istilah.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>` +
      `<div class="di-kafe"><h2>${esc(jalur.contoh)}</h2><p>${esc(m.kopi)}${/\d/.test(m.kopi) ? FIKTIF : ""}</p></div>` +
      (m.alat ? htmlAlatBelajar(m.alat) : "") +
      (m.fakta ? `<h2>Angka dan aturan nyata</h2>${m.fakta.map(n => htmlFakta(fakta(n))).join("")}` : "") +
      `<h2>Lihat di Jelajah</h2><p class="baris-tombol">${m.konsep.map(id => `<a class="tombol" href="#/${URUT[K_ID[id].t]}/${id}">${esc(K_ID[id].nama)}</a>`).join("")}</p>` +
      `<h2>Latihan</h2><p class="kecil">Jawab semua soal dengan benar untuk menandai pelajaran ini selesai.</p>` +
      m.soal.map((_, qi) => `<div class="latihan" data-soal="${qi}">${htmlSoal(m, qi)}</div>`).join("") +
      `<p class="status-modul" id="status-modul" aria-live="polite">${selesai.has(m.id) ? "Pelajaran ini selesai." : ""}</p>` +
      (jalur.peringatan ? `<p class="peringatan">${esc(jalur.peringatan)}</p>` : "") +
      `<nav class="nav-modul" aria-label="Pelajaran lain">` +
      (sebelum ? `<a class="tombol" href="#/belajar/${sebelum.id}">Sebelumnya: ${esc(sebelum.judul)}</a>` : "") +
      (sesudah ? `<a class="tombol utama" href="#/belajar/${sesudah.id}">Berikutnya: ${esc(sesudah.judul)}</a>` : `<a class="tombol utama" href="#/belajar">Kembali ke daftar pelajaran</a>`) +
      `</nav>`;
  }

  function renderBelajar(i) {
    modulAktif = i === undefined ? null : i;
    const wadah = $("#isi-belajar");
    wadah.innerHTML = modulAktif === null ? htmlDaftarBelajar() : htmlModul(modulAktif);
    $$(".alat-belajar", wadah).forEach(bacaAlat);
    $("#hal-belajar").scrollTop = 0;
    // Pindah antarpelajaran tidak berganti tampilan, jadi fokus dipindah di sini.
    if (tampilan() === "belajar") { $("h1", wadah).focus({ preventScroll: true }); perbaruiJudul(); }
  }

  $("#isi-belajar").addEventListener("input", e => {
    const kotak = e.target.closest(".alat-belajar");
    if (kotak) bacaAlat(kotak);
  });

  $("#isi-belajar").addEventListener("click", e => {
    const lompat = e.target.closest("[data-lompat]");
    if (lompat) {
      const tujuan = document.getElementById(lompat.dataset.lompat);
      tujuan.scrollIntoView({ behavior: tenang.matches ? "auto" : "smooth" });
      $("h2", tujuan).focus({ preventScroll: true });
      return;
    }
    if (e.target.closest("#ulang-belajar")) {
      selesai.clear();
      simpanSelesai();
      renderBelajar();
      return;
    }
    const b = e.target.closest("[data-pilih]");
    if (!b || modulAktif === null) return;
    const m = MODUL[modulAktif], kotak = b.closest(".latihan"), qi = Number(kotak.dataset.soal);
    coba[m.id][qi].push(Number(b.dataset.pilih));
    kotak.innerHTML = htmlSoal(m, qi);
    const beres = coba[m.id][qi].includes(m.soal[qi].benar);
    (beres ? $(".kuis-umpan", kotak) : $("button:not([disabled])", kotak)).focus();
    if (beres && !selesai.has(m.id) && m.soal.every((q, j) => coba[m.id][j].includes(q.benar))) {
      selesai.add(m.id);
      simpanSelesai();
      $("#status-modul").textContent = MODUL[modulAktif + 1] ? "Pelajaran ini selesai. Lanjutkan ke pelajaran berikutnya." : "Semua pelajaran sudah kamu lewati. Selamat!";
    }
  });

  /* =====================================================================
     17. Mulai
     ===================================================================== */
  periksaData();
  hias();
  gambarStruk();
  buatTitik();
  siapkanPeta();
  siapkanJembatan();
  renderCermin();

  // Tingkat awal dari alamat, dipasang tanpa animasi.
  const [a0, b0] = bagianAlamat();
  let awal = URUT.indexOf(a0);
  if (awal >= 0 && K_ID[b0]) awal = K_ID[b0].t;
  if (a0 === "cerita") { const c = CERITA[Number(b0) - 1] || CERITA[0]; awal = K_ID[c.konsep].t; }
  if (!location.hash) history.replaceState(null, "", "#/dunia");
  pasang(Math.max(awal, 0));
  jadwalkan();
  requestAnimationFrame(() => requestAnimationFrame(() => akar.classList.add("siap")));

  new ResizeObserver(aturLabel).observe(panggung);
  new ResizeObserver(aturLabel).observe(wadahPeta);
  if (document.fonts) document.fonts.ready.then(aturLabel);

  // Untuk menguji dari console.
  window.Jagat = { cariJalur, uraiRiak, periksaData, cicilanBulanan, labaPerGelas, anggaranRani, nilaiMajemuk, nilaiDcf,
    titikImpas, untungPelanggan, tigaLaporan, napasUsaha, pajakUsaha, nilaiPrivat, rondeInvestasi, arusCabang, npv, irr, balikModal, hitungIpo };
})();
