// === EVALUASI: PENGUMPULAN TUGAS PER SISWA LOGIN + SERTIFIKAT BERBASIS PERFORMA ===
const KEY_TUGAS_CONFIG = "leamoo_tugas_config_v2";
const KEY_TUGAS_SUBMIT = "leamoo_tugas_submit_v2";
const KEY_SERTIF_CONFIG = "leamoo_sertif_config_v2";
const KEY_FLASH_LOCK = "leamoo_flash_lock_v1";

function isGuruEval() {
  const u = JSON.parse(localStorage.getItem("leamoo_user_v1")) || null;
  return u ? u.role === "guru" : (typeof state !== "undefined" && state.role === "guru");
}

function ambilUserEval() {
  return JSON.parse(localStorage.getItem("leamoo_user_v1")) || { nama: "Siswa", email: "tamu@leamoo.id", role: "siswa" };
}

function ambilConfigTugas() {
  const def = {
    judul: "Tugas Akhir & Resume 15 Pertemuan SKI",
    instruksi: "Kumpulkan link tugas (Google Drive / Canva / Dokumen) atau catatan ringkas hasil belajarmu.",
    linkForm: "",
    terkunci: false
  };
  return { ...def, ...(JSON.parse(localStorage.getItem(KEY_TUGAS_CONFIG)) || {}) };
}

function simpanConfigTugas(cfg) {
  localStorage.setItem(KEY_TUGAS_CONFIG, JSON.stringify(cfg));
}

function ambilSemuaSubmitTugas() {
  return JSON.parse(localStorage.getItem(KEY_TUGAS_SUBMIT)) || [];
}

function simpanSemuaSubmitTugas(data) {
  localStorage.setItem(KEY_TUGAS_SUBMIT, JSON.stringify(data));
}

function ambilConfigSertif() {
  const def = {
    judulSertif: "Sertifikat Penyelesaian Pembelajaran SKI (15 Pertemuan)",
    namaGuru: "Guru Pengampu SKI",
    terkunci: false
  };
  return { ...def, ...(JSON.parse(localStorage.getItem(KEY_SERTIF_CONFIG)) || {}) };
}

function simpanConfigSertif(cfg) {
  localStorage.setItem(KEY_SERTIF_CONFIG, JSON.stringify(cfg));
}

// === HITUNG PERFORMA SISWA AKTIF ===
function hitungPerformaSiswa(email) {
  const pertemuan = JSON.parse(localStorage.getItem("leamoo_pertemuan_v3")) || (typeof defaultMateri !== "undefined" ? defaultMateri : []);
  const totalMateri = pertemuan.length || 15;
  const materiSelesai = pertemuan.filter(m => m.selesai).length;
  const persenMateri = Math.round((materiSelesai / totalMateri) * 100);

  const semuaSkorKuis = JSON.parse(localStorage.getItem("leamoo_skor_kuis_v1")) || {};
  const skorUser = semuaSkorKuis[email] || {};
  const daftarNilaiKuis = Object.values(skorUser);
  const rataKuis = daftarNilaiKuis.length > 0
    ? Math.round(daftarNilaiKuis.reduce((a, b) => a + b, 0) / daftarNilaiKuis.length)
    : 0;

  const semuaTugas = ambilSemuaSubmitTugas().filter(t => t.email === email);
  const tugasDinilai = semuaTugas.filter(t => t.nilai !== null && t.nilai !== undefined && t.nilai !== "");
  const rataTugas = tugasDinilai.length > 0
    ? Math.round(tugasDinilai.reduce((a, b) => a + Number(b.nilai), 0) / tugasDinilai.length)
    : (semuaTugas.length > 0 ? 80 : 0);

  const petaXP = JSON.parse(localStorage.getItem("leamoo_xp_siswa_v1")) || {};
  const xp = petaXP[email] ? petaXP[email].xp : (typeof state !== "undefined" ? state.xp : 100);

  // Skor performa gabungan (40% Materi, 35% Kuis, 25% Tugas)
  const skorAkhir = Math.round((persenMateri * 0.4) + (rataKuis * 0.35) + (rataTugas * 0.25));

  let predikat = "Cukup (Perlu Peningkatan)";
  if (skorAkhir >= 90) predikat = "Istimewa (Cum Laude)";
  else if (skorAkhir >= 80) predikat = "Sangat Memuaskan";
  else if (skorAkhir >= 70) predikat = "Memuaskan";
  else if (skorAkhir >= 50) predikat = "Baik";

  return {
    totalMateri,
    materiSelesai,
    persenMateri,
    kuisDikerjakan: daftarNilaiKuis.length,
    rataKuis,
    jumlahTugas: semuaTugas.length,
    rataTugas,
    xp,
    skorAkhir,
    predikat
  };
}

