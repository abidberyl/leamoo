// === HELPER PERAN, STORAGE & KEAMANAN TEKS ===
const KEY_VIDEO_CUSTOM = "leamoo_video_custom_v2";
const KEY_ULASAN_VIDEO = "leamoo_ulasan_video_v1";
const KEY_FLASH_20 = "leamoo_flash20_v1";

function isModeGuruAktif() {
  const u = JSON.parse(localStorage.getItem("leamoo_user_v1")) || null;
  return u ? u.role === "guru" : (typeof state !== "undefined" && state.role === "guru");
}

function ambilUserAktivitas() {
  return JSON.parse(localStorage.getItem("leamoo_user_v1")) || { nama: "Siswa", email: "siswa@leamoo.id", role: "siswa" };
}

function amanHtml(teks) {
  return String(teks || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function ubahLinkYouTubeEmbed(url) {
  if (!url) return null;
  const regExp = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.match(regExp);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

// Fallback jika defaultVideo15 belum tersedia dari materi.js
function buatDaftarVideoBawaan() {
  if (typeof defaultVideo15 !== "undefined" && Array.isArray(defaultVideo15) && defaultVideo15.length > 0) {
    return JSON.parse(JSON.stringify(defaultVideo15));
  }
  if (typeof defaultMateri !== "undefined" && Array.isArray(defaultMateri) && defaultMateri.length > 0) {
    return defaultMateri.map(m => ({
      id: m.id,
      minggu: m.minggu || `Minggu ${m.id}`,
      judul: m.judul,
      deskripsi: m.ringkasan || "",
      url: m.videoUrl || "",
      cariQuery: `Materi SKI SMA ${m.judul}`,
      terkunci: false
    }));
  }
  return [
    { id: 1, minggu: "Minggu 1", judul: "Pengantar SKI & Khulafaur Rasyidin", deskripsi: "Fondasi kepemimpinan Islam awal.", url: "", cariQuery: "SKI Khulafaur Rasyidin", terkunci: false }
  ];
}

// === 1. SUB-TAB AKTIVITAS ===
function switchSubAktivitas(subId) {
  document.querySelectorAll(".sub-aktivitas").forEach(el => el.classList.add("hidden"));
  const target = document.getElementById(subId);
  if (target) target.classList.remove("hidden");

  document.querySelectorAll(".sub-btn").forEach(btn => {
    btn.classList.remove("bg-indigo-600", "text-white");
    btn.classList.add("bg-slate-100", "text-slate-700");
  });
  const activeBtn = document.getElementById("btn-" + subId);
  if (activeBtn) {
    activeBtn.classList.remove("bg-slate-100", "text-slate-700");
    activeBtn.classList.add("bg-indigo-600", "text-white");
  }

  if (subId === "sub-video") renderVideo15();
  if (subId === "sub-kasus" && typeof renderStudiKasusTabAktivitas === "function") renderStudiKasusTabAktivitas();
}

// === 2. VIDEO YOUTUBE CUSTOM (GURU) & ULASAN VIDEO (SISWA -> DILIHAT GURU) ===
let videoAktifIdx = 0;
let filterUlasanGuru = "video_ini"; // "video_ini" | "semua"

function ambilDaftarVideo() {
  const tersimpan = JSON.parse(localStorage.getItem(KEY_VIDEO_CUSTOM));
  if (tersimpan && Array.isArray(tersimpan) && tersimpan.length > 0) return tersimpan;
  const awal = buatDaftarVideoBawaan();
  localStorage.setItem(KEY_VIDEO_CUSTOM, JSON.stringify(awal));
  return awal;
}

function simpanDaftarVideo(data) {
  localStorage.setItem(KEY_VIDEO_CUSTOM, JSON.stringify(data));
}

function ambilSemuaUlasanVideo() {
  return JSON.parse(localStorage.getItem(KEY_ULASAN_VIDEO)) || {};
}

function simpanSemuaUlasanVideo(data) {
  localStorage.setItem(KEY_ULASAN_VIDEO, JSON.stringify(data));
}

function renderBintang(jumlah) {
  const n = Math.min(5, Math.max(1, Number(jumlah) || 5));
  return "⭐".repeat(n);
}

function renderVideo15() {
  const wadah = document.getElementById("sub-video");
  if (!wadah) return;

  const isGuru = isModeGuruAktif();
  const user = ambilUserAktivitas();
  const daftar = ambilDaftarVideo();
  if (videoAktifIdx >= daftar.length) videoAktifIdx = 0;
  const v = daftar[videoAktifIdx];
  const terkunciSiswa = Boolean(v.terkunci) && !isGuru;
  const ytEmbed = ubahLinkYouTubeEmbed(v.url);

  // 1. Area Pemutar Video (Kiri)
  let playerHtml = "";
  if (terkunciSiswa) {
    playerHtml = `
      <div class="aspect-video rounded-xl bg-slate-100 border border-slate-300 flex flex-col items-center justify-center p-6 text-center">
        <span class="text-3xl mb-2">🔒</span>
        <p class="text-sm font-bold text-slate-700">Video ${amanHtml(v.minggu)} sedang ditutup oleh Guru.</p>
        <p class="text-xs text-slate-500 mt-1">Pilih video lain yang terbuka atau tunggu Guru membukanya.</p>
      </div>`;
  } else if (ytEmbed) {
    playerHtml = `
      <div class="aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
        <iframe class="w-full h-full" src="${ytEmbed}" title="${amanHtml(v.judul)}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
      <div class="mt-2 flex justify-end">
        <a href="${amanHtml(v.url)}" target="_blank" class="text-[11px] font-bold text-rose-600 hover:underline">▶ Buka langsung di YouTube ↗</a>
      </div>`;
  } else if (v.url) {
    playerHtml = `
      <div class="aspect-video rounded-xl bg-slate-900 text-white flex flex-col items-center justify-center p-6 text-center gap-3">
        <span class="text-3xl">🎬</span>
        <p class="text-sm font-bold">${amanHtml(v.judul)}</p>
        <a href="${amanHtml(v.url)}" target="_blank" class="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition">▶ Klik &amp; Tonton Video ↗</a>
      </div>`;
  } else {
    const linkCari = `https://www.youtube.com/results?search_query=${encodeURIComponent(v.cariQuery || v.judul)}`;
    playerHtml = `
      <div class="aspect-video rounded-xl bg-gradient-to-br from-slate-800 to-indigo-950 text-white flex flex-col items-center justify-center p-6 text-center gap-2.5">
        <span class="text-3xl">🎬</span>
        <p class="text-sm font-bold">${amanHtml(v.judul)}</p>
        <p class="text-xs text-slate-300 max-w-md">${amanHtml(v.deskripsi)}</p>
        <a href="${linkCari}" target="_blank" class="mt-1 px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition">
          ▶ Tonton Referensi di YouTube ↗
        </a>
        ${isGuru ? `<p class="text-[11px] text-amber-300 mt-1">Tips Guru: Klik <b>✏️ Edit Video</b> atau gunakan kolom <b>+ Tambah Video YouTube Custom</b> di bawah.</p>` : ""}
      </div>`;
  }

  // 2. Kolom Tambah Video Custom (HANYA UNTUK GURU)
  const formCustomGuruHtml = isGuru ? `
    <form onsubmit="tambahVideoCustomGuru(event)" class="mt-4 p-4 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2.5">
      <div class="flex items-center justify-between">
        <p class="text-xs font-extrabold text-amber-950">➕ Tambah Video YouTube Custom (Khusus Guru)</p>
        <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-200 text-amber-900">Hanya Guru</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <input id="inputLabelVideoCustom" type="text" required placeholder="Label (misal: Minggu 16 / Tambahan)" class="px-3 py-2 rounded-xl border border-amber-200 bg-white text-xs" />
        <input id="inputJudulVideoCustom" type="text" required placeholder="Judul Video Pembelajaran..." class="px-3 py-2 rounded-xl border border-amber-200 bg-white text-xs" />
      </div>
      <input id="inputUrlVideoCustom" type="url" required placeholder="Tempel Link YouTube (https://www.youtube.com/watch?v=... atau https://youtu.be/...)" class="w-full px-3 py-2 rounded-xl border border-amber-200 bg-white text-xs" />
      <input id="inputDescVideoCustom" type="text" placeholder="Deskripsi singkat video (opsional)..." class="w-full px-3 py-2 rounded-xl border border-amber-200 bg-white text-xs" />
      <button type="submit" class="px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold hover:bg-amber-700 transition">
        💾 Tambahkan Video ke Daftar
      </button>
    </form>
  ` : "";

  // 3. Panel Samping Kanan: Ulasan Video (Siswa = Form + Riwayat | Guru = Hasil Ulasan Murid)
  const semuaUlasanMap = ambilSemuaUlasanVideo();
  const ulasanVideoIni = semuaUlasanMap[v.id] || [];

  let panelKananHtml = "";
  if (isGuru) {
    // Kumpulkan semua ulasan dari seluruh video jika guru memilih filter "semua"
    const daftarTampil = filterUlasanGuru === "semua"
      ? daftar.flatMap(vid => (semuaUlasanMap[vid.id] || []).map(u => ({ ...u, videoId: vid.id, labelVideo: `${vid.minggu}: ${vid.judul}` })))
      : ulasanVideoIni.map(u => ({ ...u, videoId: v.id, labelVideo: `${v.minggu}` }));

    const totalSemuaUlasan = Object.values(semuaUlasanMap).reduce((acc, arr) => acc + (arr ? arr.length : 0), 0);

    panelKananHtml = `
      <div class="bg-amber-50/60 rounded-xl border border-amber-200 p-4 flex flex-col h-full">
        <div class="flex items-center justify-between gap-2 mb-2">
          <h4 class="font-extrabold text-amber-950 text-sm">📋 Hasil Ulasan Murid</h4>
          <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-200 text-amber-900">${daftarTampil.length} ulasan</span>
        </div>

        <div class="flex gap-1.5 mb-3">
          <button onclick="setFilterUlasanGuru('video_ini')" class="flex-1 py-1.5 rounded-lg text-[11px] font-bold transition ${filterUlasanGuru === "video_ini" ? "bg-amber-600 text-white" : "bg-white text-amber-900 border border-amber-200"}">
            Video Ini (${ulasanVideoIni.length})
          </button>
          <button onclick="setFilterUlasanGuru('semua')" class="flex-1 py-1.5 rounded-lg text-[11px] font-bold transition ${filterUlasanGuru === "semua" ? "bg-amber-600 text-white" : "bg-white text-amber-900 border border-amber-200"}">
            Semua Video (${totalSemuaUlasan})
          </button>
        </div>

        <div class="space-y-2.5 overflow-y-auto max-h-[420px] pr-1 flex-1">
          ${daftarTampil.length === 0
            ? `<p class="text-xs text-amber-900/70 italic bg-white p-3.5 rounded-xl border border-amber-100">Belum ada ulasan murid untuk pilihan ini.</p>`
            : daftarTampil.map(u => `
                <div class="p-3 rounded-xl bg-white border border-amber-200 space-y-1">
                  <div class="flex items-start justify-between gap-2">
                    <div class="min-w-0">
                      <p class="text-xs font-extrabold text-slate-800 truncate">${amanHtml(u.nama)}</p>
                      <p class="text-[10px] text-indigo-600 truncate">${amanHtml(u.email)}</p>
                    </div>
                    <button onclick="hapusUlasanVideoGuru(${u.videoId}, ${u.id})" title="Hapus Ulasan" class="text-[10px] font-bold text-rose-600 hover:underline shrink-0">Hapus</button>
                  </div>
                  ${filterUlasanGuru === "semua" ? `<p class="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded inline-block">${amanHtml(u.labelVideo)}</p>` : ""}
                  <p class="text-[11px]">${renderBintang(u.rating)} <span class="text-[10px] text-slate-400">• ${amanHtml(u.waktu)}</span></p>
                  <p class="text-xs text-slate-700 whitespace-pre-line leading-relaxed">${amanHtml(u.teks)}</p>
                </div>
              `).join("")
          }
        </div>
      </div>
    `;
  } else {
    // Mode Siswa: Form Ulasan + Daftar Ulasan untuk Video Ini
    panelKananHtml = `
      <div class="bg-slate-50 rounded-xl border border-slate-200 p-4 flex flex-col h-full">
        <h4 class="font-extrabold text-slate-800 text-sm mb-1">💬 Ulasan Video (${amanHtml(v.minggu)})</h4>
        <p class="text-[11px] text-slate-500 mb-3">Berikan rating dan ulasan/rangkuman setelah menonton video ini.</p>

        ${terkunciSiswa ? `
          <div class="p-4 rounded-xl bg-white border border-slate-200 text-xs text-slate-500 text-center">
            🔒 Ulasan tidak tersedia karena video sedang ditutup oleh Guru.
          </div>
        ` : `
          <form onsubmit="kirimUlasanVideoSiswa(event, ${v.id})" class="space-y-2.5 mb-4">
            <div>
              <label class="text-[11px] font-bold text-slate-700">Penilaian Pemahaman</label>
              <select id="ratingUlasanVideo" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold">
                <option value="5">⭐⭐⭐⭐⭐ Sangat Paham &amp; Menarik</option>
                <option value="4">⭐⭐⭐⭐ Paham dengan Baik</option>
                <option value="3">⭐⭐⭐ Cukup Paham</option>
                <option value="2">⭐⭐ Masih Perlu Penjelasan</option>
                <option value="1">⭐ Sulit Dipahami</option>
              </select>
            </div>
            <textarea id="teksUlasanVideo" rows="4" required placeholder="Tulis ulasan, poin penting, atau pertanyaanmu tentang video ini..." class="w-full p-3 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-indigo-500"></textarea>
            <button type="submit" class="w-full py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition">
              Kirim Ulasan Video (+15 XP)
            </button>
          </form>

          <div class="pt-3 border-t border-slate-200 flex-1 flex flex-col min-h-0">
            <p class="text-[11px] font-bold text-slate-600 mb-2">Ulasan Masuk (${ulasanVideoIni.length})</p>
            <div class="space-y-2 overflow-y-auto max-h-56 pr-1">
              ${ulasanVideoIni.length === 0
                ? `<p class="text-xs text-slate-400 italic">Belum ada ulasan. Jadilah yang pertama mengulas video ini!</p>`
                : ulasanVideoIni.map(u => {
                    const milikSaya = u.email === user.email;
                    return `
                      <div class="p-2.5 rounded-xl border ${milikSaya ? "bg-indigo-50/70 border-indigo-200" : "bg-white border-slate-200"}">
                        <div class="flex items-center justify-between gap-1">
                          <span class="text-xs font-bold text-slate-800">${amanHtml(u.nama)} ${milikSaya ? '<span class="text-[10px] text-indigo-600">(Kamu)</span>' : ""}</span>
                          <span class="text-[10px] text-slate-400">${amanHtml(u.waktu)}</span>
                        </div>
                        <p class="text-[10px] my-0.5">${renderBintang(u.rating)}</p>
                        <p class="text-xs text-slate-700 whitespace-pre-line">${amanHtml(u.teks)}</p>
                      </div>
                    `;
                  }).join("")
              }
            </div>
          </div>
        `}
      </div>
    `;
  }

  // Render Gabungan Kiri + Kanan
  wadah.className = "sub-aktivitas space-y-4";
  wadah.innerHTML = `
    <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h3 class="font-extrabold text-slate-900 text-sm sm:text-base">🎬 Video Pembelajaran YouTube (${daftar.length} Video)</h3>
          <p class="text-[11px] text-slate-500">${isGuru ? "Tambahkan video custom, edit link YouTube, dan pantau ulasan murid di samping kanan." : "Pilih video di bawah, tonton, lalu berikan ulasanmu di kolom sebelah kanan."}</p>
        </div>
        ${isGuru ? `
          <div class="flex flex-wrap gap-1.5">
            <button onclick="editVideoGuru(${videoAktifIdx})" class="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold hover:bg-amber-200">✏️ Edit Video</button>
            <button onclick="toggleKunciVideo(${videoAktifIdx})" class="px-2.5 py-1 rounded-lg text-xs font-bold ${v.terkunci ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}">
              ${v.terkunci ? "🔓 Buka" : "🔒 Tutup"}
            </button>
            <button onclick="hapusVideoGuru(${videoAktifIdx})" class="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 text-xs font-bold hover:bg-rose-100">🗑️ Hapus</button>
          </div>` : ""}
      </div>

      <!-- Tombol Pilihan Video -->
      <div class="flex flex-wrap gap-1.5 mb-4">
        ${daftar.map((item, i) => `
          <button onclick="pilihVideo(${i})" class="px-2.5 py-1.5 rounded-lg text-xs font-bold transition ${
            i === videoAktifIdx
              ? "bg-indigo-600 text-white shadow-xs"
              : item.terkunci
              ? "bg-slate-200 text-slate-500"
              : item.url
              ? "bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100"
              : "bg-slate-100 text-slate-700 hover:bg-indigo-50"
          }">
            ${item.terkunci ? "🔒 " : item.url ? "▶ " : ""}${amanHtml(item.minggu || `V${i + 1}`)}
          </button>
        `).join("")}
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div class="lg:col-span-2">
          ${playerHtml}
          <div class="mt-3">
            <span class="text-[11px] font-extrabold text-indigo-600 uppercase">${amanHtml(v.minggu)}</span>
            <h4 class="font-bold text-slate-900 text-sm sm:text-base">${amanHtml(v.judul)}</h4>
            <p class="text-xs text-slate-600 mt-1">${amanHtml(v.deskripsi)}</p>
          </div>
          ${formCustomGuruHtml}
        </div>
        <div>
          ${panelKananHtml}
        </div>
      </div>
    </div>
  `;
}

function pilihVideo(idx) {
  videoAktifIdx = idx;
  renderVideo15();
}

function tambahVideoCustomGuru(e) {
  e.preventDefault();
  if (!isModeGuruAktif()) return alert("Hanya Guru yang dapat menambahkan video custom.");

  const minggu = document.getElementById("inputLabelVideoCustom").value.trim();
  const judul = document.getElementById("inputJudulVideoCustom").value.trim();
  const url = document.getElementById("inputUrlVideoCustom").value.trim();
  const deskripsi = document.getElementById("inputDescVideoCustom").value.trim();

  if (!minggu || !judul || !url) return alert("Isi label, judul, dan link YouTube terlebih dahulu.");

  const daftar = ambilDaftarVideo();
  daftar.push({
    id: Date.now(),
    minggu,
    judul,
    deskripsi: deskripsi || "Video pembelajaran tambahan dari Guru.",
    url,
    cariQuery: judul,
    terkunci: false
  });
  simpanDaftarVideo(daftar);
  videoAktifIdx = daftar.length - 1;
  renderVideo15();
  alert("Video YouTube custom berhasil ditambahkan!");
}

function editVideoGuru(idx) {
  if (!isModeGuruAktif()) return alert("Hanya Guru yang dapat mengedit video.");
  const daftar = ambilDaftarVideo();
  const v = daftar[idx];
  const mingguBaru = prompt("Edit Label / Minggu:", v.minggu);
  if (mingguBaru === null) return;
  const judulBaru = prompt("Edit Judul Video:", v.judul);
  if (judulBaru === null) return;
  const urlBaru = prompt("Tempel Link YouTube (contoh: https://www.youtube.com/watch?v=...):", v.url || "");
  if (urlBaru === null) return;
  const descBaru = prompt("Edit Deskripsi Singkat:", v.deskripsi || "");
  if (descBaru === null) return;

  daftar[idx] = {
    ...v,
    minggu: mingguBaru.trim() || v.minggu,
    judul: judulBaru.trim() || v.judul,
    url: urlBaru.trim(),
    deskripsi: descBaru.trim()
  };
  simpanDaftarVideo(daftar);
  renderVideo15();
}

function toggleKunciVideo(idx) {
  if (!isModeGuruAktif()) return;
  const daftar = ambilDaftarVideo();
  daftar[idx].terkunci = !daftar[idx].terkunci;
  simpanDaftarVideo(daftar);
  renderVideo15();
}

function hapusVideoGuru(idx) {
  if (!isModeGuruAktif()) return;
  const daftar = ambilDaftarVideo();
  if (daftar.length <= 1) return alert("Minimal harus ada 1 video.");
  if (!confirm(`Hapus video "${daftar[idx].judul}"?`)) return;
  daftar.splice(idx, 1);
  simpanDaftarVideo(daftar);
  videoAktifIdx = 0;
  renderVideo15();
}

function kirimUlasanVideoSiswa(e, videoId) {
  e.preventDefault();
  if (isModeGuruAktif()) return;

  const teksEl = document.getElementById("teksUlasanVideo");
  const ratingEl = document.getElementById("ratingUlasanVideo");
  const teks = teksEl ? teksEl.value.trim() : "";
  const rating = ratingEl ? Number(ratingEl.value) : 5;
  if (!teks) return alert("Tulis ulasan video terlebih dahulu.");

  const user = ambilUserAktivitas();
  const semua = ambilSemuaUlasanVideo();
  if (!semua[videoId]) semua[videoId] = [];

  semua[videoId].unshift({
    id: Date.now(),
    nama: user.nama,
    email: user.email,
    rating,
    teks,
    waktu: new Date().toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })
  });

  simpanSemuaUlasanVideo(semua);
  if (typeof tambahXPSiswaAktif === "function") tambahXPSiswaAktif(15);
  renderVideo15();
}

