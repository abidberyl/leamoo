// === 1. SISTEM LOGIN EMAIL (SISWA & GURU) ===
const KODE_GURU = "guru123";
const KEY_PERTEMUAN = "leamoo_pertemuan_v3";
const KEY_LAMPIRAN = "leamoo_lampiran_materi_v1";

function pastikanKompatibilitasApp() {
  if (!document.getElementById("roleBtn")) {
    const dummy = document.createElement("span");
    dummy.id = "roleBtn";
    dummy.className = "hidden";
    document.body.appendChild(dummy);
  }
}

function ambilSesiUser() {
  return JSON.parse(localStorage.getItem("leamoo_user_v1")) || null;
}

function cekLogin() {
  pastikanKompatibilitasApp();
  buatModalEditPertemuan();
  buatModalLampiran();
  buatPanelKontrolMateriGuru();
  muatDataPertemuan();

  const user = ambilSesiUser();
  const overlay = document.getElementById("loginOverlay");
  const appShell = document.getElementById("appShell");

  if (!user) {
    overlay.classList.remove("hidden");
    appShell.classList.add("hidden");
  } else {
    overlay.classList.add("hidden");
    appShell.classList.remove("hidden");
    terapkanPeranUser(user);
  }
}

function pilihTabLogin(peran) {
  document.getElementById("loginRole").value = peran;
  const boxPass = document.getElementById("boxPassGuru");
  const btnSiswa = document.getElementById("tabLoginSiswa");
  const btnGuru = document.getElementById("tabLoginGuru");

  if (peran === "guru") {
    boxPass.classList.remove("hidden");
    btnGuru.className = "flex-1 py-2 rounded-xl text-xs font-bold bg-amber-600 text-white";
    btnSiswa.className = "flex-1 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-600";
  } else {
    boxPass.classList.add("hidden");
    btnSiswa.className = "flex-1 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white";
    btnGuru.className = "flex-1 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-600";
  }
}

function prosesLogin(e) {
  e.preventDefault();
  const peran = document.getElementById("loginRole").value;
  const nama = document.getElementById("loginNama").value.trim();
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const pass = document.getElementById("loginPassGuru").value.trim();

  if (!nama || !email || !email.includes("@")) {
    return alert("Masukkan nama lengkap dan alamat email yang valid.");
  }

  if (peran === "guru" && pass !== KODE_GURU) {
    return alert("Kode Akses Guru salah! Akses Dashboard Guru ditolak.");
  }

  const user = { nama, email, role: peran };
  localStorage.setItem("leamoo_user_v1", JSON.stringify(user));
  localStorage.setItem("leamoo_nama", nama);

  if (peran === "siswa") {
    catatLogSiswa(nama, email);
  }

  cekLogin();
}

function logoutUser() {
  if (!confirm("Keluar dari akun Leamoo?")) return;
  localStorage.removeItem("leamoo_user_v1");
  location.reload();
}

function terapkanPeranUser(user) {
  const isGuru = user.role === "guru";

  try {
    if (typeof state !== "undefined") {
      state.role = user.role;
      state.materi = ambilPertemuan();
      if (typeof saveState === "function") saveState();
    }
  } catch (err) {
    console.warn("Sinkronisasi state:", err);
  }

  const infoUser = document.getElementById("infoUserHeader");
  if (infoUser) {
    infoUser.innerHTML = `
      <span class="font-bold text-slate-800">${user.nama}</span>
      <span class="text-[11px] px-2.5 py-0.5 rounded-full font-bold ${isGuru ? "bg-amber-100 text-amber-800 border border-amber-300" : "bg-indigo-50 text-indigo-700 border border-indigo-200"}">
        ${isGuru ? "👨‍🏫 Mode Guru" : "🎓 Mode Siswa"}
      </span>
    `;
  }

  const absenBtn = document.getElementById("absenBtn");
  const banner = absenBtn ? absenBtn.closest("section") : null;
  if (banner) {
    const judulBanner = banner.querySelector("h2");
    const descBanner = banner.querySelector("p");
    if (isGuru) {
      banner.className = "bg-gradient-to-r from-amber-600 to-orange-600 rounded-2xl p-5 text-white mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3";
      if (judulBanner) judulBanner.innerText = "Dashboard Guru Leamoo — Kelola 15 Pertemuan SKI";
      if (descBanner) descBanner.innerText = "Buka/tutup akses materi siswa, edit pertemuan, unggah PDF/Canva/PPT, dan pantau email siswa.";
      if (absenBtn) absenBtn.classList.add("hidden");
    } else {
      banner.className = "bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-5 text-white mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3";
      if (judulBanner) judulBanner.innerText = `Selamat Datang, ${user.nama}!`;
      if (descBanner) descBanner.innerText = "Pelajari pertemuan SKI yang dibuka guru, unduh materi tambahan, kerjakan kuis HOTS, dan taklukkan Arena RPG.";
      if (absenBtn) absenBtn.classList.remove("hidden");
    }
  }

  document.querySelectorAll(".guru-only").forEach(el => {
    if (isGuru) el.classList.remove("hidden");
    else el.classList.add("hidden");
  });

  try {
    if (typeof renderAll === "function") renderAll();
  } catch (err) {
    console.warn("renderAll:", err);
  }
  renderPertemuan15();
  renderKontrolMateriGuru();
  renderDaftarPPT();
  renderLogSiswa();

  if (typeof renderDiskusi === "function") renderDiskusi();
  if (typeof renderDaftarPDF === "function") renderDaftarPDF();
  if (typeof renderEvaluasi === "function") renderEvaluasi();
  if (typeof terapkanKunciFlashcards === "function") terapkanKunciFlashcards();
  if (typeof renderGamifikasi === "function") renderGamifikasi();
  if (typeof renderKontrolGuruRPG === "function") renderKontrolGuruRPG();
  if (typeof renderMiniGames === "function") renderMiniGames();
  if (typeof renderKuis15 === "function") renderKuis15();
  if (typeof renderStudiKasusTabAktivitas === "function") renderStudiKasusTabAktivitas();
}