function renderEvaluasi() {
  const tabEval = document.getElementById("tab-evaluasi");
  if (!tabEval) return;

  const isGuru = isGuruEval();
  const user = ambilUserEval();
  const cfgTugas = ambilConfigTugas();
  const cfgSertif = ambilConfigSertif();
  const semuaTugas = ambilSemuaSubmitTugas();
  const tugasSaya = semuaTugas.filter(t => t.email === user.email);
  const perf = hitungPerformaSiswa(user.email);

  const terkunciTugasSiswa = cfgTugas.terkunci && !isGuru;
  const terkunciSertifSiswa = cfgSertif.terkunci && !isGuru;

  // Bangun ulang tampilan tab Evaluasi agar lengkap untuk Siswa & Guru
  tabEval.innerHTML = `
    <!-- 1. PENGUMPULAN TUGAS PER SISWA LOGIN -->
    <div class="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-xs font-bold px-2.5 py-1 rounded-md bg-blue-50 text-blue-700">Evaluasi & Pengumpulan Tugas</span>
          <h3 class="text-lg font-extrabold text-slate-900 mt-2">${cfgTugas.judul}</h3>
          <p class="text-xs sm:text-sm text-slate-600 mt-1">${cfgTugas.instruksi}</p>
        </div>
        ${isGuru ? `
          <div class="flex flex-wrap gap-1.5">
            <button onclick="editTugasGuru()" class="px-3 py-1.5 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold hover:bg-amber-200">✏️ Edit Tugas</button>
            <button onclick="toggleKunciTugasGuru()" class="px-3 py-1.5 rounded-lg text-xs font-bold ${cfgTugas.terkunci ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}">
              ${cfgTugas.terkunci ? "🔓 Buka Pengumpulan" : "🔒 Tutup Pengumpulan"}
            </button>
          </div>` : ""}
      </div>

      ${cfgTugas.linkForm ? `
        <a href="${cfgTugas.linkForm}" target="_blank" class="inline-block px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition">
          Buka Form Tambahan (Google Form) ↗
        </a>` : ""}

      <!-- Form Kumpul Tugas untuk Siswa -->
      ${!isGuru ? (terkunciTugasSiswa ? `
        <div class="p-5 rounded-xl bg-slate-100 border border-slate-200 text-center text-xs sm:text-sm text-slate-600">
          🔒 Pengumpulan tugas sedang <b>ditutup oleh Guru</b>.
        </div>
      ` : `
        <form onsubmit="kumpulTugasSiswa(event)" class="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 space-y-3">
          <p class="text-xs font-extrabold text-indigo-900">📤 Form Pengumpulan Tugas (${user.nama} — ${user.email})</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <select id="pilihMingguTugas" class="px-3 py-2 rounded-xl border bg-white text-xs font-semibold">
              ${Array.from({ length: 15 }, (_, i) => `<option value="Minggu ${i + 1}">Pertemuan Minggu ${i + 1}</option>`).join("")}
              <option value="Tugas Akhir Semester">Tugas Akhir Semester</option>
            </select>
            <input id="linkTugasSiswa" type="url" placeholder="Link Google Drive / Canva / PDF (opsional)" class="px-3 py-2 rounded-xl border bg-white text-xs" />
          </div>
          <textarea id="catatanTugasSiswa" rows="2" required placeholder="Tulis judul/ringkasan jawaban tugasmu di sini..." class="w-full px-3 py-2 rounded-xl border bg-white text-xs"></textarea>
          <button type="submit" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition">
            Kumpulkan Tugas (+25 XP)
          </button>
        </form>
      `) : ""}

      <!-- Riwayat Tugas Siswa Aktif -->
      ${!isGuru ? `
        <div class="pt-3 border-t border-slate-100">
          <h4 class="text-xs font-extrabold text-slate-800 mb-2.5">📋 Hasil Pengumpulan Tugasmu (${tugasSaya.length})</h4>
          ${tugasSaya.length === 0
            ? `<p class="text-xs text-slate-400 italic">Kamu belum mengumpulkan tugas.</p>`
            : `<div class="space-y-2">
                ${tugasSaya.map(t => `
                  <div class="p-3 rounded-xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">${t.minggu}</span>
                      <p class="text-xs font-bold text-slate-800 mt-1">${t.catatan}</p>
                      <p class="text-[11px] text-slate-500">Dikumpulkan: ${t.waktu} ${t.link ? `• <a href="${t.link}" target="_blank" class="text-indigo-600 font-bold hover:underline">Buka Link ↗</a>` : ""}</p>
                      ${t.feedback ? `<p class="text-[11px] text-emerald-700 font-semibold mt-0.5">💬 Catatan Guru: ${t.feedback}</p>` : ""}
                    </div>
                    <div class="shrink-0">
                      <span class="px-3 py-1 rounded-full text-xs font-extrabold ${t.nilai !== "" && t.nilai !== null ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}">
                        ${t.nilai !== "" && t.nilai !== null ? `Nilai: ${t.nilai}/100` : "Menunggu Nilai"}
                      </span>
                    </div>
                  </div>
                `).join("")}
              </div>`
          }
        </div>
      ` : ""}

      <!-- Rekap Hasil Pengumpulan Tugas SEMUA SISWA (Khusus Guru) -->
      ${isGuru ? `
        <div class="pt-4 border-t border-amber-200 bg-amber-50/50 p-4 rounded-2xl">
          <div class="flex items-center justify-between gap-2 mb-3">
            <h4 class="text-sm font-extrabold text-amber-950">👨‍🏫 Rekap Pengumpulan Tugas Siswa (${semuaTugas.length} kiriman)</h4>
            <span class="text-[11px] font-bold text-amber-800">Klik Beri Nilai untuk menilai siswa</span>
          </div>
          ${semuaTugas.length === 0
            ? `<p class="text-xs text-amber-800/70 italic">Belum ada siswa yang mengumpulkan tugas.</p>`
            : `<div class="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                ${semuaTugas.map(t => `
                  <div class="p-3.5 rounded-xl bg-white border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div class="flex items-center gap-1.5 flex-wrap">
                        <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-indigo-600 text-white">${t.minggu}</span>
                        <span class="text-xs font-extrabold text-slate-800">${t.nama}</span>
                        <span class="text-[11px] text-slate-500">(${t.email})</span>
                      </div>
                      <p class="text-xs text-slate-700 mt-1">${t.catatan}</p>
                      <p class="text-[11px] text-slate-400 mt-0.5">${t.waktu} ${t.link ? `• <a href="${t.link}" target="_blank" class="text-indigo-600 font-bold hover:underline">Lihat Lampiran ↗</a>` : ""}</p>
                      ${t.feedback ? `<p class="text-[11px] text-emerald-700 font-semibold mt-0.5">💬 Feedback: ${t.feedback}</p>` : ""}
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                      <span class="px-2.5 py-1 rounded-full text-xs font-bold ${t.nilai !== "" && t.nilai !== null ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"}">
                        ${t.nilai !== "" && t.nilai !== null ? `Nilai: ${t.nilai}` : "Belum Dinilai"}
                      </span>
                      <button onclick="nilaiTugasGuru(${t.id})" class="px-2.5 py-1 rounded-lg bg-amber-600 text-white text-[11px] font-bold hover:bg-amber-700">✏️ Beri Nilai</button>
                      <button onclick="hapusTugasGuru(${t.id})" class="px-2 py-1 rounded-lg bg-rose-50 text-rose-700 text-[11px] font-bold">🗑️</button>
                    </div>
                  </div>
                `).join("")}
              </div>`
          }
        </div>
      ` : ""}
    </div>

    <!-- 2. SERTIFIKAT AKHIR PERTEMUAN SESUAI PERFORMA SISWA -->
    <div class="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-xs font-bold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700">Sertifikat Akhir Pertemuan</span>
          <h3 class="text-lg font-extrabold text-slate-900 mt-2">${cfgSertif.judulSertif}</h3>
        </div>
        ${isGuru ? `
          <div class="flex flex-wrap gap-1.5">
            <button onclick="editSertifikatGuru()" class="px-3 py-1.5 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold hover:bg-amber-200">✏️ Edit Sertifikat</button>
            <button onclick="toggleKunciSertifikatGuru()" class="px-3 py-1.5 rounded-lg text-xs font-bold ${cfgSertif.terkunci ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}">
              ${cfgSertif.terkunci ? "🔓 Buka Sertifikat" : "🔒 Kunci Sertifikat"}
            </button>
          </div>` : ""}
      </div>

      <!-- Ringkasan Performa Siswa -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
          <p class="text-[11px] text-slate-500 font-semibold">Materi Selesai</p>
          <p class="text-base font-extrabold text-indigo-700">${perf.materiSelesai}/${perf.totalMateri}</p>
        </div>
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
          <p class="text-[11px] text-slate-500 font-semibold">Rata-Rata Kuis</p>
          <p class="text-base font-extrabold text-indigo-700">${perf.rataKuis}/100</p>
        </div>
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
          <p class="text-[11px] text-slate-500 font-semibold">Rata-Rata Tugas</p>
          <p class="text-base font-extrabold text-indigo-700">${perf.rataTugas}/100</p>
        </div>
        <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
          <p class="text-[11px] text-emerald-700 font-semibold">Skor Performa</p>
          <p class="text-base font-extrabold text-emerald-800">${perf.skorAkhir}/100</p>
        </div>
      </div>

      <div>
        <div class="flex justify-between text-xs font-bold mb-1.5">
          <span class="text-slate-700">Predikat Saat Ini: <span class="text-emerald-700">${perf.predikat}</span></span>
          <span class="text-slate-500">${perf.persenMateri}% Materi</span>
        </div>
        <div class="w-full bg-slate-100 rounded-full h-3">
          <div class="bg-emerald-500 h-3 rounded-full transition-all" style="width: ${Math.max(5, perf.skorAkhir)}%"></div>
        </div>
      </div>

      ${terkunciSertifSiswa ? `
        <div class="p-4 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold text-slate-600">
          🔒 Pengunduhan sertifikat sedang dikunci oleh Guru hingga akhir pertemuan.
        </div>
      ` : `
        <button onclick="unduhSertifikatPerforma()" class="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-extrabold hover:bg-emerald-700 transition">
          🏆 Cetak / Unduh Sertifikat Performa (${user.nama})
        </button>
      `}
    </div>
  `;
}

