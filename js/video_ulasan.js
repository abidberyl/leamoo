// === VIDEO YOUTUBE CUSTOM (KHUSUS GURU) & ULASAN VIDEO (SISWA -> DILIHAT GURU) ===
const KEY_VIDEO_CUSTOM_V3 = "leamoo_video_custom_v3";
const KEY_ULASAN_VIDEO_V3 = "leamoo_ulasan_video_v3";

let vidAktifIdx = 0;
let modeFilterUlasan = "video_ini"; // "video_ini" | "semua"

function isGuruVid() {
  const u = JSON.parse(localStorage.getItem("leamoo_user_v1")) || null;
  return u ? u.role === "guru" : (typeof state !== "undefined" && state.role === "guru");
}

function ambilUserVid() {
  return JSON.parse(localStorage.getItem("leamoo_user_v1")) || { nama: "Siswa", email: "siswa@leamoo.id", role: "siswa" };
}

function escVid(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function keEmbedYT(url) {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
}

function ambilDaftarVideoCustom() {
  const saved = JSON.parse(localStorage.getItem(KEY_VIDEO_CUSTOM_V3));
  if (saved && Array.isArray(saved) && saved.length > 0) return saved;

  const dasar = (typeof defaultMateri !== "undefined" && Array.isArray(defaultMateri) && defaultMateri.length > 0)
    ? defaultMateri.map(m => ({
        id: m.id,
        minggu: m.minggu || `Minggu ${m.id}`,
        judul: m.judul,
        deskripsi: m.ringkasan || "",
        url: m.videoUrl || "",
        terkunci: false
      }))
    : [{ id: 1, minggu: "Minggu 1", judul: "Pengantar SKI & Khulafaur Rasyidin", deskripsi: "Materi pembuka SKI.", url: "", terkunci: false }];

  localStorage.setItem(KEY_VIDEO_CUSTOM_V3, JSON.stringify(dasar));
  return dasar;
}

function simpanDaftarVideoCustom(data) {
  localStorage.setItem(KEY_VIDEO_CUSTOM_V3, JSON.stringify(data));
}

function ambilUlasanVideoMap() {
  return JSON.parse(localStorage.getItem(KEY_ULASAN_VIDEO_V3)) || {};
}

function simpanUlasanVideoMap(data) {
  localStorage.setItem(KEY_ULASAN_VIDEO_V3, JSON.stringify(data));
}

function cariWadahVideo() {
  const byId = document.getElementById("sub-video");
  if (byId) return byId;

  const catatan = document.getElementById("catatanSiswa");
  if (catatan) {
    const sub = catatan.closest(".sub-aktivitas");
    if (sub) return sub;
  }

  const iframe = document.querySelector("#tab-aktivitas iframe");
  if (iframe) {
    const sub = iframe.closest(".sub-aktivitas") || iframe.parentElement?.parentElement;
    if (sub) return sub;
  }

  return document.querySelector("#tab-aktivitas .sub-aktivitas");
}

function renderVideoCustomDanUlasan() {
  const wadah = cariWadahVideo();
  if (!wadah) return;

  const isGuru = isGuruVid();
  const user = ambilUserVid();
  const daftar = ambilDaftarVideoCustom();
  if (vidAktifIdx >= daftar.length) vidAktifIdx = 0;
  const v = daftar[vidAktifIdx];
  const terkunciSiswa = Boolean(v.terkunci) && !isGuru;
  const ytEmbed = keEmbedYT(v.url);

  // 1. Pemutar Video (Kiri)
  let playerHtml = "";
  if (terkunciSiswa) {
    playerHtml = `
      <div class="aspect-video rounded-xl bg-slate-100 border border-slate-300 flex flex-col items-center justify-center p-6 text-center">
        <span class="text-3xl mb-2">🔒</span>
        <p class="text-sm font-bold text-slate-700">Video ${escVid(v.minggu)} sedang ditutup oleh Guru.</p>
        <p class="text-xs text-slate-500 mt-1">Pilih video lain yang terbuka atau tunggu Guru membukanya.</p>
      </div>`;
  } else if (ytEmbed) {
    playerHtml = `
      <div class="aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
        <iframe class="w-full h-full" src="${ytEmbed}" title="${escVid(v.judul)}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
      <div class="mt-2 flex justify-end">
        <a href="${escVid(v.url)}" target="_blank" class="text-[11px] font-bold text-rose-600 hover:underline">▶ Buka di YouTube ↗</a>
      </div>`;
  } else if (v.url) {
    playerHtml = `
      <div class="aspect-video rounded-xl bg-slate-900 text-white flex flex-col items-center justify-center p-6 text-center gap-3">
        <span class="text-3xl">🎬</span>
        <p class="text-sm font-bold">${escVid(v.judul)}</p>
        <a href="${escVid(v.url)}" target="_blank" class="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition">▶ Klik &amp; Tonton Video ↗</a>
      </div>`;
  } else {
    const qLink = `https://www.youtube.com/results?search_query=${encodeURIComponent("Materi SKI SMA " + v.judul)}`;
    playerHtml = `
      <div class="aspect-video rounded-xl bg-gradient-to-br from-slate-800 to-indigo-950 text-white flex flex-col items-center justify-center p-6 text-center gap-2.5">
        <span class="text-3xl">🎬</span>
        <p class="text-sm font-bold">${escVid(v.judul)}</p>
        <p class="text-xs text-slate-300 max-w-md">${escVid(v.deskripsi)}</p>
        <a href="${qLink}" target="_blank" class="mt-1 px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition">
          ▶ Cari &amp; Tonton di YouTube ↗
        </a>
        ${isGuru ? `<p class="text-[11px] text-amber-300 mt-1">Klik <b>✏️ Edit Video</b> atau tambah lewat kolom <b>Video Custom</b> di bawah.</p>` : ""}
      </div>`;
  }

  // 2. Kolom Tambah Video Custom (HANYA TAMPIL DI MODE GURU)
  const formTambahGuru = isGuru ? `
    <form onsubmit="simpanVideoCustomBaru(event)" class="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-2.5">
      <div class="flex items-center justify-between">
        <p class="text-xs font-extrabold text-amber-950">➕ Tambah Video YouTube Custom (Khusus Guru)</p>
        <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-200 text-amber-900">Hanya Guru</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <input id="vidCustomMinggu" type="text" required placeholder="Label (misal: Minggu 16 / Tambahan)" class="px-3 py-2 rounded-xl border border-amber-200 bg-white text-xs" />
        <input id="vidCustomJudul" type="text" required placeholder="Judul Video Pembelajaran..." class="px-3 py-2 rounded-xl border border-amber-200 bg-white text-xs" />
      </div>
      <input id="vidCustomUrl" type="url" required placeholder="Tempel Link YouTube (https://www.youtube.com/watch?v=... atau https://youtu.be/...)" class="w-full px-3 py-2 rounded-xl border border-amber-200 bg-white text-xs" />
      <input id="vidCustomDesc" type="text" placeholder="Deskripsi singkat (opsional)..." class="w-full px-3 py-2 rounded-xl border border-amber-200 bg-white text-xs" />
      <button type="submit" class="px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold hover:bg-amber-700 transition">
        💾 Tambahkan Video Custom
      </button>
    </form>
  ` : "";

  // 3. Samping Kanan: Guru = Hasil Ulasan Murid | Siswa = Beri Ulasan Video
  const ulasanMap = ambilUlasanVideoMap();
  const ulasanVideoIni = ulasanMap[v.id] || [];

  let kolomKananHtml = "";
  if (isGuru) {
    const semuaUlasanFlat = daftar.flatMap(item =>
      (ulasanMap[item.id] || []).map(u => ({ ...u, videoId: item.id, labelVideo: `${item.minggu}: ${item.judul}` }))
    );
    const daftarTampil = modeFilterUlasan === "semua"
      ? semuaUlasanFlat
      : ulasanVideoIni.map(u => ({ ...u, videoId: v.id, labelVideo: v.minggu }));

    kolomKananHtml = `
      <div class="bg-amber-50/70 rounded-xl border border-amber-200 p-4 flex flex-col h-full">
        <div class="flex items-center justify-between gap-2 mb-2">
          <h4 class="font-extrabold text-amber-950 text-sm">📋 Hasil Ulasan Murid</h4>
          <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-200 text-amber-900">${daftarTampil.length} ulasan</span>
        </div>

        <div class="flex gap-1.5 mb-3">
          <button onclick="ubahFilterUlasan('video_ini')" class="flex-1 py-1.5 rounded-lg text-[11px] font-bold transition ${modeFilterUlasan === "video_ini" ? "bg-amber-600 text-white" : "bg-white text-amber-900 border border-amber-200"}">
            Video Ini (${ulasanVideoIni.length})
          </button>
          <button onclick="ubahFilterUlasan('semua')" class="flex-1 py-1.5 rounded-lg text-[11px] font-bold transition ${modeFilterUlasan === "semua" ? "bg-amber-600 text-white" : "bg-white text-amber-900 border border-amber-200"}">
            Semua Video (${semuaUlasanFlat.length})
          </button>
        </div>

        <div class="space-y-2.5 overflow-y-auto max-h-[420px] pr-1 flex-1">
          ${daftarTampil.length === 0
            ? `<p class="text-xs text-amber-900/70 italic bg-white p-3.5 rounded-xl border border-amber-100">Belum ada ulasan murid pada pilihan ini.</p>`
            : daftarTampil.map(u => `
                <div class="p-3 rounded-xl bg-white border border-amber-200 space-y-1">
                  <div class="flex items-start justify-between gap-2">
                    <div class="min-w-0">
                      <p class="text-xs font-extrabold text-slate-800 truncate">${escVid(u.nama)}</p>
                      <p class="text-[10px] text-indigo-600 truncate">${escVid(u.email)}</p>
                    </div>
                    <button onclick="hapusUlasanMurid(${u.videoId}, ${u.id})" class="text-[10px] font-bold text-rose-600 hover:underline shrink-0">Hapus</button>
                  </div>
                  ${modeFilterUlasan === "semua" ? `<p class="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded inline-block">${escVid(u.labelVideo)}</p>` : ""}
                  <p class="text-[11px]">${"⭐".repeat(Math.min(5, Math.max(1, Number(u.rating) || 5)))} <span class="text-[10px] text-slate-400">• ${escVid(u.waktu)}</span></p>
                  <p class="text-xs text-slate-700 whitespace-pre-line leading-relaxed">${escVid(u.teks)}</p>
                </div>
              `).join("")
          }
        </div>
      </div>
    `;
  } else {
    kolomKananHtml = `
      <div class="bg-slate-50 rounded-xl border border-slate-200 p-4 flex flex-col h-full">
        <h4 class="font-extrabold text-slate-800 text-sm mb-1">💬 Ulasan Video (${escVid(v.minggu)})</h4>
        <p class="text-[11px] text-slate-500 mb-3">Tonton video di samping lalu tulis ulasan atau rangkumanmu.</p>

        ${terkunciSiswa ? `
          <div class="p-4 rounded-xl bg-white border border-slate-200 text-xs text-slate-500 text-center">
            🔒 Video sedang ditutup oleh Guru.
          </div>
        ` : `
          <form onsubmit="kirimUlasanMurid(event, ${v.id})" class="space-y-2.5 mb-4">
            <select id="inputRatingVid" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold">
              <option value="5">⭐⭐⭐⭐⭐ Sangat Paham &amp; Menarik</option>
              <option value="4">⭐⭐⭐⭐ Paham dengan Baik</option>
              <option value="3">⭐⭐⭐ Cukup Paham</option>
              <option value="2">⭐⭐ Perlu Penjelasan Lagi</option>
              <option value="1">⭐ Sulit Dipahami</option>
            </select>
            <textarea id="inputTeksUlasanVid" rows="4" required placeholder="Tulis ulasan, poin penting, atau pertanyaanmu..." class="w-full p-3 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-indigo-500"></textarea>
            <button type="submit" class="w-full py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition">
              Kirim Ulasan Video (+15 XP)
            </button>
          </form>

          <div class="pt-3 border-t border-slate-200 flex-1">
            <p class="text-[11px] font-bold text-slate-600 mb-2">Ulasan Masuk (${ulasanVideoIni.length})</p>
            <div class="space-y-2 overflow-y-auto max-h-56 pr-1">
              ${ulasanVideoIni.length === 0
                ? `<p class="text-xs text-slate-400 italic">Belum ada ulasan. Jadilah yang pertama mengulas!</p>`
                : ulasanVideoIni.map(u => `
                    <div class="p-2.5 rounded-xl border ${u.email === user.email ? "bg-indigo-50 border-indigo-200" : "bg-white border-slate-200"}">
                      <div class="flex items-center justify-between gap-1">
                        <span class="text-xs font-bold text-slate-800">${escVid(u.nama)} ${u.email === user.email ? '<span class="text-[10px] text-indigo-600">(Kamu)</span>' : ""}</span>
                        <span class="text-[10px] text-slate-400">${escVid(u.waktu)}</span>
                      </div>
                      <p class="text-[10px] my-0.5">${"⭐".repeat(Math.min(5, Math.max(1, Number(u.rating) || 5)))}</p>
                      <p class="text-xs text-slate-700 whitespace-pre-line">${escVid(u.teks)}</p>
                    </div>
                  `).join("")
              }
            </div>
          </div>
        `}
      </div>
    `;
  }

  // Render Penuh ke Kontainer Video
  const sedangTersembunyi = wadah.classList.contains("hidden");
  wadah.className = `sub-aktivitas space-y-4${sedangTersembunyi ? " hidden" : ""}`;
  wadah.innerHTML = `
    <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h3 class="font-extrabold text-slate-900 text-sm sm:text-base">🎬 Video Pembelajaran YouTube (${daftar.length} Video)</h3>
          <p class="text-[11px] text-slate-500">${isGuru ? "Tambahkan video custom, edit link YouTube, dan lihat ulasan murid di sebelah kanan." : "Pilih video, klik untuk menonton, dan berikan ulasanmu di sebelah kanan."}</p>
        </div>
        ${isGuru ? `
          <div class="flex flex-wrap gap-1.5">
            <button onclick="editVideoCustom(${vidAktifIdx})" class="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold hover:bg-amber-200">✏️ Edit Video</button>
            <button onclick="kunciVideoCustom(${vidAktifIdx})" class="px-2.5 py-1 rounded-lg text-xs font-bold ${v.terkunci ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}">
              ${v.terkunci ? "🔓 Buka" : "🔒 Tutup"}
            </button>
            <button onclick="hapusVideoCustom(${vidAktifIdx})" class="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 text-xs font-bold hover:bg-rose-100">🗑️ Hapus</button>
          </div>` : ""}
      </div>

      <div class="flex flex-wrap gap-1.5 mb-4">
        ${daftar.map((item, i) => `
          <button onclick="pilihVideoCustom(${i})" class="px-2.5 py-1.5 rounded-lg text-xs font-bold transition ${
            i === vidAktifIdx
              ? "bg-indigo-600 text-white shadow-xs"
              : item.terkunci
              ? "bg-slate-200 text-slate-500"
              : item.url
              ? "bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100"
              : "bg-slate-100 text-slate-700 hover:bg-indigo-50"
          }">
            ${item.terkunci ? "🔒 " : item.url ? "▶ " : ""}${escVid(item.minggu || `V${i + 1}`)}
          </button>
        `).join("")}
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div class="lg:col-span-2">
          ${playerHtml}
          <div class="mt-3">
            <span class="text-[11px] font-extrabold text-indigo-600 uppercase">${escVid(v.minggu)}</span>
            <h4 class="font-bold text-slate-900 text-sm sm:text-base">${escVid(v.judul)}</h4>
            <p class="text-xs text-slate-600 mt-1">${escVid(v.deskripsi)}</p>
          </div>
          ${formTambahGuru}
        </div>
        <div>
          ${kolomKananHtml}
        </div>
      </div>
    </div>
  `;
}

