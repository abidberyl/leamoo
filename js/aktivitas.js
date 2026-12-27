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

function simpanCatatan() {
  localStorage.setItem("leamoo_catatan", document.getElementById("catatanSiswa").value);
  const info = document.getElementById("statusCatatan");
  info.innerText = "Catatan tersimpan! ✓";
  setTimeout(() => (info.innerText = ""), 2500);
}

function muatCatatan() {
  const area = document.getElementById("catatanSiswa");
  if (area) area.value = localStorage.getItem("leamoo_catatan") || "";
}

// === LINI MASA LINTAS DINASTI ===
const dataTimeline = [
  { tahap: "661–750 M", judul: "Dinasti Umayyah", ringkas: "Pusat pemerintahan di Damaskus, memperluas wilayah Islam hingga Afrika Utara dan Spanyol (Andalusia).", poin: "Warisan: Administrasi negara modern & Masjid Cordoba." },
  { tahap: "750–1258 M", judul: "Dinasti Abbasiyah", ringkas: "Berpusat di Baghdad, menjadi mercusuar ilmu pengetahuan dunia selama 5 abad.", poin: "Warisan: Baitul Hikmah, Aljabar, & Kedokteran Modern." },
  { tahap: "909–1517 M", judul: "Fatimiyah, Ayyubiyah & Mamluk", ringkas: "Masa penguatan pendidikan di Mesir, pembebasan Yerusalem, dan pertahanan dari invasi Mongol.", poin: "Warisan: Universitas Al-Azhar & Kemenangan Ain Jalut." },
  { tahap: "1299–1924 M", judul: "Utsmani, Safawi & Mughal", ringkas: "Tiga imperium besar di Turki, Persia, dan India yang memadukan kekuatan militer, seni, dan diplomasi.", poin: "Warisan: Penaklukan Konstantinopel, Isfahan, & Taj Mahal." }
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
      ${item.tahap}
    </button>
  `).join("");
  pilihTimeline(0);
}

// === STUDI KASUS BERCABANG ===
let kasusSelesai = false;
const opsiKasus = [
  { teks: "A. Menutup diri dari ilmu luar agar kemurnian budaya lokal terjaga.", umpanBalik: "Kurang tepat. Sejarah Abbasiyah menunjukkan bahwa menutup diri justru menghambat kemajuan sains.", terbaik: false },
  { teks: "B. Menerjemahkan karya ilmiah lintas peradaban lalu mengembangkannya secara kritis (seperti Baitul Hikmah).", umpanBalik: "Tepat sekali! Keterbukaan intelektual yang selektif inilah yang melahirkan Zaman Keemasan Islam. (+20 XP)", terbaik: true },
  { teks: "C. Hanya fokus pada ekspansi militer tanpa membangun lembaga pendidikan.", umpanBalik: "Kurang seimbang. Kekuatan militer tanpa peradaban ilmu tidak akan meninggalkan warisan jangka panjang.", terbaik: false }
];

function pilihKasus(idx) {
  const pilihan = opsiKasus[idx];
  const hasil = document.getElementById("hasilKasus");
  hasil.classList.remove("hidden");
  if (pilihan.terbaik) {
    hasil.className = "mt-4 p-4 rounded-xl text-sm bg-emerald-50 border border-emerald-200 text-emerald-800";
    if (!kasusSelesai) { kasusSelesai = true; state.xp += 20; saveState(); }
  } else {
    hasil.className = "mt-4 p-4 rounded-xl text-sm bg-amber-50 border border-amber-200 text-amber-800";
  }
  hasil.innerText = pilihan.umpanBalik;
}

function renderKasus() {
  const wadah = document.getElementById("opsiKasusBox");
  if (!wadah) return;
  wadah.innerHTML = opsiKasus.map((o, idx) => `
    <button onclick="pilihKasus(${idx})" class="w-full text-left p-4 rounded-xl border border-slate-200 bg-white hover:bg-indigo-50 text-sm transition">${o.teks}</button>
  `).join("");
}

// === TTS 6x6 DINASTI ISLAM ===
const ttsGrid = [
  ["M", "U", "G", "H", "A", "L"],
  ["A", null, null, null, null, null],
  ["M", "E", "S", "I", "R", null],
  ["L", null, "Y", null, null, null],
  ["U", null, "A", null, null, null],
  ["K", null, "M", null, null, null]
];
const ttsNomor = { "0-0": "1/2", "2-0": "3", "2-2": "4" };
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
            <input id="tts-${r}-${c}" maxlength="1" class="w-full h-full text-center font-bold uppercase text-base border-2 border-slate-300 rounded-lg bg-white focus:border-indigo-600 focus:outline-none" />
          </div>`;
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
        if (input.value.trim().toUpperCase() === target) {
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
    status.innerText = "Hebat! Semua kotak TTS Dinasti Islam benar! +35 XP 🎉";
    if (!ttsSelesai) { ttsSelesai = true; state.xp += 35; saveState(); }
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