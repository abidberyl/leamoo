// === KUIS 15 PERTEMUAN x 10 SOAL (TOTAL 150 SOAL) ===
const KEY_KUIS_15 = "leamoo_kuis15_v1";
const KEY_SKOR_KUIS = "leamoo_skor_kuis_v1";

// Format ringkas: [pertanyaan, [opsiA, opsiB, opsiC, opsiD], indexBenar]
const rawKuis15 = [
  {
    id: 1, minggu: "Minggu 1", judul: "Khulafaur Rasyidin (632–661 M)", terkunci: false,
    soal: [
      ["Prinsip utama pemilihan pemimpin pada masa Khulafaur Rasyidin adalah...", ["Syura (musyawarah) dan baiat umat", "Pewarisan takhta turun-temurun", "Penunjukan oleh gubernur provinsi", "Undian antar suku Arab"], 0],
      ["Khalifah pertama yang memimpin umat Islam setelah wafatnya Rasulullah SAW adalah...", ["Umar bin Khattab", "Abu Bakar ash-Shiddiq", "Utsman bin Affan", "Ali bin Abi Thalib"], 1],
      ["Perang melawan kaum murtad dan nabi palsu pada masa Abu Bakar disebut...", ["Perang Jamal", "Perang Riddah", "Perang Shiffin", "Perang Hunain"], 1],
      ["Tokoh sahabat yang mengusulkan pengumpulan Al-Qur'an pertama kali pada masa Abu Bakar adalah...", ["Zaid bin Tsabit", "Umar bin Khattab", "Muawiyah", "Amr bin Ash"], 1],
      ["Lembaga administrasi militer yang dibentuk pada masa Khalifah Umar bin Khattab adalah...", ["Baitul Hikmah", "Diwan al-Jund", "Darul Arqam", "Qadhi al-Qudhat"], 1],
      ["Penetapan kalender Hijriah secara resmi dilakukan pada masa kepemimpinan...", ["Abu Bakar ash-Shiddiq", "Umar bin Khattab", "Utsman bin Affan", "Ali bin Abi Thalib"], 1],
      ["Alasan strategis Khalifah Utsman bin Affan menyeragamkan Mushaf Al-Qur'an adalah...", ["Mencegah perbedaan dialek bacaan dan perpecahan umat", "Mengganti bahasa Arab ke bahasa Persia", "Menghapus surah-surah Makkiyah", "Mengurangi jumlah halaman mushaf"], 0],
      ["Armada angkatan laut Islam pertama kali dibangun secara resmi pada masa...", ["Abu Bakar ash-Shiddiq", "Umar bin Khattab", "Utsman bin Affan", "Ali bin Abi Thalib"], 2],
      ["Pusat pemerintahan Islam dipindahkan dari Madinah ke Kufah pada masa Khalifah...", ["Abu Bakar", "Umar bin Khattab", "Utsman bin Affan", "Ali bin Abi Thalib"], 3],
      ["Peristiwa arbitrase (tahkim) yang menandai konflik politik akhir era Khulafaur Rasyidin terjadi dalam...", ["Perang Yarmuk", "Perang Qadisiyah", "Perang Shiffin", "Perang Badar"], 2]
    ]
  },
  {
    id: 2, minggu: "Minggu 2", judul: "Dinasti Umayyah di Damaskus (661–750 M)", terkunci: false,
    soal: [
      ["Pendiri Dinasti Umayyah di Damaskus pada tahun 661 M adalah...", ["Abdul Malik bin Marwan", "Muawiyah bin Abi Sufyan", "Walid bin Abdul Malik", "Umar bin Abdul Aziz"], 1],
      ["Perubahan sistem pemerintahan paling mendasar pada era Dinasti Umayyah adalah...", ["Dari syura menjadi monarki herediter", "Dari monarki menjadi republik", "Penghapusan jabatan gubernur", "Pemisahan total agama dan hukum"], 0],
      ["Ibu kota pemerintahan Dinasti Umayyah periode pertama berada di...", ["Madinah", "Baghdad", "Damaskus", "Kairo"], 2],
      ["Khalifah Umayyah yang melakukan arabisasi administrasi dan mencetak mata uang dinar Islam adalah...", ["Muawiyah I", "Yazid bin Muawiyah", "Abdul Malik bin Marwan", "Hisyam bin Abdul Malik"], 2],
      ["Dampak utama pencetakan mata uang dinar Islam sendiri bagi Dinasti Umayyah adalah...", ["Kemandirian ekonomi dari pengaruh Bizantium dan Persia", "Berhentinya perdagangan dengan Eropa", "Menurunnya pendapatan pajak negara", "Hilangnya sistem Baitul Mal"], 0],
      ["Khalifah Umayyah yang terkenal sangat adil hingga dijuluki 'Khulafaur Rasyidin ke-5' adalah...", ["Walid bin Abdul Malik", "Umar bin Abdul Aziz", "Marwan bin Hakam", "Sulaiman bin Abdul Malik"], 1],
      ["Panglima yang memimpin penaklukan wilayah Andalusia (Spanyol) pada masa Walid bin Abdul Malik adalah...", ["Muhammad al-Qasim", "Thariq bin Ziyad", "Qutaibah bin Muslim", "Saad bin Abi Waqqash"], 1],
      ["Masjid Agung Damaskus yang megah dibangun pada masa pemerintahan...", ["Muawiyah I", "Walid bin Abdul Malik", "Yazid II", "Marwan II"], 1],
      ["Kelompok Muslim non-Arab yang merasa didiskriminasi pada masa Umayyah disebut...", ["Anshar", "Muhajirin", "Mawali", "Khawarij"], 2],
      ["Faktor internal utama yang mempercepat runtuhnya Dinasti Umayyah di Damaskus tahun 750 M adalah...", ["Konflik perebutan takhta dan ketidakpuasan kaum Mawali", "Serangan pasukan Mongol dari Asia Tengah", "Bencana kekeringan selama 50 tahun", "Penolakan penggunaan bahasa Arab"], 0]
    ]
  },
  {
    id: 3, minggu: "Minggu 3", judul: "Dinasti Umayyah di Andalusia (756–1031 M)", terkunci: false,
    soal: [
      ["Pendiri Dinasti Umayyah di Andalusia yang lolos dari kejaran Abbasiyah adalah...", ["Thariq bin Ziyad", "Abdurrahman ad-Dakhil", "Abdurrahman III", "Al-Hakam II"], 1],
      ["Ibu kota yang menjadi pusat kejayaan peradaban Umayyah di Andalusia adalah...", ["Madrid", "Cordoba", "Lisbon", "Barcelona"], 1],
      ["Gelar 'Rajawali Quraisy' (Saqr Quraisy) diberikan oleh Khalifah al-Mansur kepada...", ["Muawiyah I", "Abdurrahman ad-Dakhil", "Thariq bin Ziyad", "Ibnu Rusyd"], 1],
      ["Puncak kejayaan Umayyah Andalusia ketika bergelar Kekhalifahan Cordoba dicapai pada masa...", ["Abdurrahman III (an-Nashir)", "Hisyam I", "Al-Hakam I", "Muhammad I"], 0],
      ["Khalifah Andalusia yang membangun perpustakaan raksasa berisi sekitar 400.000 judul buku adalah...", ["Abdurrahman I", "Al-Hakam II", "Hisyam II", "Sulaiman"], 1],
      ["Karya arsitektur ikonik peninggalan Umayyah di Cordoba yang terkenal dengan hutan tiang lengkungnya adalah...", ["Istana Alhambra", "Masjid Agung Cordoba", "Taj Mahal", "Hagia Sophia"], 1],
      ["Faktor utama yang membuat Cordoba menjadi mercusuar ilmu pengetahuan Eropa abad ke-10 M adalah...", ["Toleransi intelektual dan kolaborasi ilmuwan lintas agama", "Isolasi total dari masyarakat Eropa", "Penutupan sekolah-sekolah non-Muslim", "Fokus pada ekspansi militer semata"], 0],
      ["Kota di Andalusia yang kemudian menjadi pusat penerjemahan karya ilmiah Islam ke bahasa Latin adalah...", ["Toledo", "Roma", "Venesia", "Paris"], 0],
      ["Setelah Kekhalifahan Cordoba runtuh tahun 1031 M, wilayah Andalusia terpecah menjadi kerajaan-kerajaan kecil bernama...", ["Muluk ath-Thawaif", "Mamluk", "Bani Buwaihi", "Kesultanan Seljuk"], 0],
      ["Dampak jangka panjang peradaban Islam di Andalusia bagi sejarah Eropa adalah...", ["Memicu lahirnya era Renaisans melalui transmisi sains dan filsafat", "Menghentikan perkembangan universitas di Eropa", "Menghapus seluruh bahasa Latin di Eropa", "Memutus jalur dagang Laut Tengah"], 0]
    ]
  },
  {
    id: 4, minggu: "Minggu 4", judul: "Dinasti Abbasiyah & Zaman Keemasan (750–1258 M)", terkunci: false,
    soal: [
      ["Khalifah pertama sekaligus pendiri resmi Dinasti Abbasiyah adalah...", ["Abu Ja'far al-Mansur", "Abu al-Abbas as-Saffah", "Harun ar-Rasyid", "Al-Ma'mun"], 1],
      ["Kota Baghdad dibangun dan dijadikan ibu kota Dinasti Abbasiyah oleh Khalifah...", ["As-Saffah", "Abu Ja'far al-Mansur", "Al-Mahdi", "Al-Mu'tashim"], 1],
      ["Karakter pemerintahan Abbasiyah dibanding Umayyah adalah...", ["Lebih kosmopolitan dengan melibatkan unsur Persia dan fokus pada sains", "Hanya mengangkat pejabat dari suku Arab Quraisy", "Menutup akses ilmu pengetahuan dari luar", "Berpusat di Damaskus"], 0],
      ["Dua khalifah yang membawa Dinasti Abbasiyah ke puncak Zaman Keemasan adalah...", ["As-Saffah dan al-Mansur", "Harun ar-Rasyid dan al-Ma'mun", "Al-Mutawakkil dan al-Qadir", "Al-Musta'shim dan al-Muntasir"], 1],
      ["Lembaga penerjemahan, perpustakaan, dan riset terbesar di Baghdad bernama...", ["Al-Azhar", "Baitul Hikmah", "Madrasah Nizamiyah", "Darul Ulum"], 1],
      ["Mengapa gerakan penerjemahan di Baitul Hikmah memicu lompatan sains dunia?", ["Ilmuwan Muslim mengkritisi, menguji empiris, dan mensintesisnya menjadi ilmu baru", "Semua buku disimpan rahasia untuk keluarga istana", "Karya asli Yunani dibakar setelah disalin", "Hanya menerjemahkan buku sastra"], 0],
      ["Keluarga menteri (wazir) keturunan Persia yang sangat berjasa pada awal pemerintahan Abbasiyah adalah...", ["Keluarga Barmak", "Keluarga Umayyah", "Keluarga Ayyub", "Keluarga Utsman"], 0],
      ["Pada masa keemasan Baghdad, kota tersebut dijuluki 'Madinat as-Salam' yang berarti...", ["Kota Perdagangan", "Kota Kedamaian", "Kota Benteng", "Kota Emas"], 1],
      ["Lembaga pendidikan tinggi terkenal yang didirikan Wazir Nizam al-Mulk pada era Abbasiyah akhir adalah...", ["Universitas Cordoba", "Madrasah Nizamiyah", "Universitas Al-Azhar", "Baitul Mal"], 1],
      ["Tahun keruntuhan kota Baghdad sekaligus berakhirnya kekhalifahan Abbasiyah di Baghdad adalah...", ["1099 M", "1187 M", "1258 M", "1453 M"], 2]
    ]
  },
  {
    id: 5, minggu: "Minggu 5", judul: "Ilmuwan Muslim & Karya Monumental Abbasiyah", terkunci: false,
    soal: [
      ["Ilmuwan Muslim yang dijuluki Bapak Aljabar dan pelopor konsep Algoritma adalah...", ["Al-Kindi", "Al-Khawarizmi", "Al-Farabi", "Al-Biruni"], 1],
      ["Kitab 'Al-Qanun fi al-Tibb' yang menjadi buku rujukan kedokteran Eropa berabad-abad ditulis oleh...", ["Ar-Razi", "Ibnu Sina", "Ibnu Rusyd", "Al-Zahrawi"], 1],
      ["Ilmuwan perintis metode ilmiah eksperimental dan penulis 'Kitab al-Manazir' (ilmu optik) adalah...", ["Ibnu al-Haitsam", "Jabir bin Hayyan", "Al-Battani", "Omar Khayyam"], 0],
      ["Jabir bin Hayyan dikenal luas dalam sejarah sains dunia sebagai Bapak Ilmu...", ["Astronomi", "Kimia", "Geografi", "Sejarah"], 1],
      ["Filsuf Muslim pertama dari kalangan Arab yang memadukan filsafat dan ajaran Islam adalah...", ["Al-Kindi", "Ibnu Khaldun", "Al-Ghazali", "Ibnu Taimiyah"], 0],
      ["Karya monumental Imam Al-Ghazali yang membahas penyucian jiwa, fikih, dan tasawuf adalah...", ["Muqaddimah", "Ihya Ulumuddin", "Al-Hawi", "Al-Jabr"], 1],
      ["Dokter Muslim penemu perbedaan klinis penyakit cacar dan campak serta penulis 'Al-Hawi' adalah...", ["Abu Bakar ar-Razi", "Al-Khawarizmi", "Al-Kindi", "Al-Farabi"], 0],
      ["Al-Farabi mendapat gelar 'Al-Mu'allim ats-Tsani' (Guru Kedua) setelah Aristoteles karena kepakarannya di bidang...", ["Bedah medis", "Filsafat dan logika", "Pelayaran", "Arsitektur"], 1],
      ["Tokoh ahli bedah Muslim asal Andalusia penulis kitab 'At-Tashrif' dan perancang ratusan alat bedah adalah...", ["Az-Zahrawi", "Al-Idrisi", "Ibnu Bajjah", "Ibnu Thufail"], 0],
      ["Ibrah utama dari tradisi keilmuan era Abbasiyah bagi pelajar masa kini adalah...", ["Integrasi iman, keterbukaan riset, dan metode ilmiah melahirkan kemajuan", "Sains harus dipisahkan total dari etika", "Cukup menghafal tanpa observasi", "Ilmu hanya milik kalangan bangsawan"], 0]
    ]
  },
  {
    id: 6, minggu: "Minggu 6", judul: "Dinasti Fatimiyah & Universitas Al-Azhar", terkunci: false,
    soal: [
      ["Dinasti Fatimiyah menisbatkan garis keturunannya kepada putri Rasulullah SAW, yaitu...", ["Aisyah", "Fatimah az-Zahra", "Khadijah", "Hafshah"], 1],
      ["Wilayah awal berdirinya Dinasti Fatimiyah sebelum pindah ke Mesir adalah...", ["Afrika Utara (Tunisia)", "Persia", "India", "Anatolia"], 0],
      ["Kota baru yang didirikan Dinasti Fatimiyah di Mesir sebagai ibu kota kekhalifahannya adalah...", ["Alexandria", "Kairo (Al-Qahirah)", "Fustat", "Giza"], 1],
      ["Panglima Dinasti Fatimiyah yang memimpin penaklukan Mesir dan pembangunan kota Kairo adalah...", ["Jauhar ash-Shiqilli", "Thariq bin Ziyad", "Baibars", "Shalahuddin"], 0],
      ["Masjid sekaligus universitas tertua yang didirikan Fatimiyah tahun 970 M adalah...", ["Al-Qarawiyyin", "Universitas Al-Azhar", "Madrasah Nizamiyah", "Universitas Cordoba"], 1],
      ["Lembaga perpustakaan dan pusat riset ilmu pengetahuan yang dibangun Khalifah al-Hakim di Kairo adalah...", ["Baitul Hikmah", "Darul Hikmah", "Diwan al-Jund", "Qasr al-Hamra"], 1],
      ["Sektor utama yang menopang kejayaan ekonomi Dinasti Fatimiyah adalah...", ["Perdagangan maritim Laut Merah dan Mediterania", "Pertambangan emas di Eropa Utara", "Industri kertas di Siberia", "Perkebunan teh di Asia Timur"], 0],
      ["Corak mazhab keagamaan resmi yang dianut Dinasti Fatimiyah adalah...", ["Syiah Ismailiyah", "Khawarij", "Mu'tazilah", "Zhahiri"], 0],
      ["Salah satu ilmuwan besar bidang optik yang pernah berkarya di Mesir pada masa Fatimiyah adalah...", ["Ibnu al-Haitsam", "Al-Khawarizmi", "Al-Kindi", "Al-Ghazali"], 0],
      ["Dinasti Fatimiyah berakhir pada tahun 1171 M dan kekuasaannya di Mesir dilanjutkan oleh...", ["Dinasti Umayyah", "Dinasti Ayyubiyah", "Dinasti Mughal", "Dinasti Safawi"], 1]
    ]
  },
  {
    id: 7, minggu: "Minggu 7", judul: "Dinasti Ayyubiyah & Shalahuddin al-Ayyubi", terkunci: false,
    soal: [
      ["Pendiri Dinasti Ayyubiyah yang menyatukan Mesir dan Suriah adalah...", ["Nuruddin Zanki", "Shalahuddin al-Ayyubi", "Al-Adil", "Al-Kamil"], 1],
      ["Pertempuran penentu tahun 1187 M yang membuka jalan pembebasan Yerusalem oleh Shalahuddin adalah...", ["Pertempuran Ain Jalut", "Pertempuran Hattin", "Pertempuran Yarmuk", "Pertempuran Manzikert"], 1],
      ["Sikap Shalahuddin al-Ayyubi saat memasuki Yerusalem pada tahun 1187 M adalah...", ["Menjamin keselamatan warga sipil dan melindungi tempat ibadah lintas agama", "Membalas dendam kepada seluruh penduduk kota", "Menghancurkan situs-situs keagamaan", "Mengusir seluruh pedagang dari kota"], 0],
      ["Transformasi penting Universitas Al-Azhar pada masa Dinasti Ayyubiyah adalah...", ["Menjadi pusat pendidikan dan keilmuan Islam Sunni", "Ditutup permanen sebagai lembaga pendidikan", "Dipindahkan lokasinya ke Baghdad", "Diubah menjadi gudang senjata"], 0],
      ["Pemimpin pasukan Salib dari Inggris yang menjadi lawan sekaligus menghormati sikap ksatria Shalahuddin adalah...", ["Raja Richard I (Si Hati Singa)", "Kaisar Konstantinus", "Napoleon Bonaparte", "Alexander Agung"], 0],
      ["Benteng pertahanan terkenal di Kairo yang dibangun oleh Shalahuddin al-Ayyubi adalah...", ["Benteng Merah", "Benteng Qal'atul Jabal (Citadel of Cairo)", "Benteng Alhambra", "Benteng Rumeli"], 1],
      ["Sistem pendidikan yang sangat gencar dibangun oleh Dinasti Ayyubiyah di Mesir dan Suriah adalah...", ["Sistem Madrasah", "Sistem Feodal", "Sistem Gilda", "Sistem Koloni"], 0],
      ["Salah satu kebijakan ekonomi Shalahuddin untuk meringankan beban rakyat Mesir adalah...", ["Menghapus pajak-pajak ilegal yang memberatkan rakyat", "Menaikkan pajak hasil panen dua kali lipat", "Melarang petani menjual hasil panen", "Menutup pelabuhan Alexandria"], 0],
      ["Tokoh pendahulu sekaligus mentor Shalahuddin dalam mempersatukan wilayah Syam adalah...", ["Nuruddin Zanki", "Hulagu Khan", "Muawiyah I", "Babur"], 0],
      ["Nilai teladan (ibrah) paling kuat dari kepemimpinan Shalahuddin al-Ayyubi adalah...", ["Ketegasan strategi militer yang dibarengi etika kemanusiaan dan kasih sayang", "Kemenangan harus diraih dengan menghalalkan segala cara", "Kekuasaan hanya untuk keluarga dekat", "Menolak segala bentuk perjanjian damai"], 0]
    ]
  },
  {
    id: 8, minggu: "Minggu 8", judul: "Evaluasi Tengah Semester & Disintegrasi Klasik", terkunci: false,
    soal: [
      ["Urutan kronologis kekuasaan dinasti Islam klasik hingga pertengahan yang benar adalah...", ["Khulafaur Rasyidin → Umayyah → Abbasiyah → Ayyubiyah", "Umayyah → Khulafaur Rasyidin → Abbasiyah → Ayyubiyah", "Abbasiyah → Umayyah → Khulafaur Rasyidin → Ayyubiyah", "Ayyubiyah → Abbasiyah → Umayyah → Khulafaur Rasyidin"], 0],
      ["Penyebab utama melemahnya kekuasaan pusat Abbasiyah sebelum invasi Mongol adalah...", ["Disintegrasi politik, konflik sektarian, dan otonomi dinasti-dinasti kecil", "Kelebihan dana di kas Baitul Mal", "Terlalu banyak perpustakaan di Baghdad", "Persatuan yang terlalu kuat antar gubernur"], 0],
      ["Pemimpin pasukan Mongol yang menyerbu dan menghancurkan kota Baghdad pada 1258 M adalah...", ["Genghis Khan", "Hulagu Khan", "Kubilai Khan", "Timur Lenk"], 1],
      ["Khalifah terakhir Dinasti Abbasiyah di Baghdad yang terbunuh saat invasi Mongol adalah...", ["Al-Ma'mun", "Harun ar-Rasyid", "Al-Musta'shim Billah", "Al-Mansur"], 2],
      ["Kerugian peradaban paling menyakitkan saat Baghdad dihancurkan tahun 1258 M adalah...", ["Hancurnya Baitul Hikmah dan dibuangnya ratusan ribu manuskrip ke Sungai Tigris", "Terputusnya jalur darat ke Amerika", "Runtuhnya Taj Mahal", "Terbakarnya Masjid Cordoba"], 0],
      ["Perbandingan paling tepat antara Umayyah Damaskus dan Abbasiyah Baghdad adalah...", ["Umayyah menonjol pada ekspansi wilayah & arabisasi; Abbasiyah pada konsolidasi sains & kosmopolitanisme", "Keduanya berpusat di Kairo", "Umayyah fokus pada sains, Abbasiyah melarang penerjemahan", "Keduanya runtuh oleh Perang Salib"], 0],
      ["Dua pusat peradaban Islam yang sama-sama pernah menjadi mercusuar ilmu dunia abad ke-10 M adalah...", ["Baghdad dan Cordoba", "Makkah dan Athena", "Agra dan London", "Isfahan dan Tokyo"], 0],
      ["Salah satu dinasti lokal yang sempat mendominasi kekuasaan politik di Baghdad sebelum kedatangan Seljuk adalah...", ["Dinasti Buwaihi", "Dinasti Mughal", "Dinasti Safawi", "Kesultanan Demak"], 0],
      ["Peran Dinasti Seljuk terhadap Abbasiyah pada abad ke-11 M adalah...", ["Menjadi pelindung politik-militer khalifah dan mendirikan Madrasah Nizamiyah", "Menghancurkan kota Baghdad bersama Mongol", "Menaklukkan India dan membangun Taj Mahal", "Memindahkan ibu kota ke Cordoba"], 0],
      ["Pelajaran utama dari peristiwa disintegrasi era klasik bagi umat Islam masa kini adalah...", ["Perpecahan internal dan fanatisme golongan selalu melemahkan ketahanan peradaban", "Kemajuan ilmu pengetahuan tidak diperlukan", "Konflik politik tidak memengaruhi keamanan negara", "Sejarah tidak perlu dipelajari"], 0]
    ]
  },
  {
    id: 9, minggu: "Minggu 9", judul: "Dinasti Mamluk & Pertempuran Ain Jalut (1260 M)", terkunci: false,
    soal: [
      ["Secara bahasa, kata 'Mamluk' berarti...", ["Bangsawan istana", "Budak/hamba sahaya yang dididik menjadi pasukan militer elite", "Pedagang maritim", "Ulama fikih"], 1],
      ["Dinasti Mamluk berkuasa di Mesir dan Suriah setelah menggantikan Dinasti...", ["Umayyah", "Ayyubiyah", "Safawi", "Mughal"], 1],
      ["Dua pemimpin Mamluk yang berjasa besar memenangkan Pertempuran Ain Jalut (1260 M) adalah...", ["Saifuddin Qutuz dan Ruknuddin Baibars", "Harun ar-Rasyid dan al-Ma'mun", "Muawiyah dan Abdul Malik", "Babur dan Akbar"], 0],
      ["Arti penting Pertempuran Ain Jalut (1260 M) bagi sejarah peradaban Islam adalah...", ["Mematahkan mitos tak terkalahkannya Mongol serta menyelamatkan Mesir, Afrika Utara, Makkah, dan Madinah", "Menandai awal kekuasaan Islam di Spanyol", "Menyatukan India dan Persia", "Mengakhiri Perang Dunia I"], 0],
      ["Strategi militer kunci yang digunakan pasukan Mamluk di Ain Jalut adalah...", ["Taktik pura-pura mundur (feigned retreat) dan penyergapan di lembah", "Serangan kapal selam di Laut Merah", "Menyerah terlebih dahulu lalu bernegosiasi", "Menunggu di dalam benteng Kairo"], 0],
      ["Setelah Baghdad runtuh, Sultan Baibars dari Dinasti Mamluk menghidupkan kembali simbol kekhalifahan Abbasiyah di...", ["Damaskus", "Kairo", "Isfahan", "Cordoba"], 1],
      ["Selain mengalahkan Mongol, Sultan Baibars juga berhasil membersihkan sisa-sisa kekuatan...", ["Pasukan Salib di wilayah Syam", "Kerajaan Majapahit", "Kekaisaran Romawi Barat", "Dinasti Ming"], 0],
      ["Di bidang arsitektur dan sosial, Dinasti Mamluk banyak membangun...", ["Masjid, madrasah, rumah sakit (bimaristan), dan perpustakaan di Kairo", "Piramida baru di Giza", "Terusan Panama", "Menara Eiffel"], 0],
      ["Sejarawan Muslim besar penulis 'Muqaddimah' yang menghabiskan masa tuanya sebagai hakim agung di Kairo era Mamluk adalah...", ["Ibnu Khaldun", "Al-Khawarizmi", "Al-Kindi", "Al-Biruni"], 0],
      ["Kekuasaan Dinasti Mamluk di Mesir berakhir pada tahun 1517 M setelah ditaklukkan oleh...", ["Turki Utsmani (Sultan Salim I)", "Dinasti Safawi", "Dinasti Mughal", "Pasukan Mongol"], 0]
    ]
  },
  {
    id: 10, minggu: "Minggu 10", judul: "Imperium Turki Utsmani (1299–1924 M)", terkunci: false,
    soal: [
      ["Pendiri cikal bakal Imperium Turki Utsmani di Anatolia pada tahun 1299 M adalah...", ["Osman I", "Orhan", "Murad I", "Bayezid I"], 0],
      ["Sultan Turki Utsmani yang menaklukkan Konstantinopel pada 29 Mei 1453 M adalah...", ["Sulaiman al-Qanuni", "Muhammad II (al-Fatih)", "Salim I", "Abdul Hamid II"], 1],
      ["Dampak geopolitik global dari penaklukan Konstantinopel tahun 1453 M adalah...", ["Terputusnya jalur dagang darat Eropa ke Asia sehingga memicu era penjelajahan samudra", "Runtuhnya Dinasti Abbasiyah di Baghdad", "Berakhirnya Kesultanan Samudera Pasai", "Pindahnya ibu kota Persia ke Kairo"], 0],
      ["Pasukan infanteri elite yang menjadi tulang punggung kekuatan militer Turki Utsmani disebut...", ["Janissary (Yenicheri)", "Mamluk", "Kavaleri Mongol", "Garda Persia"], 0],
      ["Masa keemasan hukum, arsitektur, dan diplomasi Turki Utsmani dicapai pada masa Sultan...", ["Sulaiman al-Qanuni (The Magnificent)", "Osman I", "Mehmed VI", "Mustafa I"], 0],
      ["Arsitek agung Turki Utsmani yang merancang Masjid Suleymaniye dan Masjid Selimiye adalah...", ["Mimar Sinan", "Ustad Ahmad Lahauri", "Jauhar ash-Shiqilli", "Ibnu Khaldun"], 0],
      ["Kebijakan 'Sistem Millet' di Imperium Turki Utsmani bertujuan untuk...", ["Memberikan otonomi hukum, agama, dan sosial bagi komunitas non-Muslim", "Menyeragamkan seluruh bahasa menjadi bahasa Turki", "Menutup akses dagang bagi bangsa Eropa", "Mewajibkan seluruh rakyat tinggal di Istanbul"], 0],
      ["Gelar 'Al-Qanuni' yang disandang Sultan Sulaiman merujuk pada jasanya dalam...", ["Kodifikasi undang-undang dan reformasi sistem hukum negara", "Penemuan mesin cetak", "Pembangunan Taj Mahal", "Penulisan kitab kedokteran"], 0],
      ["Salah satu bangunan bersejarah di Istanbul yang diubah fungsinya menjadi masjid pasca 1453 M adalah...", ["Hagia Sophia", "Colosseum", "Parthenon", "Alhambra"], 0],
      ["Faktor eksternal dan internal yang menyebabkan kemunduran Turki Utsmani abad ke-18 hingga ke-20 adalah...", ["Stagnasi sains-teknologi, korupsi birokrasi, dan kebangkitan kekuatan kolonial Eropa", "Ketiadaan wilayah laut", "Penolakan terhadap sistem hukum", "Serangan Dinasti Umayyah"], 0]
    ]
  },
  {
    id: 11, minggu: "Minggu 11", judul: "Dinasti Safawi di Persia (1501–1736 M)", terkunci: false,
    soal: [
      ["Cikal bakal Dinasti Safawi di Persia berasal dari gerakan keagamaan bernama...", ["Tarekat Safawiyah", "Tarekat Naqsyabandiyah", "Gerakan Mamluk", "Bani Buwaihi"], 0],
      ["Pendiri resmi Dinasti Safawi yang memproklamasikan kekuasaannya di Tabriz tahun 1501 M adalah...", ["Shah Ismail I", "Shah Abbas I", "Shah Tahmasp", "Nadir Shah"], 0],
      ["Puncak kejayaan politik, ekonomi, dan seni Dinasti Safawi dicapai pada masa...", ["Shah Ismail I", "Shah Abbas I", "Shah Safi", "Shah Husain"], 1],
      ["Ibu kota megah Dinasti Safawi yang dibangun Shah Abbas I dan dijuluki 'Nisf-e Jahan' (Separuh Dunia) adalah...", ["Teheran", "Isfahan", "Tabriz", "Baghdad"], 1],
      ["Alasan kota Isfahan dijuluki 'Nisf-e Jahan' pada masa Safawi adalah...", ["Keindahan tata kota, arsitektur masjid, seni keramik/karpet, dan pusat diplomasi global", "Luasnya mencakup separuh Benua Asia", "Menjadi satu-satunya pelabuhan di Samudra Hindia", "Seluruh penduduk Eropa pindah ke Isfahan"], 0],
      ["Alun-alun megah peninggalan Shah Abbas I di Isfahan yang menjadi warisan dunia UNESCO adalah...", ["Naqsh-e Jahan Square", "Lapangan Taksim", "Alun-Alun Cordoba", "Lapangan Tahrir"], 0],
      ["Filsuf besar era Dinasti Safawi yang merumuskan mazhab 'Al-Hikmah al-Muta'aliyah' adalah...", ["Mulla Sadra", "Al-Kindi", "Ibnu Rusyd", "Al-Farabi"], 0],
      ["Komoditas seni dan ekonomi unggulan Dinasti Safawi yang sangat terkenal hingga ke Eropa adalah...", ["Karpet Persia, sutra, dan keramik kaligrafi", "Rempah cengkih Maluku", "Besi baja Skandinavia", "Kopi Amerika Latin"], 0],
      ["Dalam peta politik Timur Tengah abad ke-16, rival utama Dinasti Safawi di sebelah barat adalah...", ["Imperium Turki Utsmani", "Kesultanan Demak", "Dinasti Umayyah Andalusia", "Kerajaan Inggris"], 0],
      ["Faktor utama runtuhnya Dinasti Safawi pada abad ke-18 M adalah...", ["Lemahnya penerus pasca Shah Abbas I, konflik internal istana, dan serangan suku Afghan", "Invasi pasukan Salib dari Eropa", "Gempa bumi yang menenggelamkan seluruh Persia", "Penaklukan oleh Dinasti Fatimiyah"], 0]
    ]
  },
  {
    id: 12, minggu: "Minggu 12", judul: "Dinasti Mughal di India (1526–1857 M)", terkunci: false,
    soal: [
      ["Pendiri Dinasti Mughal di India setelah memenangkan Pertempuran Panipat (1526 M) adalah...", ["Zahiruddin Muhammad Babur", "Humayun", "Akbar", "Shah Jahan"], 0],
      ["Sultan Dinasti Mughal yang terkenal dengan kebijakan toleransi dan integrasi pejabat lintas agama di India adalah...", ["Babur", "Jalaluddin Muhammad Akbar", "Aurangzeb", "Bahadur Shah II"], 1],
      ["Kebijakan 'Sulh-i Kul' (perdamaian universal) pada masa Sultan Akbar diterapkan untuk...", ["Menciptakan harmoni sosial di tengah masyarakat India yang mayoritas Hindu", "Memaksa seluruh rakyat memeluk satu agama", "Menutup jalur perdagangan dengan luar negeri", "Menghapus seluruh sistem pendidikan"], 0],
      ["Mahakarya arsitektur makam marmer putih 'Taj Mahal' di Agra dibangun oleh Sultan...", ["Babur", "Akbar", "Jahangir", "Shah Jahan"], 3],
      ["Taj Mahal dibangun oleh Shah Jahan sebagai bentuk cinta dan penghormatan kepada permaisurinya, yaitu...", ["Nur Jahan", "Mumtaz Mahal", "Jodha Bai", "Razia Sultana"], 1],
      ["Gaya arsitektur Dinasti Mughal (seperti Taj Mahal dan Benteng Merah) merupakan perpaduan unik antara seni...", ["Islam, Persia, dan lokal India", "Yunani, Romawi, dan Mesir Kuno", "Cina, Jepang, dan Korea", "Gotik Eropa dan Skandinavia"], 0],
      ["Bahasa sastra dan budaya baru yang berkembang pesat di India pada era Mughal adalah...", ["Bahasa Urdu", "Bahasa Latin", "Bahasa Yunani", "Bahasa Prancis"], 0],
      ["Sultan Mughal terakhir yang masih memperluas wilayah hingga mencakup hampir seluruh anak benua India adalah...", ["Aurangzeb (Alamgir)", "Humayun", "Babur", "Jahangir"], 0],
      ["Kekuatan kolonial Eropa yang secara bertahap menggerogoti kekuasaan Dinasti Mughal hingga runtuh tahun 1857 adalah...", ["Inggris (East India Company)", "Spanyol", "Jerman", "Rusia"], 0],
      ["Pelajaran penting dari sejarah Dinasti Mughal bagi bangsa Indonesia yang majemuk adalah...", ["Kepemimpinan yang adil dan inklusif terhadap keberagaman menjadi fondasi stabilitas negara", "Keberagaman harus dihapus agar negara aman", "Arsitektur lebih penting daripada kesejahteraan rakyat", "Perdagangan internasional harus dihindari"], 0]
    ]
  },
  {
    id: 13, minggu: "Minggu 13", judul: "Masuknya Islam & Kesultanan Awal di Nusantara", terkunci: false,
    soal: [
      ["Karakter utama penyebaran Islam di Nusantara dibandingkan sebagian wilayah lain adalah...", ["Berlangsung damai melalui perdagangan, pernikahan, pendidikan, dan akulturasi budaya", "Dilakukan lewat invasi militer besar-besaran", "Dipaksakan oleh perusahaan dagang Eropa", "Dimulai dari pedalaman pegunungan terlebih dahulu"], 0],
      ["Kesultanan Islam pertama di Nusantara yang berdiri di pesisir utara Sumatera abad ke-13 M adalah...", ["Kesultanan Demak", "Kesultanan Samudera Pasai", "Kesultanan Banten", "Kesultanan Ternate"], 1],
      ["Raja pertama Kesultanan Samudera Pasai yang tercatat dalam sejarah adalah...", ["Sultan Iskandar Muda", "Sultan Malik as-Saleh", "Raden Patah", "Sultan Hasanuddin"], 1],
      ["Penjelajah Muslim asal Maroko yang mengunjungi Samudera Pasai abad ke-14 dan memuji tradisi keilmuannya adalah...", ["Ibnu Battutah", "Marco Polo", "Al-Idrisi", "Ibnu Khaldun"], 0],
      ["Kesultanan Aceh Darussalam mencapai puncak kejayaan politik, militer, dan keilmuan pada masa...", ["Sultan Ali Mughayat Syah", "Sultan Iskandar Muda", "Sultan Malik az-Zahir", "Sultan Agung"], 1],
      ["Mengapa Aceh mendapat julukan 'Serambi Makkah' pada abad ke-16 hingga ke-17 M?", ["Menjadi pusat transit utama jamaah haji Nusantara sekaligus pusat kajian Islam yang melahirkan ulama besar", "Memiliki iklim gurun pasir seperti Arab", "Letaknya berbatasan darat dengan Makkah", "Menggunakan bahasa Arab sebagai satu-satunya bahasa pasar"], 0],
      ["Tiga ulama besar penulis kitab berbahasa Melayu-Jawi yang berkarya di Kesultanan Aceh Darussalam adalah...", ["Hamzah Fansuri, Nuruddin ar-Raniri, dan Abdurrauf as-Singkili", "Al-Khawarizmi, Ibnu Sina, dan Al-Kindi", "Sunan Kalijaga, Sunan Bonang, dan Sunan Kudus", "Ibnu Rusyd, Ibnu Thufail, dan Al-Ghazali"], 0],
      ["Lembaga pendidikan Islam tradisional di Aceh yang setara dengan pesantren di Jawa disebut...", ["Dayah / Meunasah", "Padepokan", "Kastil", "Gilda"], 0],
      ["Bukti arkeologis awal kehadiran komunitas Muslim di Jawa (Gresik) dari abad ke-11 M adalah...", ["Makam Fatimah binti Maimun di Leran", "Candi Borobudur", "Prasasti Yupa", "Benteng Rotterdam"], 0],
      ["Peran penting bahasa Melayu dan aksara Arab-Melayu (Jawi) pada masa kesultanan awal Nusantara adalah...", ["Menjadi bahasa pemersatu (lingua franca) perdagangan dan transmisi ilmu keislaman se-Asia Tenggara", "Menghapus seluruh bahasa daerah di Nusantara", "Hanya dipakai di lingkungan istana Eropa", "Digunakan untuk memutus hubungan dagang"], 0]
    ]
  },
  {
    id: 14, minggu: "Minggu 14", judul: "Kesultanan Islam di Jawa, Sulawesi, dan Maluku", terkunci: false,
    soal: [
      ["Kesultanan Islam pertama di Pulau Jawa yang didirikan oleh Raden Patah adalah...", ["Mataram Islam", "Kesultanan Demak", "Kesultanan Cirebon", "Kesultanan Pajang"], 1],
      ["Strategi dakwah Wali Songo di Pulau Jawa yang membuat Islam diterima luas secara harmonis adalah...", ["Dakwah kultural dan akulturasi budaya (wayang, tembang, arsitektur) yang diisi nilai tauhid", "Menghapus seluruh kesenian lokal secara paksa", "Menutup diri dari masyarakat pedesaan", "Mengandalkan kekuatan militer semata"], 0],
      ["Masjid Agung Demak yang memiliki atap tumpang tiga merupakan contoh nyata dari...", ["Akulturasi arsitektur Islam dan budaya lokal Nusantara", "Arsitektur Gotik Eropa", "Gaya bangunan Persia Safawi", "Arsitektur modern beton"], 0],
      ["Sultan terbesar Kesultanan Mataram Islam yang juga menyusun kalender Jawa-Islam adalah...", ["Panembahan Senopati", "Sultan Agung Hanyokrokusumo", "Raden Patah", "Sultan Trenggono"], 1],
      ["Kesultanan di Jawa Barat yang menjadi pusat perdagangan lada dan pelabuhan internasional penting adalah...", ["Kesultanan Banten", "Kesultanan Pajang", "Kesultanan Ternate", "Kesultanan Banjar"], 0],
      ["Kerajaan kembar Islam di Sulawesi Selatan yang menjadi kekuatan maritim besar abad ke-17 adalah...", ["Gowa-Tallo (Makassar)", "Ternate-Tidore", "Samudera Pasai", "Mataram Islam"], 0],
      ["Pahlawan nasional dari Kesultanan Gowa-Tallo yang dijuluki 'Ayam Jantan dari Timur' karena keberaniannya melawan VOC adalah...", ["Sultan Baabullah", "Sultan Hasanuddin", "Sultan Ageng Tirtayasa", "Pangeran Diponegoro"], 1],
      ["Dua kesultanan Islam besar di Maluku yang menjadi pusat jalur rempah dunia adalah...", ["Gowa dan Bone", "Ternate dan Tidore", "Demak dan Pajang", "Pasai dan Aceh"], 1],
      ["Sultan Ternate yang berhasil mengusir bangsa Portugis dari Maluku pada tahun 1575 M adalah...", ["Sultan Hairun", "Sultan Baabullah", "Sultan Nuku", "Sultan Zainal Abidin"], 1],
      ["Kontribusi besar kesultanan-kesultanan Islam Nusantara bagi terbentuknya bangsa Indonesia adalah...", ["Membangun jaringan perdagangan, literasi, solidaritas keislaman, dan perlawanan terhadap kolonialisme", "Memecah belah antar pulau", "Mendukung monopoli perdagangan VOC", "Menghapus kearifan lokal Nusantara"], 0]
    ]
  },
  {
    id: 15, minggu: "Minggu 15", judul: "Pembaruan Islam Modern & Ibrah Lintas Zaman", terkunci: false,
    soal: [
      ["Faktor utama yang memicu lahirnya gerakan pembaruan (tajdid) Islam pada abad ke-19 hingga ke-20 adalah...", ["Kemunduran politik dunia Islam, stagnasi pendidikan, dan dominasi kolonialisme Barat", "Berlebihannya kekuasaan dinasti Islam di Eropa", "Ketiadaan lembaga pendidikan di Barat", "Keinginan menghapus sejarah Islam klasik"], 0],
      ["Tokoh pembaru Islam yang menyerukan gagasan 'Pan-Islamisme' (persatuan umat Islam melawan penjajahan) adalah...", ["Jamaluddin al-Afghani", "Ibnu Sina", "Al-Khawarizmi", "Muawiyah I"], 0],
      ["Murid Jamaluddin al-Afghani yang terkenal dengan gagasan pembaruan pendidikan di Universitas Al-Azhar Mesir adalah...", ["Muhammad Abduh", "Hulagu Khan", "Shah Abbas I", "Sultan Akbar"], 0],
      ["Majalah 'Al-Manar' yang menyebarkan ide-ide pembaruan Islam hingga ke Nusantara diterbitkan oleh...", ["Muhammad Abduh dan Rasyid Ridha", "Al-Ghazali dan Al-Farabi", "Ibnu Rusyd dan Ibnu Khaldun", "Harun ar-Rasyid"], 0],
      ["Organisasi pembaruan Islam di Indonesia yang didirikan K.H. Ahmad Dahlan di Yogyakarta tahun 1912 adalah...", ["Nahdlatul Ulama", "Muhammadiyah", "Sarekat Islam", "Al-Irsyad"], 1],
      ["Organisasi ulama dan pesantren yang didirikan K.H. Hasyim Asy'ari di Surabaya tahun 1926 adalah...", ["Muhammadiyah", "Nahdlatul Ulama (NU)", "Persis", "Jamiat Kheir"], 1],
      ["Kontribusi nyata Muhammadiyah dan NU dalam sejarah modern Indonesia adalah...", ["Membangun ribuan sekolah, pesantren, rumah sakit, serta berperan aktif merebut dan menjaga kemerdekaan RI", "Hanya bergerak di bidang perdagangan rempah", "Menolak pendidikan sains bagi generasi muda", "Memisahkan umat Islam dari kehidupan berbangsa"], 0],
      ["Fatwa 'Resolusi Jihad' tanggal 22 Oktober 1945 yang membakar semangat perlawanan di Surabaya dipelopori oleh...", ["K.H. Hasyim Asy'ari", "Sultan Iskandar Muda", "Raden Patah", "Abdurrahman ad-Dakhil"], 0],
      ["Benang merah paling konsisten dari kebangkitan seluruh peradaban Islam lintas zaman (Minggu 1–15) adalah...", ["Kepemimpinan yang adil, persatuan umat, dan keterbukaan terhadap ilmu pengetahuan", "Luasnya wilayah kekuasaan tanpa pendidikan", "Menutup diri dari perkembangan zaman", "Konflik berkepanjangan antar pemimpin"], 0],
      ["Sikap paling tepat bagi pelajar SMA/MA setelah mempelajari SKI dari Khulafaur Rasyidin hingga era modern adalah...", ["Meneladani etos keilmuan, toleransi, dan kontribusi nyata bagi agama dan bangsa di era digital", "Hanya berbangga dengan masa lalu tanpa berkarya", "Menganggap sejarah tidak relevan dengan masa depan", "Menolak kemajuan teknologi modern"], 0]
    ]
  }
];

