// === 1. FORUM DISKUSI KELAS ===
const defaultDiskusi = [
  {
    id: 1,
    nama: "Guru SKI",
    peran: "guru",
    waktu: "Hari ini",
    pesan: "Selamat datang di ruang diskusi! Menurut kalian, faktor apa yang paling menentukan kejayaan ilmu pengetahuan di masa Dinasti Abbasiyah?"
  }
];

function ambilDiskusi() {
  return JSON.parse(localStorage.getItem("leamoo_diskusi_v1")) || defaultDiskusi;
}

function simpanDiskusi(data) {
  localStorage.setItem("leamoo_diskusi_v1", JSON.stringify(data));
}

function kirimDiskusi() {
  const input = document.getElementById("inputDiskusi");
  const pesan = input.value.trim();
  if (!pesan) return alert("Tulis komentar atau pertanyaan terlebih dahulu.");

  const nama = state.role === "guru"
    ? "Guru SKI"
    : (localStorage.getItem("leamoo_nama") || "Siswa");

  const data = ambilDiskusi();
  data.unshift({
    id: Date.now(),
    nama: nama,
    peran: state.role,
    waktu: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
    pesan: pesan
  });

  simpanDiskusi(data);
  input.value = "";

  // Bonus +10 XP untuk partisipasi diskusi
  state.xp += 10;
  saveState();
  renderDiskusi();
}

function hapusDiskusi(id) {
  const data = ambilDiskusi().filter(d => d.id !== id);
  simpanDiskusi(data);
  renderDiskusi();
}

function renderDiskusi() {
  const wadah = document.getElementById("listDiskusi");
  if (!wadah) return;

  const data = ambilDiskusi();
  const isGuru = state.role === "guru";

  wadah.innerHTML = data.map(d => `
    <div class="p-4 rounded-xl border ${d.peran === "guru" ? "bg-amber-50/60 border-amber-200" : "bg-slate-50 border-slate-200"}">
      <div class="flex items-center justify-between gap-2 mb-1.5">
        <div class="flex items-center gap-2">
          <span class="text-xs font-bold text-slate-800">${d.nama}</span>
          <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${d.peran === "guru" ? "bg-amber-100 text-amber-800" : "bg-indigo-50 text-indigo-700"}">
            ${d.peran === "guru" ? "Guru" : "Siswa"}
          </span>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-[11px] text-slate-400">${d.waktu}</span>
          ${isGuru ? `<button onclick="hapusDiskusi(${d.id})" class="text-[11px] font-semibold text-rose-600 hover:underline">Hapus</button>` : ""}
        </div>
      </div>
      <p class="text-sm text-slate-700 leading-relaxed">${d.pesan}</p>
    </div>
  `).join("");
}

// === 2. UNGGAH & BACA FILE PDF ===
function ambilDaftarPDF() {
  return JSON.parse(localStorage.getItem("leamoo_pdf_v1")) || [];
}

function simpanDaftarPDF(data) {
  try {
    localStorage.setItem("leamoo_pdf_v1", JSON.stringify(data));
    return true;
  } catch (e) {
    alert("Penyimpanan browser penuh! Hapus PDF lama atau gunakan file di bawah 1,5 MB.");
    return false;
  }
}

function unggahPDF() {
  const judulInput = document.getElementById("judulPDF");
  const fileInput = document.getElementById("filePDF");
  const file = fileInput.files[0];

  if (!file) return alert("Pilih file PDF terlebih dahulu.");
  if (file.type !== "application/pdf") return alert("Hanya file berformat .PDF yang diperbolehkan.");
  if (file.size > 2 * 1024 * 1024) {
    return alert("Ukuran PDF terlalu besar (maksimal 2 MB). Kompres dulu atau gunakan tautan Google Drive di bawah.");
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    const daftar = ambilDaftarPDF();
    daftar.unshift({
      id: Date.now(),
      judul: judulInput.value.trim() || file.name,
      namaFile: file.name,
      ukuran: (file.size / 1024).toFixed(0) + " KB",
      pengunggah: state.role === "guru" ? "Guru SKI" : (localStorage.getItem("leamoo_nama") || "Siswa"),
      tipe: "upload",
      url: e.target.result
    });

    if (simpanDaftarPDF(daftar)) {
      judulInput.value = "";
      fileInput.value = "";
      renderDaftarPDF();
    }
  };
  reader.readAsDataURL(file);
}

function tambahLinkPDF() {
  const judul = document.getElementById("judulLinkPDF").value.trim();
  const url = document.getElementById("urlLinkPDF").value.trim();
  if (!judul || !url) return alert("Isi judul dan tautan PDF (Google Drive) terlebih dahulu.");

  const daftar = ambilDaftarPDF();
  daftar.unshift({
    id: Date.now(),
    judul: judul,
    namaFile: "Tautan Eksternal",
    ukuran: "Drive/Web",
    pengunggah: state.role === "guru" ? "Guru SKI" : (localStorage.getItem("leamoo_nama") || "Siswa"),
    tipe: "link",
    url: url
  });

  simpanDaftarPDF(daftar);
  document.getElementById("judulLinkPDF").value = "";
  document.getElementById("urlLinkPDF").value = "";
  renderDaftarPDF();
}

function hapusPDF(id) {
  const daftar = ambilDaftarPDF().filter(p => p.id !== id);
  simpanDaftarPDF(daftar);
  renderDaftarPDF();
}

function renderDaftarPDF() {
  const wadah = document.getElementById("listPDF");
  if (!wadah) return;

  const daftar = ambilDaftarPDF();
  const isGuru = state.role === "guru";

  if (daftar.length === 0) {
    wadah.innerHTML = `<p class="text-sm text-slate-400 italic">Belum ada file PDF yang diunggah. Unggah modul atau tugas PDF pertamamu di atas.</p>`;
    return;
  }

  wadah.innerHTML = daftar.map(p => `
    <div class="p-4 rounded-xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <div class="flex items-center gap-2">
          <span class="text-xs font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-700">PDF</span>
          <h4 class="text-sm font-bold text-slate-800">${p.judul}</h4>
        </div>
        <p class="text-xs text-slate-500 mt-1">Oleh ${p.pengunggah} • ${p.ukuran}</p>
      </div>
      <div class="flex items-center gap-2">
        <a href="${p.url}" ${p.tipe === "upload" ? `download="${p.namaFile}"` : `target="_blank"`}
          class="px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition">
          ${p.tipe === "upload" ? "Unduh PDF" : "Buka PDF ↗"}
        </a>
        ${isGuru ? `<button onclick="hapusPDF(${p.id})" class="px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 text-xs font-semibold hover:bg-rose-100">Hapus</button>` : ""}
      </div>
    </div>
  `).join("");
}

// Sinkronkan otomatis saat Mode Guru/Siswa diubah
const prevRenderAllDiskusi = window.renderAll;
window.renderAll = function () {
  if (prevRenderAllDiskusi) prevRenderAllDiskusi();
  renderDiskusi();
  renderDaftarPDF();
};

document.addEventListener("DOMContentLoaded", () => {
  renderDiskusi();
  renderDaftarPDF();
});