function pilihVideoCustom(idx) {
  vidAktifIdx = idx;
  renderVideoCustomDanUlasan();
}

function simpanVideoCustomBaru(e) {
  e.preventDefault();
  if (!isGuruVid()) return alert("Hanya Guru yang dapat menambah video custom.");

  const minggu = document.getElementById("vidCustomMinggu").value.trim();
  const judul = document.getElementById("vidCustomJudul").value.trim();
  const url = document.getElementById("vidCustomUrl").value.trim();
  const deskripsi = document.getElementById("vidCustomDesc").value.trim();

  const daftar = ambilDaftarVideoCustom();
  daftar.push({
    id: Date.now(),
    minggu,
    judul,
    deskripsi: deskripsi || "Video pembelajaran tambahan dari Guru.",
    url,
    terkunci: false
  });
  simpanDaftarVideoCustom(daftar);
  vidAktifIdx = daftar.length - 1;
  renderVideoCustomDanUlasan();
  alert("Video YouTube custom berhasil ditambahkan!");
}

function editVideoCustom(idx) {
  if (!isGuruVid()) return;
  const daftar = ambilDaftarVideoCustom();
  const v = daftar[idx];
  const minggu = prompt("Edit Label / Minggu:", v.minggu);
  if (minggu === null) return;
  const judul = prompt("Edit Judul Video:", v.judul);
  if (judul === null) return;
  const url = prompt("Tempel Link YouTube:", v.url || "");
  if (url === null) return;
  const deskripsi = prompt("Edit Deskripsi:", v.deskripsi || "");
  if (deskripsi === null) return;

  daftar[idx] = { ...v, minggu: minggu.trim() || v.minggu, judul: judul.trim() || v.judul, url: url.trim(), deskripsi: deskripsi.trim() };
  simpanDaftarVideoCustom(daftar);
  renderVideoCustomDanUlasan();
}