// === 2. KONTROL BUKA & TUTUP MATERI (KHUSUS DASHBOARD GURU) ===
function buatPanelKontrolMateriGuru() {
  const panelGuru = document.getElementById("panelGuru");
  if (!panelGuru || document.getElementById("kontrolBukaTutupMateri")) return;

  const html = `
    <div id="kontrolBukaTutupMateri" class="pt-4 border-t border-amber-200">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h2 class="font-bold text-amber-950 text-base">4. Kontrol Buka &amp; Tutup Materi Siswa</h2>
          <p class="text-[11px] text-amber-800">Materi yang ditutup akan terkunci otomatis di tampilan siswa.</p>
        </div>
        <div class="flex items-center gap-2">
          <button onclick="aturSemuaMateri(false)" class="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-[11px] font-bold hover:bg-emerald-700 transition">
            🔓 Buka Semua
          </button>
          <button onclick="aturSemuaMateri(true)" class="px-3 py-1.5 rounded-xl bg-rose-600 text-white text-[11px] font-bold hover:bg-rose-700 transition">
            🔒 Tutup Semua
          </button>
        </div>
      </div>
      <div id="listKontrolMateri" class="space-y-2 max-h-64 overflow-y-auto pr-1"></div>
    </div>
  `;
  panelGuru.insertAdjacentHTML("beforeend", html);
}

function toggleKunciMateri(id) {
  const user = ambilSesiUser();
  if (!user || user.role !== "guru") return alert("Hanya Guru yang dapat membuka atau menutup materi.");

  const daftar = ambilPertemuan();
  const target = daftar.find(m => m.id === id);
  if (!target) return;

  target.terkunci = !target.terkunci;
  if (simpanPertemuan(daftar)) {
    renderKontrolMateriGuru();
    renderPertemuan15();
  }
}

function aturSemuaMateri(kunci) {
  const user = ambilSesiUser();
  if (!user || user.role !== "guru") return alert("Hanya Guru yang dapat mengubah akses materi.");

  const pesan = kunci
    ? "Tutup SEMUA materi agar tidak bisa diakses siswa sementara?"
    : "Buka SEMUA materi agar bisa diakses oleh siswa?";
  if (!confirm(pesan)) return;

  const daftar = ambilPertemuan().map(m => ({ ...m, terkunci: kunci }));
  if (simpanPertemuan(daftar)) {
    renderKontrolMateriGuru();
    renderPertemuan15();
  }
}

function renderKontrolMateriGuru() {
  const wadah = document.getElementById("listKontrolMateri");
  if (!wadah) return;

  const daftar = ambilPertemuan();
  if (daftar.length === 0) {
    wadah.innerHTML = `<p class="text-xs text-amber-800/70 italic">Belum ada daftar materi.</p>`;
    return;
  }

  wadah.innerHTML = daftar.map((m, idx) => {
    const tertutup = Boolean(m.terkunci);
    const labelMinggu = m.minggu || `Minggu ${idx + 1}`;
    return `
      <div class="p-2.5 rounded-xl bg-white border ${tertutup ? "border-rose-200 bg-rose-50/40" : "border-amber-200"} flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div class="min-w-0">
          <div class="flex items-center gap-1.5">
            <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-slate-800 text-white">${labelMinggu}</span>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${tertutup ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}">
              ${tertutup ? "🔒 Ditutup" : "🔓 Terbuka"}
            </span>
          </div>
          <p class="text-xs font-bold text-slate-800 truncate mt-1">${m.judul}</p>
        </div>
        <button onclick="toggleKunciMateri(${m.id})" class="px-3 py-1.5 rounded-lg text-[11px] font-bold shrink-0 transition ${tertutup ? "bg-emerald-600 text-white hover:bg-emerald-700" : "bg-rose-600 text-white hover:bg-rose-700"}">
          ${tertutup ? "🔓 Buka Materi" : "🔒 Tutup Materi"}
        </button>
      </div>
    `;
  }).join("");
}

// === 3. LAMPIRAN PDF / CANVA / LINK (UPLOAD KHUSUS GURU, SISWA HANYA MELIHAT/UNDUH) ===
function ambilSemuaLampiran() {
  return JSON.parse(localStorage.getItem(KEY_LAMPIRAN)) || {};
}

function simpanSemuaLampiran(data) {
  try {
    localStorage.setItem(KEY_LAMPIRAN, JSON.stringify(data));
    return true;
  } catch (e) {
    alert("Penyimpanan browser penuh! Hapus PDF lama atau gunakan tautan Google Drive / Canva.");
    return false;
  }
}

