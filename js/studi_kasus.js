// === STUDI KASUS 15 PERTEMUAN (DI TAB AKTIVITAS & TTS) ===
const KEY_KASUS_15_V2 = "leamoo_kasus15_v2";
const KEY_KASUS_DONE_V2 = "leamoo_kasus_done_v2";

const dataAwalKasus15 = [
  {
    id: 1, minggu: "Minggu 1", judul: "Kodifikasi Mushaf Al-Qur'an (Khulafaur Rasyidin)", terkunci: false,
    skenario: "Wilayah Islam meluas hingga luar Arab dan muncul perselisihan antar-pasukan soal dialek bacaan Al-Qur'an. Sebagai penasihat Khalifah Utsman bin Affan, langkah paling strategis adalah...",
    opsi: [
      { teks: "Membentuk tim kodifikasi resmi dari para sahabat penghafal Al-Qur'an untuk menyeragamkan mushaf standar.", benar: true, umpan: "Tepat! Penyeragaman Mushaf Utsmani menjaga keaslian wahyu dan mencegah perpecahan umat." },
      { teks: "Melarang penduduk non-Arab membaca Al-Qur'an di wilayah perbatasan.", benar: false, umpan: "Kurang tepat. Al-Qur'an bersifat universal untuk seluruh umat manusia." },
      { teks: "Membiarkan setiap daerah membuat versi bacaan sendiri tanpa standar.", benar: false, umpan: "Berisiko memicu perbedaan teks dan konflik berkepanjangan." }
    ]
  },
  {
    id: 2, minggu: "Minggu 2", judul: "Kemandirian Ekonomi & Birokrasi (Umayyah Damaskus)", terkunci: false,
    skenario: "Administrasi negara masih memakai bahasa Romawi/Persia dan mata uang asing sehingga rentan tekanan politik. Kebijakan terbaik bagi Khalifah Abdul Malik bin Marwan adalah...",
    opsi: [
      { teks: "Melakukan arabisasi administrasi negara dan mencetak mata uang dinar Islam sendiri.", benar: true, umpan: "Tepat! Kebijakan ini memperkuat kedaulatan ekonomi dan identitas kekhalifahan." },
      { teks: "Menghentikan seluruh perdagangan dengan negara tetangga.", benar: false, umpan: "Isolasi ekonomi justru melemahkan pemasukan negara." },
      { teks: "Mempertahankan mata uang Bizantium selamanya demi kemudahan.", benar: false, umpan: "Ketergantungan moneter membuat kedaulatan politik rentan." }
    ]
  },
  {
    id: 3, minggu: "Minggu 3", judul: "Pusat Ilmu di Masyarakat Majemuk (Umayyah Andalusia)", terkunci: false,
    skenario: "Cordoba dihuni masyarakat Muslim, Kristen, dan Yahudi. Sebagai penguasa Umayyah Andalusia, cara terbaik membangun peradaban unggul adalah...",
    opsi: [
      { teks: "Membuka perpustakaan, mendanai riset, dan mendorong kolaborasi ilmuwan lintas agama secara toleran.", benar: true, umpan: "Tepat! Toleransi intelektual menjadikan Cordoba mercusuar ilmu pengetahuan Eropa." },
      { teks: "Menutup akses pendidikan bagi kelompok minoritas.", benar: false, umpan: "Diskriminasi menghambat pertumbuhan ilmu pengetahuan." },
      { teks: "Memangkas anggaran perpustakaan demi fokus membangun benteng perang saja.", benar: false, umpan: "Kekuatan militer tanpa ilmu tidak akan melahirkan peradaban besar." }
    ]
  },
  {
    id: 4, minggu: "Minggu 4", judul: "Mengelola Warisan Ilmu di Baitul Hikmah (Abbasiyah)", terkunci: false,
    skenario: "Ratusan manuskrip sains Yunani, Persia, dan India masuk ke Baghdad. Kebijakan paling visioner bagi Khalifah al-Ma'mun adalah...",
    opsi: [
      { teks: "Menerjemahkan, mengkritisi secara empiris, dan mengembangkannya menjadi disiplin ilmu baru.", benar: true, umpan: "Tepat! Sikap kritis-kreatif inilah yang melahirkan Zaman Keemasan Islam." },
      { teks: "Menolak seluruh buku dari luar Arab karena dianggap tidak bermanfaat.", benar: false, umpan: "Sikap tertutup terhadap ilmu membuat peradaban tertinggal." },
      { teks: "Menyimpan manuskrip secara rahasia agar tidak dibaca ilmuwan.", benar: false, umpan: "Ilmu hanya berkembang jika dibuka untuk dikaji dan diuji bersama." }
    ]
  },
  {
    id: 5, minggu: "Minggu 5", judul: "Menerapkan Metode Ilmiah (Ilmuwan Era Abbasiyah)", terkunci: false,
    skenario: "Muncul perdebatan teori optik dan pengobatan yang hanya berdasar dugaan tanpa bukti nyata. Sebagai murid Ibnu al-Haitsam dan Ibnu Sina, pendekatan yang harus ditempuh adalah...",
    opsi: [
      { teks: "Melakukan observasi klinis dan eksperimen terukur sebelum menarik kesimpulan ilmiah.", benar: true, umpan: "Tepat! Metode eksperimental empiris adalah warisan terbesar ilmuwan Muslim bagi sains modern." },
      { teks: "Mengikuti pendapat tokoh lama tanpa perlu menguji kebenarannya.", benar: false, umpan: "Taklid buta dalam sains menghambat lahirnya penemuan baru." },
      { teks: "Menentukan kebenaran teori berdasarkan suara terbanyak semata.", benar: false, umpan: "Kebenaran sains harus dibuktikan melalui data dan eksperimen." }
    ]
  },
  {
    id: 6, minggu: "Minggu 6", judul: "Lembaga Pendidikan Berkelanjutan (Dinasti Fatimiyah)", terkunci: false,
    skenario: "Kota baru Kairo membutuhkan institusi yang tidak sekadar tempat ibadah, tetapi juga pencetak ulama dan intelektual lintas generasi. Solusi terbaik adalah...",
    opsi: [
      { teks: "Mendirikan Masjid-Universitas (Al-Azhar) lengkap dengan perpustakaan dan sistem wakaf beasiswa.", benar: true, umpan: "Tepat! Model wakaf pendidikan membuat Al-Azhar bertahan lebih dari 1.000 tahun." },
      { teks: "Hanya membangun istana megah tanpa fasilitas pendidikan publik.", benar: false, umpan: "Istana bisa runtuh, sedangkan lembaga pendidikan mewariskan peradaban." },
      { teks: "Membatasi pendidikan hanya untuk kalangan keluarga bangsawan.", benar: false, umpan: "Eksklusivitas menghambat lahirnya ulama besar dari berbagai lapisan masyarakat." }
    ]
  },
  {
    id: 7, minggu: "Minggu 7", judul: "Etika Kemenangan di Yerusalem (Dinasti Ayyubiyah)", terkunci: false,
    skenario: "Pasukanmu berhasil membebaskan Yerusalem (1187 M) setelah sebelumnya warga Muslim pernah dibantai pada Perang Salib I. Sebagai Shalahuddin al-Ayyubi, keputusan terbaik adalah...",
    opsi: [
      { teks: "Menjamin keselamatan warga sipil, melarang balas dendam, dan melindungi tempat ibadah lintas agama.", benar: true, umpan: "Tepat! Sikap ksatria ini membuat dunia menghormati etika kemanusiaan dalam Islam." },
      { teks: "Melakukan pembalasan setimpal terhadap seluruh penduduk kota.", benar: false, umpan: "Balas dendam bertentangan dengan akhlak Islam dan memicu siklus kebencian." },
      { teks: "Menghancurkan seluruh situs ibadah bersejarah di dalam kota.", benar: false, umpan: "Merusak rumah ibadah dilarang keras dalam etika perang Islam." }
    ]
  },
  {
    id: 8, minggu: "Minggu 8", judul: "Mencegah Keruntuhan Akibat Disintegrasi (Refleksi 1258 M)", terkunci: false,
    skenario: "Pasukan Mongol pimpinan Hulagu Khan kian dekat ke Baghdad, sementara para pejabat istana sibuk berkonflik sektarian. Pelajaran strategis utama untuk menyelamatkan negara adalah...",
    opsi: [
      { teks: "Menghentikan konflik internal, menyatukan barisan antar-wilayah, dan memperkuat pertahanan serta diplomasi.", benar: true, umpan: "Tepat! Runtuhnya Baghdad membuktikan bahwa perpecahan internal jauh lebih mematikan daripada musuh luar." },
      { teks: "Membiarkan konflik internal berjalan selama istana masih aman.", benar: false, umpan: "Pengabaian konflik elit mempercepat kehancuran pusat negara." },
      { teks: "Menyerahkan keamanan kota sepenuhnya pada keberuntungan.", benar: false, umpan: "Ketahanan peradaban menuntut perencanaan matang dan persatuan." }
    ]
  },
  {
    id: 9, minggu: "Minggu 9", judul: "Menghadapi Ultimatum Mongol (Dinasti Mamluk)", terkunci: false,
    skenario: "Utusan Mongol menuntut Mesir menyerah tanpa syarat setelah Baghdad hancur. Sebagai Sultan Qutuz dan Panglima Baibars, strategi paling tepat adalah...",
    opsi: [
      { teks: "Menyatukan pasukan yang disiplin, menyusun taktik penyergapan di lembah Ain Jalut, dan menyerang lebih dulu.", benar: true, umpan: "Tepat! Taktik cerdas di Ain Jalut (1260 M) mematahkan mitos tak terkalahkannya pasukan Mongol." },
      { teks: "Menyerah tanpa perlawanan demi menghindari pertempuran.", benar: false, umpan: "Menyerah hanya membuka jalan kehancuran Mesir dan Tanah Suci." },
      { teks: "Menunggu musuh menghancurkan wilayah Syam tanpa persiapan.", benar: false, umpan: "Sikap pasif memberi keuntungan penuh kepada pasukan Mongol." }
    ]
  },
  {
    id: 10, minggu: "Minggu 10", judul: "Mengelola Wilayah Lintas Tiga Benua (Turki Utsmani)", terkunci: false,
    skenario: "Pasca penaklukan Konstantinopel (1453 M), wilayah Utsmani mencakup beragam etnis dan agama di Eropa, Asia, dan Afrika. Sistem tata kelola paling stabil adalah...",
    opsi: [
      { teks: "Menerapkan sistem Millet yang memberi otonomi hukum, agama, dan sosial bagi komunitas non-Muslim.", benar: true, umpan: "Tepat! Sistem Millet menjaga stabilitas imperium Utsmani selama berabad-abad." },
      { teks: "Memaksa seluruh penduduk mengubah bahasa dan adat dalam sekejap.", benar: false, umpan: "Pemaksaan budaya justru memicu pemberontakan di banyak provinsi." },
      { teks: "Menghapus hukum tertulis dan memerintah tanpa undang-undang baku.", benar: false, umpan: "Negara besar membutuhkan kodifikasi hukum (seperti Qanun) agar adil." }
    ]
  },
  {
    id: 11, minggu: "Minggu 11", judul: "Identitas Budaya & Ekonomi Global (Dinasti Safawi)", terkunci: false,
    skenario: "Shah Abbas I ingin menjadikan Isfahan pusat diplomasi dan ekonomi dunia yang disegani. Kebijakan paling efektif adalah...",
    opsi: [
      { teks: "Menata arsitektur kota secara terpadu, memajukan industri seni/karpet, dan membuka jalur dagang internasional.", benar: true, umpan: "Tepat! Strategi ini membuat Isfahan dijuluki 'Nisf-e Jahan' (Separuh Dunia)." },
      { teks: "Menutup jalur dagang Jalur Sutra dari pedagang asing.", benar: false, umpan: "Menutup perdagangan akan mematikan perekonomian kota." },
      { teks: "Mengabaikan seni, arsitektur, dan pendidikan filsafat.", benar: false, umpan: "Kemajuan budaya dan ilmu adalah daya tarik utama peradaban Safawi." }
    ]
  },
  {
    id: 12, minggu: "Minggu 12", judul: "Memimpin Masyarakat Majemuk (Dinasti Mughal)", terkunci: false,
    skenario: "Di India, mayoritas penduduk beragama Hindu sedangkan penguasa Mughal beragama Islam. Kebijakan paling bijak seperti yang ditempuh Sultan Akbar adalah...",
    opsi: [
      { teks: "Menerapkan kepemimpinan inklusif (Sulh-i Kul), menjamin kebebasan beribadah, dan melibatkan tokoh lintas agama.", benar: true, umpan: "Tepat! Pendekatan inklusif menciptakan stabilitas politik dan kemakmuran sosial." },
      { teks: "Menaikkan pajak secara ekstrem khusus bagi penduduk lokal.", benar: false, umpan: "Kebijakan diskriminatif memicu ketidakstabilan dan pemberontakan." },
      { teks: "Melarang dialog antar-pemuka agama di wilayah kerajaan.", benar: false, umpan: "Dialog yang sehat justru mencegah kesalahpahaman sosial." }
    ]
  },
  {
    id: 13, minggu: "Minggu 13", judul: "Strategi Dakwah Maritim Nusantara (Pasai & Aceh)", terkunci: false,
    skenario: "Sebagai ulama dan pedagang Muslim yang tiba di pelabuhan Sumatera abad ke-13 hingga ke-16, cara paling efektif menyebarkan Islam adalah...",
    opsi: [
      { teks: "Menunjukkan akhlak jujur dalam berdagang, membangun dayah/pesantren, dan menulis kitab berbahasa Melayu-Jawi.", benar: true, umpan: "Tepat! Dakwah damai dan literasi keilmuan membuat Islam diterima luas di Nusantara." },
      { teks: "Menggunakan paksaan bersenjata terhadap penduduk pesisir.", benar: false, umpan: "Sejarah mencatat Islam masuk ke Nusantara secara damai, bukan paksaan." },
      { teks: "Menolak berinteraksi dengan masyarakat lokal.", benar: false, umpan: "Dakwah membutuhkan komunikasi hangat dan keteladanan di tengah masyarakat." }
    ]
  },
  {
    id: 14, minggu: "Minggu 14", judul: "Dakwah Kultural di Jawa (Demak & Wali Songo)", terkunci: false,
    skenario: "Masyarakat Jawa memiliki tradisi seni wayang dan tembang yang sangat mengakar. Strategi dakwah paling bijak ala Wali Songo adalah...",
    opsi: [
      { teks: "Melakukan akulturasi budaya: mengisi wayang, tembang, dan arsitektur masjid dengan nilai tauhid secara santun.", benar: true, umpan: "Tepat! Akulturasi kultural membuat Islam menyatu harmonis dengan masyarakat Jawa." },
      { teks: "Menghapus seluruh tradisi lokal secara kasar dan mendadak.", benar: false, umpan: "Pendekatan konfrontatif justru menimbulkan penolakan masyarakat." },
      { teks: "Mengubah ajaran pokok akidah agar sama persis dengan kepercayaan lama.", benar: false, umpan: "Akulturasi tetap menjaga kemurnian tauhid sambil merangkul bentuk budaya yang baik." }
    ]
  },
  {
    id: 15, minggu: "Minggu 15", judul: "Menjawab Tantangan Modernitas (Era Pembaruan Islam)", terkunci: false,
    skenario: "Umat Islam menghadapi ketertinggalan pendidikan dan tekanan kolonialisme. Langkah pembaruan (tajdid) paling berdampak seperti K.H. Ahmad Dahlan & K.H. Hasyim Asy'ari adalah...",
    opsi: [
      { teks: "Memperkuat pendidikan Islam modern dan pesantren, memadukan ilmu agama dengan sains, serta membangun organisasi umat.", benar: true, umpan: "Tepat! Sinergi pendidikan, keulamaan, dan organisasi menjadi kunci kebangkitan umat dan bangsa." },
      { teks: "Menolak seluruh ilmu pengetahuan modern karena dianggap berasal dari Barat.", benar: false, umpan: "Sains modern banyak berakar dari peradaban Islam klasik dan wajib dikuasai kembali." },
      { teks: "Bercerai-berai tanpa membangun lembaga pendidikan bersama.", benar: false, umpan: "Perjuangan kemajuan umat membutuhkan gerakan kolektif yang terorganisir." }
    ]
  }
];

