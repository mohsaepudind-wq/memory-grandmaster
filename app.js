const LEVELS = [
  {
    level: 1,
    tier: "PEMULA • Foundation",
    title: "Memory Beginner",
    estDays: 7,
    retentionWaitLabel: "5–10 menit setelah menghafal",
    technique: "Repetition (pengulangan) & perhatian penuh",
    whatToMemorize: "5–10 kata acak, nama benda, angka sederhana",
    example: "Buku – Meja – Masjid – Air – Pohon (tutup daftar, sebutkan kembali).",
    targetSummary: "Mengingat 10 kata dengan akurasi ≥90% setelah 10 menit (minimal 9 benar).",
    examTask: "Hafalkan 10 kata acak dan sebutkan kembali tanpa catatan setelah jeda 10 menit.",
    studySeconds: 20
  },
  {
    level: 2,
    tier: "PEMULA • Foundation",
    title: "Memory Learner",
    estDays: 14,
    retentionWaitLabel: "15 menit setelah pengelompokan",
    technique: "Chunking (pengelompokan) & kategorisasi",
    whatToMemorize: "15–20 kata dalam 4 kategori, nomor, daftar pendek",
    example: "Memecah 12 angka menjadi 3 kelompok @ 4 angka, atau membagi 20 kata ke 4 kategori.",
    targetSummary: "Mengingat 20 kata yang dikelompokkan dengan akurasi ≥90% (minimal 18 benar).",
    examTask: "Hafalkan 20 kata dalam 4 kategori dengan akurasi minimal 18 benar.",
    studySeconds: 30
  },
  {
    level: 3,
    tier: "PEMULA • Foundation",
    title: "Memory Apprentice",
    estDays: 21,
    retentionWaitLabel: "24 jam setelah visualisasi",
    technique: "Association (asosiasi) & visualisasi",
    whatToMemorize: "20–30 kata, istilah, definisi sederhana",
    example: "Mengingat fotosintesis dengan membayangkan daun yang menangkap cahaya matahari.",
    targetSummary: "Mengingat 30 kata menggunakan asosiasi dan visualisasi dengan akurasi ≥90% setelah 24 jam (minimal 27 benar).",
    examTask: "Hafalkan 30 kata menggunakan asosiasi/visualisasi dan uji ulang setelah 24 jam.",
    studySeconds: 35
  },
  {
    level: 4,
    tier: "MENENGAH • Developing",
    title: "Memory Practitioner",
    estDays: 30,
    retentionWaitLabel: "24 jam dengan rute lokasi",
    technique: "Memory Palace & metode lokasi",
    whatToMemorize: "30–50 kata, urutan poin materi, 5–10 titik lokasi",
    example: "Menempatkan lima rukun Islam pada lima titik berbeda di dalam rumah imajiner.",
    targetSummary: "Menggunakan Memory Palace untuk mengingat 30–50 informasi dengan akurasi ≥90% urutan benar.",
    examTask: "Tempatkan 5–10 titik poin materi pada Memory Palace dan sebutkan urutannya (min 90% benar).",
    studySeconds: 40
  },
  {
    level: 5,
    tier: "MENENGAH • Developing",
    title: "Memory Specialist",
    estDays: 45,
    retentionWaitLabel: "24 jam setelah encoding cerita",
    technique: "Mnemonic, akronim & cerita penghubung",
    whatToMemorize: "50–75 informasi, daftar teori, nama tokoh, definisi",
    example: "Mengubah urutan konsep abstrak menjadi singkatan/akronim atau cerita visual berantai.",
    targetSummary: "Mengingat 50–75 informasi dengan mnemonic dan cerita penghubung (akurasi ≥90%, min 45/50 benar).",
    examTask: "Hafalkan 50 istilah/konsep memakai mnemonic atau cerita penghubung.",
    studySeconds: 45
  },
  {
    level: 6,
    tier: "MENENGAH • Developing",
    title: "Memory Expert",
    estDays: 60,
    retentionWaitLabel: "7 hari (jadwal hari ke-1, 3, 7, 14, 30)",
    technique: "Spaced Repetition & Active Recall",
    whatToMemorize: "1 bab buku, 20–30 konsep, definisi dan dalil",
    example: "Mengingat kembali inti bab tanpa catatan lalu mengulang pada hari ke-1, 3, 7, 14, 30.",
    targetSummary: "Mengingat 75 informasi / 1 bab buku (min 20 konsep) dengan akurasi ≥85% setelah 7 hari.",
    examTask: "Pelajari 1 bab buku (min 20 konsep) dan jelaskan kembali setelah 7 hari (≥85%).",
    studySeconds: 45
  },
  {
    level: 7,
    tier: "LANJUTAN • Advanced",
    title: "Memory Master",
    estDays: 90,
    retentionWaitLabel: "7 hari + sintesis antarkonsep",
    technique: "Mind Mapping, elaborative encoding & interleaving",
    whatToMemorize: "3 bab buku, teori, hubungan antarkonsep & tokoh",
    example: "Menghubungkan teori integrasi ilmu M. Amin Abdullah dengan konsep pendidikan Islam.",
    targetSummary: "Menguasai struktur 3 bab buku, menjelaskan dan menghubungkan konsep tanpa catatan (≥85%).",
    examTask: "Jelaskan struktur 3 bab buku dan perbandingan teori antartokoh tanpa catatan.",
    studySeconds: 50
  },
  {
    level: 8,
    tier: "LANJUTAN • Advanced",
    title: "Grandmaster Candidate",
    estDays: 120,
    retentionWaitLabel: "7 hari + pengujian acak lintas sudut",
    technique: "Dual Coding, Hierarchical Memory Palace & retrieval practice",
    whatToMemorize: "100 informasi terstruktur, kerangka buku, argumen akademik",
    example: "Mengingat kerangka satu buku lengkap (bab, subbab, teori, argumentasi) dan diuji tanpa urutan.",
    targetSummary: "Mengingat 100 informasi terstruktur dengan akurasi ≥90% setelah 7 hari dan mampu menerapkannya.",
    examTask: "Uji 100 informasi terstruktur dari berbagai sudut setelah jeda 7 hari (≥90%).",
    studySeconds: 55
  },
  {
    level: 9,
    tier: "LANJUTAN • Final Rank",
    title: "Memory Grandmaster",
    estDays: 180,
    retentionWaitLabel: "30 hari (Long-Term Mastery)",
    technique: "Integrative Memory & sistem memori multidimensi",
    whatToMemorize: "Pengetahuan lintas disiplin, dalil, teori, data, argumentasi",
    example: "Menjelaskan teori tanpa catatan, membandingkan, mengkritik, dan menerapkannya dalam penelitian.",
    targetSummary: "Akurasi ≥90–95% setelah 30 hari, mampu menjelaskan, mengkritik, dan menerapkan pengetahuan.",
    examTask: "Ujian integrasi pengetahuan lintas disiplin setelah 30 hari tanpa catatan.",
    studySeconds: 60
  }
];