let kuisMingguAktif = 0;

function isModeGuruKuis() {
  const u = JSON.parse(localStorage.getItem("leamoo_user_v1")) || null;
  return u ? u.role === "guru" : (typeof state !== "undefined" && state.role === "guru");
}

function ambilDataKuis15() {
  const tersimpan = JSON.parse(localStorage.getItem(KEY_KUIS_15));
  if (tersimpan && Array.isArray(tersimpan) && tersimpan.length === 15) return tersimpan;

  const terformat = rawKuis15.map(m => ({
    id: m.id,
    minggu: m.minggu,
    judul: m.judul,
    terkunci: m.terkunci,
    soal: m.soal.map(item => ({
      pertanyaan: item[0],
      opsi: item[1],
      jawaban: item[2]
    }))
  }));
  localStorage.setItem(KEY_KUIS_15, JSON.stringify(terformat));
  return terformat;
}

function simpanDataKuis15(data) {
  localStorage.setItem(KEY_KUIS_15, JSON.stringify(data));
}

function ambilSkorKuisUser() {
  const u = JSON.parse(localStorage.getItem("leamoo_user_v1")) || { email: "tamu" };
  const semua = JSON.parse(localStorage.getItem(KEY_SKOR_KUIS)) || {};
  return semua[u.email] || {};
}

