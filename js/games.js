// === MINI-GAME 1 (SUSUN KATA ACAK) & MINI-GAME 2 (COCOKKAN DINASTI) + KONTROL GURU ===
const KEY_SCRAMBLE_DATA = "leamoo_scramble_v2";
const KEY_GAMES_LOCK = "leamoo_minigames_lock_v2";

const defaultScramble = [
  { kata: "ABBASIYAH", petunjuk: "Dinasti Zaman Keemasan Islam yang berpusat di Baghdad" },
  { kata: "ANDALUSIA", petunjuk: "Wilayah kejayaan Bani Umayyah di Eropa dengan ibu kota Cordoba" },
  { kata: "ALAZHAR", petunjuk: "Universitas tertua di Kairo yang didirikan Dinasti Fatimiyah" },
  { kata: "AINJALUT", petunjuk: "Pertempuran tahun 1260 M saat Dinasti Mamluk mengalahkan Mongol" },
  { kata: "UTSMANI", petunjuk: "Imperium penakluk Konstantinopel pada 1453 M" },
  { kata: "SAMUDERAPASAI", petunjuk: "Kesultanan Islam pertama di Nusantara (abad ke-13)" }
];

const dataMatchDinasti = [
  { id: 1, istilah: "Dinasti Abbasiyah", arti: "Baitul Hikmah di Baghdad" },
  { id: 2, istilah: "Turki Utsmani", arti: "Penaklukan Konstantinopel 1453 & Sistem Millet" },
  { id: 3, istilah: "Dinasti Safawi", arti: "Kota Isfahan dijuluki Nisf-e Jahan" },
  { id: 4, istilah: "Dinasti Mughal", arti: "Taj Mahal & kebijakan Sulh-i Kul" },
  { id: 5, istilah: "Kesultanan Demak", arti: "Kerajaan Islam pertama di Jawa & dakwah Wali Songo" }
];

let idxScramble = 0;
let pilihIstilahId = null;
let cocokIds = [];

function isGuruMiniGame() {
  const u = JSON.parse(localStorage.getItem("leamoo_user_v1")) || null;
  return u ? u.role === "guru" : (typeof state !== "undefined" && state.role === "guru");
}

function isMiniGameDikunci() {
  return localStorage.getItem(KEY_GAMES_LOCK) === "true";
}

function ambilDataScramble() {
  const saved = JSON.parse(localStorage.getItem(KEY_SCRAMBLE_DATA));
  if (saved && Array.isArray(saved) && saved.length > 0) return saved;
  localStorage.setItem(KEY_SCRAMBLE_DATA, JSON.stringify(defaultScramble));
  return JSON.parse(JSON.stringify(defaultScramble));
}

function acakHuruf(kata) {
  const arr = kata.split("");
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.join(" ");
}

function renderMiniGames() {
  const isGuru = isGuruMiniGame();
  const terkunci = isMiniGameDikunci();
  const kataEl = document.getElementById("kataAcak");
  const petunjukEl = document.getElementById("petunjukAcak");
  if (!kataEl || !petunjukEl) return;

  // Kontrol Guru di atas Mini-Game 1
  const cardScramble = kataEl.closest(".bg-white");
  if (cardScramble) {
    let bar = document.getElementById("barKontrolMiniGameGuru");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "barKontrolMiniGameGuru";
      cardScramble.insertBefore(bar, cardScramble.firstChild);
    }
    if (isGuru) {
      bar.className = "mb-3 p-2.5 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2";
      bar.innerHTML = `
        <span class="text-xs font-bold text-amber-900">👨‍🏫 Kontrol Guru Mini-Game 1 & 2 (${terkunci ? "🔒 Dikunci" : "🔓 Terbuka"})</span>
        <div class="flex gap-1.5">
          <button onclick="tambahKataScrambleGuru()" class="px-2.5 py-1 rounded-lg bg-amber-600 text-white text-[11px] font-bold">+ Kata Acak</button>
          <button onclick="toggleKunciMiniGameGuru()" class="px-2.5 py-1 rounded-lg text-[11px] font-bold ${terkunci ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"}">
            ${terkunci ? "🔓 Buka Mini-Game" : "🔒 Kunci Mini-Game"}
          </button>
        </div>`;
    } else {
      bar.className = "hidden";
      bar.innerHTML = "";
    }
  }

  if (terkunci && !isGuru) {
    petunjukEl.innerText = "🔒 Mini-Game Susun Kata sedang ditutup oleh Guru.";
    kataEl.innerText = "TERKUNCI";
    const statusM = document.getElementById("statusMatch");
    if (statusM) statusM.innerText = "🔒 Mini-Game Cocokkan Dinasti sedang ditutup oleh Guru.";
    const kI = document.getElementById("kolomIstilah");
    const kA = document.getElementById("kolomArti");
    if (kI) kI.innerHTML = "";
    if (kA) kA.innerHTML = "";
    return;
  }

  const daftar = ambilDataScramble();
  if (idxScramble >= daftar.length) idxScramble = 0;
  const item = daftar[idxScramble];
  petunjukEl.innerText = `Petunjuk (${idxScramble + 1}/${daftar.length}): ${item.petunjuk}`;
  kataEl.innerText = acakHuruf(item.kata);
  resetMatch();
}

