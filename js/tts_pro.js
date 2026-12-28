// === TTS HOTS 10x10 PRO: AUTO-LOCK (HIJAU/MERAH), KUMPULKAN TUGAS MURID, TERIMA TUGAS & BUKA/KUNCI GURU ===
const KEY_TTS_LOCK = "leamoo_tts_lock_v2";
const KEY_TTS_PROG = "leamoo_tts_progress_v2";
const KEY_TTS_SUBMIT = "leamoo_tts_submit_v2";

const ttsGridPro = [
  ["A", "B", "B", "A", "S", "I", "Y", "A", "H", null],
  ["N", null, null, null, "A", null, null, null, null, null],
  ["D", null, null, null, "F", null, null, null, null, null],
  ["A", "I", "N", "J", "A", "L", "U", "T", null, null],
  ["L", null, null, null, "W", null, "T", null, "S", null],
  ["U", null, "D", null, "I", null, "S", null, "I", null],
  ["S", null, "E", null, null, null, "M", null, "N", null],
  ["I", null, "M", null, null, "P", "A", "S", "A", "I"],
  ["A", null, "A", null, null, null, "N", null, null, null],
  [null, null, "K", "H", "A", "L", "I", "F", "A", "H"]
];

const ttsNomorPro = { "0-0": "1", "0-4": "2", "3-0": "3", "3-6": "4", "4-8": "5", "5-2": "6", "7-5": "7", "9-2": "8" };

function isGuruTTS() {
  const u = JSON.parse(localStorage.getItem("leamoo_user_v1")) || null;
  return u ? u.role === "guru" : (typeof state !== "undefined" && state.role === "guru");
}

function ambilUserTTS() {
  return JSON.parse(localStorage.getItem("leamoo_user_v1")) || { nama: "Siswa", email: "siswa@leamoo.id", role: "siswa" };
}

