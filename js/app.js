let state = JSON.parse(localStorage.getItem("leamoo_ski_v1")) || {
  role: "siswa",
  xp: 100,
  absenHariIni: false,
  materi: defaultMateri,
  cardIndex: 0
};

function saveState() {
  localStorage.setItem("leamoo_state", JSON.stringify(state));
  renderAll();
}

function toggleRole() {
  state.role = state.role === "siswa" ? "guru" : "siswa";
  saveState();
}

function absenHarian() {
  if (state.absenHariIni) return alert("Kamu sudah absen hari ini!");
  state.absenHariIni = true;
  state.xp += 10;
  alert("Absensi berhasil! +10 XP");
  saveState();
}

function switchTab(tabId) {
  document.querySelectorAll(".tab-content").forEach(el => el.classList.add("hidden"));
  document.querySelectorAll(".tab-btn").forEach(el => el.classList.remove("tab-active"));
  document.getElementById(tabId).classList.remove("hidden");
  document.getElementById("btn-" + tabId).classList.add("tab-active");
}

function tambahMateri() {
  const judul = document.getElementById("inputJudul").value.trim();
  const kategori = document.getElementById("inputKategori").value.trim() || "Modul Baru";
  const isi = document.getElementById("inputIsi").value.trim();
  if (!judul || !isi) return alert("Judul dan isi materi wajib diisi.");

  state.materi.push({
    id: Date.now(),
    judul,
    kategori,
    ringkasan: isi.slice(0, 80) + "...",
    isi,
    video: "",
    selesai: false
  });
  document.getElementById("inputJudul").value = "";
  document.getElementById("inputKategori").value = "";
  document.getElementById("inputIsi").value = "";
  saveState();
}

function tandaiSelesai(id) {
  const item = state.materi.find(m => m.id === id);
  if (item && !item.selesai) {
    item.selesai = true;
    state.xp += 25;
    alert("Modul selesai! +25 XP");
    saveState();
  }
}

function cekKuis() {
  let benar = 0;
  daftarKuis.forEach((q, idx) => {
    const dipilih = document.querySelector(`input[name="q${idx}"]:checked`);
    if (dipilih && parseInt(dipilih.value) === q.jawaban) benar++;
  });
  const skor = Math.round((benar / daftarKuis.length) * 100);
  const bonus = benar * 15;
  state.xp += bonus;
  document.getElementById("hasilKuis").innerHTML =
    `Skor kamu: <b>${skor}</b> (${benar}/${daftarKuis.length} benar) — Bonus <b>+${bonus} XP</b>!`;
  saveState();
}

let isFlipped = false;
function flipCard() {
  isFlipped = !isFlipped;
  renderFlashcard();
}
function nextCard() {
  isFlipped = false;
  state.cardIndex = (state.cardIndex + 1) % defaultFlashcards.length;
  renderFlashcard();
}

function renderFlashcard() {
  const card = defaultFlashcards[state.cardIndex];
  const box = document.getElementById("flashcardText");
  const label = document.getElementById("flashcardLabel");
  label.innerText = isFlipped ? "JAWABAN" : `PERTANYAAN (${state.cardIndex + 1}/${defaultFlashcards.length})`;
  box.innerText = isFlipped ? card.belakang : card.depan;
}

function renderAll() {
  document.getElementById("xpBadge").innerText = `⚡ ${state.xp} XP`;
  document.getElementById("roleBtn").innerText = state.role === "guru" ? "Mode: Guru" : "Mode: Siswa";
  document.getElementById("panelGuru").classList.toggle("hidden", state.role !== "guru");
  document.getElementById("absenBtn").innerText = state.absenHariIni ? "✓ Sudah Absen" : "Absen Hari Ini (+10 XP)";

  // Render Materi
  const listMateri = document.getElementById("listMateri");
  listMateri.innerHTML = state.materi.map(m => `
    <div class="bg-white rounded-2xl border border-slate-200 p-5">
      <div class="flex justify-between items-center">
        <span class="text-xs font-semibold px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700">${m.kategori}</span>
        ${m.selesai ? '<span class="text-xs font-semibold text-emerald-600">✓ Selesai</span>' : ''}
      </div>
      <h3 class="text-lg font-bold mt-2">${m.judul}</h3>
      <p class="text-sm text-slate-600 mt-1">${m.isi}</p>
      ${!m.selesai ? `<button onclick="tandaiSelesai(${m.id})" class="mt-4 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800">Tandai Selesai (+25 XP)</button>` : ''}
    </div>
  `).join("");

  // Render Kuis
  const listKuis = document.getElementById("listKuis");
  if (!listKuis.innerHTML.trim()) {
    listKuis.innerHTML = daftarKuis.map((q, idx) => `
      <div class="bg-white rounded-2xl border border-slate-200 p-5">
        <p class="font-semibold mb-3">${idx + 1}. ${q.pertanyaan}</p>
        <div class="space-y-2">
          ${q.opsi.map((opt, i) => `
            <label class="flex items-center gap-2 text-sm cursor-pointer">
              <input type="radio" name="q${idx}" value="${i}" class="accent-indigo-600">
              <span>${opt}</span>
            </label>
          `).join("")}
        </div>
      </div>
    `).join("");
  }

  renderFlashcard();
}

window.onload = () => {
  renderAll();
  switchTab("tab-materi");
};