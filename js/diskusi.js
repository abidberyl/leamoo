// === FORUM DISKUSI KELAS (DENGAN PERTANYAAN PEMANTIK, EDIT & BUKA/KUNCI GURU) + PDF ===
const KEY_DISKUSI_TOPIK = "leamoo_diskusi_topik_v2";
const KEY_DISKUSI_KOMEN = "leamoo_diskusi_komen_v2";
const KEY_DISKUSI_LOCK = "leamoo_diskusi_lock_v2";
const KEY_PDF_LIST = "leamoo_pdf_v1";

const defaultPertanyaanDiskusi = [
  { id: 1, minggu: "Minggu 1–3", pertanyaan: "Menurut pendapatmu, mengapa prinsip Syura (Khulafaur Rasyidin) dan toleransi intelektual di Cordoba sangat menentukan keberhasilan sebuah peradaban?" },
  { id: 2, minggu: "Minggu 4–5", pertanyaan: "Apa pelajaran paling relevan dari tradisi riset Baitul Hikmah dan metode eksperimen Ibnu al-Haitsam bagi pelajar Indonesia di era AI saat ini?" },
  { id: 3, minggu: "Minggu 6–9", pertanyaan: "Bagaimana kita memetik ibrah dari etika kemanusiaan Shalahuddin al-Ayyubi dan pelajaran disintegrasi Baghdad (1258 M) agar tidak terulang di masa kini?" },
  { id: 4, minggu: "Minggu 10–12", pertanyaan: "Bandingkan kebijakan Sistem Millet (Turki Utsmani) dan Sulh-i Kul (Mughal): nilai apa yang dapat diterapkan untuk menjaga kerukunan di Indonesia?" },
  { id: 5, minggu: "Minggu 13–15", pertanyaan: "Mengapa dakwah kultural Wali Songo dan gerakan pendidikan K.H. Ahmad Dahlan serta K.H. Hasyim Asy'ari berhasil mengakar kuat di Nusantara?" }
];

let topikDiskusiAktifIdx = 0;

function isGuruDiskusi() {
  const u = JSON.parse(localStorage.getItem("leamoo_user_v1")) || null;
  return u ? u.role === "guru" : (typeof state !== "undefined" && state.role === "guru");
}

function isDiskusiDikunci() {
  return localStorage.getItem(KEY_DISKUSI_LOCK) === "true";
}

function ambilTopikDiskusi() {
  const saved = JSON.parse(localStorage.getItem(KEY_DISKUSI_TOPIK));
  if (saved && Array.isArray(saved) && saved.length > 0) return saved;
  localStorage.setItem(KEY_DISKUSI_TOPIK, JSON.stringify(defaultPertanyaanDiskusi));
  return JSON.parse(JSON.stringify(defaultPertanyaanDiskusi));
}

function simpanTopikDiskusi(data) {
  localStorage.setItem(KEY_DISKUSI_TOPIK, JSON.stringify(data));
}

function ambilKomentarDiskusi() {
  return JSON.parse(localStorage.getItem(KEY_DISKUSI_KOMEN)) || [];
}

function simpanKomentarDiskusi(data) {
  localStorage.setItem(KEY_DISKUSI_KOMEN, JSON.stringify(data));
}