function simpanSkorKuisUser(mingguId, nilai) {
  const u = JSON.parse(localStorage.getItem("leamoo_user_v1")) || { email: "tamu", nama: "Siswa" };
  const semua = JSON.parse(localStorage.getItem(KEY_SKOR_KUIS)) || {};
  if (!semua[u.email]) semua[u.email] = {};
  const sebelumnya = semua[u.email][mingguId];
  semua[u.email][mingguId] = Math.max(nilai, sebelumnya || 0);
  localStorage.setItem(KEY_SKOR_KUIS, JSON.stringify(semua));
  return sebelumnya === undefined; // true jika baru pertama kali mengerjakan minggu ini
}

// Otomatis sisipkan sub-tab "Kuis 15 Pertemuan" ke dalam tab Aktivitas & TTS
function pasangSubTabKuisDiAktivitas() {
  const tabAkt = document.getElementById("tab-aktivitas");
  if (!tabAkt) return;

  const barTombol = tabAkt.querySelector(".flex.flex-wrap.gap-2");
  if (barTombol && !document.getElementById("btn-sub-kuis")) {
    barTombol.insertAdjacentHTML("beforeend", `
      <button id="btn-sub-kuis" onclick="switchSubAktivitas('sub-kuis'); renderKuis15();" class="sub-btn px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700">
        Kuis (15 Pertemuan)
      </button>
    `);
  }

  if (!document.getElementById("sub-kuis")) {
    tabAkt.insertAdjacentHTML("beforeend", `
      <div id="sub-kuis" class="sub-aktivitas hidden space-y-4">
        <div id="wadahKuisAktivitas"></div>
      </div>
    `);
  }
}