let skAktifIdx = 0;

function isGuruKasus() {
  const u = JSON.parse(localStorage.getItem("leamoo_user_v1")) || null;
  return u ? u.role === "guru" : (typeof state !== "undefined" && state.role === "guru");
}

function ambilDaftarKasus() {
  const saved = JSON.parse(localStorage.getItem(KEY_KASUS_15_V2));
  if (saved && Array.isArray(saved) && saved.length === 15) return saved;
  localStorage.setItem(KEY_KASUS_15_V2, JSON.stringify(dataAwalKasus15));
  return JSON.parse(JSON.stringify(dataAwalKasus15));
}

function simpanDaftarKasus(daftar) {
  localStorage.setItem(KEY_KASUS_15_V2, JSON.stringify(daftar));
}

function ambilKasusSelesaiUser() {
  const u = JSON.parse(localStorage.getItem("leamoo_user_v1")) || { email: "tamu" };
  const semua = JSON.parse(localStorage.getItem(KEY_KASUS_DONE_V2)) || {};
  return semua[u.email] || {};
}

function tandaiKasusSelesaiUser(kasusId) {
  const u = JSON.parse(localStorage.getItem("leamoo_user_v1")) || { email: "tamu" };
  const semua = JSON.parse(localStorage.getItem(KEY_KASUS_DONE_V2)) || {};
  if (!semua[u.email]) semua[u.email] = {};
  const baruPertama = !semua[u.email][kasusId];
  semua[u.email][kasusId] = true;
  localStorage.setItem(KEY_KASUS_DONE_V2, JSON.stringify(semua));
  return baruPertama;
}

