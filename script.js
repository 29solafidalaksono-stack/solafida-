// Dataset kalimat yang telah diperbarui dan dikonversi ke huruf kecil
const quotes = [
    "honey comb combination",
    "six seven and six one",
    "my mom is kinda homeless",
    "laser eye",
    "i live with my dad",
    "happy halloween",
    "what is bro doing", // Dikonversi ke lowercase
    "our brains are shrinking", // Dikonversi ke lowercase
    "our ancestors are smarter than us", // Dikonversi ke lowercase
    // Kalimat baru dari user:
    "khaby lame mechanism",
    "fourty one storkes",
    "obama have kid",
    "oh no ambatu lose",
    "why are you trying not to smile bruh"
];

// Elemen DOM
const quoteDisplay = document.getElementById('quoteDisplay');
const quoteInput = document.getElementById('quoteInput');
const timerDisplay = document.getElementById('timer');
const resultBox = document.getElementById('resultBox');
const typingArea = document.getElementById('typingArea');
const startBtn = document.getElementById('startBtn');
const wpsDisplay = document.getElementById('wpsDisplay');

// Variabel Kontrol
let currentQuote = "";
let startTime = 0;
let timerInterval = null;
let testRunning = false;
const WORDS_PER_CHAR = 5; // Definisi standar untuk kata (5 karakter)

/**
 * Memilih kalimat acak dari daftar dan merender ke DOM
 */
function renderNewQuote() {
    // 1. Pilih kalimat acak
    const randomIndex = Math.floor(Math.random() * quotes.length);
    currentQuote = quotes[randomIndex];

    // 2. Pecah kalimat menjadi array karakter dan bungkus dengan <span>
    quoteDisplay.innerHTML = '';
    currentQuote.split('').forEach(char => {
        const charSpan = document.createElement('span');
        charSpan.innerText = char;
        quoteDisplay.appendChild(charSpan);
    });

    // Tandai karakter pertama sebagai yang harus diketik saat ini
    quoteDisplay.children[0].classList.add('current');
}

/**
 * Fungsi untuk memulai atau mengatur ulang tes
 */
function startTest() {
    // Reset State
    clearInterval(timerInterval);
    quoteInput.value = '';
    timerDisplay.innerText = '0.00';
    testRunning = false;
    quoteInput.disabled = false;
    resultBox.style.display = 'none';
    typingArea.style.display = 'block';
    startBtn.style.display = 'none';
    quoteInput.focus();

    renderNewQuote();
}

/**
 * Memulai timer saat pengguna mengetik karakter pertama
 */
function startTimer() {
    startTime = Date.now();
    testRunning = true;
    timerInterval = setInterval(() => {
        const elapsedTime = (Date.now() - startTime) / 1000;
        timerDisplay.innerText = elapsedTime.toFixed(2);
    }, 10); // Update setiap 10ms
}

/**
 * Fungsi utama untuk memvalidasi input pengguna
 */
quoteInput.addEventListener('input', () => {
    const inputChars = quoteInput.value.split('');
    const quoteChars = quoteDisplay.querySelectorAll('span');
    let correct = true;
    let currentCharIndex = inputChars.length - 1;

    // 1. Mulai Timer pada input pertama
    if (inputChars.length === 1 && !testRunning) {
        startTimer();
    }
    
    // 2. Validasi Karakter yang diketik
    quoteChars.forEach((quoteChar, index) => {
        const inputChar = inputChars[index];
        quoteChar.classList.remove('correct', 'incorrect', 'current');

        if (inputChar == null) {
            // Karakter belum diketik
            if (index === inputChars.length) {
                quoteChar.classList.add('current'); // Tandai posisi kursor
            }
            correct = false;
        } else if (inputChar === quoteChar.innerText) {
            // Karakter benar
            quoteChar.classList.add('correct');
        } else {
            // Karakter salah
            quoteChar.classList.add('incorrect');
            correct = false; // Ada kesalahan ketik
        }
    });

    // 3. Pindah penanda 'current' ke posisi berikutnya jika belum selesai
    if (inputChars.length < quoteChars.length) {
        quoteChars[inputChars.length].classList.add('current');
    }

    // 4. Periksa apakah tes selesai
    if (correct && inputChars.length === quoteChars.length) {
        finishTest();
    }
});

/**
 * Menyelesaikan tes dan menampilkan hasil
 */
function finishTest() {
    clearInterval(timerInterval);
    testRunning = false;
    quoteInput.disabled = true;

    // Hitung hasil
    const totalTime = (Date.now() - startTime) / 1000;
    const totalChars = currentQuote.length;
    
    // Total kata: Total karakter / 5 (standar)
    const totalWords = totalChars / WORDS_PER_CHAR;

    // WPS (Words Per Second): Total Kata / Total Waktu
    const wps = (totalWords / totalTime);

    // Tampilkan hasil
    wpsDisplay.innerText = wps.toFixed(2);
    typingArea.style.display = 'none';
    resultBox.style.display = 'block';
    startBtn.style.display = 'none'; // Pastikan tombol Start di luar resultBox tidak tampil
}

// Inisialisasi aplikasi
document.addEventListener('DOMContentLoaded', () => {
    // Tampilkan tombol mulai di awal
    startBtn.style.display = 'block'; 
    typingArea.style.display = 'none';
    resultBox.style.display = 'none';
});