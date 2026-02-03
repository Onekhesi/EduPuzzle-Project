/* =========================================
   DATABASE MATERI & SOAL (DARI BUKU IPAS KLS 5)
   ========================================= */
const DB_BAB = {
    1: {
        judul: "Bab 1: Cahaya & Bunyi",
        img: "bab1.JPEG",
        soal: [
            { q: "Cahaya merambat dengan arah...", ops: ["Berbelok", "Lurus", "Melingkar"], a: 1 },
            { q: "Benda yang dapat ditembus cahaya disebut...", ops: ["Benda Gelap", "Benda Bening", "Benda Buram"], a: 1 },
            { q: "Pelangi terjadi karena cahaya...", ops: ["Dipantulkan", "Diuraikan/Dibiaskan", "Diserap"], a: 1 },
            { q: "Bunyi dihasilkan oleh benda yang...", ops: ["Diam", "Bergetar", "Panas"], a: 1 },
            { q: "Bagian mata untuk mengatur cahaya masuk adalah...", ops: ["Pupil", "Retina", "Lensa"], a: 0 }
        ],
        materi: [
            "Cahaya selalu merambat lurus, contohnya saat sinar matahari masuk melalui celah jendela.",
            "Benda bening (transparan) seperti kaca bisa ditembus cahaya, sehingga kita bisa melihat apa yang ada di baliknya.",
            "Pelangi terjadi karena pembiasan dan penguraian cahaya putih matahari oleh titik-titik air hujan.",
            "Semua bunyi berasal dari benda yang bergetar. Getaran itu merambat melalui udara hingga ke telinga kita.",
            "Pupil adalah bagian mata yang bisa membesar dan mengecil untuk mengatur banyaknya cahaya yang masuk."
        ]
    },
    2: {
        judul: "Bab 2: Harmoni Ekosistem",
        img: "bab2.JPEG",
        soal: [
            { q: "Tumbuhan hijau berperan sebagai...", ops: ["Produsen", "Konsumen", "Pengurai"], a: 0 },
            { q: "Hewan pemakan tumbuhan disebut...", ops: ["Karnivora", "Herbivora", "Omnivora"], a: 1 },
            { q: "Kumpulan rantai makanan yang saling berhubungan disebut...", ops: ["Komunitas", "Jaring-jaring makanan", "Populasi"], a: 1 },
            { q: "Jamur dan bakteri berperan sebagai...", ops: ["Produsen", "Dekomposer/Pengurai", "Konsumen"], a: 1 },
            { q: "Sumber energi utama di bumi adalah...", ops: ["Air", "Matahari", "Angin"], a: 1 }
        ],
        materi: [
            "Tumbuhan disebut Produsen karena bisa membuat makanannya sendiri melalui fotosintesis.",
            "Herbivora adalah hewan yang memakan tumbuhan sebagai sumber energinya.",
            "Jaring-jaring makanan adalah gabungan dari beberapa rantai makanan yang saling berkaitan di suatu ekosistem.",
            "Dekomposer (pengurai) seperti jamur bertugas menguraikan sisa makhluk hidup yang sudah mati kembali ke tanah.",
            "Matahari adalah sumber energi utama. Energi cahaya diubah tumbuhan menjadi energi makanan."
        ]
    },
    3: {
        judul: "Bab 3: Magnet & Listrik",
        img: "bab3.JPEG",
        soal: [
            { q: "Benda yang dapat ditarik magnet terbuat dari...", ops: ["Kayu", "Besi/Logam", "Plastik"], a: 1 },
            { q: "Kutub magnet yang senama jika didekatkan akan...", ops: ["Tarik-menarik", "Tolak-menolak", "Diam"], a: 1 },
            { q: "Energi listrik bisa diubah menjadi gerak pada...", ops: ["Kipas Angin", "Lampu", "Setrika"], a: 0 },
            { q: "Benda yang tidak bisa menghantarkan listrik disebut...", ops: ["Konduktor", "Isolator", "Generator"], a: 1 },
            { q: "Sumber listrik yang menggunakan tenaga air disebut...", ops: ["PLTU", "PLTA", "PLTS"], a: 1 }
        ],
        materi: [
            "Magnet hanya menarik benda-benda yang terbuat dari logam tertentu seperti besi dan baja.",
            "Magnet memiliki dua kutub (Utara & Selatan). Kutub yang sama akan tolak-menolak, kutub berbeda akan tarik-menarik.",
            "Kipas angin adalah contoh perubahan energi listrik menjadi energi gerak.",
            "Isolator adalah benda yang tidak bisa menghantarkan arus listrik, seperti plastik dan karet, agar kita aman.",
            "PLTA (Pembangkit Listrik Tenaga Air) memanfaatkan aliran air deras untuk memutar turbin dan menghasilkan listrik."
        ]
    },
    4: {
        judul: "Bab 4: Bumi Kita",
        img: "bab4.JPEG",
        soal: [
            { q: "Lapisan daratan di bumi disebut...", ops: ["Hidrosfer", "Litosfer", "Atmosfer"], a: 1 },
            { q: "Bentuk permukaan bumi yang menonjol tinggi disebut...", ops: ["Lembah", "Gunung", "Danau"], a: 1 },
            { q: "Proses perputaran air di bumi disebut...", ops: ["Siklus Air", "Reboisasi", "Erosi"], a: 0 },
            { q: "Lapisan udara yang menyelimuti bumi disebut...", ops: ["Litosfer", "Atmosfer", "Hidrosfer"], a: 1 },
            { q: "Gunung yang bisa meletus disebut...", ops: ["Gunung Mati", "Gunung Berapi", "Bukit"], a: 1 }
        ],
        materi: [
            "Litosfer adalah lapisan kulit bumi yang keras atau daratan tempat kita memijak.",
            "Gunung adalah bagian permukaan bumi yang menjulang tinggi ke atas.",
            "Siklus air adalah perjalanan air dari laut menguap ke awan, turun jadi hujan, dan kembali ke laut.",
            "Atmosfer adalah lapisan udara yang melindungi bumi dan menyediakan oksigen untuk bernapas.",
            "Gunung berapi adalah gunung yang aktif dan bisa mengeluarkan magma dari dalam perut bumi."
        ]
    },
    5: {
        judul: "Bab 5: Tubuh Manusia",
        img: "bab5.JPEG",
        soal: [
            { q: "Organ utama pernapasan manusia adalah...", ops: ["Jantung", "Paru-paru", "Lambung"], a: 1 },
            { q: "Fungsi hidung selain menghirup udara adalah...", ops: ["Menyaring kotoran", "Memompa darah", "Mencerna makanan"], a: 0 },
            { q: "Makanan dicerna secara mekanik dan kimiawi di...", ops: ["Kerongkongan", "Mulut", "Usus Besar"], a: 1 },
            { q: "Tempat penyerapan sari-sari makanan terjadi di...", ops: ["Lambung", "Usus Halus", "Anus"], a: 1 },
            { q: "Gas yang kita hirup saat bernapas adalah...", ops: ["Oksigen", "Karbon Dioksida", "Nitrogen"], a: 0 }
        ],
        materi: [
            "Paru-paru adalah tempat pertukaran udara di dalam tubuh kita.",
            "Rambut-rambut halus di hidung berfungsi menyaring debu agar tidak masuk ke paru-paru.",
            "Di mulut, makanan dikunyah gigi (mekanik) dan dibantu air liur (kimiawi) agar mudah ditelan.",
            "Usus halus bertugas menyerap nutrisi/sari makanan untuk diedarkan ke seluruh tubuh.",
            "Tubuh kita membutuhkan Oksigen (O2) dari udara agar bisa tetap hidup dan berenergi."
        ]
    }
};