function renderStudiKasusTabAktivitas() {
  const wadah = document.getElementById("sub-kasus");
  if (!wadah) return;

  const isGuru = isGuruKasus();
  const daftar = ambilDaftarKasus();
  const selesaiMap = ambilKasusSelesaiUser();
  const k = daftar[skAktifIdx] || daftar[0];
  const terkunciSiswa = k.terkunci && !isGuru;
  const jumlahSelesai = Object.keys(selesaiMap).length;

  const tombolMinggu = daftar.map((item, i) => {
    const done = Boolean(selesaiMap[item.id]);
    return `
      <button onclick="pilihStudiKasus(${i})" class="px-2.5 py-1.5 rounded-lg text-xs font-bold transition ${
        i === skAktifIdx
          ? "bg-indigo-600 text-white shadow-xs"
          : item.terkunci
          ? "bg-slate-200 text-slate-500"
          : done
          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
          : "bg-slate-100 text-slate-700 hover:bg-indigo-50"
      }">
        ${item.terkunci ? "🔒 " : done ? "✓ " : ""}M${i + 1}
      </button>
    `;
  }).join("");

  wadah.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
      <div>
        <span class="text-xs font-bold px-2.5 py-1 rounded-md bg-amber-50 text-amber-700">
          Studi Kasus 15 Pertemuan (${jumlahSelesai}/15 Selesai • +20 XP/Kasus)
        </span>
        <h3 class="text-base sm:text-lg font-extrabold text-slate-900 mt-2">${k.minggu}: ${k.judul}</h3>
      </div>
      ${isGuru ? `
        <div class="flex flex-wrap gap-1.5">
          <button onclick="editStudiKasusGuru(${skAktifIdx})" class="px-3 py-1.5 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold hover:bg-amber-200">✏️ Edit Kasus</button>
          <button onclick="toggleKunciStudiKasus(${skAktifIdx})" class="px-3 py-1.5 rounded-lg text-xs font-bold ${k.terkunci ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}">
            ${k.terkunci ? "🔓 Buka Kasus" : "🔒 Tutup Kasus"}
          </button>
          <button onclick="aturSemuaStudiKasus(false)" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-bold">🔓 Buka Semua</button>
          <button onclick="aturSemuaStudiKasus(true)" class="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-[11px] font-bold">🔒 Tutup Semua</button>
        </div>` : ""}
    </div>

    <div class="flex flex-wrap gap-1.5 mb-4">${tombolMinggu}</div>

    ${terkunciSiswa ? `
      <div class="p-7 rounded-2xl bg-slate-100 border border-slate-200 text-center">
        <span class="text-3xl">🔒</span>
        <p class="text-sm font-bold text-slate-700 mt-2">Studi Kasus ${k.minggu} sedang ditutup oleh Guru.</p>
        <p class="text-xs text-slate-500 mt-1">Pilih pertemuan lain yang terbuka atau tunggu Guru membukanya.</p>
      </div>
    ` : `
      <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
        <b>Skenario:</b> ${k.skenario}
      </div>
      <div class="space-y-2.5">
        ${k.opsi.map((op, i) => `
          <button onclick="jawabStudiKasus(${skAktifIdx}, ${i})" class="w-full text-left p-3.5 rounded-xl border border-slate-200 bg-white hover:border-indigo-500 hover:bg-indigo-50 text-xs sm:text-sm font-medium transition">
            <b>${String.fromCharCode(65 + i)}.</b> ${op.teks}
            ${isGuru && op.benar ? `<span class="ml-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700">✓ Jawaban Tepat</span>` : ""}
          </button>
        `).join("")}
      </div>
      <div id="hasilStudiKasusBox" class="hidden mt-4 p-4 rounded-xl text-xs sm:text-sm font-semibold"></div>
    `}
  `;
}

function pilihStudiKasus(idx) {
  skAktifIdx = idx;
  renderStudiKasusTabAktivitas();
}

function jawabStudiKasus(idxKasus, idxOpsi) {
  const daftar = ambilDaftarKasus();
  const k = daftar[idxKasus];
  const op = k.opsi[idxOpsi];
  const box = document.getElementById("hasilStudiKasusBox");
  if (!box) return;

  box.classList.remove("hidden");
  if (op.benar) {
    const baruPertama = tandaiKasusSelesaiUser(k.id);
    if (baruPertama) {
      if (typeof state !== "undefined") {
        state.xp += 20;
        if (typeof saveState === "function") saveState();
      }
    }
    const pesan = `✅ ${op.umpan}${baruPertama ? " (+20 XP 🎉)" : ""}`;
    renderStudiKasusTabAktivitas();
    const boxBaru = document.getElementById("hasilStudiKasusBox");
    if (boxBaru) {
      boxBaru.className = "mt-4 p-4 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-50 border border-emerald-200 text-emerald-800";
      boxBaru.innerText = pesan;
    }
  } else {
    box.className = "mt-4 p-4 rounded-xl text-xs sm:text-sm font-semibold bg-rose-50 border border-rose-200 text-rose-800";
    box.innerText = `❌ ${op.umpan}`;
  }
}

function editStudiKasusGuru(idx) {
  if (!isGuruKasus()) return alert("Hanya Guru yang dapat mengedit Studi Kasus.");
  const daftar = ambilDaftarKasus();
  const k = daftar[idx];

  const judul = prompt("Edit Judul Studi Kasus:", k.judul);
  if (judul === null) return;
  const skenario = prompt("Edit Skenario Kasus:", k.skenario);
  if (skenario === null) return;
  const opA = prompt("Edit Opsi A (Jawaban Benar):", k.opsi[0].teks);
  if (opA === null) return;
  const opB = prompt("Edit Opsi B:", k.opsi[1].teks);
  if (opB === null) return;
  const opC = prompt("Edit Opsi C:", k.opsi[2].teks);
  if (opC === null) return;

  daftar[idx].judul = judul.trim() || k.judul;
  daftar[idx].skenario = skenario.trim() || k.skenario;
  daftar[idx].opsi[0].teks = opA.trim() || k.opsi[0].teks;
  daftar[idx].opsi[1].teks = opB.trim() || k.opsi[1].teks;
  daftar[idx].opsi[2].teks = opC.trim() || k.opsi[2].teks;

  simpanDaftarKasus(daftar);
  renderStudiKasusTabAktivitas();
}

function toggleKunciStudiKasus(idx) {
  if (!isGuruKasus()) return;
  const daftar = ambilDaftarKasus();
  daftar[idx].terkunci = !daftar[idx].terkunci;
  simpanDaftarKasus(daftar);
  renderStudiKasusTabAktivitas();
}

function aturSemuaStudiKasus(kunci) {
  if (!isGuruKasus()) return;
  if (!confirm(kunci ? "Tutup semua 15 Studi Kasus untuk siswa?" : "Buka semua 15 Studi Kasus untuk siswa?")) return;
  const daftar = ambilDaftarKasus().map(item => ({ ...item, terkunci: kunci }));
  simpanDaftarKasus(daftar);
  renderStudiKasusTabAktivitas();
}

// Timpa renderer lama dan pastikan selalu sinkron saat ganti sub-tab
window.renderKasus15 = renderStudiKasusTabAktivitas;

document.addEventListener("DOMContentLoaded", () => {
  renderStudiKasusTabAktivitas();
  const btnKasus = document.getElementById("btn-sub-kasus");
  if (btnKasus) {
    btnKasus.addEventListener("click", renderStudiKasusTabAktivitas);
  }
});