function cekScramble() {
  if (isMiniGameDikunci() && !isGuruMiniGame()) return alert("Mini-Game sedang ditutup oleh Guru.");
  const daftar = ambilDataScramble();
  const target = daftar[idxScramble].kata.toUpperCase();
  const input = document.getElementById("inputAcak");
  const status = document.getElementById("statusAcak");
  const jawab = input.value.trim().toUpperCase().replace(/\s+/g, "");

  if (jawab === target) {
    status.className = "text-xs sm:text-sm font-bold text-emerald-600 mt-3";
    status.innerText = `✅ Benar! Jawabannya ${target} (+20 XP 🎉)`;
    if (typeof tambahXPSiswaAktif === "function") tambahXPSiswaAktif(20);
    input.value = "";
    idxScramble = (idxScramble + 1) % daftar.length;
    setTimeout(() => {
      const next = daftar[idxScramble];
      document.getElementById("petunjukAcak").innerText = `Petunjuk (${idxScramble + 1}/${daftar.length}): ${next.petunjuk}`;
      document.getElementById("kataAcak").innerText = acakHuruf(next.kata);
    }, 900);
  } else {
    status.className = "text-xs sm:text-sm font-bold text-rose-600 mt-3";
    status.innerText = "❌ Belum tepat, coba susun hurufnya lagi!";
  }
}

function tambahKataScrambleGuru() {
  if (!isGuruMiniGame()) return;
  const kata = prompt("Masukkan kata kunci (tanpa spasi, huruf kapital):", "CORDOBA");
  if (!kata) return;
  const petunjuk = prompt("Masukkan petunjuk untuk kata tersebut:");
  if (!petunjuk) return;
  const daftar = ambilDataScramble();
  daftar.push({ kata: kata.trim().toUpperCase().replace(/\s+/g, ""), petunjuk: petunjuk.trim() });
  localStorage.setItem(KEY_SCRAMBLE_DATA, JSON.stringify(daftar));
  renderMiniGames();
  alert("Kata baru berhasil ditambahkan ke Mini-Game 1!");
}

function toggleKunciMiniGameGuru() {
  if (!isGuruMiniGame()) return;
  localStorage.setItem(KEY_GAMES_LOCK, String(!isMiniGameDikunci()));
  renderMiniGames();
}

// === MINI-GAME 2: COCOKKAN DINASTI ===
function resetMatch() {
  if (isMiniGameDikunci() && !isGuruMiniGame()) return;
  pilihIstilahId = null;
  cocokIds = [];
  const status = document.getElementById("statusMatch");
  if (status) status.innerText = "Klik satu Dinasti di kiri, lalu klik ciri khas yang cocok di kanan.";
  renderBoardMatch();
}

function renderBoardMatch() {
  const kIstilah = document.getElementById("kolomIstilah");
  const kArti = document.getElementById("kolomArti");
  if (!kIstilah || !kArti) return;

  const acakArti = [...dataMatchDinasti].sort((a, b) => ((a.id * 7) % 5) - ((b.id * 7) % 5));

  kIstilah.innerHTML = dataMatchDinasti.map(item => {
    const done = cocokIds.includes(item.id);
    const aktif = pilihIstilahId === item.id;
    return `
      <button onclick="klikIstilah(${item.id})" ${done ? "disabled" : ""} class="w-full text-left p-3 rounded-xl border text-xs font-bold transition ${
        done ? "bg-emerald-50 border-emerald-300 text-emerald-700" : aktif ? "bg-indigo-600 text-white border-indigo-600" : "bg-slate-50 border-slate-200 hover:bg-indigo-50"
      }">${done ? "✓ " : ""}${item.istilah}</button>
    `;
  }).join("");

  kArti.innerHTML = acakArti.map(item => {
    const done = cocokIds.includes(item.id);
    return `
      <button onclick="klikArti(${item.id})" ${done ? "disabled" : ""} class="w-full text-left p-3 rounded-xl border text-xs font-medium transition ${
        done ? "bg-emerald-50 border-emerald-300 text-emerald-700" : "bg-white border-slate-200 hover:bg-indigo-50"
      }">${done ? "✓ " : ""}${item.arti}</button>
    `;
  }).join("");
}

function klikIstilah(id) {
  pilihIstilahId = id;
  renderBoardMatch();
}

function klikArti(id) {
  const status = document.getElementById("statusMatch");
  if (!pilihIstilahId) {
    if (status) status.innerText = "Pilih dulu salah satu Dinasti di kolom kiri.";
    return;
  }
  if (pilihIstilahId === id) {
    cocokIds.push(id);
    pilihIstilahId = null;
    if (cocokIds.length === dataMatchDinasti.length) {
      if (status) status.innerText = "🎉 Hebat! Semua pasangan cocok! (+30 XP)";
      if (typeof tambahXPSiswaAktif === "function") tambahXPSiswaAktif(30);
    } else {
      if (status) status.innerText = "✅ Cocok! Lanjutkan pasangan berikutnya.";
    }
  } else {
    pilihIstilahId = null;
    if (status) status.innerText = "❌ Belum cocok, coba pasangan lain!";
  }
  renderBoardMatch();
}

document.addEventListener("DOMContentLoaded", () => {
  renderMiniGames();
});