function setFilterUlasanGuru(mode) {
  filterUlasanGuru = mode;
  renderVideo15();
}

function hapusUlasanVideoGuru(videoId, ulasanId) {
  if (!isModeGuruAktif()) return;
  if (!confirm("Hapus ulasan murid ini?")) return;
  const semua = ambilSemuaUlasanVideo();
  if (!semua[videoId]) return;
  semua[videoId] = semua[videoId].filter(u => u.id !== ulasanId);
  simpanSemuaUlasanVideo(semua);
  renderVideo15();
}

// === 3. LINI MASA DINASTI ISLAM ===
const dataTimeline = [
  { tahap: "632–661 M", judul: "Khulafaur Rasyidin", ringkas: "Fondasi syura, kodifikasi Al-Qur'an, dan administrasi negara.", poin: "Tokoh: Abu Bakar, Umar, Utsman, Ali" },
  { tahap: "661–750 M", judul: "Umayyah Damaskus", ringkas: "Arabisasi birokrasi, mata uang dinar, dan perluasan lintas benua.", poin: "Tokoh: Muawiyah I, Abdul Malik, Umar bin Abdul Aziz" },
  { tahap: "756–1031 M", judul: "Umayyah Andalusia", ringkas: "Cordoba menjadi pusat sains, perpustakaan, dan toleransi Eropa.", poin: "Tokoh: Abdurrahman ad-Dakhil, Abdurrahman III" },
  { tahap: "750–1258 M", judul: "Dinasti Abbasiyah", ringkas: "Zaman Keemasan Islam dengan Baitul Hikmah di Baghdad.", poin: "Tokoh: Harun ar-Rasyid, al-Ma'mun, Ibnu Sina, Al-Khawarizmi" },
  { tahap: "909–1517 M", judul: "Fatimiyah, Ayyubiyah & Mamluk", ringkas: "Al-Azhar, pembebasan Yerusalem, dan kemenangan Ain Jalut.", poin: "Tokoh: Shalahuddin al-Ayyubi, Qutuz, Baibars" },
  { tahap: "1299–1924 M", judul: "Utsmani, Safawi & Mughal", ringkas: "Konstantinopel 1453, Isfahan Nisf-e Jahan, dan Taj Mahal.", poin: "Tokoh: Muhammad al-Fatih, Shah Abbas I, Sultan Akbar" },
  { tahap: "Abad 13–20 M", judul: "Kesultanan Nusantara & Pembaruan", ringkas: "Pasai, Aceh, Demak, Mataram, Gowa-Tallo, hingga tajdid modern.", poin: "Tokoh: Wali Songo, K.H. Ahmad Dahlan, K.H. Hasyim Asy'ari" }
];

