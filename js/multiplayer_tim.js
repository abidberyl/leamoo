// === KUIS REBUTAN TIM ONLINE (HOST KHUSUS GURU, SISWA GABUNG TIM) ===
const KEY_MP_SOAL = "leamoo_mp_soal_v1";
const KEY_MP_LOCK = "leamoo_mp_lock_v1";
const MP_PREFIX = "leamoo-ski-room-";

const defaultSoalMP = [
  { q: "Khalifah yang menyeragamkan Mushaf Al-Qur'an (Mushaf Utsmani) untuk mencegah perpecahan bacaan adalah...", opsi: ["Abu Bakar ash-Shiddiq", "Umar bin Khattab", "Utsman bin Affan", "Ali bin Abi Thalib"], benar: 2 },
  { q: "Kebijakan arabisasi administrasi dan pencetakan mata uang dinar Islam dilakukan pada masa Khalifah...", opsi: ["Muawiyah I", "Abdul Malik bin Marwan", "Walid bin Abdul Malik", "Umar bin Abdul Aziz"], benar: 1 },
  { q: "Kota pusat kejayaan Dinasti Umayyah di Andalusia yang terkenal dengan ratusan perpustakaannya adalah...", opsi: ["Damaskus", "Cordoba", "Kairo", "Isfahan"], benar: 1 },
  { q: "Pusat penerjemahan, observatorium, dan riset sains terbesar Dinasti Abbasiyah di Baghdad bernama...", opsi: ["Baitul Hikmah", "Darul Arqam", "Universitas Al-Azhar", "Madrasah Nizamiyah"], benar: 0 },
  { q: "Ilmuwan Muslim perintis metode eksperimental ilmiah dan penulis 'Kitab al-Manazir' (ilmu optik) adalah...", opsi: ["Ibnu Sina", "Al-Khawarizmi", "Ibnu al-Haitsam", "Al-Kindi"], benar: 2 },
  { q: "Universitas Al-Azhar di Kairo pertama kali didirikan pada tahun 970 M oleh Dinasti...", opsi: ["Ayyubiyah", "Mamluk", "Fatimiyah", "Safawi"], benar: 2 },
  { q: "Pertempuran tahun 1260 M ketika Dinasti Mamluk (Qutuz & Baibars) mengalahkan pasukan Mongol adalah...", opsi: ["Pertempuran Hattin", "Pertempuran Ain Jalut", "Pertempuran Panipat", "Pertempuran Yarmuk"], benar: 1 },
  { q: "Sistem otonomi hukum, agama, dan sosial bagi komunitas non-Muslim di Imperium Turki Utsmani disebut...", opsi: ["Sistem Syura", "Sistem Millet", "Sistem Sulh-i Kul", "Sistem Mawali"], benar: 1 },
  { q: "Ibu kota Dinasti Safawi yang ditata Shah Abbas I hingga dijuluki 'Nisf-e Jahan' (Separuh Dunia) adalah...", opsi: ["Tabriz", "Teheran", "Isfahan", "Baghdad"], benar: 2 },
  { q: "Kesultanan Islam pertama di Nusantara (abad ke-13) dan kesultanan Islam pertama di Jawa adalah...", opsi: ["Samudera Pasai & Demak", "Aceh & Mataram", "Gowa-Tallo & Banten", "Ternate & Tidore"], benar: 0 }
];

let mp = {
  peer: null,
  mode: null, // "host" (Guru) | "client" (Siswa)
  kodeRuang: "",
  namaTim: "",
  hostConn: null,
  teams: {},
  daftarSoal: [],
  ronde: -1,
  sisaWaktu: 15,
  timerInt: null,
  sudahJawabClient: false
};

function isGuruMP() {
  const u = JSON.parse(localStorage.getItem("leamoo_user_v1")) || null;
  return u ? u.role === "guru" : (typeof state !== "undefined" && state.role === "guru");
}

function isMPDikunci() {
  return localStorage.getItem(KEY_MP_LOCK) === "true";
}