/* =========================================
   SISTEM APLIKASI UTAMA
   ========================================= */
let profiles = JSON.parse(localStorage.getItem('eduPuzzleProfiles')) || [];
let currentUser = null;
let currentBab = 1;
let currentScorePre = 0;
let currentScorePost = 0;

/* --- MANAJEMEN PROFIL --- */
function initProfilePage() {
    const list = document.getElementById('saved-profiles');
    list.innerHTML = '';
    profiles.forEach((p, index) => {
        let div = document.createElement('div');
        div.className = 'profile-card';
        div.innerHTML = `
            <button class="delete-btn" onclick="deleteProfile(${index}, event)">X</button>
            <img src="${p.avatar}" class="profile-img">
            <h4>${p.name}</h4>
            <small>${p.gender}</small>
        `;
        div.onclick = (e) => { if(e.target.className !== 'delete-btn') login(index); };
        list.appendChild(div);
    });
}

function showCreateProfile() {
    document.getElementById('create-profile-form').style.display = 'block';
    window.scrollTo(0, document.body.scrollHeight);
}

function cancelCreateProfile() {
    document.getElementById('create-profile-form').style.display = 'none';
    document.getElementById('new-name').value = '';
    document.getElementById('new-school').value = '';
}

function selectAvatar(file, el) {
    document.getElementById('selected-avatar-val').value = file;
    document.querySelectorAll('.avatar-opt').forEach(img => img.classList.remove('selected'));
    el.classList.add('selected');
}

