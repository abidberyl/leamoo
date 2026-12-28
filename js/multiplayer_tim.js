// === MOBA BOSS RACE ONLINE (HOST GURU & BALAPAN TIM SISWA REAL-TIME VIA PEERJS) ===
const KEY_MP_SOAL = "leamoo_mp_soal_v1";
const KEY_MP_LOCK = "leamoo_mp_lock_v1";
const MP_PREFIX = "leamoo-moba-room-";
const MAX_BOSS_HP = 300; // 300-201: Menara 1, 200-101: Menara 2, 100-0: Lord Boss

const defaultSoalMP = [
  { q: "Khalifah yang menyeragamkan Mushaf Al-Qur'an (Mushaf Utsmani) adalah...", opsi: ["Abu Bakar", "Umar bin Khattab", "Utsman bin Affan", "Ali bin Abi Thalib"], benar: 2 },
  { q: "Arabisasi administrasi dan pencetakan mata uang dinar Islam dilakukan Khalifah...", opsi: ["Muawiyah I", "Abdul Malik bin Marwan", "Walid I", "Umar bin Abdul Aziz"], benar: 1 },
  { q: "Kota pusat kejayaan Dinasti Umayyah di Andalusia adalah...", opsi: ["Damaskus", "Cordoba", "Kairo", "Isfahan"], benar: 1 },
  { q: "Pusat penerjemahan dan riset sains terbesar Dinasti Abbasiyah bernama...", opsi: ["Baitul Hikmah", "Darul Arqam", "Al-Azhar", "Nizamiyah"], benar: 0 },
  { q: "Ilmuwan Muslim perintis metode eksperimental dan ilmu optik adalah...", opsi: ["Ibnu Sina", "Al-Khawarizmi", "Ibnu al-Haitsam", "Al-Kindi"], benar: 2 },
  { q: "Universitas Al-Azhar di Kairo (970 M) didirikan oleh Dinasti...", opsi: ["Ayyubiyah", "Mamluk", "Fatimiyah", "Safawi"], benar: 2 },
  { q: "Pertempuran tahun 1260 M saat Dinasti Mamluk mengalahkan Mongol disebut...", opsi: ["Hattin", "Ain Jalut", "Panipat", "Yarmuk"], benar: 1 },
  { q: "Sistem otonomi komunitas non-Muslim di Imperium Turki Utsmani disebut...", opsi: ["Syura", "Millet", "Sulh-i Kul", "Mawali"], benar: 1 },
  { q: "Ibu kota Dinasti Safawi yang dijuluki 'Nisf-e Jahan' (Separuh Dunia) adalah...", opsi: ["Tabriz", "Teheran", "Isfahan", "Baghdad"], benar: 2 },
  { q: "Kesultanan Islam pertama di Nusantara dan di Pulau Jawa adalah...", opsi: ["Samudera Pasai & Demak", "Aceh & Mataram", "Gowa & Banten", "Ternate & Tidore"], benar: 0 },
  { q: "Sultan Turki Utsmani penakluk Konstantinopel pada 29 Mei 1453 M adalah...", opsi: ["Osman I", "Salim I", "Muhammad al-Fatih", "Sulaiman al-Qanuni"], benar: 2 },
  { q: "Pemimpin Ayyubiyah yang membebaskan Yerusalem (1187 M) dengan etika ksatria adalah...", opsi: ["Shalahuddin al-Ayyubi", "Nuruddin Zanki", "Baibars", "Sultan Akbar"], benar: 0 },
  { q: "Penulis kitab kedokteran 'Al-Qanun fi al-Tibb' adalah...", opsi: ["Ar-Razi", "Ibnu Sina", "Al-Ghazali", "Al-Farabi"], benar: 1 },
  { q: "Bapak Aljabar dan pelopor konsep Algoritma dari era Abbasiyah adalah...", opsi: ["Al-Khawarizmi", "Jabir bin Hayyan", "Ibnu Khaldun", "Al-Kindi"], benar: 0 },
  { q: "Kebijakan toleransi lintas agama Sultan Akbar di Dinasti Mughal disebut...", opsi: ["Millet", "Sulh-i Kul", "Tajdid", "Riddah"], benar: 1 },
  { q: "Pendiri Muhammadiyah (1912) dan Nahdlatul Ulama (1926) secara berurutan adalah...", opsi: ["K.H. Ahmad Dahlan & K.H. Hasyim Asy'ari", "Abduh & Ridha", "Raden Patah & Sultan Agung", "Iskandar Muda & Malik as-Saleh"], benar: 0 }
];

const daftarHeroMOBA = {
  panglima: { nama: "⚔️ Panglima", atk: 32, manaGain: 25, maxHp: 90, desc: "Damage tinggi (32 ATK)" },
  cendekiawan: { nama: "✨ Cendekiawan", atk: 24, manaGain: 40, maxHp: 90, desc: "Ultimate cepat penuh (+40 Mana)" },
  pelindung: { nama: "🛡️ Pelindung", atk: 25, manaGain: 30, maxHp: 130, desc: "HP tebal (130 HP), tahan serangan" }
};