function ambilSoalMP() {
  const saved = JSON.parse(localStorage.getItem(KEY_MP_SOAL));
  if (saved && Array.isArray(saved) && saved.length > 0) return saved;
  localStorage.setItem(KEY_MP_SOAL, JSON.stringify(defaultSoalMP));
  return JSON.parse(JSON.stringify(defaultSoalMP));
}

function pasangWadahMultiplayer() {
  if (document.getElementById("sectionMultiplayerTim")) return;

  const rpgStart = document.getElementById("rpgStartScreen");
  const rpgCard = rpgStart ? rpgStart.closest(".rounded-2xl") || rpgStart.parentElement : null;
  const tabGames = document.getElementById("tab-games") || (rpgCard ? rpgCard.parentElement : null);
  if (!tabGames) return;

  const wrapper = document.createElement("div");
  wrapper.id = "sectionMultiplayerTim";
  wrapper.className = "bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 text-white rounded-2xl p-6 border border-indigo-500/30 shadow-lg my-5";

  if (rpgCard && rpgCard.parentElement === tabGames) {
    rpgCard.insertAdjacentElement("afterend", wrapper);
  } else {
    tabGames.prepend(wrapper);
  }

  renderMultiplayerUI();
}

function renderMultiplayerUI() {
  const box = document.getElementById("sectionMultiplayerTim");
  if (!box) return;

  const isGuru = isGuruMP();
  const terkunci = isMPDikunci();
  const user = JSON.parse(localStorage.getItem("leamoo_user_v1")) || { nama: "Tim SKI" };

  const barGuru = isGuru ? `
    <div class="mb-4 p-3 rounded-xl bg-slate-800/90 border border-amber-500/40 flex flex-wrap items-center justify-between gap-2">
      <span class="text-xs font-bold text-amber-300">👨‍🏫 Kontrol Guru Multiplayer (${ambilSoalMP().length} Soal • ${terkunci ? "🔒 Dikunci" : "🔓 Terbuka"})</span>
      <div class="flex flex-wrap gap-1.5">
        <button onclick="tambahSoalMPGuru()" class="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 text-[11px] font-extrabold hover:bg-amber-400">+ Tambah Soal</button>
        <button onclick="toggleKunciMPGuru()" class="px-2.5 py-1 rounded-lg text-[11px] font-bold ${terkunci ? "bg-emerald-500 text-slate-950" : "bg-rose-600 text-white"}">
          ${terkunci ? "🔓 Buka Game" : "🔒 Kunci Game"}
        </button>
      </div>
    </div>` : "";

  if (terkunci && !isGuru) {
    box.innerHTML = `
      <div class="text-center py-6 space-y-2">
        <span class="text-3xl">🔒</span>
        <h3 class="text-lg font-extrabold text-amber-300">Kuis Rebutan Tim Online Ditutup</h3>
        <p class="text-xs text-slate-300">Tunggu hingga Guru membuka permainan multiplayer ini.</p>
      </div>`;
    return;
  }

  // Menu Awal: Guru = Host Buat Ruang, Siswa = Gabung Tim dengan Kode dari Guru
  const menuAwalHtml = isGuru ? `
    <div id="mpMenuAwal" class="p-5 rounded-xl bg-slate-800/80 border border-amber-400/40 space-y-3">
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <h4 class="text-sm sm:text-base font-extrabold text-amber-300">👑 Panel Host Guru — Buat Ruang Pertandingan</h4>
        <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold">Khusus Guru</span>
      </div>
      <p class="text-xs text-slate-300">Klik tombol di bawah untuk membuat <b>Kode Ruang 4 digit</b>, bagikan ke murid-murid di kelas, lalu kendalikan jalannya pertanyaan secara langsung.</p>
      <button onclick="buatRuangHostMP()" class="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs sm:text-sm hover:bg-amber-400 transition">
        🚀 Buat Ruang Pertandingan (Jadi Host)
      </button>
    </div>
  ` : `
    <div id="mpMenuAwal" class="p-5 rounded-xl bg-slate-800/80 border border-emerald-400/40 space-y-3 max-w-xl">
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <h4 class="text-sm sm:text-base font-extrabold text-emerald-300">🤝 Gabung Pertandingan Tim</h4>
        <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">Mode Siswa</span>
      </div>
      <p class="text-xs text-slate-300">Minta <b>Kode Ruang 4 digit</b> yang dibuat oleh Guru, isi Nama Tim kamu, lalu klik Gabung untuk bertanding melawan tim lain secara live!</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <input id="mpInputNamaTim" type="text" value="Tim ${user.nama.split(" ")[0]}" placeholder="Nama Tim (contoh: Tim Cordoba)" class="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-400" />
        <input id="mpInputKode" type="text" maxlength="6" placeholder="Kode Ruang dari Guru (4 digit)" class="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white uppercase tracking-widest font-bold focus:outline-none focus:border-emerald-400" />
      </div>
      <button onclick="gabungRuangTimMP()" class="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs sm:text-sm hover:bg-emerald-400 transition">
        ⚡ Gabung ke Ruang Guru
      </button>
    </div>
  `;

  box.innerHTML = `
    ${barGuru}
    <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
      <div>
        <span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
          🌐 LIVE MULTIPLAYER TIM (+40 XP)
        </span>
        <h3 class="text-xl font-extrabold mt-2">🏆 Kuis Rebutan Tim Online</h3>
        <p class="text-xs text-slate-300 mt-0.5">${isGuru ? "Anda bertindak sebagai Host untuk memandu pertandingan antar tim siswa secara live." : "Bergabunglah bersama timmu menggunakan Kode Ruang dari Guru dan rebut juara 1!"}</p>
      </div>
      <span id="mpStatusKoneksi" class="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-800 text-slate-300">⚪ Siap Bermain</span>
    </div>

    ${menuAwalHtml}

    <!-- LAYAR LOBI & PERTANDINGAN -->
    <div id="mpArenaAktif" class="hidden space-y-4">
      <div class="p-4 rounded-xl bg-slate-800/90 border border-indigo-400/40 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p class="text-[11px] text-slate-400 font-semibold">KODE RUANG PERTANDINGAN</p>
          <p id="mpTampilKode" class="text-2xl font-black tracking-widest text-amber-400">----</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button id="mpBtnMulaiHost" onclick="mulaiPertandinganHost()" class="hidden px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-extrabold hover:bg-emerald-400 transition">
            ▶ Mulai Pertandingan
          </button>
          <button id="mpBtnLanjutHost" onclick="soalBerikutnyaHost()" class="hidden px-4 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold hover:bg-amber-400 transition">
            ➡ Soal Berikutnya
          </button>
          <button onclick="keluarRuangMP()" class="px-3 py-2 rounded-xl bg-rose-600/80 text-white text-xs font-bold hover:bg-rose-600 transition">
            Keluar Ruang
          </button>
        </div>
      </div>

      <!-- Area Soal & Jawaban Live -->
      <div id="mpAreaSoal" class="hidden p-5 rounded-xl bg-slate-800 border border-slate-700 space-y-4">
        <div class="flex items-center justify-between gap-2">
          <span id="mpLabelRonde" class="text-xs font-extrabold text-indigo-300">Ronde 1 / 10</span>
          <span id="mpLabelTimer" class="text-sm font-black px-3 py-1 rounded-full bg-rose-500/20 text-rose-300">⏱️ 15s</span>
        </div>
        <h4 id="mpTeksSoal" class="text-base sm:text-lg font-extrabold text-white leading-snug"></h4>
        <div id="mpDaftarOpsi" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5"></div>
        <p id="mpFeedbackTim" class="text-xs sm:text-sm font-bold text-center text-amber-300"></p>
      </div>

      <!-- Papan Skor Tim Real-Time -->
      <div class="p-4 rounded-xl bg-slate-900/80 border border-slate-700">
        <div class="flex items-center justify-between mb-2.5">
          <h4 class="text-xs font-extrabold text-indigo-300 uppercase">📊 Tim Siswa Bergabung &amp; Skor Live</h4>
          <span id="mpInfoJumlahTim" class="text-[11px] font-bold text-slate-400">0 Tim</span>
        </div>
        <div id="mpDaftarTim" class="space-y-2">
          <p class="text-xs text-slate-400 italic">Menunggu tim siswa bergabung menggunakan Kode Ruang di atas...</p>
        </div>
      </div>
    </div>
  `;
}