function renderTimeline() {
  const list = document.getElementById("listTimeline");
  if (!list) return;
  list.innerHTML = dataTimeline.map((item, idx) => `
    <button onclick="tampilTimeline(${idx})" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-indigo-600 hover:text-white transition">
      ${item.tahap}
    </button>
  `).join("");
  tampilTimeline(0);
}

function tampilTimeline(idx) {
  const d = dataTimeline[idx];
  if (!d) return;
  const elTahap = document.getElementById("tlTahap");
  if (elTahap) elTahap.innerText = d.tahap;
  const elJudul = document.getElementById("tlJudul");
  if (elJudul) elJudul.innerText = d.judul;
  const elRingkas = document.getElementById("tlRingkas");
  if (elRingkas) elRingkas.innerText = d.ringkas;
  const elPoin = document.getElementById("tlPoin");
  if (elPoin) elPoin.innerText = d.poin;
}

// === 4. TTS 10x10 DINASTI ISLAM (PENALARAN SMA) ===
const ttsGrid = [
  ["A", "B", "B", "A", "S", "I", "Y", "A", "H", null],
  ["N", null, null, null, "A", null, null, null, null, null],
  ["D", null, null, null, "F", null, null, null, null, null],
  ["A", "I", "N", "J", "A", "L", "U", "T", null, null],
  ["L", null, null, null, "W", null, "T", null, "S", null],
  ["U", null, "D", null, "I", null, "S", null, "I", null],
  ["S", null, "E", null, null, null, "M", null, "N", null],
  ["I", null, "M", null, null, "P", "A", "S", "A", "I"],
  ["A", null, "A", null, null, null, "N", null, null, null],
  [null, null, "K", "H", "A", "L", "I", "F", "A", "H"]
];

