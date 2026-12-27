// === 1. SISTEM LOGIN EMAIL (SISWA & GURU) ===
const KODE_GURU = "guru123";

// Cegah error dari js/app.js lama yang masih mencari #roleBtn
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

  // 1. Sinkronkan dengan state global app.js secara aman
  try {
    if (typeof state !== "undefined") {
      state.role = user.role;
      if (typeof saveState === "function") saveState();
    }
  } catch (err) {
    console.warn("Sinkronisasi state:", err);
  }

  // 2. Ubah identitas di Header
  const infoUser = document.getElementById("infoUserHeader");
  if (infoUser) {
    infoUser.innerHTML = `
      <span class="font-bold text-slate-800">${user.nama}</span>
      <span class="text-[11px] px-2.5 py-0.5 rounded-full font-bold ${isGuru ? "bg-amber-100 text-amber-800 border border-amber-300" : "bg-indigo-50 text-indigo-700 border border-indigo-200"}">
        ${isGuru ? "👨‍🏫 Mode Guru" : "🎓 Mode Siswa"}
      </span>
    `;
  }

  // 3. Bedakan tampilan Banner & Tombol Absen antara Guru vs Siswa
  const absenBtn = document.getElementById("absenBtn");
  const banner = absenBtn ? absenBtn.closest("section") : null;
  if (banner) {
    const judulBanner = banner.querySelector("h2");
    const descBanner = banner.querySelector("p");
    if (isGuru) {
      banner.className = "bg-gradient-to-r from-amber-600 to-orange-600 rounded-2xl p-5 text-white mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3";
      if (judulBanner) judulBanner.innerText = "Dashboard Guru Leamoo — Kelola Kelas SKI";
      if (descBanner) descBanner.innerText = "Anda masuk sebagai Guru. Kelola modul materi, unggah PPT, dan pantau email siswa di bawah.";
      if (absenBtn) absenBtn.classList.add("hidden");
    } else {
      banner.className = "bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-5 text-white mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3";
      if (judulBanner) judulBanner.innerText = `Selamat Datang, ${user.nama}!`;
      if (descBanner) descBanner.innerText = "Pelajari modul SKI, unduh PPT, kerjakan kuis HOTS, dan taklukkan Arena RPG.";
      if (absenBtn) absenBtn.classList.remove("hidden");
    }
  }

  // 4. Tampilkan / Sembunyikan semua panel khusus Guru
  document.querySelectorAll(".guru-only").forEach(el => {
    if (isGuru) el.classList.remove("hidden");
    else el.classList.add("hidden");
  });

  // 5. Render ulang seluruh komponen
  try {
    if (typeof renderAll === "function") renderAll();
  } catch (err) {
    console.warn("renderAll:", err);
  }
  renderDaftarPPT();
  renderLogSiswa();
}

// === 2. DETEKSI LOG EMAIL SISWA (KHUSUS DASHBOARD GURU) ===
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

// === 3. UPLOAD & LINK PPT DI MATERI ===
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
    wadah.innerHTML = `<p class="text-xs text-slate-400 italic">Belum ada slide PPT yang diunggah oleh guru.</p>`;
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