function setStatusMP(teks) {
  const el = document.getElementById("mpStatusKoneksi");
  if (el) el.innerText = teks;
}

function pastikanPeerJSSiap() {
  if (typeof Peer === "undefined") {
    alert("Library PeerJS belum termuat. Pastikan koneksi internet aktif lalu refresh halaman (Ctrl + Shift + R).");
    return false;
  }
  return true;
}

// === MODE HOST (KHUSUS GURU) ===
function buatRuangHostMP() {
  if (!isGuruMP()) {
    return alert("Hanya Guru yang dapat menjadi Host dan membuat ruang pertandingan.");
  }
  if (!pastikanPeerJSSiap()) return;
  bersihkanSesiMP();

  const kode = String(Math.floor(1000 + Math.random() * 9000));
  mp.mode = "host";
  mp.kodeRuang = kode;
  mp.teams = {};
  mp.daftarSoal = [...ambilSoalMP()];
  mp.ronde = -1;

  setStatusMP("🟡 Membuat Ruang Host...");
  mp.peer = new Peer(MP_PREFIX + kode);

  mp.peer.on("open", () => {
    setStatusMP("🟢 Ruang Host Guru Aktif");
    document.getElementById("mpMenuAwal").classList.add("hidden");
    document.getElementById("mpArenaAktif").classList.remove("hidden");
    document.getElementById("mpTampilKode").innerText = kode;
    document.getElementById("mpBtnMulaiHost").classList.remove("hidden");
    renderDaftarTimLive(ambilArrayTimUrut());
  });

  mp.peer.on("connection", conn => {
    conn.on("data", data => tanganiPesanDariTim(conn, data));
    conn.on("close", () => {
      delete mp.teams[conn.peer];
      kirimKeSemuaTim({ type: "skor_update", teams: ambilArrayTimUrut() });
      renderDaftarTimLive(ambilArrayTimUrut());
    });
  });

  mp.peer.on("error", err => {
    setStatusMP("🔴 Gagal Terhubung");
    alert("Koneksi ruang terganggu (" + err.type + "). Coba klik Buat Ruang lagi.");
  });
}