function kumpulTugasSiswa(e) {
  e.preventDefault();
  const user = ambilUserEval();
  const minggu = document.getElementById("pilihMingguTugas").value;
  const link = document.getElementById("linkTugasSiswa").value.trim();
  const catatan = document.getElementById("catatanTugasSiswa").value.trim();
  if (!catatan) return alert("Tulis ringkasan atau keterangan tugasmu.");

  const daftar = ambilSemuaSubmitTugas();
  daftar.unshift({
    id: Date.now(),
    nama: user.nama,
    email: user.email,
    minggu,
    link,
    catatan,
    waktu: new Date().toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }),
    nilai: "",
    feedback: ""
  });
  simpanSemuaSubmitTugas(daftar);
  if (typeof tambahXPSiswaAktif === "function") tambahXPSiswaAktif(25);
  alert("Tugas berhasil dikumpulkan! (+25 XP)");
  renderEvaluasi();
}

function editTugasGuru() {
  if (!isGuruEval()) return;
  const cfg = ambilConfigTugas();
  const judul = prompt("Edit Judul Tugas:", cfg.judul);
  if (judul === null) return;
  const instruksi = prompt("Edit Instruksi Tugas:", cfg.instruksi);
  if (instruksi === null) return;
  const linkForm = prompt("Tautan Google Form tambahan (kosongkan jika tidak perlu):", cfg.linkForm || "");
  if (linkForm === null) return;

  simpanConfigTugas({ ...cfg, judul: judul.trim() || cfg.judul, instruksi: instruksi.trim(), linkForm: linkForm.trim() });
  renderEvaluasi();
}