let moba = {
  peer: null,
  mode: null, // "host" (Guru) | "client" (Siswa)
  kodeRuang: "",
  hostConn: null,
  teams: {}, // Host: { peerId: { id, namaTim, hero, bossHp, stage, streak, conn } }
  feed: [],
  berjalan: false,
  // State lokal siswa saat bertarung
  namaTim: "",
  heroKey: "panglima",
  heroHp: 100,
  heroMaxHp: 100,
  bossHp: MAX_BOSS_HP,
  mana: 0,
  streak: 0,
  stunSampai: 0,
  antreanSoal: [],
  soalAktif: null,
  stunTimerInt: null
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

function infoStageBoss(bossHp) {
  if (bossHp > 200) return { num: 1, nama: "🏰 Menara Disintegrasi", ikon: "🏰", hpStage: bossHp - 200 };
  if (bossHp > 100) return { num: 2, nama: "🔥 Benteng Invasi 1258", ikon: "🔥", hpStage: bossHp - 100 };
  return { num: 3, nama: "🐉 LORD KEGELAPAN ZAMAN", ikon: "🐉", hpStage: Math.max(0, bossHp) };
}

function pasangWadahMultiplayer() {
  if (document.getElementById("sectionMultiplayerTim")) return;

  const rpgStart = document.getElementById("rpgStartScreen");
  const rpgCard = rpgStart ? rpgStart.closest(".rounded-2xl") || rpgStart.parentElement : null;
  const tabGames = document.getElementById("tab-games") || (rpgCard ? rpgCard.parentElement : null);
  if (!tabGames) return;

  const wrapper = document.createElement("div");
  wrapper.id = "sectionMultiplayerTim";
  wrapper.className = "bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 border border-indigo-500/40 shadow-xl my-5";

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
    <div class="mb-4 p-3 rounded-xl bg-slate-900/90 border border-amber-500/40 flex flex-wrap items-center justify-between gap-2">
      <span class="text-xs font-bold text-amber-300">👨‍🏫 Kontrol Guru MOBA (${ambilSoalMP().length} Soal • ${terkunci ? "🔒 Dikunci" : "🔓 Terbuka"})</span>
      <div class="flex flex-wrap gap-1.5">
        <button onclick="tambahSoalMPGuru()" class="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 text-[11px] font-extrabold hover:bg-amber-400">+ Tambah Soal</button>
        <button onclick="toggleKunciMPGuru()" class="px-2.5 py-1 rounded-lg text-[11px] font-bold ${terkunci ? "bg-emerald-500 text-slate-950" : "bg-rose-600 text-white"}">
          ${terkunci ? "🔓 Buka Arena" : "🔒 Kunci Arena"}
        </button>
      </div>
    </div>` : "";

  if (terkunci && !isGuru) {
    box.innerHTML = `
      <div class="text-center py-6 space-y-2">
        <span class="text-3xl">🔒</span>
        <h3 class="text-lg font-extrabold text-amber-300">Arena MOBA Boss Race Ditutup</h3>
        <p class="text-xs text-slate-300">Tunggu hingga Guru membuka akses pertandingan ini.</p>
      </div>`;
    return;
  }

  const menuAwalHtml = isGuru ? `
    <div id="mpMenuAwal" class="p-5 rounded-xl bg-slate-900/80 border border-amber-400/40 space-y-3">
      <div class="flex items-center justify-between flex-wrap gap-2">
        <h4 class="text-sm sm:text-base font-extrabold text-amber-300">👑 Panel Host Guru — Buka Arena MOBA</h4>
        <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold">Host & Spectator</span>
      </div>
      <p class="text-xs text-slate-300">Buat <b>Kode Ruang 4 digit</b>, bagikan ke tim siswa, lalu pantau balapan mereka menghancurkan Menara 1 → Menara 2 → Lord Boss secara <b>real-time</b>!</p>
      <button onclick="buatRuangHostMP()" class="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs sm:text-sm hover:bg-amber-400 transition">
        🚀 Buka Arena MOBA (Jadi Host)
      </button>
    </div>
  ` : `
    <div id="mpMenuAwal" class="p-5 rounded-xl bg-slate-900/80 border border-emerald-400/40 space-y-3.5">
      <div class="flex items-center justify-between flex-wrap gap-2">
        <h4 class="text-sm sm:text-base font-extrabold text-emerald-300">⚔️ Pilih Hero &amp; Gabung Balapan Boss</h4>
        <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">Mode Siswa</span>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
        ${Object.entries(daftarHeroMOBA).map(([key, h]) => `
          <label class="cursor-pointer p-3 rounded-xl bg-slate-800 border border-slate-700 hover:border-emerald-400 flex items-start gap-2">
            <input type="radio" name="pilihHeroMOBA" value="${key}" ${key === "panglima" ? "checked" : ""} class="mt-1 accent-emerald-500" />
            <div>
              <p class="text-xs font-extrabold text-white">${h.nama}</p>
              <p class="text-[10px] text-slate-300 mt-0.5">${h.desc}</p>
            </div>
          </label>
        `).join("")}
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <input id="mpInputNamaTim" type="text" value="Tim ${user.nama.split(" ")[0]}" placeholder="Nama Tim (misal: Tim Cordoba)" class="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-400" />
        <input id="mpInputKode" type="text" maxlength="6" placeholder="Kode Ruang 4 Digit dari Guru" class="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white uppercase tracking-widest font-bold focus:outline-none focus:border-emerald-400" />
      </div>

      <button onclick="gabungRuangTimMP()" class="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs sm:text-sm hover:bg-emerald-400 transition">
        ⚡ Gabung ke Arena Guru
      </button>
    </div>
  `;

  box.innerHTML = `
    ${barGuru}
    <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
      <div>
        <span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-400/30">
          ⚔️ MOBA BOSS RACE ONLINE (+60 XP JUARA)
        </span>
        <h3 class="text-xl font-extrabold mt-2">🐉 Balapan Menumbangkan Lord Boss</h3>
        <p class="text-xs text-slate-300 mt-0.5">Balapan real-time antar tim! Hancurkan Menara 1 → Menara 2 → Lord Boss, isi Mana Ultimate, dan bekukan tim lawan!</p>
      </div>
      <span id="mpStatusKoneksi" class="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-800 text-slate-300">⚪ Siap Bertanding</span>
    </div>

    ${menuAwalHtml}

    <!-- ARENA LOBI & BALAPAN -->
    <div id="mpArenaAktif" class="hidden space-y-4">
      <!-- Header Kode Ruang & Tombol Host -->
      <div class="p-4 rounded-xl bg-slate-900 border border-indigo-500/40 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p class="text-[10px] text-slate-400 font-bold tracking-wider uppercase">Kode Ruang Arena</p>
          <p id="mpTampilKode" class="text-2xl font-black tracking-widest text-amber-400">----</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button id="mpBtnMulaiHost" onclick="mulaiBalapanHost()" class="hidden px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-extrabold hover:bg-emerald-400 transition">
            ⚔️ Mulai Balapan Boss!
          </button>
          <button onclick="keluarRuangMP()" class="px-3 py-2 rounded-xl bg-rose-600/80 text-white text-xs font-bold hover:bg-rose-600 transition">
            Keluar Arena
          </button>
        </div>
      </div>

      <!-- LIVE RACE TRACKER (SEMUA TIM TERLIHAT BALAPAN REAL-TIME) -->
      <div class="p-4 rounded-xl bg-slate-900/90 border border-slate-700 space-y-3">
        <div class="flex items-center justify-between">
          <h4 class="text-xs font-extrabold text-amber-300 uppercase">🏁 Jalur Balapan Tim (Menara 1 → Menara 2 → Lord Boss)</h4>
          <span id="mpInfoJumlahTim" class="text-[11px] font-bold text-slate-400">0 Tim</span>
        </div>
        <div id="mpDaftarTim" class="space-y-2.5">
          <p class="text-xs text-slate-400 italic">Menunggu tim siswa bergabung dengan Kode Ruang di atas...</p>
        </div>
        <div id="mpBattleFeed" class="pt-2 border-t border-slate-800 text-[11px] text-cyan-300 font-semibold min-h-[20px]"></div>
      </div>

      <!-- AREA BERTARUNG SISWA (MUNCUL SAAT BALAPAN DIMULAI) -->
      <div id="mobaBattlePanel" class="hidden p-5 rounded-2xl bg-slate-900 border-2 border-indigo-500/50 space-y-4 relative overflow-hidden">
        <!-- Overlay Stun / Respawn -->
        <div id="mobaFreezeOverlay" class="hidden absolute inset-0 z-20 bg-slate-950/85 backdrop-blur-xs flex flex-col items-center justify-center p-4 text-center">
          <span id="mobaFreezeIkon" class="text-4xl mb-2">❄️</span>
          <p id="mobaFreezeJudul" class="text-base font-black text-cyan-300">TERBEKUKAN!</p>
          <p id="mobaFreezeDesc" class="text-xs text-slate-300 mt-1"></p>
        </div>

        <!-- Visual Hero vs Boss -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <!-- Status Hero -->
          <div class="p-3.5 rounded-xl bg-slate-800/90 border border-emerald-500/30">
            <div class="flex justify-between items-center text-xs font-extrabold mb-1.5">
              <span id="mobaHeroNama" class="text-emerald-300">⚔️ Panglima</span>
              <span id="mobaHeroHpText" class="text-white">100 / 100 HP</span>
            </div>
            <div class="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden">
              <div id="mobaHeroHpBar" class="h-full bg-emerald-500 transition-all duration-300" style="width:100%"></div>
            </div>
            <div class="flex justify-between items-center text-[11px] font-bold mt-2.5 mb-1">
              <span class="text-cyan-300">⚡ Mana Ultimate</span>
              <span id="mobaManaText" class="text-cyan-300">0%</span>
            </div>
            <div class="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
              <div id="mobaManaBar" class="h-full bg-cyan-400 transition-all duration-300" style="width:0%"></div>
            </div>
          </div>

          <!-- Status Boss -->
          <div id="mobaBossCard" class="p-3.5 rounded-xl bg-slate-800/90 border border-rose-500/40 transition">
            <div class="flex justify-between items-center text-xs font-extrabold mb-1.5">
              <span id="mobaBossNama" class="text-rose-300">🏰 Menara Disintegrasi</span>
              <span id="mobaBossHpText" class="text-white">300 / 300 HP</span>
            </div>
            <div class="w-full h-3 bg-slate-950 rounded-full overflow-hidden">
              <div id="mobaBossHpBar" class="h-full bg-gradient-to-r from-rose-600 to-amber-500 transition-all duration-300" style="width:100%"></div>
            </div>
            <div class="flex items-center justify-between mt-2.5 text-[11px] font-bold">
              <span id="mobaComboBadge" class="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300">🔥 Streak x0</span>
              <span id="mobaStageBadge" class="text-slate-300">Stage 1 / 3</span>
            </div>
          </div>
        </div>

        <!-- Tombol Skill Ultimate & Sabotase -->
        <div class="flex flex-wrap gap-2">
          <button id="btnMobaUlti" onclick="pakaiMobaUlti()" disabled class="flex-1 py-2 px-3 rounded-xl bg-slate-800 text-slate-500 text-xs font-extrabold cursor-not-allowed transition">
            🔥 ULTIMATE (-65 HP Boss)
          </button>
          <button id="btnMobaSabotase" onclick="pakaiMobaSabotase()" disabled class="flex-1 py-2 px-3 rounded-xl bg-slate-800 text-slate-500 text-xs font-extrabold cursor-not-allowed transition">
            ❄️ BEKUKAN PEMIMPIN (3s)
          </button>
        </div>

        <!-- Panel Serangan (Pertanyaan Cepat) -->
        <div class="p-4 rounded-xl bg-slate-950/80 border border-slate-700 space-y-3">
          <p id="mobaActionLog" class="text-xs font-bold text-amber-300 text-center">⚔️ Jawab cepat untuk menyerang Boss!</p>
          <h4 id="mobaTeksSoal" class="text-sm sm:text-base font-extrabold text-white leading-snug"></h4>
          <div id="mobaDaftarOpsi" class="grid grid-cols-1 sm:grid-cols-2 gap-2"></div>
        </div>
      </div>

      <!-- PODIUM KEMENANGAN -->
      <div id="mobaPodiumBox" class="hidden p-6 rounded-2xl bg-gradient-to-r from-amber-500/20 to-emerald-500/20 border border-amber-400/50 text-center space-y-2">
        <div class="text-4xl">🏆</div>
        <h4 id="mobaPodiumTitle" class="text-xl font-black text-amber-300">VICTORY!</h4>
        <p id="mobaPodiumDesc" class="text-xs sm:text-sm text-white"></p>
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
    alert("Library PeerJS belum termuat. Pastikan koneksi internet aktif lalu refresh (Ctrl + Shift + R).");
    return false;
  }
  return true;
}