function ambilArrayTimUrut() {
  return Object.values(mp.teams)
    .map(t => ({ id: t.id, namaTim: t.namaTim, skor: t.skor, sudahJawab: t.sudahJawab }))
    .sort((a, b) => b.skor - a.skor);
}

function kirimKeSemuaTim(payload) {
  Object.values(mp.teams).forEach(t => {
    if (t.conn && t.conn.open) {
      t.conn.send(payload);
    }
  });
}

function tanganiPesanDariTim(conn, data) {
  if (data.type === "join") {
    mp.teams[conn.peer] = {
      id: conn.peer,
      namaTim: data.namaTim || "Tim Tanpa Nama",
      skor: 0,
      sudahJawab: false,
      conn
    };
    const list = ambilArrayTimUrut();
    kirimKeSemuaTim({ type: "lobby", kode: mp.kodeRuang, teams: list });
    renderDaftarTimLive(list);
  }

  if (data.type === "jawab" && mp.ronde >= 0 && mp.ronde < mp.daftarSoal.length) {
    const tim = mp.teams[conn.peer];
    if (!tim || tim.sudahJawab) return;

    tim.sudahJawab = true;
    const soal = mp.daftarSoal[mp.ronde];
    const benar = Number(data.idx) === soal.benar;
    const poin = benar ? 100 + Math.max(0, Number(data.sisaWaktu || 0) * 5) : 0;
    tim.skor += poin;

    conn.send({ type: "hasil_jawab", benar, poin, kunci: soal.opsi[soal.benar] });
    const list = ambilArrayTimUrut();
    kirimKeSemuaTim({ type: "skor_update", teams: list });
    renderDaftarTimLive(list);

    const semuaSudah = Object.values(mp.teams).every(t => t.sudahJawab);
    if (semuaSudah) {
      clearInterval(mp.timerInt);
      document.getElementById("mpFeedbackTim").innerText = "✅ Semua tim sudah menjawab! Klik Soal Berikutnya.";
    }
  }
}

