// === DATA GAME 1: TEBAK KATA ACAK ===
const soalAcak = [
  { kata: "GAMIFIKASI", petunjuk: "Penerapan poin, lencana, atau misi agar belajar lebih seru" },
  { kata: "FLASHCARD", petunjuk: "Kartu bolak-balik untuk melatih daya ingat cepat" },
  { kata: "EVALUASI", petunjuk: "Proses mengukur pemahaman siswa lewat kuis atau tugas" },
  { kata: "KOLABORASI", petunjuk: "Bekerja sama dalam diskusi atau proyek kelas" }
];
let idxScramble = 0;

function acakHuruf(kata) {
  let hasil = kata.split("").sort(() => Math.random() - 0.5).join("");
  return hasil === kata ? kata.split("").reverse().join("") : hasil;
}

function renderScramble() {
  const item = soalAcak[idxScramble];
  document.getElementById("kataAcak").innerText = acakHuruf(item.kata);
  document.getElementById("petunjukAcak").innerText = "Petunjuk: " + item.petunjuk;
  document.getElementById("inputAcak").value = "";
  document.getElementById("statusAcak").innerText = "";
}

function cekScramble() {
  const jawaban = document.getElementById("inputAcak").value.trim().toUpperCase();
  const benar = soalAcak[idxScramble].kata;
  const status = document.getElementById("statusAcak");

  if (jawaban === benar) {
    status.className = "text-sm font-semibold text-emerald-600 mt-2";
    status.innerText = "Benar! +20 XP 🎉";
    state.xp += 20;
    saveState();
    setTimeout(() => {
      idxScramble = (idxScramble + 1) % soalAcak.length;
      renderScramble();
    }, 1000);
  } else {
    status.className = "text-sm font-semibold text-rose-600 mt-2";
    status.innerText = "Belum tepat, coba susun ulang hurufnya!";
  }
}

// === DATA GAME 2: COCOKKAN PASANGAN ===
const pasanganData = [
  { id: 1, istilah: "LMS", arti: "Sistem pengelola kelas digital" },
  { id: 2, istilah: "Absensi", arti: "Bukti kehadiran harian siswa" },
  { id: 3, istilah: "Poin XP", arti: "Skor penghargaan dari aktivitas belajar" },
  { id: 4, istilah: "Modul", arti: "Bahan bacaan terstruktur per bab" }
];

let pilihIstilah = null;
let cocokSelesai = [];
let artiTeracak = [];

function resetMatch() {
  pilihIstilah = null;
  cocokSelesai = [];
  artiTeracak = [...pasanganData].sort(() => Math.random() - 0.5);
  document.getElementById("statusMatch").innerText = "Pilih 1 istilah di kiri, lalu klik pasangannya di kanan.";
  renderMatch();
}

function renderMatch() {
  const kiri = document.getElementById("kolomIstilah");
  const kanan = document.getElementById("kolomArti");

  kiri.innerHTML = pasanganData.map(item => {
    const selesai = cocokSelesai.includes(item.id);
    const aktif = pilihIstilah === item.id;
    return `
      <button onclick="klikIstilah(${item.id})" ${selesai ? "disabled" : ""}
        class="w-full text-left px-4 py-3 rounded-xl border text-sm font-semibold transition
        ${selesai ? "bg-emerald-50 border-emerald-300 text-emerald-700" :
          aktif ? "bg-indigo-600 text-white border-indigo-600" : "bg-white hover:bg-slate-50 border-slate-200"}">
        ${selesai ? "✓ " : ""}${item.istilah}
      </button>
    `;
  }).join("");

  kanan.innerHTML = artiTeracak.map(item => {
    const selesai = cocokSelesai.includes(item.id);
    return `
      <button onclick="klikArti(${item.id})" ${selesai ? "disabled" : ""}
        class="w-full text-left px-4 py-3 rounded-xl border text-sm transition
        ${selesai ? "bg-emerald-50 border-emerald-300 text-emerald-700" : "bg-white hover:bg-indigo-50 border-slate-200"}">
        ${selesai ? "✓ " : ""}${item.arti}
      </button>
    `;
  }).join("");
}

function klikIstilah(id) {
  pilihIstilah = id;
  renderMatch();
}

function klikArti(id) {
  if (!pilihIstilah) {
    document.getElementById("statusMatch").innerText = "Pilih istilah di kolom kiri terlebih dahulu.";
    return;
  }
  const status = document.getElementById("statusMatch");
  if (pilihIstilah === id) {
    cocokSelesai.push(id);
    pilihIstilah = null;
    if (cocokSelesai.length === pasanganData.length) {
      state.xp += 30;
      saveState();
      status.innerText = "Semua pasangan cocok! Kamu mendapat bonus +30 XP 🏆";
    } else {
      status.innerText = "Cocok! Lanjutkan ke pasangan berikutnya.";
    }
  } else {
    pilihIstilah = null;
    status.innerText = "Kurang tepat, coba pasangan lain!";
  }
  renderMatch();
}

document.addEventListener("DOMContentLoaded", () => {
  renderScramble();
  resetMatch();
});