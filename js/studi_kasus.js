// === PETA PERSEBARAN DINASTI & SIMULASI MENJADI KHALIFAH (5 MISI) + DETEKSI HASIL DI DASBOR GURU ===
const KEY_KHALIFAH_LOCK = "leamoo_khalifah_lock_v1";
const KEY_KHALIFAH_HASIL = "leamoo_khalifah_hasil_v1";

const dataMisiKhalifah = [
  {
    id: 1,
    kode: "Misi 1",
    dinasti: "Dinasti Umayyah",
    kota: "Damaskus",
    era: "661–750 M",
    wilayah: "Syam, Mesir, Persia, Afrika Utara hingga perbatasan India",
    tokoh: "Muawiyah bin Abi Sufyan & Abdul Malik bin Marwan",
    mapX: 430, mapY: 165, warna: "#d97706",
    judul: "Misi 1: Mengungkap Rahasia Berdirinya Dinasti Umayyah",
    latar: "Pasca konflik politik tahun 661 M (Amul Jama'ah), kamu ditunjuk memimpin konsolidasi pemerintahan baru di Damaskus. Administrasi masih memakai bahasa Bizantium/Persia dan mata uang asing.",
    pertanyaan: "Sebagai Khalifah, strategi paling krusial untuk mengokohkan fondasi berdirinya Dinasti Umayyah adalah...",
    opsi: [
      { teks: "Menata birokrasi terpusat di Damaskus, melakukan arabisasi administrasi, dan mencetak mata uang dinar Islam sendiri.", skor: 100, benar: true, dampak: "Kedaulatan politik dan ekonomi menguat! Wilayah Islam berkembang stabil dari Syam hingga Afrika Utara." },
      { teks: "Menghentikan seluruh aktivitas perdagangan dan birokrasi dengan wilayah luar Arab.", skor: 40, benar: false, dampak: "Isolasi justru melumpuhkan kas Baitul Mal dan memperlemah kendali provinsi." },
      { teks: "Menghapus jabatan gubernur daerah dan membiarkan tiap wilayah berjalan tanpa koordinasi.", skor: 20, benar: false, dampak: "Tanpa koordinasi pusat, muncul perpecahan cepat di wilayah perbatasan." }
    ]
  },
  {
    id: 2,
    kode: "Misi 2",
    dinasti: "Dinasti Abbasiyah",
    kota: "Baghdad",
    era: "750–1258 M",
    wilayah: "Irak, Persia, Asia Tengah, Syam, Hijaz, dan Mesir",
    tokoh: "Harun ar-Rasyid, Al-Ma'mun, Ibnu Sina & Al-Khawarizmi",
    mapX: 525, mapY: 175, warna: "#4f46e5",
    judul: "Misi 2: Menyelidiki Kejayaan Ilmu Pengetahuan Abbasiyah",
    latar: "Kota Baghdad (Madinat as-Salam) dipenuhi pedagang dan manuskrip sains dari Yunani, Persia, dan India. Kamu berperan sebagai Khalifah Al-Ma'mun yang ingin membawa umat Islam ke Zaman Keemasan.",
    pertanyaan: "Kebijakan strategis manakah yang melahirkan lompatan sains, kedokteran, dan matematika di Baghdad?",
    opsi: [
      { teks: "Mendanai Baitul Hikmah sebagai pusat penerjemahan, observatorium, dan riset eksperimental terbuka bagi ilmuwan lintas latar belakang.", skor: 100, benar: true, dampak: "Zaman Keemasan tercapai! Lahir karya besar Al-Khawarizmi, Ibnu Sina, dan Ibnu al-Haitsam." },
      { teks: "Menyimpan seluruh manuskrip asing di ruang rahasia istana agar tidak dibaca masyarakat.", skor: 30, benar: false, dampak: "Ilmu pengetahuan mandek karena tidak dikaji dan diuji secara terbuka." },
      { teks: "Melarang pengkajian sains alam dan hanya mengizinkan satu bidang ilmu saja.", skor: 25, benar: false, dampak: "Peradaban kehilangan daya saing di bidang kedokteran, astronomi, dan teknologi." }
    ]
  },
  {
    id: 3,
    kode: "Misi 3",
    dinasti: "Umayyah Andalusia",
    kota: "Cordoba",
    era: "756–1031 M",
    wilayah: "Semenanjung Iberia (Spanyol & Portugal)",
    tokoh: "Abdurrahman ad-Dakhil, Abdurrahman III & Al-Hakam II",
    mapX: 145, mapY: 130, warna: "#0891b2",
    judul: "Misi 3: Memecahkan Penyebab Perpecahan Andalusia",
    latar: "Setelah masa keemasan Cordoba, muncul ambisi kekuasaan antar-elit istana, fanatisme etnis (Arab, Berber, Muwalladun), dan melemahnya otoritas pusat hingga memicu terpecahnya Andalusia menjadi Muluk ath-Thawaif (1031 M).",
    pertanyaan: "Sebagai Khalifah di Cordoba, langkah penyelamatan utama untuk mencegah keruntuhan dan perpecahan adalah...",
    opsi: [
      { teks: "Menegakkan keadilan lintas etnis, menyatukan koalisi pemimpin daerah, dan memperkuat persatuan militer serta intelektual.", skor: 100, benar: true, dampak: "Kohesi sosial terjaga! Andalusia terhindar dari perang saudara Muluk ath-Thawaif yang melemahkan umat." },
      { teks: "Membiarkan setiap gubernur kota berperang satu sama lain demi memperebutkan pajak.", skor: 15, benar: false, dampak: "Konflik internal membuka celah bagi kekuatan luar untuk merebut kota-kota Andalusia satu per satu." },
      { teks: "Menutup perpustakaan Cordoba dan menaikkan pajak rakyat kecil secara sepihak.", skor: 25, benar: false, dampak: "Kepercayaan rakyat runtuh dan pemberontakan lokal meluas." }
    ]
  },
  {
    id: 4,
    kode: "Misi 4",
    dinasti: "Dinasti Ayyubiyah",
    kota: "Kairo & Yerusalem",
    era: "1171–1250 M",
    wilayah: "Mesir, Suriah, Palestina, Yaman, dan Hijaz",
    tokoh: "Shalahuddin al-Ayyubi",
    mapX: 405, mapY: 215, warna: "#059669",
    judul: "Misi 4: Menelusuri Strategi Kepemimpinan Salahuddin Al-Ayyubi",
    latar: "Wilayah Mesir dan Suriah terpecah menghadapi Perang Salib. Setelah kamu berhasil menyatukan kekuatan dan memenangkan Pertempuran Hattin (1187 M), pasukanmu memasuki kota Yerusalem.",
    pertanyaan: "Keputusan kepemimpinan manakah yang mencerminkan strategi dan akhlak agung Shalahuddin al-Ayyubi?",
    opsi: [
      { teks: "Mempersatukan Mesir-Syam terlebih dahulu, memajukan madrasah, serta menjamin keselamatan warga sipil dan rumah ibadah lintas agama di Yerusalem.", skor: 100, benar: true, dampak: "Dunia menghormati etika kemanusiaan Islam! Kepemimpinan Ayyubiyah dikenang sebagai teladan keadilan." },
      { teks: "Melakukan pembalasan dendam terhadap seluruh penduduk sipil di dalam kota.", skor: 10, benar: false, dampak: "Bertentangan dengan etika perang Islam dan memicu siklus kebencian berkepanjangan." },
      { teks: "Menyerang langsung tanpa menyatukan dukungan wilayah Mesir dan Suriah terlebih dahulu.", skor: 35, benar: false, dampak: "Pasukan kekurangan logistik dan persatuan untuk menghadapi koalisi besar." }
    ]
  },
  {
    id: 5,
    kode: "Misi 5",
    dinasti: "Imperium Turki Utsmani",
    kota: "Istanbul (Konstantinopel)",
    era: "1299–1924 M",
    wilayah: "Anatolia, Balkan (Eropa Tenggara), Timur Tengah & Afrika Utara",
    tokoh: "Muhammad al-Fatih & Sulaiman al-Qanuni",
    mapX: 375, mapY: 112, warna: "#e11d48",
    judul: "Misi 5: Menganalisis Faktor Kemunduran Dinasti Utsmaniyah",
    latar: "Memasuki abad ke-18 hingga ke-19, Imperium Utsmani menghadapi ketertinggalan teknologi sains-militer dari Eropa, korupsi birokrasi, utang luar negeri, dan melemahnya disiplin pasukan Janissary.",
    pertanyaan: "Sebagai Sultan pembaru, diagnosis dan langkah reformasi paling tepat untuk mengatasi kemunduran Utsmaniyah adalah...",
    opsi: [
      { teks: "Mereformasi pendidikan sains-teknologi, membenahi birokrasi dari korupsi, memodernisasi hukum & militer, serta menjaga kedaulatan ekonomi.", skor: 100, benar: true, dampak: "Akar kemunduran teratasi! Kemajuan sains dan tata kelola bersih menjadi kunci ketahanan negara modern." },
      { teks: "Menolak seluruh perkembangan sains modern dan mempertahankan birokrasi yang korup.", skor: 15, benar: false, dampak: "Ketertinggalan semakin parah hingga imperium dijuluki 'The Sick Man of Europe'." },
      { teks: "Meminjam utang luar negeri tanpa batas hanya untuk membangun kemewahan istana.", skor: 20, benar: false, dampak: "Krisis fiskal menyerahkan kendali ekonomi negara kepada kekuatan kolonial asing." }
    ]
  }
];