// === HOST (KHUSUS GURU) ===
function buatRuangHostMP() {
  if (!isGuruMP()) return alert("Hanya Guru yang dapat menjadi Host Arena MOBA.");
  if (!pastikanPeerJSSiap()) return;
  bersihkanSesiMP();

  const kode = String(Math.floor(1000 + Math.random() * 9000));
  moba.mode = "host";
  moba.kodeRuang = kode;
  moba.teams = {};
  moba.feed = [];
  moba.berjalan = false;

  setStatusMP("🟡 Membuka Arena Host...");
  moba.peer = new Peer(MP_PREFIX + kode);

  moba.peer.on("open", () => {
    setStatusMP("🟢 Arena MOBA Host Aktif");
    document.getElementById("mpMenuAwal").classList.add("hidden");
    document.getElementById("mpArenaAktif").classList.remove("hidden");
    document.getElementById("mpTampilKode").innerText = kode;
    document.getElementById("mpBtnMulaiHost").classList.remove("hidden");
    renderRaceTracker([]);
  });

  moba.peer.on("connection", conn => {
    conn.on("data", data => tanganiPesanHostMOBA(conn, data));
    conn.on("close", () => {
      delete moba.teams[conn.peer];
      siarkanUpdateRace("Seorang tim keluar dari arena.");
    });
  });

  moba.peer.on("error", err => {
    setStatusMP("🔴 Gagal Terhubung");
    alert("Koneksi ruang terganggu (" + err.type + "). Coba klik Buka Arena lagi.");
  });
}

