const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");
const scoreDisplay = document.getElementById("score");

let isJumping = false;
let score = 0;

function isCollision(a, b, buffer = 0) {
  const rect1 = a.getBoundingClientRect();
  const rect2 = b.getBoundingClientRect();

  return (
    rect1.left < rect2.right - buffer &&
    rect1.right > rect2.left + buffer &&
    rect1.top < rect2.bottom - buffer &&
    rect1.bottom > rect2.top + buffer
  );
}

// Fungsi loncat
document.addEventListener("keydown", function (e) {
  if (e.code === "Space" || e.code === "ArrowUp") {
    if (!isJumping) {
      jump();
    }
  }
});

function jump() {
  isJumping = true;
  dino.classList.add("jump");

  // Tampilkan teks "GIVE ME CODE SIR!"
  const jumpText = document.getElementById("jumpText");
  jumpText.style.display = "block";
  jumpText.style.animation = "fadeOut 1s ease forwards";

  // Sembunyikan teks setelah animasi selesai
  setTimeout(() => {
    jumpText.style.display = "none";
    dino.classList.remove("jump");
    isJumping = false;
  }, 500);
}


// Deteksi tabrakan
let isGameOver = false;
let checkCollision = setInterval(() => {
const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");
const bird = document.getElementById("bird");
const shortBlock = document.getElementById("shortBlock");
const ufo = document.getElementById("ufo");
const scoreDisplay = document.getElementById("score");

let score = 0;
let isGameOver = false;

let checkCollision = setInterval(() => {
  if (isGameOver) return;

  if (
    isCollision(dino, cactus, 12) ||
    isCollision(dino, bird, 12) ||
    isCollision(dino, shortBlock, 12) ||
    isCollision(dino, ufo, 12)
  ) {
    isGameOver = true;
    alert("Game Over! Skor kamu: " + score);
    window.location.reload();
  }
}, 10);


  // Hitbox sederhana
  if (
    500 - cactusLeft < 90 && // posisi mendekat ke dino
    500 - cactusLeft > 50 &&
    dinoTop >= 260 // tidak sedang loncat
  ) {
    alert("Game Over! Skor kamu: " + score);
    isGameOver = true;
    window.location.reload(); // restart game
  }
}, 10);

// Tambah skor
let scoreInterval = setInterval(() => {
  if (!isGameOver) {
    score++;
    scoreDisplay.innerText = "Score: " + score;
  }
}, 100);

function randomCactusColor() {
  const cactus = document.getElementById("cactus");
  const colors = ["red", "green"];
  const random = colors[Math.floor(Math.random() * colors.length)];
  cactus.className = random;
}

function spawnBird() {
  const bird = document.getElementById("bird");
  
  // Pilihan posisi acak: atas, tengah, bawah
  const positions = [10, 50, 70, 100, 120, 180]; // top = rendah, tengah, tinggi
  const randomY = positions[Math.floor(Math.random() * positions.length)];

  bird.style.top = randomY + "px"; // posisikan di atas game field
  bird.style.right = "-40px"; // mulai dari luar kanan

  // Gerak burung ke kiri
  let birdInterval = setInterval(() => {
    let birdRight = parseInt(bird.style.right);
	let speed = Math.min(10, 5 + Math.floor(score / 100)); // maksimal 10
      bird.style.right = birdRight + speed + "px";
	if (birdRight > 1200) {
      clearInterval(birdInterval);
      bird.style.right = "-40px"; // reset
    } else {
      bird.style.right = birdRight + 15 + "px";
    }
  }, 30);
}

// Munculkan burung setiap 5 detik
setInterval(spawnBird, 5000);


function spawnUfo() {
  const ufo = document.getElementById("ufo");
  const positions = [40, 130, 200]; // atas, tengah, bawah
  const randomY = positions[Math.floor(Math.random() * positions.length)];

  ufo.style.top = randomY + "px";
  ufo.style.right = "-60px";
  ufo.style.display = "block";

  let ufoPos = -60;
  let ufoSpeed = 18;

  const moveUfo = setInterval(() => {
    ufoPos += ufoSpeed;
    ufo.style.right = ufoPos + "px";

    if (ufoPos > 900) { // sudah melewati layar
      clearInterval(moveUfo);
      ufo.style.display = "none";
    }
  }, 30);
}

// Munculkan UFO setiap 15 detik
setInterval(spawnUfo, 12000);