function saveProfile() {
    const name = document.getElementById('new-name').value;
    const school = document.getElementById('new-school').value;
    const gender = document.getElementById('new-gender').value;
    const avatar = document.getElementById('selected-avatar-val').value;

    if(!name || !avatar) return alert("Isi nama dan pilih avatar dulu ya!");

    profiles.push({
        name, school, gender, avatar,
        progress: {} 
    });
    localStorage.setItem('eduPuzzleProfiles', JSON.stringify(profiles));
    cancelCreateProfile();
    initProfilePage();
}

function deleteProfile(index, event) {
    event.stopPropagation();
    if(confirm("Hapus profil ini?")) {
        profiles.splice(index, 1);
        localStorage.setItem('eduPuzzleProfiles', JSON.stringify(profiles));
        initProfilePage();
    }
}

function login(index) {
    currentUser = profiles[index];
    document.getElementById('profile-page').style.display = 'none';
    document.getElementById('main-nav').style.display = 'flex';
    document.getElementById('user-badge').innerHTML = `
        <img src="${currentUser.avatar}" class="user-avatar-small">
        <span>${currentUser.name}</span>
    `;
    showPage('home-page');
}

function logout() {
    currentUser = null;
    location.reload();
}

/* --- NAVIGASI HALAMAN --- */
function showPage(pageId) {
    document.querySelectorAll('section').forEach(sec => sec.style.display = 'none');
    document.getElementById(pageId).style.display = 'block';
    
    if(pageId === 'chapter-page') renderChapters();
    if(pageId === 'report-page') renderReport();
}

/* --- LOGIKA BAB & KUIS --- */
function renderChapters() {
    const grid = document.querySelector('.chapter-grid');
    grid.innerHTML = '';
    for(let i=1; i<=5; i++) {
        let div = document.createElement('div');
        div.className = 'chapter-card';
        div.innerHTML = `<div class="chapter-title">${DB_BAB[i].judul}</div>`;
        
        // Cek progress
        let prog = currentUser.progress['bab'+i];
        if(prog) {
            div.innerHTML += `<small>✅ Selesai (Nilai: ${prog.post})</small>`;
            div.style.borderColor = '#27ae60';
        } else {
            div.innerHTML += `<small>🆕 Belum Dimainkan</small>`;
        }
        
        div.onclick = () => startChapter(i);
        grid.appendChild(div);
    }
}

function startChapter(bab) {
    currentBab = bab;
    showPage('game-page');
    document.querySelectorAll('.stage-container').forEach(d => d.style.display='none');
    
    // Mulai dari Pre-test
    renderQuiz('pre');
    document.getElementById('stage-pretest').style.display = 'block';
}