const DRILL_BANK = {
  dasar: [
    { tag: "Benda", text: "Buku" },
    { tag: "Benda", text: "Meja" },
    { tag: "Lokasi", text: "Masjid" },
    { tag: "Alam", text: "Air" },
    { tag: "Alam", text: "Pohon" },
    { tag: "Angka Chunk", text: "1945" },
    { tag: "Angka Chunk", text: "2026" },
    { tag: "Lokasi Palace 1", text: "Pintu Utama" },
    { tag: "Lokasi Palace 2", text: "Ruang Tamu" },
    { tag: "Lokasi Palace 3", text: "Perpustakaan" },
    { tag: "Konsep", text: "Kompas" },
    { tag: "Konsep", text: "Lentera" }
  ],
  akademik: [
    { tag: "Tokoh", text: "M. Amin Abdullah" },
    { tag: "Teori", text: "Integrasi-Interkoneksi Ilmu" },
    { tag: "Konsep", text: "Epistemologi Pendidikan Islam" },
    { tag: "Konsep", text: "Tarbiyah" },
    { tag: "Konsep", text: "Ta'lim" },
    { tag: "Konsep", text: "Ta'dib" },
    { tag: "Metode", text: "Spider-Web Keilmuan" },
    { tag: "Argumentasi", text: "Dikotomi Ilmu Agama dan Umum" },
    { tag: "Konsep", text: "Axiologi Keilmuan" },
    { tag: "Konsep", text: "Ontologi Pendidikan" }
  ],
  quran: [
    { tag: "Surah 1", text: "Al-Fatihah (Pembukaan - 7 Ayat)" },
    { tag: "Surah 2", text: "Al-Baqarah (Sapi Betina - 286 Ayat)" },
    { tag: "Surah 3", text: "Ali 'Imran (Keluarga Imran - 200 Ayat)" },
    { tag: "Surah 112", text: "Al-Ikhlas (Tauhid Murni)" },
    { tag: "Surah 113", text: "Al-Falaq (Waktu Subuh)" },
    { tag: "Surah 114", text: "An-Nas (Manusia)" },
    { tag: "Rukun Iman", text: "Iman kepada Allah" },
    { tag: "Rukun Islam", text: "Syahadat" },
    { tag: "Tema Ayat", text: "Ulul Albab (Pemikir & Berdzikir)" },
    { tag: "Tema Ayat", text: "Iqra (Perintah Membaca & Meneliti)" }
  ]
};