function renderDiskusi() {
  const inputBox = document.getElementById("inputDiskusi");
  const wadahKomen = document.getElementById("listDiskusi");
  if (!inputBox || !wadahKomen) return;

  const isGuru = isGuruDiskusi();
  const terkunci = isDiskusiDikunci();
  const daftarTopik = ambilTopikDiskusi();
  if (topikDiskusiAktifIdx >= daftarTopik.length) topikDiskusiAktifIdx = 0;
  const topikAktif = daftarTopik[topikDiskusiAktifIdx];

  // Sisipkan kotak Pertanyaan Pemantik tepat di atas textarea diskusi
  let boxTopik = document.getElementById("boxPertanyaanDiskusi");
  if (!boxTopik) {
    boxTopik = document.createElement("div");
    boxTopik.id = "boxPertanyaanDiskusi";
    inputBox.parentElement.insertBefore(boxTopik, inputBox);
  }

  boxTopik.className = "mb-3 p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2.5";
  boxTopik.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2">
      <span class="text-[11px] font-extrabold text-indigo-800 uppercase">💬 Pertanyaan Diskusi Kelas</span>
      ${isGuru ? `
        <div class="flex flex-wrap gap-1">
          <button onclick="tambahPertanyaanDiskusiGuru()" class="px-2 py-1 rounded-lg bg-indigo-600 text-white text-[10px] font-bold">+ Pertanyaan</button>
          <button onclick="editPertanyaanDiskusiGuru(${topikDiskusiAktifIdx})" class="px-2 py-1 rounded-lg bg-amber-100 text-amber-900 text-[10px] font-bold">✏️ Edit</button>
          <button onclick="hapusPertanyaanDiskusiGuru(${topikDiskusiAktifIdx})" class="px-2 py-1 rounded-lg bg-rose-100 text-rose-700 text-[10px] font-bold">🗑️</button>
          <button onclick="toggleKunciDiskusiGuru()" class="px-2 py-1 rounded-lg text-[10px] font-bold ${terkunci ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"}">
            ${terkunci ? "🔓 Buka Forum" : "🔒 Kunci Forum"}
          </button>
        </div>` : ""}
    </div>

    <div class="flex flex-wrap gap-1.5">
      ${daftarTopik.map((t, i) => `
        <button onclick="pilihTopikDiskusi(${i})" class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
          i === topikDiskusiAktifIdx ? "bg-indigo-600 text-white" : "bg-white text-slate-700 border border-slate-200 hover:bg-indigo-100"
        }">Topik ${i + 1} (${t.minggu})</button>
      `).join("")}
    </div>

    <p class="text-xs sm:text-sm font-bold text-slate-900 bg-white p-3 rounded-xl border border-indigo-100">
      ❓ ${topikAktif.pertanyaan}
    </p>
  `;

  // Kunci input komentar jika forum ditutup untuk siswa
  const btnKirim = inputBox.nextElementSibling;
  if (terkunci && !isGuru) {
    inputBox.disabled = true;
    inputBox.placeholder = "🔒 Forum diskusi sedang ditutup sementara oleh Guru.";
    if (btnKirim) btnKirim.disabled = true;
  } else {
    inputBox.disabled = false;
    inputBox.placeholder = `Tulis tanggapanmu untuk Topik ${topikDiskusiAktifIdx + 1}...`;
    if (btnKirim) btnKirim.disabled = false;
  }

  // Filter komentar sesuai topik aktif
  const semuaKomen = ambilKomentarDiskusi().filter(k => k.topikId === topikAktif.id);
  if (semuaKomen.length === 0) {
    wadahKomen.innerHTML = `<p class="text-xs text-slate-400 italic">Belum ada tanggapan pada topik ini. Jadilah yang pertama berpendapat!</p>`;
  } else {
    wadahKomen.innerHTML = semuaKomen.map(k => `
      <div class="p-3 rounded-xl border ${k.role === "guru" ? "bg-amber-50 border-amber-200" : "bg-slate-50 border-slate-200"}">
        <div class="flex items-center justify-between gap-2 mb-1">
          <div class="flex items-center gap-1.5">
            <span class="text-xs font-extrabold text-slate-800">${k.nama}</span>
            <span class="text-[10px] font-bold px-1.5 py-0.5 rounded ${k.role === "guru" ? "bg-amber-200 text-amber-900" : "bg-indigo-100 text-indigo-700"}">${k.role === "guru" ? "Guru" : "Siswa"}</span>
            <span class="text-[10px] text-slate-400">• ${k.waktu}</span>
          </div>
          ${isGuru ? `<button onclick="hapusKomentarGuru(${k.id})" class="text-[10px] font-bold text-rose-600 hover:underline">Hapus</button>` : ""}
        </div>
        <p class="text-xs text-slate-700 whitespace-pre-line">${k.isi}</p>
      </div>
    `).join("");
  }
}

function pilihTopikDiskusi(idx) {
  topikDiskusiAktifIdx = idx;
  renderDiskusi();
}

function kirimDiskusi() {
  if (isDiskusiDikunci() && !isGuruDiskusi()) return alert("Forum diskusi sedang ditutup oleh Guru.");
  const input = document.getElementById("inputDiskusi");
  const isi = input ? input.value.trim() : "";
  if (!isi) return alert("Tulis jawaban atau tanggapanmu terlebih dahulu.");

  const user = JSON.parse(localStorage.getItem("leamoo_user_v1")) || { nama: "Siswa", role: "siswa" };
  const topik = ambilTopikDiskusi()[topikDiskusiAktifIdx];
  const daftar = ambilKomentarDiskusi();

  daftar.unshift({
    id: Date.now(),
    topikId: topik.id,
    nama: user.nama,
    role: user.role,
    isi,
    waktu: new Date().toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })
  });

  simpanKomentarDiskusi(daftar);
  input.value = "";
  if (typeof tambahXPSiswaAktif === "function") tambahXPSiswaAktif(10);
  renderDiskusi();
}

function tambahPertanyaanDiskusiGuru() {
  if (!isGuruDiskusi()) return;
  const minggu = prompt("Untuk pertemuan minggu berapa? (misal: Minggu 15)", "Minggu 15");
  if (!minggu) return;
  const pertanyaan = prompt("Tulis pertanyaan diskusi kelas:");
  if (!pertanyaan) return;

  const daftar = ambilTopikDiskusi();
  daftar.push({ id: Date.now(), minggu: minggu.trim(), pertanyaan: pertanyaan.trim() });
  simpanTopikDiskusi(daftar);
  topikDiskusiAktifIdx = daftar.length - 1;
  renderDiskusi();
}

function editPertanyaanDiskusiGuru(idx) {
  if (!isGuruDiskusi()) return;
  const daftar = ambilTopikDiskusi();
  const t = daftar[idx];
  const minggu = prompt("Edit label minggu:", t.minggu);
  if (minggu === null) return;
  const p = prompt("Edit pertanyaan diskusi:", t.pertanyaan);
  if (p === null) return;

  daftar[idx] = { ...t, minggu: minggu.trim() || t.minggu, pertanyaan: p.trim() || t.pertanyaan };
  simpanTopikDiskusi(daftar);
  renderDiskusi();
}

function hapusPertanyaanDiskusiGuru(idx) {
  if (!isGuruDiskusi()) return;
  const daftar = ambilTopikDiskusi();
  if (daftar.length <= 1) return alert("Minimal harus ada 1 topik diskusi.");
  if (!confirm("Hapus pertanyaan diskusi ini?")) return;
  daftar.splice(idx, 1);
  simpanTopikDiskusi(daftar);
  topikDiskusiAktifIdx = 0;
  renderDiskusi();
}

function hapusKomentarGuru(id) {
  if (!isGuruDiskusi()) return;
  simpanKomentarDiskusi(ambilKomentarDiskusi().filter(k => k.id !== id));
  renderDiskusi();
}

function toggleKunciDiskusiGuru() {
  if (!isGuruDiskusi()) return;
  localStorage.setItem(KEY_DISKUSI_LOCK, String(!isDiskusiDikunci()));
  renderDiskusi();
}

// === BERBAGI DOKUMEN PDF (TETAP AKTIF) ===
function ambilDaftarPDF() {
  return JSON.parse(localStorage.getItem(KEY_PDF_LIST)) || [];
}

function simpanDaftarPDF(data) {
  try {
    localStorage.setItem(KEY_PDF_LIST, JSON.stringify(data));
    return true;
  } catch (e) {
    alert("Penyimpanan browser penuh! Gunakan tautan Google Drive untuk file besar.");
    return false;
  }
}

function unggahPDF() {
  const judul = document.getElementById("judulPDF").value.trim();
  const file = document.getElementById("filePDF").files[0];
  if (!file) return alert("Pilih file PDF terlebih dahulu.");
  if (file.size > 2 * 1024 * 1024) return alert("Ukuran PDF maksimal 2 MB.");

  const reader = new FileReader();
  reader.onload = e => {
    const daftar = ambilDaftarPDF();
    daftar.unshift({ id: Date.now(), judul: judul || file.name, namaFile: file.name, tipe: "upload", url: e.target.result });
    if (simpanDaftarPDF(daftar)) {
      document.getElementById("judulPDF").value = "";
      document.getElementById("filePDF").value = "";
      renderDaftarPDF();
    }
  };
  reader.readAsDataURL(file);
}

function tambahLinkPDF() {
  const judul = document.getElementById("judulLinkPDF").value.trim();
  const url = document.getElementById("urlLinkPDF").value.trim();
  if (!judul || !url) return alert("Isi judul dan tautan PDF.");

  const daftar = ambilDaftarPDF();
  daftar.unshift({ id: Date.now(), judul, namaFile: "Tautan PDF Online", tipe: "link", url });
  simpanDaftarPDF(daftar);
  document.getElementById("judulLinkPDF").value = "";
  document.getElementById("urlLinkPDF").value = "";
  renderDaftarPDF();
}

function hapusPDF(id) {
  simpanDaftarPDF(ambilDaftarPDF().filter(p => p.id !== id));
  renderDaftarPDF();
}

function renderDaftarPDF() {
  const wadah = document.getElementById("listPDF");
  if (!wadah) return;
  const isGuru = isGuruDiskusi();
  const daftar = ambilDaftarPDF();
  if (daftar.length === 0) {
    wadah.innerHTML = `<p class="text-xs text-slate-400 italic">Belum ada dokumen PDF yang dibagikan.</p>`;
    return;
  }
  wadah.innerHTML = daftar.map(p => `
    <div class="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-2">
      <div class="min-w-0">
        <p class="text-xs font-bold text-slate-800 truncate">📄 ${p.judul}</p>
        <p class="text-[10px] text-slate-500">${p.namaFile}</p>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <a href="${p.url}" ${p.tipe === "upload" ? `download="${p.namaFile}"` : `target="_blank"`} class="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-[11px] font-bold">
          ${p.tipe === "upload" ? "Unduh" : "Buka ↗"}
        </a>
        ${isGuru ? `<button onclick="hapusPDF(${p.id})" class="px-2 py-1 rounded-lg bg-rose-100 text-rose-700 text-[11px] font-bold">🗑️</button>` : ""}
      </div>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderDiskusi();
  renderDaftarPDF();
});