function renderQuiz(type) {
    const data = DB_BAB[currentBab].soal;
    const container = document.getElementById(type === 'pre' ? 'quiz-pre' : 'quiz-post');
    container.innerHTML = '';
    
    data.forEach((item, idx) => {
        let div = document.createElement('div');
        div.className = 'quiz-item';
        div.innerHTML = `<p>${idx+1}. ${item.q}</p>`;
        
        item.ops.forEach((op, opIdx) => {
            div.innerHTML += `
                <label class="quiz-opt">
                    <input type="radio" name="q${type}${idx}" value="${opIdx}"> ${op}
                </label>
            `;
        });
        container.appendChild(div);
    });
}

// --- FUNGSI BARU: VALIDASI KELENGKAPAN JAWABAN ---
function validateQuiz(type) {
    const data = DB_BAB[currentBab].soal;
    for(let i=0; i<data.length; i++) {
        // Cek apakah ada opsi yang dipilih untuk soal ke-i
        let checked = document.querySelector(`input[name="q${type}${i}"]:checked`);
        // Jika tidak ada yang dicentang (null), return false
        if(!checked) return false;
    }
    return true; // Semua soal sudah ada jawabannya
}

function submitPreTest() {
    // 1. CEK VALIDASI SEBELUM LANJUT
    if(!validateQuiz('pre')) {
        alert("⚠️ Oops! Kamu belum menjawab semua pertanyaan.\nSilakan jawab semua soal Pre-Test dulu ya! 😊");
        return; // Berhenti di sini, tidak lanjut ke puzzle
    }

    // 2. Jika lolos validasi, hitung nilai & lanjut
    currentScorePre = calculateScore('pre');
    document.getElementById('stage-pretest').style.display = 'none';
    document.getElementById('stage-puzzle').style.display = 'block';
    initPuzzle();
}

function submitPostTest() {
    // 1. CEK VALIDASI SEBELUM LANJUT
    if(!validateQuiz('post')) {
        alert("⚠️ Wah, masih ada soal kosong!\nLengkapi jawaban Post-Test kamu dulu ya. Semangat! 🔥");
        return; // Berhenti di sini
    }

    // 2. Jika lolos validasi, hitung nilai & simpan
    currentScorePost = calculateScore('post');
    currentUser.progress['bab'+currentBab] = {
        pre: currentScorePre,
        post: currentScorePost,
        date: new Date().toLocaleDateString()
    };
    
    // Update LocalStorage
    let idx = profiles.findIndex(p => p.name === currentUser.name);
    profiles[idx] = currentUser;
    localStorage.setItem('eduPuzzleProfiles', JSON.stringify(profiles));

    // Tampilkan Hasil
    document.getElementById('stage-posttest').style.display = 'none';
    document.getElementById('stage-result').style.display = 'block';
    
    document.getElementById('res-content').innerHTML = `
        <p>Nilai Pre-Test: <strong>${currentScorePre}</strong></p>
        <p>Nilai Post-Test: <strong>${currentScorePost}</strong></p>
        <p>${currentScorePost > currentScorePre ? '🎉 Wah, nilai kamu meningkat! Hebat!' : 'Tetap semangat belajar ya!'}</p>
    `;
}

function calculateScore(type) {
    let score = 0;
    const data = DB_BAB[currentBab].soal;
    data.forEach((item, idx) => {
        let els = document.getElementsByName(`q${type}${idx}`);
        for(let el of els) {
            if(el.checked && parseInt(el.value) === item.a) score += 20; 
        }
    });
    return score;
}