const ttsNomor = { "0-0": "1", "0-4": "2", "3-0": "3", "3-6": "4", "4-8": "5", "5-2": "6", "7-5": "7", "9-2": "8" };
let ttsSelesai = false;

function renderTTS() {
  const papan = document.getElementById("papanTTS");
  if (!papan) return;
  let html = "";
  for (let r = 0; r < ttsGrid.length; r++) {
    for (let c = 0; c < ttsGrid[r].length; c++) {
      const huruf = ttsGrid[r][c];
      if (huruf === null) {
        html += `<div class="w-7 h-7 sm:w-9 sm:h-9 bg-slate-800 rounded-md"></div>`;
      } else {
        const nomor = ttsNomor[`${r}-${c}`] || "";
        html += `
          <div class="relative w-7 h-7 sm:w-9 sm:h-9">
            ${nomor ? `<span class="absolute top-0.5 left-0.5 text-[8px] sm:text-[9px] font-bold text-indigo-600 pointer-events-none leading-none">${nomor}</span>` : ""}
            <input id="tts-${r}-${c}" maxlength="1" class="w-full h-full text-center font-bold uppercase text-xs sm:text-sm border-2 border-slate-300 rounded-md bg-white focus:border-indigo-600 focus:outline-none" />
          </div>`;
      }
    }
  }
  papan.innerHTML = html;
}