function ambilTimUrutMOBA() {
  return Object.values(moba.teams)
    .map(t => ({
      id: t.id,
      namaTim: t.namaTim,
      heroNama: t.heroNama,
      bossHp: t.bossHp,
      progres: Math.round(((MAX_BOSS_HP - t.bossHp) / MAX_BOSS_HP) * 100),
      stage: infoStageBoss(t.bossHp).num,
      streak: t.streak
    }))
    .sort((a, b) => a.bossHp - b.bossHp); // Boss HP paling sedikit = Peringkat 1
}

function kirimSemuaTim(payload) {
  Object.values(moba.teams).forEach(t => {
    if (t.conn && t.conn.open) t.conn.send(payload);
  });
}

function siarkanUpdateRace(eventText) {
  const list = ambilTimUrutMOBA();
  if (eventText) {
    moba.feed.unshift(eventText);
    if (moba.feed.length > 3) moba.feed.pop();
  }
  kirimSemuaTim({ type: "race_update", teams: list, feed: moba.feed[0] || "" });
  renderRaceTracker(list, moba.feed[0] || "");
}

function tanganiPesanHostMOBA(conn, data) {
  if (data.type === "join") {
    const heroInfo = daftarHeroMOBA[data.heroKey] || daftarHeroMOBA.panglima;
    moba.teams[conn.peer] = {
      id: conn.peer,
      namaTim: data.namaTim || "Tim SKI",
      heroNama: heroInfo.nama,
      bossHp: MAX_BOSS_HP,
      streak: 0,
      conn
    };
    siarkanUpdateRace(`⚔️ ${data.namaTim} (${heroInfo.nama}) memasuki arena!`);
  }

  if (data.type === "progress" && moba.berjalan) {
    const tim = moba.teams[conn.peer];
    if (!tim) return;
    tim.bossHp = Math.max(0, Number(data.bossHp));
    tim.streak = Number(data.streak || 0);
    siarkanUpdateRace(data.eventText || "");

    // Cek apakah tim ini menumbangkan Lord Boss pertama kali!
    if (tim.bossHp <= 0) {
      moba.berjalan = false;
      const listAkhir = ambilTimUrutMOBA();
      kirimSemuaTim({ type: "race_finish", winner: tim.namaTim, teams: listAkhir });
      tampilkanPodiumMOBA(tim.namaTim, listAkhir);
      const btn = document.getElementById("mpBtnMulaiHost");
      if (btn) {
        btn.classList.remove("hidden");
        btn.innerText = "🔄 Main Ronde Baru";
      }
    }
  }

  if (data.type === "sabotase" && moba.berjalan) {
    const pengirim = moba.teams[conn.peer];
    const urutan = ambilTimUrutMOBA();
    // Cari tim peringkat teratas selain pengirim
    const targetInfo = urutan.find(t => t.id !== conn.peer);
    if (targetInfo && moba.teams[targetInfo.id] && moba.teams[targetInfo.id].conn) {
      moba.teams[targetInfo.id].conn.send({ type: "kena_stun", dari: pengirim ? pengirim.namaTim : "Tim Lawan" });
      siarkanUpdateRace(`❄️ ${pengirim ? pengirim.namaTim : "Tim"} membekukan ${targetInfo.namaTim} selama 3 detik!`);
    }
  }
}

