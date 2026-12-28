// === FORUM DISKUSI KELAS & BERBAGI DOKUMEN (UNGGAH KHUSUS SISWA, REVIEW KHUSUS GURU) ===
const KEY_DISKUSI_TOPIK = "leamoo_diskusi_topik_v2";
const KEY_DISKUSI_KOMEN = "leamoo_diskusi_komen_v2";
const KEY_DISKUSI_LOCK = "leamoo_diskusi_lock_v2";
const KEY_PDF_LIST = "leamoo_pdf_v1";
const KEY_PDF_LOCK = "leamoo_pdf_lock_v1";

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

function ambilUserDiskusi() {
  return JSON.parse(localStorage.getItem("leamoo_user_v1")) || { nama: "Siswa", email: "siswa@leamoo.id", role: "siswa" };
}

function escDiskusi(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isDiskusiDikunci() {
  return localStorage.getItem(KEY_DISKUSI_LOCK) === "true";
}

function isPDFDikunci() {
  return localStorage.getItem(KEY_PDF_LOCK) === "true";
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

// === BAGIAN 1: FORUM DISKUSI KELAS ===
function renderDiskusi() {
  const inputBox = document.getElementById("inputDiskusi");
  const wadahKomen = document.getElementById("listDiskusi");
  if (!inputBox || !wadahKomen) return;

  const isGuru = isGuruDiskusi();
  const terkunci = isDiskusiDikunci();
  const daftarTopik = ambilTopikDiskusi();
  if (topikDiskusiAktifIdx >= daftarTopik.length) topikDiskusiAktifIdx = 0;
  const topikAktif = daftarTopik[topikDiskusiAktifIdx];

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
        }">Topik ${i + 1} (${escDiskusi(t.minggu)})</button>
      `).join("")}
    </div>

    <p class="text-xs sm:text-sm font-bold text-slate-900 bg-white p-3 rounded-xl border border-indigo-100">
      ❓ ${escDiskusi(topikAktif.pertanyaan)}
    </p>
  `;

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

  const semuaKomen = ambilKomentarDiskusi().filter(k => k.topikId === topikAktif.id);
  if (semuaKomen.length === 0) {
    wadahKomen.innerHTML = `<p class="text-xs text-slate-400 italic">Belum ada tanggapan pada topik ini. Jadilah yang pertama berpendapat!</p>`;
  } else {
    wadahKomen.innerHTML = semuaKomen.map(k => `
      <div class="p-3 rounded-xl border ${k.role === "guru" ? "bg-amber-50 border-amber-200" : "bg-slate-50 border-slate-200"}">
        <div class="flex items-center justify-between gap-2 mb-1">
          <div class="flex items-center gap-1.5">
            <span class="text-xs font-extrabold text-slate-800">${escDiskusi(k.nama)}</span>
            <span class="text-[10px] font-bold px-1.5 py-0.5 rounded ${k.role === "guru" ? "bg-amber-200 text-amber-900" : "bg-indigo-100 text-indigo-700"}">${k.role === "guru" ? "Guru" : "Siswa"}</span>
            <span class="text-[10px] text-slate-400">• ${escDiskusi(k.waktu)}</span>
          </div>
          ${isGuru ? `<button onclick="hapusKomentarGuru(${k.id})" class="text-[10px] font-bold text-rose-600 hover:underline">Hapus</button>` : ""}
        </div>
        <p class="text-xs text-slate-700 whitespace-pre-line">${escDiskusi(k.isi)}</p>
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

  const user = ambilUserDiskusi();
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

// === BAGIAN 2: BERBAGI DOKUMEN PDF (HANYA SISWA YANG UNGGAH, GURU MEREVIEW JAWABAN) ===
function ambilDaftarPDF() {
  return JSON.parse(localStorage.getItem(KEY_PDF_LIST)) || [];
}

function simpanDaftarPDF(data) {
  try {
    localStorage.setItem(KEY_PDF_LIST, JSON.stringify(data));
    return true;
  } catch (e) {
    alert("Penyimpanan browser penuh! Gunakan tautan Google Drive untuk file berukuran besar.");
    return false;
  }
}

function unggahPDF() {
  if (isGuruDiskusi()) return alert("Bagian ini khusus untuk Siswa mengunggah jawaban. Guru cukup mereview hasil siswa di bawah.");
  if (isPDFDikunci()) return alert("Pengumpulan dokumen PDF sedang ditutup oleh Guru.");

  const judul = document.getElementById("judulPDF").value.trim();
  const file = document.getElementById("filePDF").files[0];
  if (!file) return alert("Pilih file PDF terlebih dahulu.");
  if (file.type !== "application/pdf") return alert("File yang diunggah harus berformat .PDF.");
  if (file.size > 2 * 1024 * 1024) return alert("Ukuran PDF maksimal 2 MB. Untuk file besar, gunakan kolom Tautan PDF (Google Drive).");

  const user = ambilUserDiskusi();
  const reader = new FileReader();
  reader.onload = e => {
    const daftar = ambilDaftarPDF();
    daftar.unshift({
      id: Date.now(),
      judul: judul || file.name,
      namaFile: file.name,
      tipe: "upload",
      url: e.target.result,
      pengunggah: user.nama,
      email: user.email,
      waktu: new Date().toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }),
      nilai: "",
      review: ""
    });
    if (simpanDaftarPDF(daftar)) {
      document.getElementById("judulPDF").value = "";
      document.getElementById("filePDF").value = "";
      if (typeof tambahXPSiswaAktif === "function") tambahXPSiswaAktif(15);
      renderDaftarPDF();
      alert("Dokumen PDF berhasil dikirim untuk direview Guru! (+15 XP)");
    }
  };
  reader.readAsDataURL(file);
}

function tambahLinkPDF() {
  if (isGuruDiskusi()) return alert("Bagian ini khusus untuk Siswa membagikan tautan jawaban. Guru cukup mereview hasil siswa di bawah.");
  if (isPDFDikunci()) return alert("Pengumpulan tautan PDF sedang ditutup oleh Guru.");

  const judul = document.getElementById("judulLinkPDF").value.trim();
  const url = document.getElementById("urlLinkPDF").value.trim();
  if (!judul || !url) return alert("Isi judul dan tautan PDF (Google Drive / Canva).");

  const user = ambilUserDiskusi();
  const daftar = ambilDaftarPDF();
  daftar.unshift({
    id: Date.now(),
    judul,
    namaFile: "Tautan Dokumen Online",
    tipe: "link",
    url,
    pengunggah: user.nama,
    email: user.email,
    waktu: new Date().toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }),
    nilai: "",
    review: ""
  });
  simpanDaftarPDF(daftar);
  document.getElementById("judulLinkPDF").value = "";
  document.getElementById("urlLinkPDF").value = "";
  if (typeof tambahXPSiswaAktif === "function") tambahXPSiswaAktif(15);
  renderDaftarPDF();
  alert("Tautan dokumen berhasil dikirim untuk direview Guru! (+15 XP)");
}

function reviewDokumenGuru(id) {
  if (!isGuruDiskusi()) return alert("Hanya Guru yang dapat mereview dokumen siswa.");
  const daftar = ambilDaftarPDF();
  const idx = daftar.findIndex(p => p.id === id);
  if (idx === -1) return;

  const d = daftar[idx];
  const nilai = prompt(`Beri Nilai (0–100) untuk dokumen "${d.judul}" (${d.pengunggah || "Siswa"}):`, String(d.nilai || "90"));
  if (nilai === null) return;
  const review = prompt("Tulis catatan review / masukan Guru:", d.review || "Jawaban sudah baik dan sesuai materi.");
  if (review === null) return;

  daftar[idx].nilai = Math.min(100, Math.max(0, Number(nilai) || 0));
  daftar[idx].review = review.trim();
  simpanDaftarPDF(daftar);
  renderDaftarPDF();
}

function hapusPDF(id) {
  const user = ambilUserDiskusi();
  const daftar = ambilDaftarPDF();
  const target = daftar.find(p => p.id === id);
  if (!target) return;

  const bolehHapus = isGuruDiskusi() || (target.email && target.email === user.email);
  if (!bolehHapus) return alert("Kamu hanya bisa menghapus dokumen milikmu sendiri.");
  if (!confirm(`Hapus dokumen "${target.judul}"?`)) return;

  simpanDaftarPDF(daftar.filter(p => p.id !== id));
  renderDaftarPDF();
}

function toggleKunciPDFGuru() {
  if (!isGuruDiskusi()) return;
  localStorage.setItem(KEY_PDF_LOCK, String(!isPDFDikunci()));
  renderDaftarPDF();
}

function aturTampilanFormPDF(wadah, isGuru, terkunci) {
  const cardPDF = wadah.closest(".bg-white") || wadah.parentElement;
  if (!cardPDF) return;

  // Cari dan sembunyikan seluruh blok form upload PDF ketika di Mode Guru atau saat dikunci
  const sembunyikanForm = isGuru || terkunci;
  const idsForm = ["judulPDF", "filePDF", "judulLinkPDF", "urlLinkPDF"];

  Array.from(cardPDF.children).forEach(child => {
    if (child.id === "listPDF" || child.contains(wadah) || child.id === "bannerModePDF") return;

    const punyaInputForm = idsForm.some(id => child.id === id || child.querySelector(`#${id}`));
    const teks = (child.innerText || "").toLowerCase();
    const adalahLabelUpload = teks.includes("unggah file pdf") || teks.includes("tempel tautan pdf") || teks.includes("tambah tautan pdf");

    if (punyaInputForm || adalahLabelUpload) {
      child.classList.toggle("hidden", sembunyikanForm);
    }
  });

  // Sisipkan banner info khusus di bagian atas kartu Berbagi Dokumen
  let banner = document.getElementById("bannerModePDF");
  if (!banner) {
    banner = document.createElement("div");
    banner.id = "bannerModePDF";
    cardPDF.insertBefore(banner, cardPDF.firstChild);
  }

  if (isGuru) {
    banner.className = "mb-4 p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2";
    banner.innerHTML = `
      <div>
        <p class="text-xs font-extrabold text-amber-950">👨‍🏫 Mode Review Guru — Jawaban Dokumen Siswa</p>
        <p class="text-[11px] text-amber-800">Hanya siswa yang dapat mengunggah dokumen. Klik <b>✏️ Review &amp; Nilai</b> pada tiap kiriman.</p>
      </div>
      <button onclick="toggleKunciPDFGuru()" class="px-3 py-1.5 rounded-lg text-[11px] font-bold shrink-0 ${terkunci ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"}">
        ${terkunci ? "🔓 Buka Upload Siswa" : "🔒 Kunci Upload Siswa"}
      </button>
    `;
  } else if (terkunci) {
    banner.className = "mb-4 p-3.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold text-slate-600";
    banner.innerHTML = `🔒 Pengumpulan dokumen PDF sedang <b>ditutup sementara oleh Guru</b>.`;
  } else {
    banner.className = "hidden";
    banner.innerHTML = "";
  }
}

function renderDaftarPDF() {
  const wadah = document.getElementById("listPDF");
  if (!wadah) return;

  const isGuru = isGuruDiskusi();
  const terkunci = isPDFDikunci();
  const user = ambilUserDiskusi();

  aturTampilanFormPDF(wadah, isGuru, terkunci);

  const daftar = ambilDaftarPDF();
  if (daftar.length === 0) {
    wadah.innerHTML = `<p class="text-xs text-slate-400 italic">${isGuru ? "Belum ada siswa yang mengunggah dokumen jawaban." : "Belum ada dokumen PDF yang dibagikan. Unggah jawabanmu di atas!"}</p>`;
    return;
  }

  wadah.innerHTML = daftar.map(p => {
    const sudahDireview = p.nilai !== "" && p.nilai !== undefined && p.nilai !== null;
    const milikSaya = !isGuru && p.email && p.email === user.email;

    return `
      <div class="p-3.5 rounded-xl border ${sudahDireview ? "border-emerald-200 bg-emerald-50/40" : "border-slate-200 bg-slate-50"} space-y-2">
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0">
            <p class="text-xs font-extrabold text-slate-800 truncate">📄 ${escDiskusi(p.judul)}</p>
            <p class="text-[11px] text-slate-600 mt-0.5">
              👤 <b>${escDiskusi(p.pengunggah || "Siswa")}</b> ${p.email ? `<span class="text-indigo-600">(${escDiskusi(p.email)})</span>` : ""}
              ${p.waktu ? `• <span class="text-slate-400">${escDiskusi(p.waktu)}</span>` : ""}
            </p>
            <p class="text-[10px] text-slate-400">${escDiskusi(p.namaFile)}</p>
          </div>

          <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold shrink-0 ${sudahDireview ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}">
            ${sudahDireview ? `✓ Nilai: ${p.nilai}/100` : "Menunggu Review"}
          </span>
        </div>

        ${p.review ? `
          <div class="p-2.5 rounded-lg bg-white border border-emerald-200 text-[11px] text-emerald-900">
            <b>💬 Review Guru:</b> ${escDiskusi(p.review)}
          </div>
        ` : ""}

        <div class="flex flex-wrap items-center gap-1.5 pt-1">
          <a href="${p.url}" ${p.tipe === "upload" ? `download="${escDiskusi(p.namaFile)}"` : `target="_blank"`}
            class="px-3 py-1 rounded-lg bg-indigo-600 text-white text-[11px] font-bold hover:bg-indigo-700 transition">
            ${p.tipe === "upload" ? "⬇️ Unduh PDF" : "🔗 Buka Tautan ↗"}
          </a>
          ${isGuru ? `
            <button onclick="reviewDokumenGuru(${p.id})" class="px-3 py-1 rounded-lg bg-amber-600 text-white text-[11px] font-bold hover:bg-amber-700 transition">
              ✏️ ${sudahDireview ? "Edit Review" : "Review & Nilai"}
            </button>
          ` : ""}
          ${(isGuru || milikSaya) ? `
            <button onclick="hapusPDF(${p.id})" class="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-700 text-[11px] font-bold hover:bg-rose-200">
              🗑️ Hapus
            </button>
          ` : ""}
        </div>
      </div>
    `;
  }).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderDiskusi();
  renderDaftarPDF();
});