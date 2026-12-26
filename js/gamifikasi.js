// === DATA LEVEL & LENCANA ===
function hitungLevel(xp) {
  if (xp >= 300) return { nama: "Ahli (Lv. 3)", next: 500, persen: Math.min(100, Math.round((xp / 500) * 100)) };
  if (xp >= 180) return { nama: "Penjelajah (Lv. 2)", next: 300, persen: Math.round(((xp - 180) / 120) * 100) };
  return { nama: "Pemula (Lv. 1)", next: 180, persen: Math.min(100, Math.round((xp / 180) * 100)) };
}

function simpanNamaSiswa() {
  const nama = document.getElementById("inputNamaSiswa").value.trim();
  if (!nama) return;
  localStorage.setItem("leamoo_nama", nama);
  renderGamifikasi();
}

function renderGamifikasi() {
  const xp = state.xp || 0;
  const namaSiswa = localStorage.getItem("leamoo_nama") || "Kamu (Siswa)";
  const lvl = hitungLevel(xp);

  // Render Level
  const elLevel = document.getElementById("infoLevel");
  const elBar = document.getElementById("barLevel");
  const elNext = document.getElementById("infoNextXp");
  if (elLevel) elLevel.innerText = lvl.nama;
  if (elBar) elBar.style.width = lvl.persen + "%";
  if (elNext) elNext.innerText = `${xp} / ${lvl.next} XP menuju level berikutnya`;

  // Render Lencana (Badges)
  const jumlahSelesai = state.materi.filter(m => m.selesai).length;
  const badges = [
    { judul: "Rajin Absen", syarat: "Lakukan absensi harian", terbuka: state.absenHariIni, ikon: "📅" },
    { judul: "Pembaca Aktif", syarat: "Selesaikan minimal 1 modul", terbuka: jumlahSelesai >= 1, ikon: "📘" },
    { judul: "Pemburu XP", syarat: "Kumpulkan 200+ XP", terbuka: xp >= 200, ikon: "⚡" },
    { judul: "Master Kelas", syarat: "Kumpulkan 350+ XP", terbuka: xp >= 350, ikon: "🏆" }
  ];

  const wadahBadge = document.getElementById("listBadges");
  if (wadahBadge) {
    wadahBadge.innerHTML = badges.map(b => `
      <div class="p-4 rounded-xl border text-center transition ${b.terbuka ? "bg-amber-50 border-amber-300" : "bg-slate-50 border-slate-200 opacity-50 grayscale"}">
        <div class="text-2xl mb-1">${b.ikon}</div>
        <p class="text-xs font-bold text-slate-800">${b.judul}</p>
        <p class="text-[11px] text-slate-500 mt-0.5">${b.syarat}</p>
      </div>
    `).join("");
  }

  // Render Leaderboard
  const peserta = [
    { nama: "Aisyah R.", xp: 260 },
    { nama: "Budi Santoso", xp: 195 },
    { nama: "Citra Dewi", xp: 140 },
    { nama: namaSiswa + " (Kamu)", xp: xp, isMe: true }
  ].sort((a, b) => b.xp - a.xp);

  const wadahBoard = document.getElementById("listLeaderboard");
  if (wadahBoard) {
    wadahBoard.innerHTML = peserta.map((p, idx) => `
      <div class="flex items-center justify-between px-4 py-3 rounded-xl border ${p.isMe ? "bg-indigo-50 border-indigo-300 font-bold" : "bg-white border-slate-200"}">
        <div class="flex items-center gap-3">
          <span class="w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${idx === 0 ? "bg-amber-400 text-white" : "bg-slate-200 text-slate-700"}">${idx + 1}</span>
          <span class="text-sm text-slate-800">${p.nama}</span>
        </div>
        <span class="text-xs font-bold text-indigo-700">⚡ ${p.xp} XP</span>
      </div>
    `).join("");
  }
}

// === TIME ATTACK (KUIS CEPAT 60 DETIK) ===
const soalCepat = [
  { tanya: "Tombol untuk menyimpan progres modul berada di tab...", opsi: ["Materi", "Pengaturan"], benar: 0 },
  { tanya: "Fitur kartu bolak-balik disebut...", opsi: ["Timeline", "Flashcards"], benar: 1 },
  { tanya: "Absensi harian memberikan tambahan...", opsi: ["10 XP", "500 XP"], benar: 0 },
  { tanya: "Mode untuk menambah materi baru adalah...", opsi: ["Mode Siswa", "Mode Guru"], benar: 1 },
  { tanya: "TTS singkatan dari...", opsi: ["Teka-Teki Silang", "Tugas Terpadu Siswa"], benar: 0 }
];

let timerTA = null;
let sisaWaktu = 60;
let skorTA = 0;
let idxTA = 0;

function mulaiTimeAttack() {
  clearInterval(timerTA);
  sisaWaktu = 60;
  skorTA = 0;
  idxTA = 0;
  document.getElementById("areaTimeAttack").classList.remove("hidden");
  document.getElementById("hasilTA").innerText = "";
  tampilSoalTA();

  timerTA = setInterval(() => {
    sisaWaktu--;
    document.getElementById("waktuTA").innerText = sisaWaktu + " detik";
    if (sisaWaktu <= 0) selesaiTimeAttack();
  }, 1000);
}

function tampilSoalTA() {
  if (idxTA >= soalCepat.length) return selesaiTimeAttack();
  const q = soalCepat[idxTA];
  document.getElementById("soalTA").innerText = `${idxTA + 1}/${soalCepat.length}. ${q.tanya}`;
  document.getElementById("opsiTA").innerHTML = q.opsi.map((o, i) => `
    <button onclick="jawabTA(${i})" class="px-4 py-2.5 rounded-xl border border-indigo-200 bg-white hover:bg-indigo-600 hover:text-white text-sm font-semibold transition">
      ${o}
    </button>
  `).join("");
}

function jawabTA(pilihan) {
  if (pilihan === soalCepat[idxTA].benar) skorTA += 10;
  idxTA++;
  tampilSoalTA();
}

function selesaiTimeAttack() {
  clearInterval(timerTA);
  document.getElementById("areaTimeAttack").classList.add("hidden");
  state.xp += skorTA;
  saveState();
  renderGamifikasi();
  document.getElementById("hasilTA").innerText = `Selesai! Kamu meraih +${skorTA} XP dari Time Attack! 🔥`;
}

// Sinkronkan otomatis setiap kali halaman dibuka atau XP berubah
const originalRenderAll = window.renderAll;
window.renderAll = function () {
  if (originalRenderAll) originalRenderAll();
  renderGamifikasi();
};

document.addEventListener("DOMContentLoaded", renderGamifikasi);