function buatHtmlKuis15(prefix) {
  const isGuru = isModeGuruKuis();
  const daftar = ambilDataKuis15();
  const k = daftar[kuisMingguAktif] || daftar[0];
  const skorUser = ambilSkorKuisUser();
  const terkunciSiswa = k.terkunci && !isGuru;

  const tombolMinggu = daftar.map((item, i) => {
    const sudahAdaSkor = skorUser[item.id] !== undefined;
    return `
      <button onclick="pilihMingguKuis(${i})" class="px-2.5 py-1.5 rounded-lg text-xs font-bold transition ${
        i === kuisMingguAktif
          ? "bg-indigo-600 text-white shadow-xs"
          : item.terkunci
          ? "bg-slate-200 text-slate-500"
          : sudahAdaSkor
          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
          : "bg-slate-100 text-slate-700 hover:bg-indigo-50"
      }">
        ${item.terkunci ? "🔒 " : sudahAdaSkor ? "✓ " : ""}M${i + 1}
      </button>
    `;
  }).join("");

  let kontenSoal = "";
  if (terkunciSiswa) {
    kontenSoal = `
      <div class="p-8 rounded-2xl bg-slate-100 border border-slate-200 text-center">
        <span class="text-3xl">🔒</span>
        <p class="text-sm font-bold text-slate-700 mt-2">Kuis ${k.minggu} sedang ditutup oleh Guru.</p>
        <p class="text-xs text-slate-500 mt-1">Pilih pertemuan lain yang terbuka atau tunggu Guru membukanya.</p>
      </div>`;
  } else {
    kontenSoal = `
      <div class="space-y-3.5">
        ${k.soal.map((item, idx) => `
          <div class="p-4 rounded-2xl bg-white border border-slate-200">
            <div class="flex items-start justify-between gap-2 mb-2.5">
              <p class="text-xs sm:text-sm font-bold text-slate-800">${idx + 1}. ${item.pertanyaan}</p>
              ${isGuru ? `
                <div class="flex gap-1 shrink-0">
                  <button onclick="editSoalKuisGuru(${kuisMingguAktif}, ${idx})" class="px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-[10px] font-bold">✏️ Edit</button>
                  <button onclick="hapusSoalKuisGuru(${kuisMingguAktif}, ${idx})" class="px-2 py-0.5 rounded bg-rose-100 text-rose-800 text-[10px] font-bold">🗑️</button>
                </div>` : ""}
            </div>
            <div class="space-y-1.5">
              ${item.opsi.map((teks, oIdx) => `
                <label class="flex items-start gap-2 text-xs sm:text-sm text-slate-700 cursor-pointer p-1.5 rounded-lg hover:bg-slate-50">
                  <input type="radio" name="${prefix}-q-${idx}" value="${oIdx}" class="mt-0.5 accent-indigo-600" />
                  <span><b>${String.fromCharCode(65 + oIdx)}.</b> ${teks} ${isGuru && oIdx === item.jawaban ? `<span class="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded ml-1">✓ Kunci</span>` : ""}</span>
                </label>
              `).join("")}
            </div>
          </div>
        `).join("")}
      </div>

      <div class="mt-4 flex flex-wrap items-center gap-3">
        <button onclick="cekKuis15('${prefix}')" class="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs sm:text-sm hover:bg-indigo-700 transition">
          Kumpulkan Jawaban ${k.minggu}
        </button>
        <p id="hasilKuis-${prefix}" class="text-xs sm:text-sm font-bold"></p>
      </div>
    `;
  }

  return `
    <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">Kuis 15 Pertemuan • ${k.soal.length} Soal</span>
          <h3 class="text-base sm:text-lg font-extrabold text-slate-900 mt-1.5">${k.minggu}: ${k.judul}</h3>
          ${skorUser[k.id] !== undefined ? `<p class="text-xs font-bold text-emerald-700 mt-0.5">Nilai Terbaikmu: ${skorUser[k.id]} / 100</p>` : ""}
        </div>
        ${isGuru ? `
          <div class="flex flex-wrap gap-1.5">
            <button onclick="tambahSoalKuisGuru(${kuisMingguAktif})" class="px-3 py-1.5 rounded-lg bg-indigo-100 text-indigo-800 text-xs font-bold hover:bg-indigo-200">+ Tambah Soal</button>
            <button onclick="toggleKunciKuisGuru(${kuisMingguAktif})" class="px-3 py-1.5 rounded-lg text-xs font-bold ${k.terkunci ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}">
              ${k.terkunci ? "🔓 Buka Kuis" : "🔒 Tutup Kuis"}
            </button>
          </div>` : ""}
      </div>

      <div class="flex flex-wrap gap-1.5">${tombolMinggu}</div>
      ${kontenSoal}
    </div>
  `;
}