function toggleKunciTugasGuru() {
  if (!isGuruEval()) return;
  const cfg = ambilConfigTugas();
  cfg.terkunci = !cfg.terkunci;
  simpanConfigTugas(cfg);
  renderEvaluasi();
}

function nilaiTugasGuru(id) {
  if (!isGuruEval()) return;
  const daftar = ambilSemuaSubmitTugas();
  const idx = daftar.findIndex(t => t.id === id);
  if (idx === -1) return;

  const nilai = prompt(`Masukkan nilai (0–100) untuk ${daftar[idx].nama} (${daftar[idx].minggu}):`, String(daftar[idx].nilai || 85));
  if (nilai === null) return;
  const feedback = prompt("Catatan / Umpan balik guru (opsional):", daftar[idx].feedback || "Bagus, pertahankan!");
  if (feedback === null) return;

  daftar[idx].nilai = Math.min(100, Math.max(0, Number(nilai) || 0));
  daftar[idx].feedback = feedback.trim();
  simpanSemuaSubmitTugas(daftar);
  renderEvaluasi();
}

function hapusTugasGuru(id) {
  if (!isGuruEval()) return;
  if (!confirm("Hapus kiriman tugas ini?")) return;
  simpanSemuaSubmitTugas(ambilSemuaSubmitTugas().filter(t => t.id !== id));
  renderEvaluasi();
}