function mulaiPertandinganHost() {
  if (!isGuruMP()) return;
  if (Object.keys(mp.teams).length === 0) {
    return alert("Belum ada tim siswa yang bergabung! Bagikan Kode Ruang " + mp.kodeRuang + " ke siswa terlebih dahulu.");
  }
  mp.daftarSoal = [...ambilSoalMP()];
  mp.ronde = -1;
  Object.values(mp.teams).forEach(t => (t.skor = 0));
  document.getElementById("mpBtnMulaiHost").classList.add("hidden");
  document.getElementById("mpBtnLanjutHost").classList.remove("hidden");
  soalBerikutnyaHost();
}

function soalBerikutnyaHost() {
  if (!isGuruMP()) return;
  clearInterval(mp.timerInt);
  mp.ronde++;

  if (mp.ronde >= mp.daftarSoal.length) {
    const listAkhir = ambilArrayTimUrut();
    kirimKeSemuaTim({ type: "selesai", teams: listAkhir });
    tampilkanPodiumMP(listAkhir);
    document.getElementById("mpBtnLanjutHost").classList.add("hidden");
    document.getElementById("mpBtnMulaiHost").classList.remove("hidden");
    document.getElementById("mpBtnMulaiHost").innerText = "🔄 Main Lagi";
    return;
  }

  Object.values(mp.teams).forEach(t => (t.sudahJawab = false));
  const soal = mp.daftarSoal[mp.ronde];
  mp.sisaWaktu = 15;

  kirimKeSemuaTim({
    type: "soal",
    ronde: mp.ronde + 1,
    total: mp.daftarSoal.length,
    q: soal.q,
    opsi: soal.opsi,
    waktu: 15
  });

  tampilkanSoalDiLayar({
    ronde: mp.ronde + 1,
    total: mp.daftarSoal.length,
    q: soal.q,
    opsi: soal.opsi,
    waktu: 15
  }, true);

  renderDaftarTimLive(ambilArrayTimUrut());
}

// === MODE SISWA (GABUNG KE RUANG GURU) ===
function gabungRuangTimMP() {
  if (!pastikanPeerJSSiap()) return;
  const namaTim = document.getElementById("mpInputNamaTim").value.trim();
  const kode = document.getElementById("mpInputKode").value.trim().replace(/\s+/g, "");

  if (!namaTim) return alert("Isi Nama Tim terlebih dahulu.");
  if (kode.length < 4) return alert("Masukkan Kode Ruang 4 digit dari Guru.");

  bersihkanSesiMP();
  mp.mode = "client";
  mp.namaTim = namaTim;
  mp.kodeRuang = kode;

  setStatusMP("🟡 Menghubungkan ke Ruang Guru " + kode + "...");
  mp.peer = new Peer();

  mp.peer.on("open", () => {
    const conn = mp.peer.connect(MP_PREFIX + kode, { reliable: true });
    mp.hostConn = conn;

    conn.on("open", () => {
      setStatusMP("🟢 Terhubung sebagai " + namaTim);
      document.getElementById("mpMenuAwal").classList.add("hidden");
      document.getElementById("mpArenaAktif").classList.remove("hidden");
      document.getElementById("mpTampilKode").innerText = kode;
      conn.send({ type: "join", namaTim });
    });

    conn.on("data", data => tanganiPesanDariHost(data));

    conn.on("close", () => {
      setStatusMP("🔴 Koneksi terputus dari Host Guru");
      alert("Ruang pertandingan telah ditutup oleh Guru.");
      keluarRuangMP();
    });
  });

  mp.peer.on("error", () => {
    setStatusMP("🔴 Ruang tidak ditemukan");
    alert("Gagal terhubung ke Kode Ruang " + kode + ". Pastikan Guru sudah membuka ruang dan kode benar.");
  });
}