function buatModalLampiran() {
  if (document.getElementById("modalLampiranMateri")) return;

  const modalHtml = `
    <div id="modalLampiranMateri" class="hidden fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto">
      <div class="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 my-8">
        <div class="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
          <div>
            <h3 class="text-base font-extrabold text-slate-900">📎 Upload PDF / Canva / Link (Guru)</h3>
            <p id="subjudulLampiran" class="text-xs text-slate-500 mt-0.5"></p>
          </div>
          <button onclick="tutupModalLampiran()" class="w-8 h-8 rounded-full bg-slate-100 text-slate-600 font-bold hover:bg-slate-200">✕</button>
        </div>

        <form onsubmit="simpanLampiranMateri(event)" class="space-y-4 text-xs">
          <input type="hidden" id="lampiranMateriId" />

          <div>
            <label class="font-bold text-slate-700">Judul Lampiran (Opsional)</label>
            <input id="lampiranJudul" type="text" placeholder="Contoh: Modul PDF Minggu 1 / Slide Canva / Video" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 text-xs" />
          </div>

          <div class="p-3.5 rounded-2xl bg-rose-50/60 border border-rose-200">
            <label class="font-bold text-rose-800 block mb-1">📄 Upload File PDF (Maks. 2 MB)</label>
            <input id="lampiranFilePDF" type="file" accept="application/pdf" class="w-full text-[11px] text-slate-600 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[11px] file:font-bold file:bg-rose-100 file:text-rose-800" />
          </div>

          <div class="p-3.5 rounded-2xl bg-cyan-50/60 border border-cyan-200">
            <label class="font-bold text-cyan-900 block mb-1">🎨 Link Desain / Presentasi Canva</label>
            <input id="lampiranLinkCanva" type="url" placeholder="https://www.canva.com/design/..." class="w-full px-3 py-2 rounded-xl border border-cyan-200 bg-white text-xs" />
          </div>

          <div class="p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-200">
            <label class="font-bold text-indigo-900 block mb-1">🔗 Link Lainnya (Google Drive / YouTube / Web)</label>
            <input id="lampiranLinkUmum" type="url" placeholder="https://drive.google.com/... atau tautan lainnya" class="w-full px-3 py-2 rounded-xl border border-indigo-200 bg-white text-xs" />
          </div>

          <div class="flex justify-end gap-2 pt-2">
            <button type="button" onclick="tutupModalLampiran()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold hover:bg-slate-200">Batal</button>
            <button type="submit" class="px-5 py-2 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition">Simpan Lampiran</button>
          </div>
        </form>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", modalHtml);
}

function bukaModalLampiran(materiId) {
  const user = ambilSesiUser();
  if (!user || user.role !== "guru") {
    return alert("Hanya Guru yang dapat mengunggah PDF, Canva, atau Link.");
  }

  const daftar = ambilPertemuan();
  const m = daftar.find(item => item.id === materiId);
  document.getElementById("lampiranMateriId").value = materiId;
  document.getElementById("subjudulLampiran").innerText = m ? `${m.minggu ? m.minggu + " — " : ""}${m.judul}` : "";
  document.getElementById("lampiranJudul").value = "";
  document.getElementById("lampiranFilePDF").value = "";
  document.getElementById("lampiranLinkCanva").value = "";
  document.getElementById("lampiranLinkUmum").value = "";
  document.getElementById("modalLampiranMateri").classList.remove("hidden");
}

function tutupModalLampiran() {
  const modal = document.getElementById("modalLampiranMateri");
  if (modal) modal.classList.add("hidden");
}

async function simpanLampiranMateri(e) {
  e.preventDefault();
  const user = ambilSesiUser();
  if (!user || user.role !== "guru") return alert("Hanya Guru yang dapat mengunggah lampiran.");

  const materiId = document.getElementById("lampiranMateriId").value;
  const judulInput = document.getElementById("lampiranJudul").value.trim();
  const filePDF = document.getElementById("lampiranFilePDF").files[0];
  const linkCanva = document.getElementById("lampiranLinkCanva").value.trim();
  const linkUmum = document.getElementById("lampiranLinkUmum").value.trim();

  if (!filePDF && !linkCanva && !linkUmum) {
    return alert("Isi minimal satu lampiran: upload PDF, link Canva, atau link lainnya.");
  }

  const semua = ambilSemuaLampiran();
  if (!semua[materiId]) semua[materiId] = [];

  if (filePDF) {
    if (filePDF.type !== "application/pdf") {
      return alert("File yang diunggah harus berformat .PDF.");
    }
    if (filePDF.size > 2 * 1024 * 1024) {
      return alert("Ukuran file PDF maksimal 2 MB. Untuk file besar, unggah ke Google Drive lalu tempel tautannya di kolom Link.");
    }
    const dataUrl = await bacaFileKeDataURL(filePDF);
    semua[materiId].unshift({
      id: Date.now() + 1,
      tipe: "pdf",
      judul: judulInput || filePDF.name,
      namaFile: filePDF.name,
      url: dataUrl
    });
  }

  if (linkCanva) {
    semua[materiId].unshift({
      id: Date.now() + 2,
      tipe: "canva",
      judul: judulInput || "Desain Canva",
      namaFile: "",
      url: linkCanva
    });
  }

  if (linkUmum) {
    semua[materiId].unshift({
      id: Date.now() + 3,
      tipe: "link",
      judul: judulInput || "Tautan Lampiran",
      namaFile: "",
      url: linkUmum
    });
  }

  if (simpanSemuaLampiran(semua)) {
    tutupModalLampiran();
    renderPertemuan15();
  }
}

function hapusLampiranMateri(materiId, lampiranId) {
  const user = ambilSesiUser();
  if (!user || user.role !== "guru") return alert("Hanya Guru yang dapat menghapus lampiran.");
  if (!confirm("Hapus lampiran ini?")) return;
  const semua = ambilSemuaLampiran();
  if (!semua[materiId]) return;
  semua[materiId] = semua[materiId].filter(item => item.id !== lampiranId);
  simpanSemuaLampiran(semua);
  renderPertemuan15();
}

function renderDaftarLampiranKartu(materiId) {
  const semua = ambilSemuaLampiran();
  const daftar = semua[materiId] || [];
  if (daftar.length === 0) return "";

  const user = ambilSesiUser();
  const isGuru = user && user.role === "guru";

  return `
    <div class="mt-3 pt-3 border-t border-slate-100 space-y-1.5">
      <p class="text-[11px] font-bold text-slate-600">📎 Materi Tambahan dari Guru (PDF / Canva / Link):</p>
      <div class="flex flex-wrap gap-1.5">
        ${daftar.map(item => {
          const warna = item.tipe === "pdf"
            ? "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100"
            : item.tipe === "canva"
            ? "bg-cyan-50 text-cyan-800 border-cyan-200 hover:bg-cyan-100"
            : "bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100";
          const ikon = item.tipe === "pdf" ? "📄" : item.tipe === "canva" ? "🎨" : "🔗";
          const attrLink = item.tipe === "pdf" ? `download="${item.namaFile || 'dokumen.pdf'}"` : `target="_blank"`;

          return `
            <div class="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold ${warna}">
              <a href="${item.url}" ${attrLink} class="hover:underline">${ikon} ${item.judul}</a>
              ${isGuru ? `<button onclick="hapusLampiranMateri(${materiId}, ${item.id})" title="Hapus" class="ml-1 text-slate-400 hover:text-rose-600">✕</button>` : ""}
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

// === 4. MANAJEMEN 15 PERTEMUAN + EDIT GURU (TEKS, VIDEO, CANVA, PPT) ===
function ambilPertemuan() {
  const tersimpan = JSON.parse(localStorage.getItem(KEY_PERTEMUAN));
  if (tersimpan && Array.isArray(tersimpan) && tersimpan.length > 0) {
    return tersimpan;
  }
  return JSON.parse(JSON.stringify(defaultMateri));
}

function simpanPertemuan(daftar) {
  try {
    localStorage.setItem(KEY_PERTEMUAN, JSON.stringify(daftar));
    if (typeof state !== "undefined") {
      state.materi = daftar;
      if (typeof saveState === "function") saveState();
    }
    return true;
  } catch (e) {
    alert("Penyimpanan browser penuh! Untuk Video atau PPT berukuran besar, gunakan tautan YouTube / Google Drive / Canva.");
    return false;
  }
}

function muatDataPertemuan() {
  const daftar = ambilPertemuan();
  if (typeof state !== "undefined") {
    state.materi = daftar;
  }
}

function ubahKeEmbedYouTube(url) {
  if (!url) return null;
  const regExp = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.match(regExp);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

function renderMediaPertemuan(m) {
  let html = "";

  if (m.videoUrl) {
    const ytEmbed = ubahKeEmbedYouTube(m.videoUrl);
    if (ytEmbed) {
      html += `
        <div class="mt-3">
          <p class="text-[11px] font-bold text-slate-500 mb-1">🎬 Video Pembelajaran</p>
          <div class="aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
            <iframe class="w-full h-full" src="${ytEmbed}" frameborder="0" allowfullscreen></iframe>
          </div>
        </div>`;
    } else if (m.videoUrl.startsWith("data:video")) {
      html += `
        <div class="mt-3">
          <p class="text-[11px] font-bold text-slate-500 mb-1">🎬 Video Unggahan Guru</p>
          <video controls class="w-full rounded-xl bg-black max-h-64" src="${m.videoUrl}"></video>
        </div>`;
    } else {
      html += `
        <a href="${m.videoUrl}" target="_blank" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold hover:bg-rose-100 transition mt-2">
          🎬 Tonton Video ↗
        </a>`;
    }
  }

  let tombolMedia = "";
  if (m.canvaUrl) {
    tombolMedia += `
      <a href="${m.canvaUrl}" target="_blank" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-50 text-cyan-800 border border-cyan-200 text-xs font-bold hover:bg-cyan-100 transition">
        🎨 Buka Materi Canva ↗
      </a>`;
  }
  if (m.pptUrl) {
    const isUpload = m.pptTipe === "upload" || m.pptUrl.startsWith("data:");
    tombolMedia += `
      <a href="${m.pptUrl}" ${isUpload ? `download="${m.pptNama || 'Materi_SKI.pptx'}"` : `target="_blank"`}
        class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-50 text-orange-800 border border-orange-200 text-xs font-bold hover:bg-orange-100 transition">
        📊 ${isUpload ? "Unduh PPT" : "Buka Slide PPT ↗"}
      </a>`;
  }

  if (tombolMedia) {
    html += `<div class="flex flex-wrap gap-2 mt-3">${tombolMedia}</div>`;
  }

  return html;
}

function toggleDetailPertemuan(id) {
  const el = document.getElementById(`detail-materi-${id}`);
  if (el) el.classList.toggle("hidden");
}

function tandaiSelesaiPertemuan(id) {
  const user = ambilSesiUser();
  const daftar = ambilPertemuan();
  const target = daftar.find(m => m.id === id);
  if (!target) return;

  if (target.terkunci && (!user || user.role !== "guru")) {
    return alert("Materi ini sedang ditutup oleh Guru.");
  }

  if (!target.selesai) {
    target.selesai = true;
    if (typeof tambahXPSiswaAktif === "function") tambahXPSiswaAktif(25);
    else if (typeof state !== "undefined") state.xp += 25;
  } else {
    target.selesai = false;
  }

  simpanPertemuan(daftar);
  if (typeof renderAll === "function") {
    try { renderAll(); } catch (e) {}
  }
  renderPertemuan15();
}

function hapusPertemuan(id) {
  const user = ambilSesiUser();
  if (!user || user.role !== "guru") return;
  if (!confirm("Hapus pertemuan ini secara permanen?")) return;
  const daftar = ambilPertemuan().filter(m => m.id !== id);
  simpanPertemuan(daftar);
  renderKontrolMateriGuru();
  renderPertemuan15();
}

function renderPertemuan15() {
  const wadah = document.getElementById("listMateri");
  if (!wadah) return;

  const user = ambilSesiUser();
  const isGuru = user && user.role === "guru";
  const daftar = ambilPertemuan();
  const jumlahTerbuka = daftar.filter(m => !m.terkunci).length;

  const headerKontrol = isGuru
    ? `<div class="md:col-span-2 flex flex-wrap items-center justify-between gap-2 bg-amber-50/80 border border-amber-200 rounded-2xl p-4">
         <div>
           <p class="text-sm font-extrabold text-amber-950">📚 Kurikulum SKI (${daftar.length} Pertemuan • ${jumlahTerbuka} Terbuka)</p>
           <p class="text-xs text-amber-800">Gunakan tombol <b>🔒 Tutup / 🔓 Buka</b>, <b>✏️ Edit</b>, atau <b>📎 Upload PDF / Canva / Link</b> di tiap kartu.</p>
         </div>
         <button onclick="bukaModalEdit(null)" class="px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold hover:bg-amber-700 transition">
           + Tambah Pertemuan Baru
         </button>
       </div>`
    : `<div class="md:col-span-2 flex items-center justify-between bg-indigo-50/70 border border-indigo-100 rounded-2xl px-4 py-3">
         <p class="text-xs sm:text-sm font-bold text-indigo-900">📚 Daftar Pertemuan SKI (${jumlahTerbuka}/${daftar.length} Terbuka)</p>
         <span class="text-xs font-bold text-indigo-700">${daftar.filter(m => m.selesai).length}/${daftar.length} Selesai</span>
       </div>`;

  const kartuHtml = daftar.map((m, idx) => {
    const labelMinggu = m.minggu || `Minggu ${idx + 1}`;
    const tertutup = Boolean(m.terkunci);
    const terkunciUntukSiswa = tertutup && !isGuru;
    const punyaMedia = (m.videoUrl ? "🎬 " : "") + (m.canvaUrl ? "🎨 " : "") + (m.pptUrl ? "📊" : "");

    return `
      <article class="rounded-2xl border p-5 shadow-sm flex flex-col justify-between transition ${
        terkunciUntukSiswa
          ? "bg-slate-100/90 border-slate-300 opacity-80"
          : tertutup
          ? "bg-rose-50/30 border-rose-300"
          : m.selesai
          ? "bg-white border-emerald-300"
          : "bg-white border-slate-200"
      }">
        <div>
          <div class="flex items-center justify-between gap-2 mb-2">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${tertutup ? "bg-slate-600 text-white" : "bg-indigo-600 text-white"}">${labelMinggu}</span>
              <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">${m.kategori || "SKI"}</span>
              ${tertutup ? `<span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">🔒 Ditutup</span>` : ""}
              ${!terkunciUntukSiswa && punyaMedia ? `<span class="text-[11px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 font-semibold">${punyaMedia}</span>` : ""}
            </div>
            ${isGuru ? `
              <div class="flex items-center gap-1 shrink-0">
                <button onclick="toggleKunciMateri(${m.id})" class="px-2 py-1 rounded-lg text-[11px] font-bold transition ${tertutup ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200" : "bg-rose-100 text-rose-800 hover:bg-rose-200"}">
                  ${tertutup ? "🔓 Buka" : "🔒 Tutup"}
                </button>
                <button onclick="bukaModalEdit(${m.id})" class="px-2 py-1 rounded-lg bg-amber-100 text-amber-900 text-[11px] font-bold hover:bg-amber-200 transition">✏️ Edit</button>
                <button onclick="hapusPertemuan(${m.id})" class="px-2 py-1 rounded-lg bg-rose-50 text-rose-700 text-[11px] font-bold hover:bg-rose-100 transition">🗑️</button>
              </div>
            ` : ""}
          </div>

          <h3 class="text-base font-extrabold text-slate-900 leading-snug">${m.judul}</h3>

          ${terkunciUntukSiswa ? `
            <div class="mt-3 p-3.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-500 flex items-center gap-2">
              <span class="text-base">🔒</span>
              <span>Materi ini sedang <b>ditutup oleh Guru</b>. Tunggu hingga Guru membukanya untuk mengakses materi dan lampiran.</span>
            </div>
          ` : `
            <p class="text-xs text-slate-500 mt-1">${m.ringkasan || ""}</p>
            <button onclick="toggleDetailPertemuan(${m.id})" class="mt-2.5 text-xs font-bold text-indigo-600 hover:underline">
              📖 Baca Materi Lengkap ▾
            </button>
            <div id="detail-materi-${m.id}" class="hidden mt-3 pt-3 border-t border-slate-100">
              <p class="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">${m.isi}</p>
              ${renderMediaPertemuan(m)}
            </div>
            ${renderDaftarLampiranKartu(m.id)}
          `}
        </div>

        ${terkunciUntukSiswa ? `
          <div class="mt-4 pt-3 border-t border-slate-200">
            <span class="inline-block px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-200 text-slate-500 cursor-not-allowed">🔒 Akses Terkunci</span>
          </div>
        ` : `
          <div class="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-slate-100">
            <button onclick="tandaiSelesaiPertemuan(${m.id})" class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${m.selesai ? "bg-emerald-100 text-emerald-800" : "bg-slate-900 text-white hover:bg-slate-800"}">
              ${m.selesai ? "✓ Selesai" : "Tandai Selesai (+25 XP)"}
            </button>
            ${isGuru ? `
              <button onclick="bukaModalLampiran(${m.id})" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 transition">
                📎 Upload PDF / Canva / Link
              </button>
            ` : ""}
          </div>
        `}
      </article>
    `;
  }).join("");

  wadah.innerHTML = headerKontrol + kartuHtml;
}

// === 5. MODAL EDIT & TAMBAH PERTEMUAN (KHUSUS GURU) ===
function buatModalEditPertemuan() {
  if (document.getElementById("modalEditPertemuan")) return;

  const modalHtml = `
    <div id="modalEditPertemuan" class="hidden fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto">
      <div class="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 my-8 max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
          <h3 id="judulModalEdit" class="text-lg font-extrabold text-slate-900">✏️ Edit Materi Pertemuan</h3>
          <button onclick="tutupModalEdit()" class="w-8 h-8 rounded-full bg-slate-100 text-slate-600 font-bold hover:bg-slate-200">✕</button>
        </div>

        <form onsubmit="simpanHasilEdit(event)" class="space-y-3.5 text-sm">
          <input type="hidden" id="editId" />

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="text-xs font-bold text-slate-700">Pertemuan / Minggu</label>
              <input id="editMinggu" type="text" required placeholder="Contoh: Minggu 1" class="w-full mt-1 px-3 py-2 rounded-xl border text-xs" />
            </div>
            <div>
              <label class="text-xs font-bold text-slate-700">Kategori / Bab</label>
              <input id="editKategori" type="text" placeholder="Contoh: Era Klasik" class="w-full mt-1 px-3 py-2 rounded-xl border text-xs" />
            </div>
          </div>

          <div>
            <label class="text-xs font-bold text-slate-700">Judul Materi</label>
            <input id="editJudul" type="text" required placeholder="Judul pertemuan..." class="w-full mt-1 px-3 py-2 rounded-xl border text-xs" />
          </div>

          <div>
            <label class="text-xs font-bold text-slate-700">Ringkasan Singkat</label>
            <input id="editRingkasan" type="text" placeholder="1 kalimat ringkasan..." class="w-full mt-1 px-3 py-2 rounded-xl border text-xs" />
          </div>

          <div>
            <label class="text-xs font-bold text-slate-700">Isi Materi Lengkap</label>
            <textarea id="editIsi" rows="4" required placeholder="Tulis penjelasan lengkap materi di sini..." class="w-full mt-1 px-3 py-2 rounded-xl border text-xs"></textarea>
          </div>

          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <p class="text-xs font-extrabold text-slate-800">📎 Lampiran Media Pembelajaran (Opsional)</p>
            <div>
              <label class="text-[11px] font-bold text-rose-700">1. Video (Tautan YouTube / Drive atau Unggah MP4 maks. 3 MB)</label>
              <input id="editVideoUrl" type="url" placeholder="https://www.youtube.com/watch?v=..." class="w-full mt-1 px-3 py-2 rounded-xl border bg-white text-xs" />
              <input id="editVideoFile" type="file" accept="video/mp4,video/webm" class="w-full mt-1.5 text-[11px] text-slate-600" />
            </div>
            <div>
              <label class="text-[11px] font-bold text-cyan-800">2. Tautan Desain / Presentasi Canva</label>
              <input id="editCanvaUrl" type="url" placeholder="https://www.canva.com/design/..." class="w-full mt-1 px-3 py-2 rounded-xl border bg-white text-xs" />
            </div>
            <div>
              <label class="text-[11px] font-bold text-orange-800">3. Slide PPT (Tautan Google Slides / Unggah .ppt/.pptx maks. 3 MB)</label>
              <input id="editPptUrl" type="url" placeholder="https://docs.google.com/presentation/..." class="w-full mt-1 px-3 py-2 rounded-xl border bg-white text-xs" />
              <input id="editPptFile" type="file" accept=".ppt,.pptx,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation" class="w-full mt-1.5 text-[11px] text-slate-600" />
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-2">
            <button type="button" onclick="tutupModalEdit()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200">Batal</button>
            <button type="submit" class="px-5 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold hover:bg-amber-700 transition">💾 Simpan Perubahan</button>
          </div>
        </form>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", modalHtml);
}

function bukaModalEdit(id) {
  const user = ambilSesiUser();
  if (!user || user.role !== "guru") return alert("Hanya Guru yang dapat mengedit materi.");

  const daftar = ambilPertemuan();
  const m = id ? daftar.find(item => item.id === id) : null;

  document.getElementById("judulModalEdit").innerText = m ? `✏️ Edit ${m.minggu || "Materi"}` : "➕ Tambah Pertemuan Baru";
  document.getElementById("editId").value = m ? m.id : "";
  document.getElementById("editMinggu").value = m ? (m.minggu || "") : `Minggu ${daftar.length + 1}`;
  document.getElementById("editKategori").value = m ? (m.kategori || "") : "SKI SMA";
  document.getElementById("editJudul").value = m ? m.judul : "";
  document.getElementById("editRingkasan").value = m ? (m.ringkasan || "") : "";
  document.getElementById("editIsi").value = m ? m.isi : "";
  document.getElementById("editVideoUrl").value = (m && m.videoUrl && !m.videoUrl.startsWith("data:")) ? m.videoUrl : "";
  document.getElementById("editCanvaUrl").value = m ? (m.canvaUrl || "") : "";
  document.getElementById("editPptUrl").value = (m && m.pptUrl && !m.pptUrl.startsWith("data:")) ? m.pptUrl : "";
  document.getElementById("editVideoFile").value = "";
  document.getElementById("editPptFile").value = "";

  document.getElementById("modalEditPertemuan").classList.remove("hidden");
}

function tutupModalEdit() {
  const modal = document.getElementById("modalEditPertemuan");
  if (modal) modal.classList.add("hidden");
}

function bacaFileKeDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function simpanHasilEdit(e) {
  e.preventDefault();
  const user = ambilSesiUser();
  if (!user || user.role !== "guru") return;

  const idVal = document.getElementById("editId").value;
  const minggu = document.getElementById("editMinggu").value.trim();
  const kategori = document.getElementById("editKategori").value.trim();
  const judul = document.getElementById("editJudul").value.trim();
  const ringkasan = document.getElementById("editRingkasan").value.trim();
  const isi = document.getElementById("editIsi").value.trim();

  let videoUrl = document.getElementById("editVideoUrl").value.trim();
  const canvaUrl = document.getElementById("editCanvaUrl").value.trim();
  let pptUrl = document.getElementById("editPptUrl").value.trim();
  let pptNama = "";
  let pptTipe = pptUrl ? "link" : "";

  const videoFile = document.getElementById("editVideoFile").files[0];
  const pptFile = document.getElementById("editPptFile").files[0];

  if (videoFile) {
    if (videoFile.size > 3 * 1024 * 1024) {
      return alert("Ukuran file video unggahan maksimal 3 MB. Untuk video panjang, tempel tautan YouTube/Drive.");
    }
    videoUrl = await bacaFileKeDataURL(videoFile);
  }

  if (pptFile) {
    if (pptFile.size > 3 * 1024 * 1024) {
      return alert("Ukuran file PPT maksimal 3 MB. Untuk file besar, gunakan tautan Google Slides / Canva.");
    }
    pptUrl = await bacaFileKeDataURL(pptFile);
    pptNama = pptFile.name;
    pptTipe = "upload";
  }

  const daftar = ambilPertemuan();
  if (idVal) {
    const idx = daftar.findIndex(item => item.id === Number(idVal));
    if (idx !== -1) {
      const lama = daftar[idx];
      daftar[idx] = {
        ...lama,
        minggu,
        kategori,
        judul,
        ringkasan,
        isi,
        videoUrl: videoUrl || (lama.videoUrl && lama.videoUrl.startsWith("data:") ? lama.videoUrl : ""),
        canvaUrl,
        pptUrl: pptUrl || (lama.pptUrl && lama.pptUrl.startsWith("data:") ? lama.pptUrl : ""),
        pptNama: pptNama || lama.pptNama || "",
        pptTipe: pptTipe || lama.pptTipe || ""
      };
    }
  } else {
    daftar.push({
      id: Date.now(),
      minggu,
      kategori,
      judul,
      ringkasan,
      isi,
      videoUrl,
      canvaUrl,
      pptUrl,
      pptNama,
      pptTipe,
      terkunci: false,
      selesai: false
    });
  }

  if (simpanPertemuan(daftar)) {
    tutupModalEdit();
    renderKontrolMateriGuru();
    renderPertemuan15();
  }
}

window.tambahMateri = function () {
  const user = ambilSesiUser();
  if (!user || user.role !== "guru") return alert("Hanya Guru yang dapat menambah materi.");
  const judul = document.getElementById("inputJudul").value.trim();
  const kategori = document.getElementById("inputKategori").value.trim() || "SKI SMA";
  const isi = document.getElementById("inputIsi").value.trim();
  if (!judul || !isi) return alert("Isi judul dan materi terlebih dahulu.");

  const daftar = ambilPertemuan();
  daftar.push({
    id: Date.now(),
    minggu: `Minggu ${daftar.length + 1}`,
    judul,
    kategori,
    ringkasan: isi.slice(0, 90) + "...",
    isi,
    videoUrl: "",
    canvaUrl: "",
    pptUrl: "",
    pptNama: "",
    pptTipe: "",
    terkunci: false,
    selesai: false
  });
  if (simpanPertemuan(daftar)) {
    document.getElementById("inputJudul").value = "";
    document.getElementById("inputKategori").value = "";
    document.getElementById("inputIsi").value = "";
    renderKontrolMateriGuru();
    renderPertemuan15();
  }
};

window.renderMateri = renderPertemuan15;

const prevRenderAllAuth = window.renderAll;
window.renderAll = function () {
  if (prevRenderAllAuth) {
    try { prevRenderAllAuth(); } catch (e) {}
  }
  renderPertemuan15();
};

// === 6. DETEKSI LOG EMAIL SISWA (KHUSUS DASHBOARD GURU) ===
function ambilLogSiswa() {
  return JSON.parse(localStorage.getItem("leamoo_log_siswa_v1")) || [];
}

function catatLogSiswa(nama, email) {
  const daftar = ambilLogSiswa();
  const waktu = new Date().toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  });

  const indeks = daftar.findIndex(s => s.email === email);
  if (indeks !== -1) {
    daftar[indeks].nama = nama;
    daftar[indeks].terakhirMasuk = waktu;
    daftar[indeks].jumlahMasuk += 1;
  } else {
    daftar.unshift({ nama, email, terakhirMasuk: waktu, jumlahMasuk: 1 });
  }

  localStorage.setItem("leamoo_log_siswa_v1", JSON.stringify(daftar));
}