function mulaiBalapanHost() {
  if (!isGuruMP()) return;
  if (Object.keys(moba.teams).length === 0) {
    return alert("Belum ada tim siswa yang bergabung! Bagikan Kode Ruang " + moba.kodeRuang + " ke siswa dulu.");
  }
  moba.berjalan = true;
  moba.feed = [];
  Object.values(moba.teams).forEach(t => {
    t.bossHp = MAX_BOSS_HP;
    t.streak = 0;
  });

  document.getElementById("mobaPodiumBox").classList.add("hidden");
  document.getElementById("mpBtnMulaiHost").classList.add("hidden");

  const bankSoal = ambilSoalMP();
  kirimSemuaTim({ type: "start_race", soal: bankSoal });
  siarkanUpdateRace("🔥 BALAPAN DIMULAI! Hancurkan Menara 1 → Menara 2 → Lord Boss!");
}

// === CLIENT (SISWA BERTARUNG REAL-TIME) ===
function gabungRuangTimMP() {
  if (!pastikanPeerJSSiap()) return;
  const namaTim = document.getElementById("mpInputNamaTim").value.trim();
  const kode = document.getElementById("mpInputKode").value.trim().replace(/\s+/g, "");
  const heroDipilih = document.querySelector("input[name='pilihHeroMOBA']:checked");
  const heroKey = heroDipilih ? heroDipilih.value : "panglima";

  if (!namaTim) return alert("Isi Nama Tim terlebih dahulu.");
  if (kode.length < 4) return alert("Masukkan Kode Ruang 4 digit dari Guru.");

  bersihkanSesiMP();
  moba.mode = "client";
  moba.namaTim = namaTim;
  moba.kodeRuang = kode;
  moba.heroKey = heroKey;

  setStatusMP("🟡 Menghubungkan ke Arena " + kode + "...");
  moba.peer = new Peer();

  moba.peer.on("open", () => {
    const conn = moba.peer.connect(MP_PREFIX + kode, { reliable: true });
    moba.hostConn = conn;

    conn.on("open", () => {
      setStatusMP("🟢 Siap di Arena (" + namaTim + ")");
      document.getElementById("mpMenuAwal").classList.add("hidden");
      document.getElementById("mpArenaAktif").classList.remove("hidden");
      document.getElementById("mpTampilKode").innerText = kode;
      conn.send({ type: "join", namaTim, heroKey });
    });

    conn.on("data", data => tanganiPesanClientMOBA(data));

    conn.on("close", () => {
      setStatusMP("🔴 Terputus dari Host");
      alert("Arena telah ditutup oleh Guru.");
      keluarRuangMP();
    });
  });

  moba.peer.on("error", () => {
    setStatusMP("🔴 Ruang tidak ditemukan");
    alert("Kode Ruang " + kode + " tidak ditemukan. Pastikan Guru sudah membuka Arena MOBA.");
  });
}