function cekTTS() {
  let benarSemua = true;
  for (let r = 0; r < ttsGrid.length; r++) {
    for (let c = 0; c < ttsGrid[r].length; c++) {
      const target = ttsGrid[r][c];
      if (target !== null) {
        const input = document.getElementById(`tts-${r}-${c}`);
        if (input.value.trim().toUpperCase() === target) {
          input.classList.remove("border-rose-400", "bg-rose-50");
          input.classList.add("border-emerald-500", "bg-emerald-50");
        } else {
          benarSemua = false;
          input.classList.remove("border-emerald-500", "bg-emerald-50");
          input.classList.add("border-rose-400", "bg-rose-50");
        }
      }
    }
  }
  const status = document.getElementById("statusTTS");
  if (benarSemua) {
    status.className = "text-sm font-semibold text-emerald-600 mt-3";
    status.innerText = "Luar biasa! Semua soal TTS terjawab benar! +50 XP 🎉";
    if (!ttsSelesai) {
      ttsSelesai = true;
      if (typeof tambahXPSiswaAktif === "function") tambahXPSiswaAktif(50);
      else if (typeof state !== "undefined") { state.xp += 50; saveState(); }
    }
  } else {
    status.className = "text-sm font-semibold text-rose-600 mt-3";
    status.innerText = "Masih ada kotak yang merah atau kosong. Analisis lagi petunjuknya!";
  }
}