function renderKuis15() {
  pasangSubTabKuisDiAktivitas();

  // 1. Render di dalam tab Aktivitas & TTS -> sub-kuis
  const wadahAkt = document.getElementById("wadahKuisAktivitas");
  if (wadahAkt) wadahAkt.innerHTML = buatHtmlKuis15("akt");

  // 2. Render juga di tab Kuis utama agar selalu sinkron
  const tabKuisUtama = document.getElementById("tab-kuis");
  if (tabKuisUtama) {
    tabKuisUtama.innerHTML = buatHtmlKuis15("utama");
  }
}

function pilihMingguKuis(idx) {
  kuisMingguAktif = idx;
  renderKuis15();
}

function cekKuis15(prefix) {
  const daftar = ambilDataKuis15();
  const k = daftar[kuisMingguAktif];
  let benar = 0;

  k.soal.forEach((item, idx) => {
    const dipilih = document.querySelector(`input[name="${prefix}-q-${idx}"]:checked`);
    if (dipilih && Number(dipilih.value) === item.jawaban) {
      benar++;
    }
  });

  const nilai = Math.round((benar / k.soal.length) * 100);
  const baruPertama = simpanSkorKuisUser(k.id, nilai);
  const bonusXp = baruPertama ? Math.max(10, benar * 5) : 0;

  if (bonusXp > 0) {
    if (typeof tambahXPSiswaAktif === "function") tambahXPSiswaAktif(bonusXp);
    else if (typeof state !== "undefined") { state.xp += bonusXp; saveState(); }
  }

  const out = document.getElementById(`hasilKuis-${prefix}`);
  if (out) {
    out.className = nilai >= 70 ? "text-xs sm:text-sm font-bold text-emerald-700" : "text-xs sm:text-sm font-bold text-amber-700";
    out.innerText = `Hasil ${k.minggu}: Benar ${benar}/${k.soal.length} (Skor: ${nilai}/100)${bonusXp ? ` • +${bonusXp} XP 🎉` : ""}`;
  }

  // Perbarui indikator centang minggu
  setTimeout(() => {
    const teksHasil = out ? out.innerText : "";
    const kelasHasil = out ? out.className : "";
    renderKuis15();
    const outBaru = document.getElementById(`hasilKuis-${prefix}`);
    if (outBaru) {
      outBaru.className = kelasHasil;
      outBaru.innerText = teksHasil;
    }
  }, 150);
}