function tanganiPesanDariHost(data) {
  if (data.type === "lobby" || data.type === "skor_update") {
    renderDaftarTimLive(data.teams || []);
  }
  if (data.type === "soal") {
    mp.sudahJawabClient = false;
    tampilkanSoalDiLayar(data, false);
  }
  if (data.type === "hasil_jawab") {
    const fb = document.getElementById("mpFeedbackTim");
    if (fb) {
      fb.className = data.benar ? "text-xs sm:text-sm font-extrabold text-center text-emerald-400" : "text-xs sm:text-sm font-extrabold text-center text-rose-400";
      fb.innerText = data.benar
        ? `✅ BENAR! Tim kamu meraih +${data.poin} poin!`
        : `❌ Kurang tepat. Jawaban benar: ${data.kunci}`;
    }
  }
  if (data.type === "selesai") {
    tampilkanPodiumMP(data.teams || []);
    if (typeof tambahXPSiswaAktif === "function") tambahXPSiswaAktif(40);
  }
}

function tampilkanSoalDiLayar(data, isHostView) {
  clearInterval(mp.timerInt);
  mp.sisaWaktu = data.waktu || 15;

  document.getElementById("mpAreaSoal").classList.remove("hidden");
  document.getElementById("mpLabelRonde").innerText = `Ronde ${data.ronde} / ${data.total}`;
  document.getElementById("mpTeksSoal").innerText = data.q;
  document.getElementById("mpFeedbackTim").innerText = isHostView
    ? "📺 Layar Host Guru — Menunggu tim siswa mengirimkan jawaban..."
    : "⚡ Cepat pilih jawaban yang paling tepat!";

  const warnaOpsi = [
    "bg-indigo-600 hover:bg-indigo-500",
    "bg-emerald-600 hover:bg-emerald-500",
    "bg-amber-600 hover:bg-amber-500",
    "bg-rose-600 hover:bg-rose-500"
  ];

  document.getElementById("mpDaftarOpsi").innerHTML = data.opsi.map((teks, i) => `
    <button ${isHostView ? "disabled" : `onclick="kirimJawabanTim(${i})"`}
      class="mp-opsi-btn text-left p-3.5 rounded-xl font-bold text-xs sm:text-sm text-white transition ${warnaOpsi[i % 4]} ${isHostView ? "opacity-85 cursor-default" : "cursor-pointer"}">
      <span class="inline-block w-6 h-6 rounded-md bg-black/25 text-center leading-6 mr-2">${String.fromCharCode(65 + i)}</span>
      ${teks}
    </button>
  `).join("");

  const timerEl = document.getElementById("mpLabelTimer");
  if (timerEl) timerEl.innerText = `⏱️ ${mp.sisaWaktu}s`;

  mp.timerInt = setInterval(() => {
    mp.sisaWaktu--;
    if (timerEl) timerEl.innerText = `⏱️ ${Math.max(0, mp.sisaWaktu)}s`;
    if (mp.sisaWaktu <= 0) {
      clearInterval(mp.timerInt);
      document.querySelectorAll(".mp-opsi-btn").forEach(b => (b.disabled = true));
      const fb = document.getElementById("mpFeedbackTim");
      if (fb && !mp.sudahJawabClient && !isHostView) {
        fb.innerText = "⏰ Waktu habis! Tunggu Guru melanjutkan ke soal berikutnya.";
      } else if (fb && isHostView) {
        fb.innerText = "⏰ Waktu ronde habis! Klik Soal Berikutnya.";
      }
    }
  }, 1000);
}

function kirimJawabanTim(idx) {
  if (mp.sudahJawabClient || !mp.hostConn || !mp.hostConn.open) return;
  mp.sudahJawabClient = true;
  clearInterval(mp.timerInt);
  document.querySelectorAll(".mp-opsi-btn").forEach(b => {
    b.disabled = true;
    b.classList.add("opacity-60");
  });
  mp.hostConn.send({ type: "jawab", idx, sisaWaktu: mp.sisaWaktu });
  document.getElementById("mpFeedbackTim").innerText = "⏳ Jawaban terkirim! Menghitung poin...";
}