function resetLogSiswa() {
  const user = ambilSesiUser();
  if (!user || user.role !== "guru") return;
  if (!confirm("Hapus semua riwayat email siswa yang masuk?")) return;
  localStorage.removeItem("leamoo_log_siswa_v1");
  renderLogSiswa();
}

function renderLogSiswa() {
  const wadah = document.getElementById("listLogSiswa");
  const totalEl = document.getElementById("totalSiswaMasuk");
  if (!wadah) return;

  const daftar = ambilLogSiswa();
  if (totalEl) totalEl.innerText = `${daftar.length} siswa`;

  if (daftar.length === 0) {
    wadah.innerHTML = `<p class="text-xs text-amber-800/70 italic">Belum ada email siswa yang terdeteksi masuk.</p>`;
    return;
  }

  wadah.innerHTML = daftar.map((s, i) => `
    <div class="p-3 rounded-xl bg-white border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
      <div>
        <p class="text-xs font-bold text-slate-800">${i + 1}. ${s.nama}</p>
        <p class="text-[11px] text-indigo-600 font-medium">${s.email}</p>
      </div>
      <div class="flex items-center gap-2 text-[11px] text-slate-500">
        <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold">${s.jumlahMasuk}x masuk</span>
        <span>• ${s.terakhirMasuk}</span>
      </div>
    </div>
  `).join("");
}