// === KONTROL EDIT & BUKA/KUNCI KHUSUS GURU ===
function toggleKunciKuisGuru(idxMinggu) {
  if (!isModeGuruKuis()) return;
  const daftar = ambilDataKuis15();
  daftar[idxMinggu].terkunci = !daftar[idxMinggu].terkunci;
  simpanDataKuis15(daftar);
  renderKuis15();
}

function editSoalKuisGuru(idxMinggu, idxSoal) {
  if (!isModeGuruKuis()) return alert("Khusus Guru.");
  const daftar = ambilDataKuis15();
  const s = daftar[idxMinggu].soal[idxSoal];

  const p = prompt("Edit Pertanyaan:", s.pertanyaan);
  if (p === null) return;
  const a = prompt("Edit Opsi A:", s.opsi[0]);
  if (a === null) return;
  const b = prompt("Edit Opsi B:", s.opsi[1]);
  if (b === null) return;
  const c = prompt("Edit Opsi C:", s.opsi[2]);
  if (c === null) return;
  const d = prompt("Edit Opsi D:", s.opsi[3]);
  if (d === null) return;
  const k = prompt("Nomor Jawaban Benar (0=A, 1=B, 2=C, 3=D):", String(s.jawaban));
  if (k === null) return;

  daftar[idxMinggu].soal[idxSoal] = {
    pertanyaan: p.trim() || s.pertanyaan,
    opsi: [a.trim() || s.opsi[0], b.trim() || s.opsi[1], c.trim() || s.opsi[2], d.trim() || s.opsi[3]],
    jawaban: Math.min(3, Math.max(0, Number(k) || 0))
  };
  simpanDataKuis15(daftar);
  renderKuis15();
}