function renderDaftarTimLive(teams) {
  const wadah = document.getElementById("mpDaftarTim");
  const info = document.getElementById("mpInfoJumlahTim");
  if (info) info.innerText = `${teams.length} Tim`;
  if (!wadah) return;

  if (teams.length === 0) {
    wadah.innerHTML = `<p class="text-xs text-slate-400 italic">Menunggu tim siswa bergabung menggunakan Kode Ruang di atas...</p>`;
    return;
  }

  wadah.innerHTML = teams.map((t, idx) => {
    const medali = idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `#${idx + 1}`;
    return `
      <div class="p-2.5 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-between gap-2">
        <div class="flex items-center gap-2 min-w-0">
          <span class="text-sm font-extrabold w-6 text-center">${medali}</span>
          <span class="text-xs font-bold text-white truncate">${t.namaTim}</span>
          ${t.sudahJawab ? `<span class="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">✓ Menjawab</span>` : ""}
        </div>
        <span class="text-xs font-black px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 shrink-0">${t.skor} Poin</span>
      </div>
    `;
  }).join("");
}

function tampilkanPodiumMP(teams) {
  clearInterval(mp.timerInt);
  const area = document.getElementById("mpAreaSoal");
  if (!area) return;
  area.classList.remove("hidden");
  const juara = teams[0] ? teams[0].namaTim : "Semua Tim";
  area.innerHTML = `
    <div class="text-center py-4 space-y-2">
      <div class="text-4xl">🏆</div>
      <h4 class="text-xl font-black text-amber-400">PERTANDINGAN SELESAI!</h4>
      <p class="text-sm text-white">Juara 1 diraih oleh <b class="text-emerald-300">${juara}</b>!</p>
      <p class="text-xs text-slate-300">Seluruh tim siswa mendapat bonus <b>+40 XP</b> ke Papan Peringkat Kelas.</p>
    </div>
  `;
  renderDaftarTimLive(teams);
}

function bersihkanSesiMP() {
  clearInterval(mp.timerInt);
  if (mp.peer) {
    try { mp.peer.destroy(); } catch (e) {}
  }
  mp.peer = null;
  mp.hostConn = null;
  mp.teams = {};
}

function keluarRuangMP() {
  bersihkanSesiMP();
  renderMultiplayerUI();
}

// === KONTROL GURU ===
function tambahSoalMPGuru() {
  if (!isGuruMP()) return;
  const q = prompt("Masukkan pertanyaan Kuis Rebutan Tim baru:");
  if (!q) return;
  const a = prompt("Opsi A:") || "Opsi A";
  const b = prompt("Opsi B:") || "Opsi B";
  const c = prompt("Opsi C:") || "Opsi C";
  const d = prompt("Opsi D:") || "Opsi D";
  const benar = Number(prompt("Jawaban benar (0=A, 1=B, 2=C, 3=D):", "0")) || 0;

  const daftar = ambilSoalMP();
  daftar.push({ q: q.trim(), opsi: [a.trim(), b.trim(), c.trim(), d.trim()], benar: Math.min(3, Math.max(0, benar)) });
  localStorage.setItem(KEY_MP_SOAL, JSON.stringify(daftar));
  alert("Soal berhasil ditambahkan ke Kuis Rebutan Tim!");
  renderMultiplayerUI();
}

function toggleKunciMPGuru() {
  if (!isGuruMP()) return;
  localStorage.setItem(KEY_MP_LOCK, String(!isMPDikunci()));
  renderMultiplayerUI();
}

// Sinkron otomatis begitu Guru atau Siswa selesai login
const _prevTerapkanPeranMP = window.terapkanPeranUser;
if (typeof _prevTerapkanPeranMP === "function") {
  window.terapkanPeranUser = function (user) {
    _prevTerapkanPeranMP(user);
    pasangWadahMultiplayer();
    renderMultiplayerUI();
  };
}

document.addEventListener("DOMContentLoaded", () => {
  pasangWadahMultiplayer();
});