function escTTS(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function isTTSDikunci() {
  return localStorage.getItem(KEY_TTS_LOCK) === "true";
}

function hitungTotalKotakTTS() {
  let total = 0;
  for (let r = 0; r < ttsGridPro.length; r++) {
    for (let c = 0; c < ttsGridPro[r].length; c++) {
      if (ttsGridPro[r][c] !== null) total++;
    }
  }
  return total;
}

function ambilProgresTTSUser(email) {
  const all = JSON.parse(localStorage.getItem(KEY_TTS_PROG)) || {};
  return all[email] || {};
}

function simpanSelTTSUser(email, key, huruf, benar) {
  const all = JSON.parse(localStorage.getItem(KEY_TTS_PROG)) || {};
  if (!all[email]) all[email] = {};
  // Tidak bisa ditimpa/dihapus jika sudah pernah dijawab
  if (all[email][key]) return false;
  all[email][key] = { huruf, benar };
  localStorage.setItem(KEY_TTS_PROG, JSON.stringify(all));
  return true;
}

function ambilSemuaSubmitTTS() {
  return JSON.parse(localStorage.getItem(KEY_TTS_SUBMIT)) || [];
}

function simpanSemuaSubmitTTS(data) {
  localStorage.setItem(KEY_TTS_SUBMIT, JSON.stringify(data));
}

function hitungStatTTS(email) {
  const prog = ambilProgresTTSUser(email);
  const entries = Object.values(prog);
  const total = hitungTotalKotakTTS();
  const terisi = entries.length;
  const benar = entries.filter(e => e.benar).length;
  const salah = terisi - benar;
  const skor = Math.round((benar / total) * 100);
  return { total, terisi, benar, salah, skor };
}

function renderTTSPro() {
  const papan = document.getElementById("papanTTS");
  const subTTS = document.getElementById("sub-tts") || (papan ? papan.closest(".sub-aktivitas") : null);
  if (!papan || !subTTS) return;

  const isGuru = isGuruTTS();
  const terkunci = isTTSDikunci();
  const user = ambilUserTTS();
  const prog = ambilProgresTTSUser(user.email);
  const stat = hitungStatTTS(user.email);
  const semuaSubmit = ambilSemuaSubmitTTS();
  const submitSaya = semuaSubmit.find(s => s.email === user.email);

  // 1. Pasang Banner Kontrol Guru / Status Kunci di atas TTS
  let banner = document.getElementById("bannerKontrolTTS");
  if (!banner) {
    banner = document.createElement("div");
    banner.id = "bannerKontrolTTS";
    subTTS.insertBefore(banner, subTTS.firstChild);
  }

  if (isGuru) {
    banner.className = "mb-4 p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2";
    banner.innerHTML = `
      <div>
        <p class="text-xs sm:text-sm font-extrabold text-amber-950">👨‍🏫 Kontrol Guru — TTS HOTS 10×10 (${terkunci ? "🔒 Dikunci" : "🔓 Terbuka"})</p>
        <p class="text-[11px] text-amber-800">Jawaban siswa otomatis terkunci (hijau/merah) saat diketik. Terima tugas masuk di panel bawah.</p>
      </div>
      <button onclick="toggleKunciTTSGuru()" class="px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 ${terkunci ? "bg-emerald-600 text-white hover:bg-emerald-700" : "bg-rose-600 text-white hover:bg-rose-700"}">
        ${terkunci ? "🔓 Buka TTS untuk Siswa" : "🔒 Kunci TTS untuk Siswa"}
      </button>
    `;
  } else if (terkunci) {
    banner.className = "p-8 rounded-2xl bg-slate-100 border border-slate-200 text-center space-y-2";
    banner.innerHTML = `
      <span class="text-3xl">🔒</span>
      <p class="text-sm font-extrabold text-slate-700">TTS HOTS 10×10 sedang ditutup oleh Guru.</p>
      <p class="text-xs text-slate-500">Tunggu hingga Guru membuka akses tugas TTS ini.</p>
    `;
  } else {
    banner.className = "mb-4 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 flex flex-wrap items-center justify-between gap-2 text-xs";
    banner.innerHTML = `
      <span class="font-bold text-indigo-900">⚠️ Aturan TTS: Huruf yang sudah diketik langsung terkunci (<b class="text-emerald-700">Hijau = Benar</b>, <b class="text-rose-600">Merah = Salah</b>) dan tidak bisa dihapus/diganti.</span>
      <span class="font-extrabold text-slate-800">Terisi: ${stat.terisi}/${stat.total} • Benar: <span class="text-emerald-700">${stat.benar}</span> • Salah: <span class="text-rose-600">${stat.salah}</span></span>
    `;
  }

  // Sembunyikan papan & petunjuk jika terkunci bagi siswa
  const kontenUtama = Array.from(subTTS.children).filter(el => el.id !== "bannerKontrolTTS" && el.id !== "panelTugasTTS");
  kontenUtama.forEach(el => el.classList.toggle("hidden", terkunci && !isGuru));

  // 2. Render Papan 10x10 (Auto-Lock per huruf)
  let html = "";
  for (let r = 0; r < ttsGridPro.length; r++) {
    for (let c = 0; c < ttsGridPro[r].length; c++) {
      const target = ttsGridPro[r][c];
      if (target === null) {
        html += `<div class="w-7 h-7 sm:w-9 sm:h-9 bg-slate-800 rounded-md"></div>`;
      } else {
        const key = `${r}-${c}`;
        const nomor = ttsNomorPro[key] || "";
        const dataSel = prog[key];
        const sudahJawab = Boolean(dataSel);
        const kunciInput = sudahJawab || Boolean(submitSaya) || isGuru;

        let warnaKotak = "border-slate-300 bg-white text-slate-900 focus:border-indigo-600";
        if (isGuru) {
          warnaKotak = "border-emerald-400 bg-emerald-50 text-emerald-900";
        } else if (sudahJawab) {
          warnaKotak = dataSel.benar
            ? "border-emerald-600 bg-emerald-500 text-white cursor-not-allowed"
            : "border-rose-600 bg-rose-500 text-white cursor-not-allowed";
        }

        const nilaiTampil = isGuru ? target : (sudahJawab ? dataSel.huruf : "");

        html += `
          <div class="relative w-7 h-7 sm:w-9 sm:h-9">
            ${nomor ? `<span class="absolute top-0.5 left-0.5 text-[8px] sm:text-[9px] font-bold ${sudahJawab && !isGuru ? "text-white/90" : "text-indigo-600"} pointer-events-none leading-none z-10">${nomor}</span>` : ""}
            <input id="tts-${r}-${c}" maxlength="1" value="${nilaiTampil}"
              ${kunciInput ? "disabled readonly" : `oninput="isiHurufTTS(${r},${c}, this)"`}
              class="w-full h-full text-center font-extrabold uppercase text-xs sm:text-sm border-2 rounded-md focus:outline-none transition ${warnaKotak}" />
          </div>`;
      }
    }
  }
  papan.innerHTML = html;

  // Sembunyikan tombol "Cek Jawaban TTS" bawaan agar murid memakai tombol Kumpulkan Tugas
  const btnCekLama = subTTS.querySelector("button[onclick='cekTTS()']");
  if (btnCekLama) btnCekLama.classList.add("hidden");

  // 3. Panel Kumpulkan Tugas (Murid) / Terima Tugas (Guru)
  let panelTugas = document.getElementById("panelTugasTTS");
  if (!panelTugas) {
    panelTugas = document.createElement("div");
    panelTugas.id = "panelTugasTTS";
    subTTS.appendChild(panelTugas);
  }

  if (terkunci && !isGuru) {
    panelTugas.innerHTML = "";
    return;
  }

  if (!isGuru) {
    panelTugas.className = "mt-5 p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3";
    if (submitSaya) {
      const diterima = submitSaya.status === "Diterima Guru";
      panelTugas.innerHTML = `
        <div>
          <span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${diterima ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}">
            ${diterima ? "✅ Tugas Diterima Guru" : "⏳ Menunggu Diterima Guru"}
          </span>
          <p class="text-xs sm:text-sm font-bold text-slate-800 mt-1.5">
            Skor TTS Kamu: <span class="text-indigo-700">${submitSaya.skor}/100</span> (Benar ${submitSaya.benar}/${submitSaya.totalKotak} kotak • Salah ${submitSaya.salah})
          </p>
          <p class="text-[11px] text-slate-500">Dikumpulkan: ${escTTS(submitSaya.waktu)}</p>
          ${submitSaya.catatanGuru ? `<p class="text-xs font-semibold text-emerald-700 mt-1">💬 Catatan Guru: ${escTTS(submitSaya.catatanGuru)}</p>` : ""}
        </div>
        <span class="px-4 py-2 rounded-xl bg-slate-200 text-slate-600 text-xs font-bold shrink-0">✓ Sudah Dikumpulkan</span>
      `;
    } else {
      panelTugas.innerHTML = `
        <div>
          <p class="text-xs sm:text-sm font-extrabold text-slate-800">📤 Kumpulkan Tugas TTS ke Guru</p>
          <p class="text-[11px] text-slate-500">Progres saat ini: ${stat.terisi}/${stat.total} kotak terisi • Estimasi skor: <b>${stat.skor}/100</b></p>
        </div>
        <button onclick="kumpulkanTugasTTS()" class="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs sm:text-sm font-extrabold hover:bg-indigo-700 transition shrink-0">
          📤 Kumpulkan Tugas TTS (+50 XP)
        </button>
      `;
    }
  } else {
    // Mode Guru: Panel Terima Tugas TTS
    panelTugas.className = "mt-5 p-5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-3";
    panelTugas.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h4 class="text-sm font-extrabold text-amber-950">📥 Pengumpulan Tugas TTS Siswa (${semuaSubmit.length} siswa)</h4>
        <span class="text-[11px] font-bold text-amber-800">Klik "Terima Tugas" untuk memvalidasi kiriman siswa</span>
      </div>
      ${semuaSubmit.length === 0
        ? `<p class="text-xs text-amber-900/70 italic bg-white p-3.5 rounded-xl border border-amber-100">Belum ada murid yang mengumpulkan tugas TTS.</p>`
        : `<div class="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            ${semuaSubmit.map(s => {
              const diterima = s.status === "Diterima Guru";
              return `
                <div class="p-3.5 rounded-xl bg-white border ${diterima ? "border-emerald-300" : "border-amber-200"} flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <span class="text-xs font-extrabold text-slate-800">${escTTS(s.nama)}</span>
                      <span class="text-[11px] text-indigo-600">(${escTTS(s.email)})</span>
                      <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${diterima ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}">
                        ${diterima ? "✅ Diterima" : "⏳ Menunggu"}
                      </span>
                    </div>
                    <p class="text-xs font-bold text-slate-700 mt-1">
                      Skor: <span class="text-indigo-700">${s.skor}/100</span> • Benar: <span class="text-emerald-700">${s.benar}</span> • Salah: <span class="text-rose-600">${s.salah}</span>
                      <span class="text-[10px] text-slate-400 font-normal"> • ${escTTS(s.waktu)}</span>
                    </p>
                    ${s.catatanGuru ? `<p class="text-[11px] text-emerald-700 font-semibold mt-0.5">💬 Catatan: ${escTTS(s.catatanGuru)}</p>` : ""}
                  </div>
                  <div class="flex items-center gap-1.5 shrink-0">
                    <button onclick="terimaTugasTTSGuru('${s.email}')" class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${diterima ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200" : "bg-emerald-600 text-white hover:bg-emerald-700"}">
                      ${diterima ? "✏️ Ubah Catatan" : "✅ Terima Tugas"}
                    </button>
                    <button onclick="resetTTSSiswaGuru('${s.email}')" title="Izinkan siswa mengulang" class="px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-700 text-xs font-bold hover:bg-rose-100">
                      🔄 Reset
                    </button>
                  </div>
                </div>
              `;
            }).join("")}
          </div>`
      }
    `;
  }

  if (typeof renderRekapDasborGuruGabungan === "function") renderRekapDasborGuruGabungan();
}

function isiHurufTTS(r, c, inputEl) {
  if (isGuruTTS() || isTTSDikunci()) return;
  const huruf = inputEl.value.trim().toUpperCase().replace(/[^A-Z]/g, "").slice(0, 1);
  if (!huruf) {
    inputEl.value = "";
    return;
  }

  const user = ambilUserTTS();
  const target = ttsGridPro[r][c];
  const benar = huruf === target;

  simpanSelTTSUser(user.email, `${r}-${c}`, huruf, benar);
  renderTTSPro();
}

function kumpulkanTugasTTS() {
  if (isGuruTTS() || isTTSDikunci()) return;
  const user = ambilUserTTS();
  const stat = hitungStatTTS(user.email);

  if (stat.terisi === 0) {
    return alert("Isi minimal beberapa kotak TTS terlebih dahulu sebelum mengumpulkan tugas.");
  }
  if (!confirm(`Kumpulkan tugas TTS sekarang? (${stat.terisi}/${stat.total} kotak terisi, Skor: ${stat.skor}/100). Setelah dikumpulkan, kotak tidak bisa diisi lagi.`)) {
    return;
  }

  const semua = ambilSemuaSubmitTTS().filter(s => s.email !== user.email);
  semua.unshift({
    id: Date.now(),
    nama: user.nama,
    email: user.email,
    benar: stat.benar,
    salah: stat.salah,
    totalKotak: stat.total,
    skor: stat.skor,
    waktu: new Date().toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }),
    status: "Menunggu Diterima Guru",
    catatanGuru: ""
  });
  simpanSemuaSubmitTTS(semua);

  if (typeof tambahXPSiswaAktif === "function") tambahXPSiswaAktif(50);
  renderTTSPro();
  alert(`Tugas TTS berhasil dikumpulkan ke Guru! Skor: ${stat.skor}/100 (+50 XP)`);
}

function terimaTugasTTSGuru(email) {
  if (!isGuruTTS()) return;
  const semua = ambilSemuaSubmitTTS();
  const idx = semua.findIndex(s => s.email === email);
  if (idx === -1) return;

  const catatan = prompt(`Terima tugas TTS dari ${semua[idx].nama} (Skor ${semua[idx].skor}/100). Tulis catatan guru (opsional):`, semua[idx].catatanGuru || "Tugas TTS diterima dengan baik!");
  if (catatan === null) return;

  semua[idx].status = "Diterima Guru";
  semua[idx].catatanGuru = catatan.trim();
  simpanSemuaSubmitTTS(semua);
  renderTTSPro();
}

function resetTTSSiswaGuru(email) {
  if (!isGuruTTS()) return;
  if (!confirm(`Reset jawaban & kiriman TTS untuk ${email} agar bisa mengerjakan ulang?`)) return;

  const allProg = JSON.parse(localStorage.getItem(KEY_TTS_PROG)) || {};
  delete allProg[email];
  localStorage.setItem(KEY_TTS_PROG, JSON.stringify(allProg));

  simpanSemuaSubmitTTS(ambilSemuaSubmitTTS().filter(s => s.email !== email));
  renderTTSPro();
}

function toggleKunciTTSGuru() {
  if (!isGuruTTS()) return;
  localStorage.setItem(KEY_TTS_LOCK, String(!isTTSDikunci()));
  renderTTSPro();
}

// Timpa renderer TTS lama & sinkron saat login
window.renderTTS = renderTTSPro;
window.cekTTS = kumpulkanTugasTTS;

const _prevPeranTTS = window.terapkanPeranUser;
if (typeof _prevPeranTTS === "function") {
  window.terapkanPeranUser = function (user) {
    _prevPeranTTS(user);
    renderTTSPro();
  };
}

document.addEventListener("DOMContentLoaded", () => {
  renderTTSPro();
  setTimeout(renderTTSPro, 350);
});