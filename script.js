const target = document.getElementById('target');
const scoreDisplay = document.getElementById('score');
const timeDisplay = document.getElementById('time');
const startBtn = document.getElementById('start-btn');
const gameBox = document.getElementById('game-box');

let score = 0;
let timeLeft = 10;
let gameInterval;
let countdownInterval;
let isPlaying = false;

// Fungsi untuk memindahkan kotak ke posisi acak
function moveTarget() {
  // Menghitung batas maksimal koordinat agar kotak tidak keluar dari game-box
  const maxX = gameBox.clientWidth - target.clientWidth;
  const maxY = gameBox.clientHeight - target.clientHeight;
  
  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);
  
  target.style.left = `${randomX}px`;
  target.style.top = `${randomY}px`;
}

// Fungsi untuk memulai game
function startGame() {
  if (isPlaying) return; // Mencegah klik ganda saat game jalan
  
  // Reset data
  score = 0;
  timeLeft = 10;
  isPlaying = true;
  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;
  startBtn.style.display = 'none';
  target.style.display = 'block';
  
  moveTarget();
  
  // Interval untuk hitung mundur waktu
  countdownInterval = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft;
    
    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

// Fungsi ketika game selesai
function endGame() {
  clearInterval(countdownInterval);
  isPlaying = false;
  target.style.display = 'none';
  startBtn.style.display = 'inline-block';
  startBtn.textContent = 'Main Lagi';
  alert(`Game Over! Skor akhir kamu: ${score}`);
}

// Event listener saat target diklik
target.addEventListener('mousedown', () => {
  if (!isPlaying) return;
  score++;
  scoreDisplay.textContent = score;
  moveTarget(); // Pindahkan ke tempat baru setelah diklik
});

// Event listener tombol start
startBtn.addEventListener('click', startGame);