let misiAktifIdx = 0;

function isGuruKhalifah() {
  const u = JSON.parse(localStorage.getItem("leamoo_user_v1")) || null;
  return u ? u.role === "guru" : (typeof state !== "undefined" && state.role === "guru");
}

function ambilUserKhalifah() {
  return JSON.parse(localStorage.getItem("leamoo_user_v1")) || { nama: "Siswa", email: "siswa@leamoo.id", role: "siswa" };
}

function escKh(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function ambilKunciMisiMap() {
  return JSON.parse(localStorage.getItem(KEY_KHALIFAH_LOCK)) || {};
}

function simpanKunciMisiMap(map) {
  localStorage.setItem(KEY_KHALIFAH_LOCK, JSON.stringify(map));
}

function ambilSemuaHasilKhalifah() {
  return JSON.parse(localStorage.getItem(KEY_KHALIFAH_HASIL)) || {};
}

function simpanHasilMisiUser(misiId, dataJawaban) {
  const user = ambilUserKhalifah();
  const semua = ambilSemuaHasilKhalifah();
  if (!semua[user.email]) {
    semua[user.email] = { nama: user.nama, email: user.email, misi: {}, terakhirUpdate: "" };
  }
  semua[user.email].nama = user.nama;
  const baruPertama = !semua[user.email].misi[misiId];
  semua[user.email].misi[misiId] = dataJawaban;
  semua[user.email].terakhirUpdate = new Date().toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
  localStorage.setItem(KEY_KHALIFAH_HASIL, JSON.stringify(semua));
  return baruPertama;
}

// Deteksi otomatis wadah Studi Kasus di HTML (apapun ID-nya)
function cariWadahStudiKasus() {
  const kandidatId = ["sub-kasus", "sub-skenario", "sub-studi", "sub-studi-kasus", "kasusBox"];
  for (const id of kandidatId) {
    const el = document.getElementById(id);
    if (el) return el;
  }

  const semuaSub = Array.from(document.querySelectorAll(".sub-aktivitas"));
  const cocokTeks = semuaSub.find(el => {
    const t = (el.innerText || "").toLowerCase();
    return t.includes("skenario bercabang") || t.includes("strategi kemajuan peradaban") || t.includes("peta persebaran dinasti") || t.includes("studi kasus");
  });
  if (cocokTeks) return cocokTeks;

  // Fallback urutan sub-tab ke-3 (Video=0, Lini Masa=1, Studi Kasus=2)
  if (semuaSub.length >= 3) return semuaSub[2];
  return null;
}

function perbaruiTombolSubTabKasus() {
  const tombolList = Array.from(document.querySelectorAll(".sub-btn, button"));
  const btn = tombolList.find(b => {
    const t = (b.innerText || "").trim().toLowerCase();
    return t === "studi kasus" || t === "peta & simulasi khalifah";
  });
  if (btn) {
    btn.innerText = "Peta & Simulasi Khalifah";
    if (!btn.dataset.khalifahBound) {
      btn.dataset.khalifahBound = "1";
      btn.addEventListener("click", () => setTimeout(renderStudiKasusTabAktivitas, 50));
    }
  }
}

function renderPetaDinastiSVG(aktifIdx, hasilUserMap, kunciMap, isGuru) {
  return `
    <div class="rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-4 border border-indigo-500/30 text-white">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div>
          <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 uppercase">🗺️ Peta Persebaran Dinasti Utama</span>
          <h4 class="text-sm sm:text-base font-extrabold mt-1">Klik Titik Wilayah di Peta untuk Membuka Misi Khalifah</h4>
        </div>
        <span class="text-[11px] text-slate-300 font-semibold">5 Pusat Peradaban Islam</span>
      </div>

      <div class="w-full overflow-x-auto">
        <svg viewBox="0 0 680 275" class="w-full min-w-[480px] h-auto rounded-xl bg-[#0c1a2e] border border-slate-700/80">
          <g stroke="#1e3a5f" stroke-width="0.7" stroke-dasharray="3 3" opacity="0.5">
            <line x1="0" y1="70" x2="680" y2="70"/><line x1="0" y1="140" x2="680" y2="140"/><line x1="0" y1="210" x2="680" y2="210"/>
            <line x1="170" y1="0" x2="170" y2="275"/><line x1="340" y1="0" x2="340" y2="275"/><line x1="510" y1="0" x2="510" y2="275"/>
          </g>

          <path d="M55,95 L165,85 L220,105 L285,82 L390,85 L465,100 L595,95 L645,140 L615,215 L535,235 L460,200 L425,250 L360,255 L295,215 L155,210 L85,180 Z"
            fill="#162d47" stroke="#2e527a" stroke-width="1.5"/>
          <path d="M175,135 Q275,120 375,148 Q330,175 215,172 Z" fill="#0b223d" stroke="#254c73" stroke-width="1"/>
          <text x="270" y="158" fill="#648bb3" font-size="9" font-style="italic" text-anchor="middle">Laut Mediterania</text>

          <path d="M430,165 Q480,150 525,175 M430,165 Q285,115 145,130 M430,165 L405,215 M430,165 L375,112"
            fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="5 4" opacity="0.65"/>

          ${dataMisiKhalifah.map((m, idx) => {
            const aktif = idx === aktifIdx;
            const selesai = Boolean(hasilUserMap[m.id]);
            const terkunci = Boolean(kunciMap[m.id]);
            const radius = aktif ? 13 : 9;
            return `
              <g onclick="pilihMisiKhalifah(${idx})" style="cursor:pointer;">
                ${aktif ? `<circle cx="${m.mapX}" cy="${m.mapY}" r="20" fill="${m.warna}" opacity="0.28"/>` : ""}
                <circle cx="${m.mapX}" cy="${m.mapY}" r="${radius}" fill="${terkunci && !isGuru ? "#64748b" : m.warna}" stroke="#ffffff" stroke-width="${aktif ? 3 : 2}"/>
                <text x="${m.mapX}" y="${m.mapY + 3.5}" fill="#ffffff" font-size="9" font-weight="bold" text-anchor="middle">${terkunci && !isGuru ? "🔒" : (selesai ? "✓" : m.id)}</text>
                <rect x="${m.mapX - 48}" y="${m.mapY + 15}" width="96" height="17" rx="5" fill="#0f172a" opacity="0.88"/>
                <text x="${m.mapX}" y="${m.mapY + 26.5}" fill="${aktif ? "#fcd34d" : "#e2e8f0"}" font-size="8.5" font-weight="bold" text-anchor="middle">${m.kota}</text>
              </g>
            `;
          }).join("")}
        </svg>
      </div>
    </div>
  `;
}

function renderStudiKasusTabAktivitas() {
  perbaruiTombolSubTabKasus();
  const wadah = cariWadahStudiKasus();
  if (!wadah) return;

  const isGuru = isGuruKhalifah();
  const user = ambilUserKhalifah();
  const kunciMap = ambilKunciMisiMap();
  const semuaHasil = ambilSemuaHasilKhalifah();
  const hasilSaya = (semuaHasil[user.email] && semuaHasil[user.email].misi) ? semuaHasil[user.email].misi : {};
  const m = dataMisiKhalifah[misiAktifIdx] || dataMisiKhalifah[0];
  const misiTerkunci = Boolean(kunciMap[m.id]);
  const terkunciUntukSiswa = misiTerkunci && !isGuru;
  const jumlahSelesaiSaya = Object.keys(hasilSaya).length;

  const nilaiArr = Object.values(hasilSaya).map(h => h.skor);
  const rataSkorSaya = nilaiArr.length ? Math.round(nilaiArr.reduce((a, b) => a + b, 0) / nilaiArr.length) : 0;

  const tombolMisiHtml = dataMisiKhalifah.map((item, i) => {
    const done = Boolean(hasilSaya[item.id]);
    const locked = Boolean(kunciMap[item.id]);
    return `
      <button onclick="pilihMisiKhalifah(${i})" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${
        i === misiAktifIdx
          ? "bg-indigo-600 text-white shadow-xs"
          : locked
          ? "bg-slate-200 text-slate-500"
          : done
          ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
          : "bg-slate-100 text-slate-700 hover:bg-indigo-50"
      }">
        ${locked ? "🔒 " : done ? "✓ " : ""}${item.kode}: ${item.dinasti.replace("Dinasti ", "").replace("Imperium ", "")}
      </button>
    `;
  }).join("");

  const daftarMuridHasil = Object.values(semuaHasil);
  const panelRekapGuruHtml = isGuru ? `
    <div class="mt-5 p-5 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 class="text-sm font-extrabold text-amber-950">👨‍🏫 Deteksi Hasil Simulasi Khalifah Siswa (${daftarMuridHasil.length} siswa)</h4>
          <p class="text-[11px] text-amber-800">Hasil setiap misi yang dikerjakan murid otomatis masuk ke sini dan ke Dashboard Guru.</p>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <button onclick="aturKunciSemuaMisi(false)" class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-bold">🔓 Buka Semua Misi</button>
          <button onclick="aturKunciSemuaMisi(true)" class="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-[11px] font-bold">🔒 Kunci Semua Misi</button>
        </div>
      </div>

      ${daftarMuridHasil.length === 0
        ? `<p class="text-xs text-amber-900/70 italic bg-white p-3.5 rounded-xl border border-amber-100">Belum ada murid yang menyelesaikan Misi Simulasi Khalifah.</p>`
        : `<div class="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            ${daftarMuridHasil.map(s => {
              const listMisi = Object.entries(s.misi || {});
              const avg = listMisi.length ? Math.round(listMisi.reduce((a, [, v]) => a + v.skor, 0) / listMisi.length) : 0;
              return `
                <div class="p-3.5 rounded-xl bg-white border border-amber-200 space-y-1.5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span class="text-xs font-extrabold text-slate-800">${escKh(s.nama)}</span>
                      <span class="text-[11px] text-indigo-600">(${escKh(s.email)})</span>
                      <span class="text-[10px] text-slate-400">• ${escKh(s.terakhirUpdate)}</span>
                    </div>
                    <div class="flex items-center gap-1.5">
                      <span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800">${listMisi.length}/5 Misi</span>
                      <span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">Rata-rata: ${avg}/100</span>
                    </div>
                  </div>
                  <div class="flex flex-wrap gap-1.5">
                    ${dataMisiKhalifah.map(dm => {
                      const h = s.misi ? s.misi[dm.id] : null;
                      return `<span class="text-[10px] font-bold px-2 py-0.5 rounded-md ${h ? (h.benar ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-amber-50 text-amber-700 border border-amber-200") : "bg-slate-100 text-slate-400"}">
                        M${dm.id}: ${h ? `${h.skor} poin` : "Belum"}
                      </span>`;
                    }).join("")}
                  </div>
                </div>
              `;
            }).join("")}
          </div>`
      }
    </div>
  ` : "";

  const hasilMisiIni = hasilSaya[m.id];

  wadah.innerHTML = `
    <div class="space-y-4">
      ${renderPetaDinastiSVG(misiAktifIdx, hasilSaya, kunciMap, isGuru)}

      <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="text-xs font-extrabold px-2.5 py-1 rounded-md bg-amber-50 text-amber-800">
              👑 Simulasi Menjadi Khalifah (${jumlahSelesaiSaya}/5 Misi Selesai • Rata-rata: ${rataSkorSaya}/100)
            </span>
            <h3 class="text-base sm:text-lg font-extrabold text-slate-900 mt-2">${m.judul}</h3>
          </div>
          ${isGuru ? `
            <button onclick="toggleKunciMisiKhalifah(${m.id})" class="px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 ${misiTerkunci ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"}">
              ${misiTerkunci ? "🔓 Buka Misi Ini" : "🔒 Kunci Misi Ini"}
            </button>` : ""}
        </div>

        <div class="flex flex-wrap gap-1.5">${tombolMisiHtml}</div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <p class="text-[10px] font-bold text-slate-400 uppercase">Pusat &amp; Era</p>
            <p class="font-extrabold text-slate-800 mt-0.5">${m.kota} (${m.era})</p>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <p class="text-[10px] font-bold text-slate-400 uppercase">Wilayah Persebaran</p>
            <p class="font-bold text-slate-700 mt-0.5">${m.wilayah}</p>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <p class="text-[10px] font-bold text-slate-400 uppercase">Tokoh Kunci</p>
            <p class="font-bold text-slate-700 mt-0.5">${m.tokoh}</p>
          </div>
        </div>

        ${terkunciUntukSiswa ? `
          <div class="p-7 rounded-2xl bg-slate-100 border border-slate-200 text-center space-y-1.5">
            <span class="text-3xl">🔒</span>
            <p class="text-sm font-extrabold text-slate-700">${m.kode} sedang dikunci oleh Guru.</p>
            <p class="text-xs text-slate-500">Pilih misi lain yang terbuka atau tunggu Guru membukanya.</p>
          </div>
        ` : `
          <div class="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-1.5">
            <p class="text-[11px] font-extrabold text-indigo-800 uppercase">📜 Situasi Kekhalifahan</p>
            <p class="text-xs sm:text-sm text-slate-800 leading-relaxed">${m.latar}</p>
            <p class="text-xs sm:text-sm font-extrabold text-slate-900 pt-1">${m.pertanyaan}</p>
          </div>

          <div class="space-y-2.5">
            ${m.opsi.map((op, i) => `
              <button onclick="putuskanMisiKhalifah(${misiAktifIdx}, ${i})" class="w-full text-left p-3.5 rounded-xl border border-slate-200 bg-white hover:border-indigo-500 hover:bg-indigo-50 text-xs sm:text-sm font-medium transition">
                <b>${String.fromCharCode(65 + i)}.</b> ${op.teks}
                ${isGuru && op.benar ? `<span class="ml-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700">✓ Keputusan Terbaik</span>` : ""}
              </button>
            `).join("")}
          </div>

          ${hasilMisiIni ? `
            <div class="p-4 rounded-xl border text-xs sm:text-sm font-semibold ${hasilMisiIni.benar ? "bg-emerald-50 border-emerald-200 text-emerald-900" : "bg-amber-50 border-amber-200 text-amber-900"}">
              <p class="font-extrabold">${hasilMisiIni.benar ? "✅ Keputusan Khalifah Tepat!" : "⚠️ Keputusan Masih Bisa Diperbaiki"} (Skor Misi: ${hasilMisiIni.skor}/100)</p>
              <p class="mt-1 font-normal">${escKh(hasilMisiIni.dampak)}</p>
              <p class="text-[11px] opacity-75 mt-1">✓ Hasil misimu sudah otomatis terdeteksi di Dashboard Guru.</p>
            </div>
          ` : ""}
        `}
      </div>

      ${panelRekapGuruHtml}
    </div>
  `;

  renderRekapDasborGuruGabungan();
}

