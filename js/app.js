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
    { utama: "#C8324A", tinta: "#6E1423", kertas: "#FBEDEE" },
    { utama: "#2F6FB0", tinta: "#12355B", kertas: "#EAF2FA" },
    { utama: "#27794B", tinta: "#14452F", kertas: "#E9F5EE" },
    { utama: "#7B4BB3", tinta: "#3C1D63", kertas: "#F2ECF9" },
    { utama: "#A05F27", tinta: "#4F2D12", kertas: "#F8F0E7" },
    { utama: "#6B7480", tinta: "#2B3036", kertas: "#EFF1F3" },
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
    salah.forEach(s => console.error("Pemeriksaan data:", s));
    if (!salah.length) console.info(`Pemeriksaan data: tidak ada kesalahan (${KONSEP.length} konsep, ${HUBUNGAN.length} hubungan, ${RIAK.length} riak).`);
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
  const HALAMAN = ["peta", "jembatan", "cermin", "kuis"];

  function perbaruiJudul() {
    const t = tampilan();
    const nama = { peta: "Peta cincin", jembatan: "Jembatan", cermin: "Cermin", kuis: "Kuis", cerita: "Perjalanan Rp25.000" }[t];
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
  window.Jagat = { cariJalur, uraiRiak, periksaData, cicilanBulanan, labaPerGelas, anggaranRani };
})();