// BANK SOAL LEVEL 6–9 (UNDERSTANDING & APPLICATION)
const QUIZ_BANK = [
  {
    id: "q1",
    minLevel: 6,
    topic: "pendidikan",
    dimension: "understanding",
    question: "Dalam khazanah Pendidikan Islam klasik, apa perbedaan mendasar antara konsep Ta'lim dan Ta'dib menurut Syed Muhammad Naquib al-Attas?",
    options: [
      "Ta'lim menekankan transfer ilmu kognitif dan pengajaran, sedangkan Ta'dib menekankan penanaman adab, pengenalan tempat segala sesuatu secara tepat, dan pembentukan manusia beradab.",
      "Ta'lim hanya berlaku untuk pendidikan anak usia dini, sedangkan Ta'dib khusus untuk pendidikan tinggi.",
      "Ta'lim berfokus pada pelatihan fisik, sedangkan Ta'dib berfokus pada hafalan kosakata.",
      "Keduanya memiliki makna identik tanpa perbedaan penekanan epistemologis."
    ],
    answer: 0,
    explanation: "Al-Attas menegaskan bahwa Ta'dib lebih komprehensif sebagai tujuan inti pendidikan Islam karena mencakup ilmu dan amal yang menempatkan sesuatu pada proporsi yang adil (adab)."
  },
  {
    id: "q2",
    minLevel: 6,
    topic: "tafsir",
    dimension: "understanding",
    question: "Konsep 'Ulul Albab' dalam Al-Qur'an (seperti pada QS. Ali 'Imran: 190–191) memadukan dua aktivitas intelektual-spiritual utama. Manakah rumusan yang paling tepat?",
    options: [
      "Hafalan teks secara harfiah dan isolasi diri dari fenomena alam.",
      "Dzikir (kesadaran transendental kepada Allah) dan Fikr (observasi kritis serta perenungan atas penciptaan langit dan bumi).",
      "Debat retoris dan penguasaan bahasa asing semata.",
      "Kepatuhan tanpa bertanya dan penolakan terhadap metode empiris."
    ],
    answer: 1,
    explanation: "QS. Ali 'Imran: 191 menggambarkan Ulul Albab sebagai orang yang berdzikir dalam segala keadaan sekaligus memikirkan (yatafakkarun) hukum penciptaan alam semesta."
  },
  {
    id: "q3",
    minLevel: 6,
    topic: "pendidikan",
    dimension: "application",
    question: "Studi Kasus: Sebuah madrasah mendapati siswa mampu menghafal dalil-dalil kebersihan dengan baik, tetapi lingkungan kelas tetap kotor. Jika menerapkan kerangka integrasi Tarbiyah–Ta'lim–Ta'dib, langkah evaluasi pembelajaran mana yang paling tepat?",
    options: [
      "Menambah jumlah ayat yang wajib dihafal setiap pekan agar siswa lebih patuh.",
      "Mengubah evaluasi dari sekadar tes hafalan definisi (Ta'lim) menjadi pembiasaan tanggung jawab ekologis dan keteladanan adab harian (Tarbiyah & Ta'dib).",
      "Menghapus pelajaran teori dan menggantinya seluruhnya dengan kerja bakti tanpa refleksi nilai.",
      "Memberikan sanksi administratif tanpa menjelaskan keterkaitan dalil dengan tanggung jawab khalifah."
    ],
    answer: 1,
    explanation: "Penerapan Pendidikan Islam menuntut penyatuan dimensi kognitif (Ta'lim), pembinaan bertahap (Tarbiyah), dan internalisasi adab dalam perilaku nyata (Ta'dib)."
  },
  {
    id: "q4",
    minLevel: 7,
    topic: "pendidikan",
    dimension: "understanding",
    question: "Dalam metafora Jaring Laba-Laba (Spider-Web) keilmuan M. Amin Abdullah, mengapa hubungan antar-disiplin ilmu disebut 'integrasi-interkoneksi' dan bukan sekadar 'islamisasi'?",
    options: [
      "Karena setiap disiplin ilmu (wahyu, alam, sosial-humaniora) memiliki otonomi metodologis namun saling menyapa, berdialog, dan melengkapi tanpa saling meniadakan.",
      "Karena ilmu agama harus menggantikan seluruh metodologi sains modern.",
      "Karena sains modern dianggap bebas nilai dan tidak boleh disentuh oleh perspektif etika.",
      "Karena jaring laba-laba memisahkan ilmu ke dalam kotak-kotak yang tertutup rapat."
    ],
    answer: 0,
    explanation: "Paradigma integrasi-interkoneksi menolak dikotomi kaku maupun peleburan paksa; masing-masing wilayah keilmuan berdialog secara terbuka dan kritis."
  },
  {
    id: "q5",
    minLevel: 7,
    topic: "tafsir",
    dimension: "application",
    question: "Studi Kasus: Seorang peneliti mengkaji ayat-ayat tentang amanah lingkungan (QS. Al-Baqarah: 30 & Ar-Rum: 41) untuk menyusun modul literasi ekologi. Pendekatan tafsir tematik (maudhu'i) manakah yang menunjukkan penerapan metodologis yang sahih?",
    options: [
      "Mengambil satu potongan ayat tanpa memperhatikan asbabun nuzul dan munasabah ayat sebelum-sesudahnya.",
      "Menghimpun seluruh ayat terkait tema khilafah dan kerusakan bumi, menganalisis konteks turunnya dan korelasi antarayat, lalu merumuskan prinsip etika pengelolaan alam.",
      "Menyamakan seluruh istilah bahasa Arab dengan istilah teknis biologi modern tanpa kajian semantik.",
      "Mengabaikan literatur tafsir klasik maupun kontemporer dan hanya mengandalkan terjemahan ringkas."
    ],
    answer: 1,
    explanation: "Metode tafsir maudhu'i mensyaratkan penghimpunan ayat-ayat setema secara komprehensif, analisis semantik-kontekstual, dan perumusan struktur konsep yang utuh."
  },
  {
    id: "q6",
    minLevel: 8,
    topic: "pendidikan",
    dimension: "application",
    question: "Studi Kasus (Level 8–9 Integrasi Lintas Disiplin): Kamu diminta merancang kurikulum penguatan berpikir komputasional (computational thinking) bagi calon guru MI/SD berbasis kerangka Use–Modify–Create yang terintegrasi nilai-nilai keislaman. Manakah rancangan yang paling mencerminkan sintesis tingkat Grandmaster?",
    options: [
      "Meminta mahasiswa menghafal definisi algoritma dan menempelkan ayat Al-Qur'an di sampul modul tanpa keterkaitan aktivitas.",
      "Menerapkan tahapan Use (menganalisis pola & dekomposisi masalah sosial-keagamaan), Modify (memodifikasi solusi logis dengan prinsip amanah dan kemaslahatan), hingga Create (merancang media ajar unplugged yang etis dan kontekstual).",
      "Fokus pada penguasaan bahasa pemrograman tingkat lanjut tanpa memperhatikan pedagogi guru MI/SD.",
      "Mengganti seluruh latihan logika dengan ceramah sejarah pendidikan."
    ],
    answer: 1,
    explanation: "Integrasi tingkat tinggi memadukan struktur pedagogis (Use–Modify–Create), keterampilan berpikir sistematis (dekomposisi, pengenalan pola, abstraksi, algoritma), dan dimensi aksiologis Islam secara fungsional."
  },
  {
    id: "q7",
    minLevel: 8,
    topic: "tafsir",
    dimension: "understanding",
    question: "Mengapa prinsip 'munasabah' (korelasi antarayat dan antarsurah) sangat selaras dengan teknik Hierarchical Memory Palace pada Level 8–9?",
    options: [
      "Karena munasabah memandang Al-Qur'an sebagai satu kesatuan struktur tematik yang saling terhubung secara logis, bukan fragmen yang terpisah-pisah.",
      "Karena munasabah hanya menghitung jumlah huruf pada setiap surah.",
      "Karena munasabah meniadakan urutan mushaf Utsmani.",
      "Karena teknik memori tidak memerlukan pemahaman hubungan makna antarbagian."
    ],
    answer: 0,
    explanation: "Memahami munasabah membangun peta struktur makro (bab/surah -> subtema -> ayat), yang secara kognitif memperkuat hierarchical memory dan retrieval lintas sudut."
  },
  {
    id: "q8",
    minLevel: 9,
    topic: "pendidikan",
    dimension: "application",
    question: "Kritik & Sintesis (Level 9): Ketika membandingkan epistemologi Bayani, Irfani, dan Burhani menurut Muhammad Abed al-Jabiri, kelemahan apa yang muncul jika sistem pendidikan hanya bertumpu pada nalar Bayani semata, dan bagaimana solusinya?",
    options: [
      "Nalar Bayani menghasilkan kecenderungan tekstual-normatif yang kurang responsif terhadap realitas empiris; solusinya adalah menyinergikannya secara sirkuler dengan nalar Burhani (empiris-rasional) dan Irfani (etis-intuitif).",
      "Nalar Bayani terlalu mengandalkan eksperimen laboratorium sehingga melupakan teks wahyu.",
      "Nalar Burhani harus dihapuskan karena bertentangan dengan tradisi keilmuan Islam.",
      "Nalar Irfani menggantikan seluruh kebutuhan terhadap verifikasi data empiris."
    ],
    answer: 0,
    explanation: "Sinergi sirkuler Bayani–Burhani–Irfani mencegah rigiditas tekstual sekaligus menjaga agar rasionalitas empiris tetap terhubung dengan kedalaman etika dan spiritualitas."
  }
];

