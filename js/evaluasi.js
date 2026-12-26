// === 1. KONTROL GURU: KUNCI / BUKA MATERI ===
function toggleKunciMateri(id) {
  const item = state.materi.find(m => m.id === id);
  if (item) {
    item.terkunci = !item.terkunci;
    saveState();
  }
}

function renderMateriDenganKunci() {
  const listMateri = document.getElementById("listMateri");
  if (!listMateri) return;

  listMateri.innerHTML = state.materi.map(m => {
    const terkunci = !!m.terkunci;
    const isGuru = state.role === "guru";

    if (terkunci && !isGuru) {
      return `
        <div class="bg-slate-100 rounded-2xl border border-dashed border-slate-300 p-5 opacity-75">
          <div class="flex justify-between items-center">
            <span class="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-200 text-slate-600">${m.kategori}</span>
            <span class="text-xs font-bold text-slate-500">🔒 Terkunci</span>
          </div>
          <h3 class="text-lg font-bold mt-2 text-slate-600">${m.judul}</h3>
          <p class="text-sm text-slate-500 mt-1">Materi ini belum dibuka oleh Guru. Tunggu instruksi di kelas.</p>
        </div>
      `;
    }

    return `
      <div class="bg-white rounded-2xl border ${terkunci ? "border-amber-300 bg-amber-50/30" : "border-slate-200"} p-5">
        <div class="flex justify-between items-center gap-2">
          <span class="text-xs font-semibold px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700">${m.kategori}</span>
          <div class="flex items-center gap-2">
            ${m.selesai ? '<span class="text-xs font-semibold text-emerald-600">✓ Selesai</span>' : ''}
            ${isGuru ? `
              <button onclick="toggleKunciMateri(${m.id})" class="text-xs font-semibold px-2.5 py-1 rounded-lg border ${terkunci ? "bg-amber-100 border-amber-300 text-amber-800" : "bg-slate-100 border-slate-200 text-slate-700"} hover:opacity-80">
                ${terkunci ? "🔓 Buka Akses" : "🔒 Kunci"}
              </button>
            ` : ''}
          </div>
        </div>
        <h3 class="text-lg font-bold mt-2">${m.judul}</h3>
        <p class="text-sm text-slate-600 mt-1">${m.isi}</p>
        ${!m.selesai ? `<button onclick="tandaiSelesai(${m.id})" class="mt-4 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800">Tandai Selesai (+25 XP)</button>` : ''}
      </div>
    `;
  }).join("");
}

// === 2. PENGUMPULAN TUGAS (GOOGLE FORM) ===
function simpanLinkTugas() {
  const link = document.getElementById("inputLinkForm").value.trim();
  if (!link) return alert("Masukkan tautan Google Form terlebih dahulu.");
  localStorage.setItem("leamoo_form_tugas", link);
  renderEvaluasi();
  alert("Tautan Google Form tugas berhasil disimpan!");
}

// === 3. SERTIFIKAT OTOMATIS (DOWNLOAD PNG) ===
function unduhSertifikat() {
  const nama = localStorage.getItem("leamoo_nama") || "Peserta Terbaik";
  const tanggal = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

  const canvas = document.createElement("canvas");
  canvas.width = 1000;
  canvas.height = 650;
  const ctx = canvas.getContext("2d");

  // Latar & Bingkai
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 1000, 650);
  ctx.strokeStyle = "#4f46e5";
  ctx.lineWidth = 16;
  ctx.strokeRect(24, 24, 952, 602);
  ctx.strokeStyle = "#c7d2fe";
  ctx.lineWidth = 4;
  ctx.strokeRect(44, 44, 912, 562);

  // Teks Sertifikat
  ctx.fillStyle = "#4f46e5";
  ctx.font = "bold 24px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("LEAMOO — RUANG BELAJAR INTERAKTIF", 500, 120);

  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 52px sans-serif";
  ctx.fillText("SERTIFIKAT PENYELESAIAN", 500, 195);

  ctx.fillStyle = "#64748b";
  ctx.font = "22px sans-serif";
  ctx.fillText("Diberikan dengan bangga kepada:", 500, 265);

  ctx.fillStyle = "#1e1b4b";
  ctx.font = "bold 46px sans-serif";
  ctx.fillText(nama, 500, 340);

  ctx.fillStyle = "#475569";
  ctx.font = "20px sans-serif";
  ctx.fillText("Telah menyelesaikan seluruh modul pembelajaran di Leamoo", 500, 415);
  ctx.fillText(`dengan total perolehan ${state.xp} XP.`, 500, 450);

  ctx.fillStyle = "#64748b";
  ctx.font = "18px sans-serif";
  ctx.fillText(`Diterbitkan pada ${tanggal}`, 500, 545);

  // Unduh sebagai PNG
  const a = document.createElement("a");
  a.href = canvas.toDataURL("image/png");
  a.download = `Sertifikat-Leamoo-${nama.replace(/\s+/g, "-")}.png`;
  a.click();
}

function renderEvaluasi() {
  renderMateriDenganKunci();

  // Panel link Google Form (khusus guru)
  const panelFormGuru = document.getElementById("panelFormGuru");
  if (panelFormGuru) panelFormGuru.classList.toggle("hidden", state.role !== "guru");

  const linkForm = localStorage.getItem("leamoo_form_tugas") || "";
  const tombolBukaForm = document.getElementById("btnBukaForm");
  const infoForm = document.getElementById("infoLinkForm");
  if (tombolBukaForm && infoForm) {
    if (linkForm) {
      tombolBukaForm.href = linkForm;
      tombolBukaForm.classList.remove("hidden");
      infoForm.innerText = "Klik tombol di bawah untuk membuka lembar pengumpulan tugas (Google Form).";
    } else {
      tombolBukaForm.classList.add("hidden");
      infoForm.innerText = "Guru belum menautkan Google Form tugas. Aktifkan Mode Guru untuk menambahkan tautan.";
    }
  }

  // Progres Sertifikat
  const total = state.materi.length;
  const selesai = state.materi.filter(m => m.selesai).length;
  const persen = total > 0 ? Math.round((selesai / total) * 100) : 0;

  const elProgres = document.getElementById("progresSertifikat");
  const elBar = document.getElementById("barSertifikat");
  const btnSertif = document.getElementById("btnUnduhSertifikat");

  if (elProgres) elProgres.innerText = `${selesai} dari ${total} modul selesai (${persen}%)`;
  if (elBar) elBar.style.width = persen + "%";
  if (btnSertif) {
    const siap = total > 0 && selesai === total;
    btnSertif.disabled = !siap;
    btnSertif.className = siap
      ? "px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition cursor-pointer"
      : "px-5 py-2.5 rounded-xl bg-slate-200 text-slate-500 text-sm font-semibold cursor-not-allowed";
    btnSertif.innerText = siap ? "🎓 Unduh Sertifikat (PNG)" : "🔒 Selesaikan Semua Modul untuk Membuka Sertifikat";
  }
}

// Gabungkan dengan renderAll agar otomatis sinkron
const prevRenderAll = window.renderAll;
window.renderAll = function () {
  if (prevRenderAll) prevRenderAll();
  renderEvaluasi();
};

document.addEventListener("DOMContentLoaded", renderEvaluasi);