// === 7. UPLOAD & LINK PPT GLOBAL DI MATERI (KHUSUS GURU, SISWA HANYA UNDUH) ===
function ambilDaftarPPT() {
  return JSON.parse(localStorage.getItem("leamoo_ppt_v1")) || [];
}

function simpanDaftarPPT(data) {
  try {
    localStorage.setItem("leamoo_ppt_v1", JSON.stringify(data));
    return true;
  } catch (e) {
    alert("Penyimpanan browser penuh! Gunakan file PPT di bawah 2 MB atau pakai tautan Google Slides / Canva.");
    return false;
  }
}

function unggahPPT() {
  const user = ambilSesiUser();
  if (!user || user.role !== "guru") return alert("Hanya Guru yang dapat mengunggah PPT.");

  const judul = document.getElementById("judulPPT").value.trim();
  const fileInput = document.getElementById("filePPT");
  const file = fileInput.files[0];

  if (!file) return alert("Pilih file PowerPoint (.ppt / .pptx) terlebih dahulu.");
  if (file.size > 3 * 1024 * 1024) {
    return alert("Ukuran PPT maksimal 3 MB. Untuk file besar, gunakan kolom Tautan Slide (Canva / Google Slides).");
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    const daftar = ambilDaftarPPT();
    daftar.unshift({
      id: Date.now(),
      judul: judul || file.name,
      namaFile: file.name,
      ukuran: (file.size / 1024).toFixed(0) + " KB",
      tipe: "upload",
      url: e.target.result
    });
    if (simpanDaftarPPT(daftar)) {
      document.getElementById("judulPPT").value = "";
      fileInput.value = "";
      renderDaftarPPT();
    }
  };
  reader.readAsDataURL(file);
}