function pilihMisiKhalifah(idx) {
  misiAktifIdx = idx;
  renderStudiKasusTabAktivitas();
}

function putuskanMisiKhalifah(idxMisi, idxOpsi) {
  const m = dataMisiKhalifah[idxMisi];
  const op = m.opsi[idxOpsi];
  const kunciMap = ambilKunciMisiMap();
  if (kunciMap[m.id] && !isGuruKhalifah()) return alert("Misi ini sedang dikunci oleh Guru.");

  const baruPertama = simpanHasilMisiUser(m.id, {
    judul: m.kode,
    skor: op.skor,
    benar: op.benar,
    dampak: op.dampak,
    pilihan: op.teks
  });

  if (baruPertama && typeof tambahXPSiswaAktif === "function") {
    tambahXPSiswaAktif(op.benar ? 30 : 10);
  }

  renderStudiKasusTabAktivitas();
}

function toggleKunciMisiKhalifah(misiId) {
  if (!isGuruKhalifah()) return;
  const map = ambilKunciMisiMap();
  map[misiId] = !map[misiId];
  simpanKunciMisiMap(map);
  renderStudiKasusTabAktivitas();
}

function aturKunciSemuaMisi(kunci) {
  if (!isGuruKhalifah()) return;
  if (!confirm(kunci ? "Kunci semua 5 Misi Simulasi Khalifah untuk murid?" : "Buka semua 5 Misi Simulasi Khalifah untuk murid?")) return;
  const map = {};
  dataMisiKhalifah.forEach(m => (map[m.id] = kunci));
  simpanKunciMisiMap(map);
  renderStudiKasusTabAktivitas();
}