const ROUTINES = {
  30: [
    { name: "Menghafal kata atau angka", minutes: 5 },
    { name: "Asosiasi dan visualisasi", minutes: 5 },
    { name: "Memory Palace", minutes: 5 },
    { name: "Active Recall materi bacaan", minutes: 10 },
    { name: "Mengulang hafalan sebelumnya", minutes: 5 }
  ],
  45: [
    { name: "Latihan konsentrasi (meningkatkan fokus)", minutes: 5 },
    { name: "Hafalan kata, angka, atau istilah", minutes: 10 },
    { name: "Memory Palace dan asosiasi (encoding)", minutes: 10 },
    { name: "Active Recall (pengambilan informasi)", minutes: 10 },
    { name: "Spaced Repetition (mempertahankan ingatan)", minutes: 5 },
    { name: "Menjelaskan ulang (menguji pemahaman)", minutes: 5 }
  ]
};

const STORAGE_KEY = "memory_grandmaster_state_v1";

let state = loadState();
let drillInterval = null;
let routineInterval = null;
let routineSecondsLeft = 300;
let currentDrillItems = [];
let activeQuizItems = [];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn("Gagal membaca localStorage:", e);
  }
  return {
    unlockedLevel: 1,
    completedLevels: [],
    sessionsCompleted: 0,
    retentionReady: false,
    examHistory: []
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  renderHeaderStats();
}