// === 5. 20 FLASHCARDS (DENGAN EDIT & TAMBAH KHUSUS GURU) ===
let fcIdx = 0;
let fcTerbalik = false;

function ambilFlashcards20() {
  const tersimpan = JSON.parse(localStorage.getItem(KEY_FLASH_20));
  if (tersimpan && tersimpan.length) return tersimpan;
  return typeof defaultFlashcards !== "undefined" ? JSON.parse(JSON.stringify(defaultFlashcards)) : [];
}

function simpanFlashcards20(data) {
  localStorage.setItem(KEY_FLASH_20, JSON.stringify(data));
}

function renderFlashcard20() {
  const daftar = ambilFlashcards20();
  if (daftar.length === 0) return;
  if (fcIdx >= daftar.length) fcIdx = 0;
  const kartu = daftar[fcIdx];

  const label = document.getElementById("flashcardLabel");
  const text = document.getElementById("flashcardText");
  if (label) label.innerText = `${fcTerbalik ? "JAWABAN" : "PERTANYAAN"} (${fcIdx + 1} / ${daftar.length})`;
  if (text) text.innerText = fcTerbalik ? kartu.belakang : kartu.depan;

  const tabFc = document.getElementById("tab-flashcards");
  if (tabFc) {
    let barGuru = document.getElementById("kontrolFlashcardGuru");
    if (!barGuru) {
      barGuru = document.createElement("div");
      barGuru.id = "kontrolFlashcardGuru";
      barGuru.className = "mt-4 flex flex-wrap justify-center gap-2";
      tabFc.appendChild(barGuru);
    }
    if (isModeGuruAktif()) {
      barGuru.innerHTML = `
        <button onclick="editFlashcardGuru()" class="px-3 py-1.5 rounded-xl bg-amber-100 text-amber-900 text-xs font-bold hover:bg-amber-200">✏️ Edit Kartu Ini</button>
        <button onclick="tambahFlashcardGuru()" class="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold hover:bg-emerald-200">+ Tambah Kartu</button>
        <button onclick="hapusFlashcardGuru()" class="px-3 py-1.5 rounded-xl bg-rose-100 text-rose-800 text-xs font-bold hover:bg-rose-200">🗑️ Hapus Kartu</button>
      `;
    } else {
      barGuru.innerHTML = "";
    }
  }
}