// === PANEL DETEKSI OTOMATIS DI DASHBOARD GURU (#panelGuru) ===
function renderRekapDasborGuruGabungan() {
  const panelGuru = document.getElementById("panelGuru");
  if (!panelGuru || !isGuruKhalifah()) return;

  let box = document.getElementById("rekapKhalifahDanTTSDasborGuru");
  if (!box) {
    box = document.createElement("div");
    box.id = "rekapKhalifahDanTTSDasborGuru";
    box.className = "pt-4 border-t border-amber-200 space-y-3";
    panelGuru.appendChild(box);
  }

  const hasilKhalifah = Object.values(ambilSemuaHasilKhalifah());
  const hasilTTS = JSON.parse(localStorage.getItem("leamoo_tts_submit_v2")) || [];

  box.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 class="font-bold text-amber-950 text-base">5. Hasil Simulasi Khalifah (5 Misi) &amp; Tugas TTS Murid</h2>
        <p class="text-[11px] text-amber-800">Terdeteksi otomatis setiap kali siswa menyelesaikan misi atau mengumpulkan TTS.</p>
      </div>
      <div class="flex gap-1.5">
        <span class="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800">👑 ${hasilKhalifah.length} Siswa Misi</span>
        <span class="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">🧩 ${hasilTTS.length} Tugas TTS</span>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
      <div class="p-3.5 rounded-xl bg-white border border-amber-200 space-y-2">
        <p class="text-xs font-extrabold text-slate-800">👑 Rekap Simulasi Khalifah (Misi 1–5)</p>
        ${hasilKhalifah.length === 0
          ? `<p class="text-[11px] text-slate-400 italic">Belum ada murid yang menyelesaikan misi.</p>`
          : hasilKhalifah.map(s => {
              const arr = Object.values(s.misi || {});
              const avg = arr.length ? Math.round(arr.reduce((a, b) => a + b.skor, 0) / arr.length) : 0;
              return `
                <div class="p-2 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-2 text-[11px]">
                  <div class="min-w-0">
                    <p class="font-bold text-slate-800 truncate">${escKh(s.nama)}</p>
                    <p class="text-[10px] text-indigo-600 truncate">${escKh(s.email)}</p>
                  </div>
                  <span class="font-extrabold text-emerald-700 shrink-0">${arr.length}/5 Misi • ${avg}/100</span>
                </div>`;
            }).join("")
        }
      </div>

      <div class="p-3.5 rounded-xl bg-white border border-amber-200 space-y-2">
        <p class="text-xs font-extrabold text-slate-800">🧩 Rekap Tugas TTS Masuk</p>
        ${hasilTTS.length === 0
          ? `<p class="text-[11px] text-slate-400 italic">Belum ada tugas TTS yang dikumpulkan.</p>`
          : hasilTTS.map(s => `
              <div class="p-2 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-2 text-[11px]">
                <div class="min-w-0">
                  <p class="font-bold text-slate-800 truncate">${escKh(s.nama)}</p>
                  <p class="text-[10px] text-slate-500">Skor: <b>${s.skor}/100</b> • ${escKh(s.status)}</p>
                </div>
                <button onclick="terimaTugasTTSGuru('${s.email}')" class="px-2 py-1 rounded bg-emerald-600 text-white text-[10px] font-bold shrink-0">
                  ${s.status === "Diterima Guru" ? "✓ Diterima" : "Terima"}
                </button>
              </div>`).join("")
        }
      </div>
    </div>
  `;
}

// Sinkronisasi otomatis
window.renderKasus15 = renderStudiKasusTabAktivitas;
window.renderRekapDasborGuruGabungan = renderRekapDasborGuruGabungan;

const _prevPeranKhalifah = window.terapkanPeranUser;
if (typeof _prevPeranKhalifah === "function") {
  window.terapkanPeranUser = function (user) {
    _prevPeranKhalifah(user);
    renderStudiKasusTabAktivitas();
    renderRekapDasborGuruGabungan();
  };
}

document.addEventListener("DOMContentLoaded", () => {
  renderStudiKasusTabAktivitas();
  setTimeout(renderStudiKasusTabAktivitas, 400);
  setTimeout(renderRekapDasborGuruGabungan, 500);
});