function tambahLinkPPT() {
  const user = ambilSesiUser();
  if (!user || user.role !== "guru") return alert("Hanya Guru yang dapat menambahkan tautan PPT.");

  const judul = document.getElementById("judulLinkPPT").value.trim();
  const url = document.getElementById("urlLinkPPT").value.trim();
  if (!judul || !url) return alert("Isi judul dan tautan PPT (Canva / Google Slides).");

  const daftar = ambilDaftarPPT();
  daftar.unshift({
    id: Date.now(),
    judul,
    namaFile: "Tautan Slide Online",
    ukuran: "Online",
    tipe: "link",
    url
  });
  simpanDaftarPPT(daftar);
  document.getElementById("judulLinkPPT").value = "";
  document.getElementById("urlLinkPPT").value = "";
  renderDaftarPPT();
}

function hapusPPT(id) {
  const user = ambilSesiUser();
  if (!user || user.role !== "guru") return;
  const daftar = ambilDaftarPPT().filter(p => p.id !== id);
  simpanDaftarPPT(daftar);
  renderDaftarPPT();
}

function renderDaftarPPT() {
  const wadah = document.getElementById("listPPT");
  if (!wadah) return;

  const user = ambilSesiUser();
  const isGuru = user && user.role === "guru";
  const daftar = ambilDaftarPPT();

  if (daftar.length === 0) {
    wadah.innerHTML = `<p class="text-xs text-slate-400 italic">Belum ada slide PPT global yang diunggah oleh guru.</p>`;
    return;
  }

  wadah.innerHTML = daftar.map(p => `
    <div class="p-3.5 rounded-xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
      <div class="flex items-center gap-2.5">
        <span class="px-2 py-1 rounded-md bg-orange-100 text-orange-700 text-[11px] font-extrabold">PPT</span>
        <div>
          <p class="text-sm font-bold text-slate-800">${p.judul}</p>
          <p class="text-[11px] text-slate-500">${p.namaFile} • ${p.ukuran}</p>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <a href="${p.url}" ${p.tipe === "upload" ? `download="${p.namaFile}"` : `target="_blank"`}
          class="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition">
          ${p.tipe === "upload" ? "Unduh PPT" : "Buka Slide ↗"}
        </a>
        ${isGuru ? `<button onclick="hapusPPT(${p.id})" class="px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-700 text-xs font-semibold hover:bg-rose-100">Hapus</button>` : ""}
      </div>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  cekLogin();
});