window.flipCard = function () {
  fcTerbalik = !fcTerbalik;
  renderFlashcard20();
};

window.nextCard = function () {
  const daftar = ambilFlashcards20();
  if (daftar.length === 0) return;
  fcIdx = (fcIdx + 1) % daftar.length;
  fcTerbalik = false;
  renderFlashcard20();
};

function editFlashcardGuru() {
  const daftar = ambilFlashcards20();
  const k = daftar[fcIdx];
  const d = prompt("Edit Pertanyaan (Depan):", k.depan);
  if (d === null) return;
  const b = prompt("Edit Jawaban (Belakang):", k.belakang);
  if (b === null) return;
  daftar[fcIdx] = { depan: d.trim() || k.depan, belakang: b.trim() || k.belakang };
  simpanFlashcards20(daftar);
  renderFlashcard20();
}

function tambahFlashcardGuru() {
  const d = prompt("Masukkan Pertanyaan Flashcard Baru:");
  if (!d) return;
  const b = prompt("Masukkan Jawaban Flashcard Baru:");
  if (!b) return;
  const daftar = ambilFlashcards20();
  daftar.push({ depan: d.trim(), belakang: b.trim() });
  simpanFlashcards20(daftar);
  fcIdx = daftar.length - 1;
  fcTerbalik = false;
  renderFlashcard20();
}

function hapusFlashcardGuru() {
  const daftar = ambilFlashcards20();
  if (daftar.length <= 1) return alert("Minimal harus ada 1 kartu.");
  if (!confirm("Hapus kartu flashcard ini?")) return;
  daftar.splice(fcIdx, 1);
  simpanFlashcards20(daftar);
  fcIdx = 0;
  fcTerbalik = false;
  renderFlashcard20();
}

// Sinkron otomatis saat Guru/Siswa selesai login
const _prevTerapkanPeranAktivitas = window.terapkanPeranUser;
if (typeof _prevTerapkanPeranAktivitas === "function") {
  window.terapkanPeranUser = function (user) {
    _prevTerapkanPeranAktivitas(user);
    renderVideo15();
    renderFlashcard20();
  };
}

document.addEventListener("DOMContentLoaded", () => {
  renderVideo15();
  renderTimeline();
  renderTTS();
  renderFlashcard20();
  switchSubAktivitas("sub-video");
});