function tanganiPesanClientMOBA(data) {
  if (data.type === "race_update") {
    renderRaceTracker(data.teams || [], data.feed || "");
  }
  if (data.type === "start_race") {
    mulaiPertarunganSiswa(data.soal || ambilSoalMP());
  }
  if (data.type === "kena_stun") {
    aktifkanFreezeLayar("❄️", "TERBEKUKAN OLEH " + (data.dari || "LAWAN").toUpperCase() + "!", 3);
  }
  if (data.type === "race_finish") {
    moba.berjalan = false;
    document.getElementById("mobaBattlePanel").classList.add("hidden");
    tampilkanPodiumMOBA(data.winner, data.teams || []);
    const menang = data.winner === moba.namaTim;
    if (typeof tambahXPSiswaAktif === "function") tambahXPSiswaAktif(menang ? 60 : 30);
  }
}

function mulaiPertarunganSiswa(bankSoal) {
  const hero = daftarHeroMOBA[moba.heroKey] || daftarHeroMOBA.panglima;
  moba.berjalan = true;
  moba.heroMaxHp = hero.maxHp;
  moba.heroHp = hero.maxHp;
  moba.bossHp = MAX_BOSS_HP;
  moba.mana = 0;
  moba.streak = 0;
  moba.antreanSoal = [...bankSoal].sort(() => Math.random() - 0.5);

  document.getElementById("mobaPodiumBox").classList.add("hidden");
  document.getElementById("mobaBattlePanel").classList.remove("hidden");
  document.getElementById("mobaHeroNama").innerText = `${hero.nama} (${moba.namaTim})`;
  perbaruiUIBattleSiswa();
  muatSoalMOBA();
}

function perbaruiUIBattleSiswa() {
  const stage = infoStageBoss(moba.bossHp);
  document.getElementById("mobaHeroHpText").innerText = `${Math.max(0, moba.heroHp)} / ${moba.heroMaxHp} HP`;
  document.getElementById("mobaHeroHpBar").style.width = `${Math.max(0, (moba.heroHp / moba.heroMaxHp) * 100)}%`;

  document.getElementById("mobaManaText").innerText = `${moba.mana}%`;
  document.getElementById("mobaManaBar").style.width = `${moba.mana}%`;

  document.getElementById("mobaBossNama").innerText = stage.nama;
  document.getElementById("mobaBossHpText").innerText = `${Math.max(0, moba.bossHp)} / ${MAX_BOSS_HP} HP`;
  document.getElementById("mobaBossHpBar").style.width = `${Math.max(0, (moba.bossHp / MAX_BOSS_HP) * 100)}%`;
  document.getElementById("mobaComboBadge").innerText = `🔥 Streak x${moba.streak}`;
  document.getElementById("mobaStageBadge").innerText = `Stage ${stage.num} / 3`;

  const siapUlti = moba.mana >= 100;
  const bUlti = document.getElementById("btnMobaUlti");
  const bSab = document.getElementById("btnMobaSabotase");
  bUlti.disabled = !siapUlti;
  bSab.disabled = !siapUlti;

  bUlti.className = siapUlti
    ? "flex-1 py-2 px-3 rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold hover:bg-amber-400 transition cursor-pointer shadow-lg"
    : "flex-1 py-2 px-3 rounded-xl bg-slate-800 text-slate-500 text-xs font-extrabold cursor-not-allowed";
  bSab.className = siapUlti
    ? "flex-1 py-2 px-3 rounded-xl bg-cyan-400 text-slate-950 text-xs font-extrabold hover:bg-cyan-300 transition cursor-pointer shadow-lg"
    : "flex-1 py-2 px-3 rounded-xl bg-slate-800 text-slate-500 text-xs font-extrabold cursor-not-allowed";
}

