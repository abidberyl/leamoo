// === NAVIGASI SUB-TAB AKTIVITAS ===
function switchSubAktivitas(subId) {
  document.querySelectorAll(".sub-aktivitas").forEach(el => el.classList.add("hidden"));
  document.querySelectorAll(".sub-btn").forEach(el => {
    el.classList.remove("bg-indigo-600", "text-white");
    el.classList.add("bg-slate-100", "text-slate-700");
  });
  document.getElementById(subId).classList.remove("hidden");
  const aktif = document.getElementById("btn-" + subId);
  aktif.classList.remove("bg-slate-100", "text-slate-700");
  aktif.classList.add("bg-indigo-600", "text-white");
}

// === 1. RUANG VIDEO & CATATAN PRIBADI ===
function simpanCatatan() {
  const teks = document.getElementById("catatanSiswa").value;
  localStorage.setItem("leamoo_catatan", teks);
  const info = document.getElementById("statusCatatan");
  info.innerText = "Catatan tersimpan otomatis! ✓";
  setTimeout(() => (info.innerText = ""), 2500);
}

function muatCatatan() {
  const tersimpan = localStorage.getItem("leamoo_catatan") || "";
  const area = document.getElementById("catatanSiswa");
  if (area) area.value = tersimpan;
}

// === 2. LINI MASA (TIMELINE) INTERAKTIF ===
const dataTimeline = [
  {
    tahap: "Tahap 1",
    judul: "Eksplorasi Materi",
    ringkas: "Membaca modul dan menonton video pengantar untuk memahami konsep dasar.",
    poin: "Tips: Catat istilah penting di menu Ruang Video & Catatan."
  },
  {
    tahap: "Tahap 2",
    judul: "Latihan Mandiri",
    ringkas: "Menguji daya ingat dengan kartu Flashcards dan permainan edukatif.",
    poin: "Tips: Ulangi kartu yang masih keliru minimal 2 kali."
  },
  {
    tahap: "Tahap 3",
    judul: "Analisis Kasus",
    ringkas: "Menerapkan teori yang dipelajari untuk memecahkan skenario nyata.",
    poin: "Tips: Pertimbangkan dampak jangka pendek dan jangka panjang."
  },
  {
    tahap: "Tahap 4",
    judul: "Evaluasi & Refleksi",
    ringkas: "Mengerjakan kuis berpoin dan meninjau pencapaian XP belajar.",
    poin: "Tips: Evaluasi bagian mana yang masih perlu diperdalam."
  }
];

function pilihTimeline(idx) {
  const item = dataTimeline[idx];
  document.getElementById("tlTahap").innerText = item.tahap;
  document.getElementById("tlJudul").innerText = item.judul;
  document.getElementById("tlRingkas").innerText = item.ringkas;
  document.getElementById("tlPoin").innerText = item.poin;

  document.querySelectorAll(".tl-btn").forEach((btn, i) => {
    btn.className = i === idx
      ? "tl-btn px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white transition"
      : "tl-btn px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition";
  });
}

function renderTimeline() {
  const wadah = document.getElementById("listTimeline");
  if (!wadah) return;
  wadah.innerHTML = dataTimeline.map((item, idx) => `
    <button onclick="pilihTimeline(${idx})" class="tl-btn px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700">
      ${item.tahap}: ${item.judul}
    </button>
  `).join("");
  pilihTimeline(0);
}

// === 3. SKENARIO / STUDI KASUS BERCABANG ===
let kasusSelesai = false;
const opsiKasus = [
  {
    teks: "A. Langsung mengerjakan kuis tanpa membaca modul agar cepat selesai.",
    umpanBalik: "Kurang tepat. Tanpa memahami dasar konsepnya, risiko salah tinggi dan pemahaman tidak bertahan lama.",
    terbaik: false
  },
  {
    teks: "B. Membaca modul, mencatat poin inti, lalu berlatih lewat Flashcards sebelum kuis.",
    umpanBalik: "Keputusan terbaik! Kombinasi membaca, mencatat, dan latihan aktif terbukti memperkuat ingatan. (+20 XP)",
    terbaik: true
  },
  {
    teks: "C. Hanya menghafal jawaban teman tanpa memahami alasannya.",
    umpanBalik: "Kurang efektif. Saat soal dimodifikasi dalam studi kasus baru, kamu akan kesulitan menjawab.",
    terbaik: false
  }
];

function pilihKasus(idx) {
  const pilihan = opsiKasus[idx];
  const hasil = document.getElementById("hasilKasus");
  hasil.classList.remove("hidden");

  if (pilihan.terbaik) {
    hasil.className = "mt-4 p-4 rounded-xl text-sm bg-emerald-50 border border-emerald-200 text-emerald-800";
    if (!kasusSelesai) {
      kasusSelesai = true;
      state.xp += 20;
      saveState();
    }
  } else {
    hasil.className = "mt-4 p-4 rounded-xl text-sm bg-amber-50 border border-amber-200 text-amber-800";
  }
  hasil.innerText = pilihan.umpanBalik;
}

function renderKasus() {
  const wadah = document.getElementById("opsiKasusBox");
  if (!wadah) return;
  wadah.innerHTML = opsiKasus.map((o, idx) => `
    <button onclick="pilihKasus(${idx})" class="w-full text-left p-4 rounded-xl border border-slate-200 bg-white hover:bg-indigo-50 hover:border-indigo-300 text-sm transition">
      ${o.teks}
    </button>
  `).join("");
}

// === 4. TEKA-TEKI SILANG (TTS) INTERAKTIF 6x6 ===
const ttsGrid = [
  ["K", "U", "I", "S", null, null],
  ["E", null, null, null, null, null],
  ["L", "E", "A", "M", "O", "O"],
  ["A", null, null, "I", null, null],
  ["S", null, null, "S", null, null],
  [null, null, null, "I", null, null]
];

const ttsNomor = {
  "0-0": "1/2",
  "2-0": "3",
  "2-3": "4"
};

let ttsSelesai = false;

function renderTTS() {
  const papan = document.getElementById("papanTTS");
  if (!papan) return;
  let html = "";
  for (let r = 0; r < ttsGrid.length; r++) {
    for (let c = 0; c < ttsGrid[r].length; c++) {
      const huruf = ttsGrid[r][c];
      if (huruf === null) {
        html += `<div class="w-10 h-10 sm:w-12 sm:h-12 bg-slate-800 rounded-lg"></div>`;
      } else {
        const nomor = ttsNomor[`${r}-${c}`] || "";
        html += `
          <div class="relative w-10 h-10 sm:w-12 sm:h-12">
            ${nomor ? `<span class="absolute top-0.5 left-1 text-[9px] font-bold text-indigo-600 pointer-events-none">${nomor}</span>` : ""}
            <input id="tts-${r}-${c}" maxlength="1"
              class="w-full h-full text-center font-bold uppercase text-base border-2 border-slate-300 rounded-lg bg-white focus:border-indigo-600 focus:outline-none" />
          </div>
        `;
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
        const val = input.value.trim().toUpperCase();
        if (val === target) {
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
    status.innerText = "Hebat! Semua kotak TTS benar! +35 XP 🎉";
    if (!ttsSelesai) {
      ttsSelesai = true;
      state.xp += 35;
      saveState();
    }
  } else {
    status.className = "text-sm font-semibold text-rose-600 mt-3";
    status.innerText = "Masih ada kotak yang merah/kosong, periksa lagi petunjuknya!";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  muatCatatan();
  renderTimeline();
  renderKasus();
  renderTTS();
  switchSubAktivitas("sub-video");
});