/* --- LOGIKA PUZZLE --- */
let pieces = [];
function initPuzzle() {
    const area = document.getElementById('puzzle-area');
    area.innerHTML = '';
    pieces = [0,1,2,3,4,5,6,7,8];
    // Acak puzzle
    pieces.sort(() => Math.random() - 0.5);
    
    let imgUrl = DB_BAB[currentBab].img;

    pieces.forEach((pos, index) => {
        let div = document.createElement('div');
        div.className = 'puzzle-piece';
        div.style.backgroundImage = `url('${imgUrl}')`;
        let row = Math.floor(pos / 3);
        let col = pos % 3;
        div.style.backgroundPosition = `-${col*100}px -${row*100}px`;
        
        div.onclick = () => clickPiece(index);
        div.id = `piece-${index}`;
        area.appendChild(div);
    });
    document.getElementById('puzzle-status').innerText = "Belum Selesai...";
    document.getElementById('puzzle-status').style.color = "red";
}

let selectedIdx = null;
function clickPiece(idx) {
    if(selectedIdx === null) {
        selectedIdx = idx;
        document.getElementById(`piece-${idx}`).classList.add('selected');
    } else {
        let temp = pieces[idx];
        pieces[idx] = pieces[selectedIdx];
        pieces[selectedIdx] = temp;
        
        renderPuzzleState();
        selectedIdx = null;
        checkPuzzleWin();
    }
}

function renderPuzzleState() {
    let imgUrl = DB_BAB[currentBab].img;
    pieces.forEach((pos, index) => {
        let div = document.getElementById(`piece-${index}`);
        div.className = 'puzzle-piece'; 
        let row = Math.floor(pos / 3);
        let col = pos % 3;
        div.style.backgroundImage = `url('${imgUrl}')`;
        div.style.backgroundPosition = `-${col*100}px -${row*100}px`;
    });
}

function checkPuzzleWin() {
    let isWin = true;
    for(let i=0; i<9; i++) {
        if(pieces[i] !== i) isWin = false;
    }
    
    if(isWin) {
        document.getElementById('puzzle-status').innerText = "🎉 PUZZLE SELESAI!";
        document.getElementById('puzzle-status').style.color = "green";
        setTimeout(() => {
            alert("Selamat! Puzzle selesai. Mari pelajari materinya.");
            document.getElementById('stage-puzzle').style.display = 'none';
            document.getElementById('stage-materi').style.display = 'block';
            renderMateri();
        }, 500);
    }
}

/* --- RENDER MATERI --- */
function renderMateri() {
    const list = document.getElementById('materi-list');
    list.innerHTML = '';
    const dataSoal = DB_BAB[currentBab].soal;
    const dataMat = DB_BAB[currentBab].materi;
    
    dataSoal.forEach((item, idx) => {
        let div = document.createElement('div');
        div.className = 'materi-card';
        div.innerHTML = `
            <strong>Tentang Soal ${idx+1}: "${item.q}"</strong>
            <p>${dataMat[idx]}</p>
        `;
        list.appendChild(div);
    });
}

function goToPostTest() {
    document.getElementById('stage-materi').style.display = 'none';
    document.getElementById('stage-posttest').style.display = 'block';
    renderQuiz('post');
}

/* --- RAPORT --- */
function renderReport() {
    const area = document.getElementById('report-content');
    let html = `
        <div class="info-frame">
            <h3>Siswa: ${currentUser.name}</h3>
            <p>Sekolah: ${currentUser.school}</p>
        </div>
        <table>
            <thead><tr><th>Bab</th><th>Pre-Test</th><th>Post-Test</th><th>Status</th></tr></thead>
            <tbody>
    `;
    
    for(let i=1; i<=5; i++) {
        let p = currentUser.progress['bab'+i];
        if(p) {
            html += `<tr>
                <td>${DB_BAB[i].judul}</td>
                <td>${p.pre}</td>
                <td>${p.post}</td>
                <td>✅ Tuntas</td>
            </tr>`;
        } else {
            html += `<tr><td>${DB_BAB[i].judul}</td><td>-</td><td>-</td><td>❌ Belum</td></tr>`;
        }
    }
    html += `</tbody></table>`;
    area.innerHTML = html;
}

// Start app
initProfilePage();