function muatSoalMOBA() {
  if (!moba.berjalan) return;
  if (moba.antreanSoal.length === 0) {
    moba.antreanSoal = [...ambilSoalMP()].sort(() => Math.random() - 0.5);
  }
  moba.soalAktif = moba.antreanSoal.pop();
  document.getElementById("mobaTeksSoal").innerText = moba.soalAktif.q;
  document.getElementById("mobaDaftarOpsi").innerHTML = moba.soalAktif.opsi.map((teks, i) => `
    <button onclick="serangBossMOBA(${i})" class="text-left p-3 rounded-xl bg-slate-800 hover:bg-indigo-600 border border-slate-700 text-xs sm:text-sm font-bold text-white transition">
      <span class="inline-block w-5 h-5 rounded bg-indigo-500/30 text-center text-xs mr-1.5">${String.fromCharCode(65 + i)}</span>
      ${teks}
    </button>
  `).join("");
}

function animasiHitBoss() {
  const card = document.getElementById("mobaBossCard");
  if (!card) return;
  card.classList.add("ring-2", "ring-amber-400", "scale-[0.98]");
  setTimeout(() => card.classList.remove("ring-2", "ring-amber-400", "scale-[0.98]"), 180);
}

function serangBossMOBA(idx) {
  if (!moba.berjalan || Date.now() < moba.stunSampai) return;
  const hero = daftarHeroMOBA[moba.heroKey] || daftarHeroMOBA.panglima;
  const logEl = document.getElementById("mobaActionLog");
  const stageSebelum = infoStageBoss(moba.bossHp).num;

  if (idx === moba.soalAktif.benar) {
    moba.streak++;
    const isCrit = moba.streak >= 3;
    const dmg = isCrit ? Math.round(hero.atk * 1.4) : hero.atk;
    moba.bossHp = Math.max(0, moba.bossHp - dmg);
    moba.mana = Math.min(100, moba.mana + hero.manaGain);
    animasiHitBoss();

    const stageSesudah = infoStageBoss(moba.bossHp).num;
    let eventText = "";
    if (moba.bossHp <= 0) {
      eventText = `🏆 ${moba.namaTim} MENUMBANGKAN LORD BOSS!`;
    } else if (stageSesudah > stageSebelum) {
      eventText = `💥 ${moba.namaTim} menghancurkan Stage ${stageSebelum} dan masuk ke Stage ${stageSesudah}!`;
    }

    logEl.className = "text-xs font-extrabold text-emerald-400 text-center";
    logEl.innerText = isCrit ? `💥 CRITICAL STREAK x${moba.streak}! -${dmg} HP Boss!` : `⚔️ Serangan tepat! -${dmg} HP Boss!`;
    kirimProgresKeHost(eventText);
  } else {
    moba.streak = 0;
    moba.heroHp -= 30;
    logEl.className = "text-xs font-extrabold text-rose-400 text-center";
    logEl.innerText = `❌ Meleset! Boss membalas seranganmu (-30 HP Hero)!`;

    if (moba.heroHp <= 0) {
      moba.heroHp = moba.heroMaxHp;
      aktifkanFreezeLayar("💀", "HERO TUMBANG — RESPAWN", 3);
    }
  }

  perbaruiUIBattleSiswa();
  if (moba.bossHp > 0) muatSoalMOBA();
}

function pakaiMobaUlti() {
  if (!moba.berjalan || moba.mana < 100 || Date.now() < moba.stunSampai) return;
  moba.mana = 0;
  moba.bossHp = Math.max(0, moba.bossHp - 65);
  animasiHitBoss();
  const logEl = document.getElementById("mobaActionLog");
  logEl.className = "text-xs font-black text-amber-300 text-center";
  logEl.innerText = "🔥 ULTIMATE AKTIF! Ledakan cahaya menghantam Boss (-65 HP)!";
  kirimProgresKeHost(`🔥 ${moba.namaTim} melancarkan ULTIMATE (-65 HP Boss)!`);
  perbaruiUIBattleSiswa();
}

function pakaiMobaSabotase() {
  if (!moba.berjalan || moba.mana < 100 || Date.now() < moba.stunSampai) return;
  moba.mana = 0;
  if (moba.hostConn && moba.hostConn.open) {
    moba.hostConn.send({ type: "sabotase" });
  }
  const logEl = document.getElementById("mobaActionLog");
  logEl.className = "text-xs font-black text-cyan-300 text-center";
  logEl.innerText = "❄️ SABOTASE DIKIRIM! Tim lawan teratas dibekukan 3 detik!";
  perbaruiUIBattleSiswa();
}

function kirimProgresKeHost(eventText) {
  if (moba.hostConn && moba.hostConn.open) {
    moba.hostConn.send({
      type: "progress",
      bossHp: moba.bossHp,
      streak: moba.streak,
      eventText
    });
  }
}