function renderHeaderStats() {
  const activeLvl = LEVELS.find((l) => l.level === state.unlockedLevel) || LEVELS[8];
  document.getElementById("currentRankBadge").textContent = `LEVEL ${activeLvl.level} / 9`;
  document.getElementById("currentTitle").textContent = activeLvl.title;
  document.getElementById("totalSessions").textContent = `${state.sessionsCompleted} Sesi`;
  const masteryPct = Math.min(100, Math.round((state.completedLevels.length / 9) * 100));
  document.getElementById("pillarScore").textContent = `${masteryPct}%`;
}

function renderCurriculum() {
  const grid = document.getElementById("levelsGrid");
  grid.innerHTML = "";

  LEVELS.forEach((lvl) => {
    const isDone = state.completedLevels.includes(lvl.level);
    const isUnlocked = lvl.level <= state.unlockedLevel;
    const statusClass = isDone ? "completed" : isUnlocked ? "unlocked" : "locked";
    const pillClass = isDone ? "done" : isUnlocked ? "active" : "lock";
    const pillText = isDone ? "LULUS" : isUnlocked ? "AKTIF" : "TERKUNCI";

    const card = document.createElement("article");
    card.className = `level-card ${statusClass}`;
    card.innerHTML = `
      <div>
        <div class="level-top">
          <span class="tier-tag">LEVEL ${lvl.level} • ${lvl.tier}</span>
          <span class="status-pill ${pillClass}">${pillText}</span>
        </div>
        <h3 style="margin: 0.45rem 0;">${lvl.title}</h3>
        <div class="level-meta">
          <p><strong>Teknik:</strong> ${lvl.technique}</p>
          <p><strong>Materi:</strong> ${lvl.whatToMemorize}</p>
          <p><strong>Target Kelulusan:</strong> ${lvl.targetSummary}</p>
          <p><strong>Estimasi Latihan:</strong> ${lvl.estDays} hari</p>
        </div>
      </div>
      <div class="action-row">
        ${
          isUnlocked
            ? `<button class="btn-secondary full-width" onclick="jumpToLevel(${lvl.level})">Latih Level ${lvl.level}</button>`
            : `<button class="btn-secondary full-width" disabled>Selesaikan Level ${lvl.level - 1} Dahulu</button>`
        }
      </div>
    `;
    grid.appendChild(card);
  });
}

window.jumpToLevel = function (lvlNum) {
  document.getElementById("trainLevelSelect").value = String(lvlNum);
  updateLevelGuide();
  switchTab("training");
};

function populateLevelSelect() {
  const select = document.getElementById("trainLevelSelect");
  select.innerHTML = "";
  LEVELS.forEach((lvl) => {
    const opt = document.createElement("option");
    opt.value = lvl.level;
    opt.textContent = `Level ${lvl.level} — ${lvl.title} (${lvl.technique.split("&")[0].trim()})`;
    select.appendChild(opt);
  });
  select.value = String(state.unlockedLevel);
  select.addEventListener("change", updateLevelGuide);
  updateLevelGuide();
}

function updateLevelGuide() {
  const lvlNum = Number(document.getElementById("trainLevelSelect").value);
  const lvl = LEVELS.find((l) => l.level === lvlNum) || LEVELS[0];
  document.getElementById("levelGuideBox").innerHTML = `
    <strong>Panduan Teknik Level ${lvl.level} (${lvl.title}):</strong> ${lvl.technique}<br/>
    <strong>Contoh Penerapan:</strong> ${lvl.example}<br/>
    <strong>Target Ujian:</strong> ${lvl.targetSummary}
  `;
}

function startDrill() {
  clearInterval(drillInterval);
  const lvlNum = Number(document.getElementById("trainLevelSelect").value);
  const domain = document.getElementById("domainSelect").value;
  const lvl = LEVELS.find((l) => l.level === lvlNum) || LEVELS[0];
  const pool = [...DRILL_BANK[domain]];

  const itemCount = Math.min(pool.length, 4 + lvlNum);
  currentDrillItems = pool.sort(() => Math.random() - 0.5).slice(0, itemCount);

  const stage = document.getElementById("drillStage");
  const cardsBox = document.getElementById("drillCards");
  const recallArea = document.getElementById("recallArea");
  const resultBox = document.getElementById("drillResult");

  stage.classList.remove("hidden");
  recallArea.classList.add("hidden");
  resultBox.classList.add("hidden");
  cardsBox.classList.remove("hidden");

  document.getElementById("drillPhaseBadge").textContent = "FASE 1: ENCODING (HAFALKAN & VISUALISASIKAN)";
  document.getElementById("drillPrompt").innerHTML = `
    Gunakan teknik <strong>${lvl.technique}</strong> untuk mengingat <strong>${itemCount} item</strong> berikut sebelum waktu habis:
  `;

  cardsBox.innerHTML = currentDrillItems
    .map(
      (item, idx) => `
      <div class="memory-item-card">
        <small>Lokasi #${idx + 1} • ${item.tag}</small>
        <strong>${item.text}</strong>
      </div>
    `
    )
    .join("");

  let seconds = lvl.studySeconds;
  updateDrillTimerDisplay(seconds);

  drillInterval = setInterval(() => {
    seconds -= 1;
    updateDrillTimerDisplay(seconds);
    if (seconds <= 0) {
      clearInterval(drillInterval);
      enterRecallPhase();
    }
  }, 1000);
}