function editSertifikatGuru() {
  if (!isGuruEval()) return;
  const cfg = ambilConfigSertif();
  const judulSertif = prompt("Edit Judul Sertifikat:", cfg.judulSertif);
  if (judulSertif === null) return;
  const namaGuru = prompt("Edit Nama Guru Penandatangan:", cfg.namaGuru);
  if (namaGuru === null) return;
  simpanConfigSertif({ ...cfg, judulSertif: judulSertif.trim() || cfg.judulSertif, namaGuru: namaGuru.trim() || cfg.namaGuru });
  renderEvaluasi();
}

function toggleKunciSertifikatGuru() {
  if (!isGuruEval()) return;
  const cfg = ambilConfigSertif();
  cfg.terkunci = !cfg.terkunci;
  simpanConfigSertif(cfg);
  renderEvaluasi();
}

function unduhSertifikatPerforma() {
  const user = ambilUserEval();
  const cfg = ambilConfigSertif();
  const perf = hitungPerformaSiswa(user.email);
  const tanggal = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

  const win = window.open("", "_blank");
  if (!win) return alert("Izinkan pop-up browser untuk mencetak sertifikat.");
  win.document.write(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <title>Sertifikat — ${user.nama}</title>
      <style>
        body { font-family: Georgia, serif; background: #f8fafc; display: flex; justify-content: center; padding: 30px; }
        .cert { width: 820px; background: #fff; border: 12px double #312e81; padding: 48px; text-align: center; box-shadow: 0 12px 30px rgba(0,0,0,0.08); }
        .tag { letter-spacing: 3px; font-size: 12px; color: #4f46e5; font-weight: bold; text-transform: uppercase; }
        h1 { font-size: 34px; color: #0f172a; margin: 12px 0; }
        .nama { font-size: 32px; color: #4338ca; border-bottom: 2px solid #cbd5e1; display: inline-block; padding: 4px 28px; margin: 16px 0; }
        .box { display: flex; justify-content: center; gap: 20px; margin: 24px 0; font-family: sans-serif; }
        .stat { background: #f1f5f9; padding: 12px 18px; border-radius: 10px; font-size: 13px; }
        .predikat { font-size: 18px; font-weight: bold; color: #047857; margin: 12px 0; font-family: sans-serif; }
        .ttd { margin-top: 40px; display: flex; justify-content: space-between; font-family: sans-serif; font-size: 13px; padding: 0 40px; }
        @media print { body { background: #fff; padding: 0; } .no-print { display: none; } }
      </style>
    </head>
    <body>
      <div class="cert">
        <div class="tag">Leamoo LMS — Sejarah Kebudayaan Islam</div>
        <h1>SERTIFIKAT PENGHARGAAN</h1>
        <p>${cfg.judulSertif}</p>
        <p>Diberikan kepada:</p>
        <div class="nama">${user.nama}</div>
        <p style="font-family:sans-serif;font-size:12px;color:#64748b;">(${user.email})</p>
        <div class="predikat">Predikat Performa: ${perf.predikat} (Skor Akhir: ${perf.skorAkhir}/100)</div>
        <div class="box">
          <div class="stat"><b>Materi:</b> ${perf.materiSelesai}/${perf.totalMateri}</div>
          <div class="stat"><b>Rata-Rata Kuis:</b> ${perf.rataKuis}/100</div>
          <div class="stat"><b>Rata-Rata Tugas:</b> ${perf.rataTugas}/100</div>
          <div class="stat"><b>Total XP:</b> ${perf.xp} XP</div>
        </div>
        <div class="ttd">
          <div>Tanggal Terbit:<br><b>${tanggal}</b></div>
          <div>Mengetahui,<br><br><br><b>${cfg.namaGuru}</b></div>
        </div>
        <button class="no-print" onclick="window.print()" style="margin-top:28px;padding:10px 22px;background:#4f46e5;color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:bold;">🖨️ Cetak / Simpan PDF</button>
      </div>
    </body>
    </html>
  `);
  win.document.close();
}

// === TAMBAHAN KONTROL BUKA & KUNCI FLASHCARDS (20 SOAL) KHUSUS GURU ===
function terapkanKunciFlashcards() {
  const tabFc = document.getElementById("tab-flashcards");
  if (!tabFc) return;
  const isGuru = isGuruEval();
  const terkunci = localStorage.getItem(KEY_FLASH_LOCK) === "true";

  let bannerKunci = document.getElementById("bannerKunciFlashcards");
  if (!bannerKunci) {
    bannerKunci = document.createElement("div");
    bannerKunci.id = "bannerKunciFlashcards";
    tabFc.insertBefore(bannerKunci, tabFc.firstChild);
  }

  const kartuBox = tabFc.querySelector("[onclick='flipCard()']");
  const btnNextWrap = tabFc.querySelector(".mt-4.flex.justify-center");

  if (isGuru) {
    bannerKunci.className = "mb-4 p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-2";
    bannerKunci.innerHTML = `
      <span class="text-xs font-bold text-amber-900">👨‍🏫 Kontrol Guru Flashcards (20 Soal) • Status: ${terkunci ? "🔒 Dikunci" : "🔓 Terbuka"}</span>
      <button onclick="toggleKunciFlashcardsGuru()" class="px-3 py-1 rounded-lg text-xs font-bold ${terkunci ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"}">
        ${terkunci ? "🔓 Buka Flashcards" : "🔒 Kunci Flashcards"}
      </button>
    `;
    if (kartuBox) kartuBox.classList.remove("hidden");
    if (btnNextWrap) btnNextWrap.classList.remove("hidden");
  } else if (terkunci) {
    bannerKunci.className = "p-8 rounded-2xl bg-slate-100 border border-slate-200 text-center";
    bannerKunci.innerHTML = `<span class="text-3xl">🔒</span><p class="text-sm font-bold text-slate-700 mt-2">Latihan 20 Flashcards sedang ditutup oleh Guru.</p>`;
    if (kartuBox) kartuBox.classList.add("hidden");
    if (btnNextWrap) btnNextWrap.classList.add("hidden");
  } else {
    bannerKunci.className = "hidden";
    bannerKunci.innerHTML = "";
    if (kartuBox) kartuBox.classList.remove("hidden");
    if (btnNextWrap) btnNextWrap.classList.remove("hidden");
  }
}

function toggleKunciFlashcardsGuru() {
  if (!isGuruEval()) return;
  const terkunci = localStorage.getItem(KEY_FLASH_LOCK) === "true";
  localStorage.setItem(KEY_FLASH_LOCK, String(!terkunci));
  terapkanKunciFlashcards();
}

window.simpanLinkTugas = editTugasGuru;
window.unduhSertifikat = unduhSertifikatPerforma;

document.addEventListener("DOMContentLoaded", () => {
  renderEvaluasi();
  terapkanKunciFlashcards();
});