function aktifkanFreezeLayar(ikon, judul, detik) {
  clearInterval(moba.stunTimerInt);
  moba.stunSampai = Date.now() + detik * 1000;
  let sisa = detik;

  const overlay = document.getElementById("mobaFreezeOverlay");
  document.getElementById("mobaFreezeIkon").innerText = ikon;
  document.getElementById("mobaFreezeJudul").innerText = judul;
  document.getElementById("mobaFreezeDesc").innerText = `Lanjut bertarung dalam ${sisa} detik...`;
  overlay.classList.remove("hidden");

  moba.stunTimerInt = setInterval(() => {
    sisa--;
    if (sisa <= 0) {
      clearInterval(moba.stunTimerInt);
      overlay.classList.add("hidden");
    } else {
      document.getElementById("mobaFreezeDesc").innerText = `Lanjut bertarung dalam ${sisa} detik...`;
    }
  }, 1000);
}

function renderRaceTracker(teams, feedText) {
  const wadah = document.getElementById("mpDaftarTim");
  const info = document.getElementById("mpInfoJumlahTim");
  const feedEl = document.getElementById("mpBattleFeed");
  if (info) info.innerText = `${teams.length} Tim`;
  if (feedEl && feedText) feedEl.innerText = feedText;
  if (!wadah) return;

  if (teams.length === 0) {
    wadah.innerHTML = `<p class="text-xs text-slate-400 italic">Menunggu tim siswa bergabung dengan Kode Ruang di atas...</p>`;
    return;
  }

  wadah.innerHTML = teams.map((t, idx) => {
    const medali = idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `#${idx + 1}`;
    const st = infoStageBoss(t.bossHp);
    return `
      <div class="p-3 rounded-xl bg-slate-800/90 border ${idx === 0 ? "border-amber-400/60" : "border-slate-700"} space-y-1.5">
        <div class="flex items-center justify-between gap-2 text-xs">
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="font-black">${medali}</span>
            <span class="font-extrabold text-white truncate">${t.namaTim}</span>
            <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-700 text-slate-200">${t.heroNama}</span>
          </div>
          <span class="text-[11px] font-bold ${t.bossHp <= 0 ? "text-emerald-400" : "text-amber-300"} shrink-0">
            ${t.bossHp <= 0 ? "🏆 BOSS TUMBANG!" : `${st.ikon} Sisa ${t.bossHp} HP`}
          </span>
        </div>
        <!-- Jalur Balapan Visual -->
        <div class="relative w-full h-3 bg-slate-950 rounded-full overflow-hidden">
          <div class="h-full bg-gradient-to-r from-indigo-500 via-emerald-400 to-amber-400 transition-all duration-300" style="width:${Math.max(4, t.progres)}%"></div>
        </div>
      </div>
    `;
  }).join("");
}

function tampilkanPodiumMOBA(winner, teams) {
  renderRaceTracker(teams, `🏆 VICTORY! ${winner} menumbangkan Lord Boss pertama kali!`);
  const box = document.getElementById("mobaPodiumBox");
  if (!box) return;
  box.classList.remove("hidden");
  document.getElementById("mobaPodiumTitle").innerText = `🏆 VICTORY — ${winner.toUpperCase()}!`;
  document.getElementById("mobaPodiumDesc").innerText = `${winner} menjadi tim tercepat yang menghancurkan Menara 1, Menara 2, dan Lord Boss! Juara meraih +60 XP & tim peserta +30 XP.`;
}

function bersihkanSesiMP() {
  clearInterval(moba.stunTimerInt);
  if (moba.peer) {
    try { moba.peer.destroy(); } catch (e) {}
  }
  moba.peer = null;
  moba.hostConn = null;
  moba.teams = {};
  moba.berjalan = false;
}

function keluarRuangMP() {
  bersihkanSesiMP();
  renderMultiplayerUI();
}

// === KONTROL GURU ===
function tambahSoalMPGuru() {
  if (!isGuruMP()) return;
  const q = prompt("Masukkan soal baru untuk MOBA Boss Race:");
  if (!q) return;
  const a = prompt("Opsi A:") || "Opsi A";
  const b = prompt("Opsi B:") || "Opsi B";
  const c = prompt("Opsi C:") || "Opsi C";
  const d = prompt("Opsi D:") || "Opsi D";
  const benar = Number(prompt("Jawaban benar (0=A, 1=B, 2=C, 3=D):", "0")) || 0;

  const daftar = ambilSoalMP();
  daftar.push({ q: q.trim(), opsi: [a.trim(), b.trim(), c.trim(), d.trim()], benar: Math.min(3, Math.max(0, benar)) });
  localStorage.setItem(KEY_MP_SOAL, JSON.stringify(daftar));
  alert("Soal berhasil ditambahkan ke Arena MOBA!");
  renderMultiplayerUI();
}

function toggleKunciMPGuru() {
  if (!isGuruMP()) return;
  localStorage.setItem(KEY_MP_LOCK, String(!isMPDikunci()));
  renderMultiplayerUI();
}

const _prevTerapkanPeranMOBA = window.terapkanPeranUser;
if (typeof _prevTerapkanPeranMOBA === "function") {
  window.terapkanPeranUser = function (user) {
    _prevTerapkanPeranMOBA(user);
    pasangWadahMultiplayer();
    renderMultiplayerUI();
  };
}

document.addEventListener("DOMContentLoaded", () => {
  pasangWadahMultiplayer();
});