function tambahSoalKuisGuru(idxMinggu) {
  if (!isModeGuruKuis()) return alert("Khusus Guru.");
  const p = prompt("Masukkan Pertanyaan Baru:");
  if (!p) return;
  const a = prompt("Opsi A:") || "Opsi A";
  const b = prompt("Opsi B:") || "Opsi B";
  const c = prompt("Opsi C:") || "Opsi C";
  const d = prompt("Opsi D:") || "Opsi D";
  const k = prompt("Jawaban Benar (0=A, 1=B, 2=C, 3=D):", "0");

  const daftar = ambilDataKuis15();
  daftar[idxMinggu].soal.push({
    pertanyaan: p.trim(),
    opsi: [a.trim(), b.trim(), c.trim(), d.trim()],
    jawaban: Math.min(3, Math.max(0, Number(k) || 0))
  });
  simpanDataKuis15(daftar);
  renderKuis15();
}

function hapusSoalKuisGuru(idxMinggu, idxSoal) {
  if (!isModeGuruKuis()) return;
  const daftar = ambilDataKuis15();
  if (daftar[idxMinggu].soal.length <= 1) return alert("Minimal harus ada 1 soal.");
  if (!confirm("Hapus soal ini?")) return;
  daftar[idxMinggu].soal.splice(idxSoal, 1);
  simpanDataKuis15(daftar);
  renderKuis15();
}

// Kompatibilitas dengan app.js lama
window.renderKuis = renderKuis15;
window.cekKuis = () => cekKuis15("utama");
const daftarKuis = rawKuis15[0].soal.map(item => ({ pertanyaan: item[0], opsi: item[1], jawaban: item[2] }));

document.addEventListener("DOMContentLoaded", () => {
  renderKuis15();
});