function kunciVideoCustom(idx) {
  if (!isGuruVid()) return;
  const daftar = ambilDaftarVideoCustom();
  daftar[idx].terkunci = !daftar[idx].terkunci;
  simpanDaftarVideoCustom(daftar);
  renderVideoCustomDanUlasan();
}

function hapusVideoCustom(idx) {
  if (!isGuruVid()) return;
  const daftar = ambilDaftarVideoCustom();
  if (daftar.length <= 1) return alert("Minimal harus ada 1 video.");
  if (!confirm(`Hapus video "${daftar[idx].judul}"?`)) return;
  daftar.splice(idx, 1);
  simpanDaftarVideoCustom(daftar);
  vidAktifIdx = 0;
  renderVideoCustomDanUlasan();
}

function kirimUlasanMurid(e, videoId) {
  e.preventDefault();
  if (isGuruVid()) return;

  const teks = document.getElementById("inputTeksUlasanVid").value.trim();
  const rating = Number(document.getElementById("inputRatingVid").value) || 5;
  if (!teks) return alert("Tulis ulasan terlebih dahulu.");

  const user = ambilUserVid();
  const map = ambilUlasanVideoMap();
  if (!map[videoId]) map[videoId] = [];

  map[videoId].unshift({
    id: Date.now(),
    nama: user.nama,
    email: user.email,
    rating,
    teks,
    waktu: new Date().toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })
  });

  simpanUlasanVideoMap(map);
  if (typeof tambahXPSiswaAktif === "function") tambahXPSiswaAktif(15);
  renderVideoCustomDanUlasan();
}

function ubahFilterUlasan(mode) {
  modeFilterUlasan = mode;
  renderVideoCustomDanUlasan();
}

function hapusUlasanMurid(videoId, ulasanId) {
  if (!isGuruVid()) return;
  if (!confirm("Hapus ulasan murid ini?")) return;
  const map = ambilUlasanVideoMap();
  if (!map[videoId]) return;
  map[videoId] = map[videoId].filter(u => u.id !== ulasanId);
  simpanUlasanVideoMap(map);
  renderVideoCustomDanUlasan();
}

// Timpa renderer lama & sinkron otomatis saat login
window.renderVideo15 = renderVideoCustomDanUlasan;

const _prevPeranVid = window.terapkanPeranUser;
if (typeof _prevPeranVid === "function") {
  window.terapkanPeranUser = function (user) {
    _prevPeranVid(user);
    renderVideoCustomDanUlasan();
  };
}

document.addEventListener("DOMContentLoaded", () => {
  renderVideoCustomDanUlasan();
  setTimeout(renderVideoCustomDanUlasan, 400);
});