function updateDrillTimerDisplay(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  document.getElementById("drillTimer").textContent = `${m}:${s}`;
}

function enterRecallPhase() {
  document.getElementById("drillPhaseBadge").textContent = "FASE 2: ACTIVE RECALL (TANPA CATATAN)";
  document.getElementById("drillPrompt").textContent = "Kartu telah ditutup. Tuliskan kembali semua item yang kamu ingat!";
  document.getElementById("drillCards").classList.add("hidden");
  document.getElementById("recallArea").classList.remove("hidden");
  document.getElementById("recallInput").value = "";
  document.getElementById("recallInput").focus();
}

function evaluateDrillRecall() {
  const raw = document.getElementById("recallInput").value.trim().toLowerCase();
  const userTokens = raw
    .split(/[\n,;]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  let matched = 0;
  const missed = [];

  currentDrillItems.forEach((item) => {
    const target = item.text.toLowerCase();
    const coreWord = target.split("(")[0].trim();
    const found = userTokens.some((u) => (target.includes(u) && u.length >= 3) || u.includes(coreWord));
    if (found) matched += 1;
    else missed.push(item.text);
  });

  const accuracy = Math.round((matched / currentDrillItems.length) * 100);
  const passed = accuracy >= 90;
  const resultBox = document.getElementById("drillResult");

  resultBox.className = `result-box ${passed ? "pass" : "fail"}`;
  resultBox.classList.remove("hidden");
  resultBox.innerHTML = `
    <strong>Hasil Active Recall: ${matched} / ${currentDrillItems.length} (${accuracy}%)</strong><br/>
    <span>${
      passed
        ? "Target akurasi ≥90% tercapai! Skor Recall otomatis disalin ke tab Ujian Kenaikan Level."
        : "Belum mencapai standar ≥90%. Ulangi asosiasi/Memory Palace pada item yang terlewat."
    }</span>
    ${missed.length ? `<p style="margin-top:0.5rem;"><strong>Item terlewat:</strong> ${missed.join(", ")}</p>` : ""}
  `;

  document.getElementById("scoreRecall").value = accuracy;
}

// LOGIKA KUIS UNDERSTANDING & APPLICATION (LEVEL 6-9)
function startConceptualQuiz() {
  const targetLvl = Number(document.getElementById("quizLevelSelect").value);
  const topic = document.getElementById("quizTopicSelect").value;

  let filtered = QUIZ_BANK.filter((q) => q.minLevel <= targetLvl);
  if (topic !== "all") {
    filtered = filtered.filter((q) => q.topic === topic);
  }

  activeQuizItems = filtered.sort(() => Math.random() - 0.5);

  const container = document.getElementById("quizContainer");
  const form = document.getElementById("quizForm");
  const resultBox = document.getElementById("quizResultBox");

  container.classList.remove("hidden");
  resultBox.classList.add("hidden");
  document.getElementById("quizMetaBadge").textContent = `LEVEL ${targetLvl} • UJIAN KONSEPTUAL & STUDI KASUS`;
  document.getElementById("quizQuestionCounter").textContent = `Total ${activeQuizItems.length} Soal`;

  form.innerHTML = activeQuizItems
    .map(
      (q, idx) => `
      <div class="quiz-item" id="quiz-card-${q.id}">
        <div class="quiz-item-head">
          <strong>Soal ${idx + 1}</strong>
          <span class="quiz-type-badge ${q.dimension}">
            ${q.dimension === "understanding" ? "Understanding (Min 85%)" : "Application (Min 80%)"}
          </span>
        </div>
        <p>${q.question}</p>
        <div class="quiz-options">
          ${q.options
            .map(
              (opt, oIdx) => `
              <label class="quiz-option-label">
                <input type="radio" name="ans_${q.id}" value="${oIdx}" />
                <span>${opt}</span>
              </label>
            `
            )
            .join("")}
        </div>
        <div id="exp-${q.id}" class="quiz-explanation hidden"></div>
      </div>
    `
    )
    .join("");
}

function submitConceptualQuiz() {
  if (!activeQuizItems.length) return;

  let uTotal = 0, uCorrect = 0;
  let aTotal = 0, aCorrect = 0;

  activeQuizItems.forEach((q) => {
    const selected = document.querySelector(`input[name="ans_${q.id}"]:checked`);
    const userVal = selected ? Number(selected.value) : -1;
    const isRight = userVal === q.answer;

    if (q.dimension === "understanding") {
      uTotal += 1;
      if (isRight) uCorrect += 1;
    } else {
      aTotal += 1;
      if (isRight) aCorrect += 1;
    }

    const expEl = document.getElementById(`exp-${q.id}`);
    expEl.classList.remove("hidden");
    expEl.className = `quiz-explanation ${isRight ? "" : "wrong"}`;
    expEl.innerHTML = `
      <strong>${isRight ? "Benar!" : "Kurang Tepat."}</strong> ${q.explanation}
    `;
  });

  const uScore = uTotal ? Math.round((uCorrect / uTotal) * 100) : 100;
  const aScore = aTotal ? Math.round((aCorrect / aTotal) * 100) : 100;
  const passU = uScore >= 85;
  const passA = aScore >= 80;

  // Sinkronkan skor ke form Ujian Kenaikan Level (Tab 5)
  document.getElementById("scoreUnderstanding").value = uScore;
  document.getElementById("scoreApplication").value = aScore;
  document.getElementById("examReflection").value =
    `Hasil Kuis Konseptual & Studi Kasus Level ${document.getElementById("quizLevelSelect").value}: Understanding ${uScore}% (${uCorrect}/${uTotal}), Application ${aScore}% (${aCorrect}/${aTotal}).`;

  const resultBox = document.getElementById("quizResultBox");
  resultBox.classList.remove("hidden");
  resultBox.className = `result-box ${passU && passA ? "pass" : "fail"}`;
  resultBox.innerHTML = `
    <strong>Rekap Evaluasi Konseptual &amp; Studi Kasus:</strong><br/>
    • <strong>Understanding:</strong> ${uScore}% (${uCorrect}/${uTotal}) — Standar &ge;85% [${passU ? "MEMENUHI" : "BELUM"}]<br/>
    • <strong>Application:</strong> ${aScore}% (${aCorrect}/${aTotal}) — Standar &ge;80% [${passA ? "MEMENUHI" : "BELUM"}]<br/>
    <p style="margin-top:0.5rem;">
      ${
        passU && passA
          ? "Kedua indikator lulus! Nilai Understanding dan Application telah otomatis diisikan ke Tab 5 (Ujian Kenaikan Level)."
          : "Pelajari pembahasan di atas, lalu ulangi kuis hingga Understanding ≥85% dan Application ≥80%."
      }
    </p>
  `;
}

function renderDailyRoutines() {
  const mode = Number(document.getElementById("programModeSelect").value);
  const list = document.getElementById("dailyRoutineList");
  const blocks = ROUTINES[mode];

  list.innerHTML = blocks
    .map(
      (b, idx) => `
      <div class="routine-item ${idx === 0 ? "selected" : ""}" data-min="${b.minutes}" data-name="${b.name}">
        <span>${idx + 1}. ${b.name}</span>
        <strong>${b.minutes} menit</strong>
      </div>
    `
    )
    .join("");

  selectRoutineBlock(blocks[0].minutes, blocks[0].name);

  list.querySelectorAll(".routine-item").forEach((el) => {
    el.addEventListener("click", () => {
      list.querySelectorAll(".routine-item").forEach((i) => i.classList.remove("selected"));
      el.classList.add("selected");
      selectRoutineBlock(Number(el.dataset.min), el.dataset.name);
    });
  });
}

function selectRoutineBlock(minutes, name) {
  clearInterval(routineInterval);
  routineSecondsLeft = minutes * 60;
  document.getElementById("routineActiveLabel").textContent = `Blok Aktif: ${name} (${minutes} menit)`;
  updateRoutineTimerText();
}

function updateRoutineTimerText() {
  const m = String(Math.floor(routineSecondsLeft / 60)).padStart(2, "0");
  const s = String(routineSecondsLeft % 60).padStart(2, "0");
  document.getElementById("routineTimerDisplay").textContent = `${m}:${s}`;
}

function renderExamPanel() {
  const activeLvl = LEVELS.find((l) => l.level === state.unlockedLevel) || LEVELS[8];
  document.getElementById("examLevelHeader").textContent = `Ujian Level ${activeLvl.level}: ${activeLvl.title}`;
  document.getElementById("examSpecBox").innerHTML = `
    <strong>Bentuk Ujian Praktik:</strong> ${activeLvl.examTask}<br/>
    <strong>Standar Kelulusan:</strong> ${activeLvl.targetSummary}
  `;
  document.getElementById("retentionRequirementText").textContent =
    `Jeda waktu yang disarankan untuk Level ${activeLvl.level}: ${activeLvl.retentionWaitLabel}.`;

  const historyList = document.getElementById("examHistoryList");
  if (!state.examHistory.length) {
    historyList.innerHTML = "<li>Belum ada riwayat ujian. Selesaikan latihan lalu ajukan evaluasi kenaikan level.</li>";
  } else {
    historyList.innerHTML = state.examHistory
      .slice()
      .reverse()
      .map(
        (h) => `
        <li>
          <strong>Level ${h.level} (${h.title})</strong> — Skor Akhir: <strong>${h.finalScore}/100</strong>
          [${h.passed ? "LULUS" : "ULANGI"}]<br/>
          <small>${h.date} • R:${h.recall}% | Ret:${h.retention}% | U:${h.understanding}% | A:${h.application}%</small>
        </li>
      `
      )
      .join("");
  }
}

function handleExamSubmit(e) {
  e.preventDefault();
  const activeLvl = LEVELS.find((l) => l.level === state.unlockedLevel) || LEVELS[8];

  const recall = Number(document.getElementById("scoreRecall").value);
  const retention = Number(document.getElementById("scoreRetention").value);
  const understanding = Number(document.getElementById("scoreUnderstanding").value);
  const application = Number(document.getElementById("scoreApplication").value);
  const reflection = document.getElementById("examReflection").value.trim();

  const finalScore = Number(
    (recall * 0.3 + retention * 0.3 + understanding * 0.2 + application * 0.2).toFixed(1)
  );

  const failures = [];
  if (!state.retentionReady) failures.push("Jeda retensi belum dikonfirmasi selesai");
  if (recall < 90) failures.push(`Recall ${recall}% (minimal 90%)`);
  if (retention < 85) failures.push(`Retention ${retention}% (minimal 85%)`);
  if (understanding < 85) failures.push(`Understanding ${understanding}% (minimal 85%)`);
  if (application < 80) failures.push(`Application ${application}% (minimal 80%)`);
  if (finalScore < 85) failures.push(`Total skor ${finalScore} (minimal 85/100)`);
  if (reflection.length < 15) failures.push("Ringkasan penjelasan ulang terlalu singkat");

  const passed = failures.length === 0;
  const verdict = document.getElementById("examVerdict");
  verdict.className = `result-box ${passed ? "pass" : "fail"}`;
  verdict.classList.remove("hidden");

  if (passed) {
    if (!state.completedLevels.includes(activeLvl.level)) {
      state.completedLevels.push(activeLvl.level);
    }
    if (state.unlockedLevel < 9) {
      state.unlockedLevel += 1;
    }
    state.retentionReady = false;
    verdict.innerHTML = `
      <strong>SELAMAT! LULUS LEVEL ${activeLvl.level} (${activeLvl.title})</strong><br/>
      Nilai Total: <strong>${finalScore}/100</strong>. ${
        activeLvl.level < 9
          ? `Level ${state.unlockedLevel} kini terbuka!`
          : "Kamu telah mencapai peringkat tertinggi: MEMORY GRANDMASTER (9/9)!"
      }
    `;
  } else {
    verdict.innerHTML = `
      <strong>BELUM MEMENUHI STANDAR KENAIKAN LEVEL (${finalScore}/100)</strong><br/>
      Perbaiki komponen berikut sebelum mengulang ujian:
      <ul style="margin: 0.4rem 0 0 1.2rem;">
        ${failures.map((f) => `<li>${f}</li>`).join("")}
      </ul>
    `;
  }

  state.examHistory.push({
    level: activeLvl.level,
    title: activeLvl.title,
    recall,
    retention,
    understanding,
    application,
    finalScore,
    passed,
    date: new Date().toLocaleDateString("id-ID")
  });

  saveState();
  renderCurriculum();
  populateLevelSelect();
  renderExamPanel();
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach((p) => {
    p.classList.toggle("active", p.id === `tab-${tabName}`);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.getElementById("btnStartDrill").addEventListener("click", startDrill);
  document.getElementById("btnSubmitRecall").addEventListener("click", evaluateDrillRecall);

  document.getElementById("btnStartQuiz").addEventListener("click", startConceptualQuiz);
  document.getElementById("btnSubmitQuiz").addEventListener("click", submitConceptualQuiz);

  document.getElementById("programModeSelect").addEventListener("change", renderDailyRoutines);
  document.getElementById("btnStartRoutineTimer").addEventListener("click", () => {
    clearInterval(routineInterval);
    routineInterval = setInterval(() => {
      if (routineSecondsLeft > 0) {
        routineSecondsLeft -= 1;
        updateRoutineTimerText();
      } else {
        clearInterval(routineInterval);
        alert("Blok latihan harian selesai! Lanjutkan ke blok berikutnya.");
      }
    }, 1000);
  });

  document.getElementById("btnResetRoutineTimer").addEventListener("click", () => {
    const selected = document.querySelector(".routine-item.selected");
    if (selected) selectRoutineBlock(Number(selected.dataset.min), selected.dataset.name);
  });

  document.getElementById("btnCompleteDailySession").addEventListener("click", () => {
    state.sessionsCompleted += 1;
    saveState();
    alert(`Sesi latihan harian dicatat! Total sesi: ${state.sessionsCompleted}`);
  });

  document.getElementById("btnStartRetentionWait").addEventListener("click", () => {
    state.retentionReady = false;
    document.getElementById("retentionStatus").textContent =
      "Status Retensi: Timer jeda berjalan... Jangan membuka catatan selama jeda.";
  });

  document.getElementById("btnSimulateWait").addEventListener("click", () => {
    state.retentionReady = true;
    document.getElementById("retentionStatus").textContent =
      "Status Retensi: SIAP DIUJI (Jeda waktu telah terpenuhi).";
  });

  document.getElementById("examEvaluationForm").addEventListener("submit", handleExamSubmit);

  document.getElementById("btnExportProgress").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "memory-grandmaster-progress.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("btnResetAll").addEventListener("click", () => {
    if (confirm("Hapus seluruh progres level dan riwayat ujian?")) {
      localStorage.removeItem(STORAGE_KEY);
      state = loadState();
      renderHeaderStats();
      renderCurriculum();
      populateLevelSelect();
      renderExamPanel();
    }
  });

  renderHeaderStats();
  renderCurriculum();
  populateLevelSelect();
  renderDailyRoutines();
  renderExamPanel();
});
