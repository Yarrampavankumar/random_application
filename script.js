const startBtn = document.getElementById("startBtn");
const surprise = document.getElementById("surprise");
const giftBtn = document.getElementById("giftBtn");
const giftMessage = document.getElementById("giftMessage");
const moodReply = document.getElementById("moodReply");

startBtn.addEventListener("click", () => {
  surprise.classList.remove("hidden");
  startBtn.textContent = "Surprise opened! 🎉";
  startBtn.disabled = true;
  launchConfetti(170);
  surprise.scrollIntoView({ behavior: "smooth", block: "start" });
});

const replies = {
  cake: "Excellent choice. Birthday calories are on holiday today. 🍰",
  dance: "Main character energy! The dance floor is officially yours. 💃",
  sleep: "A queen deserves beauty sleep. Wake up to more cake. 👑",
  chaos: "Correct answer! Let the birthday-level madness begin! 🎊"
};

document.querySelectorAll(".mood-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".mood-btn").forEach(item => item.classList.remove("selected"));
    button.classList.add("selected");
    moodReply.textContent = replies[button.dataset.mood];
    launchConfetti(45);
  });
});

giftBtn.addEventListener("click", () => {
  giftMessage.classList.remove("hidden");
  giftBtn.classList.add("open");
  giftBtn.textContent = "💝";
  launchConfetti(220);
  giftMessage.scrollIntoView({ behavior: "smooth", block: "center" });
});

// Lightweight canvas confetti; no library or installation required.
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
let pieces = [];
let animationId = null;

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function launchConfetti(amount) {
  const colors = ["#ff5f91", "#ffc857", "#8bd3dd", "#b69cff", "#ff9b71", "#7bdcb5"];
  for (let i = 0; i < amount; i++) {
    pieces.push({
      x: Math.random() * window.innerWidth,
      y: -20 - Math.random() * window.innerHeight * 0.45,
      size: 4 + Math.random() * 6,
      speed: 2 + Math.random() * 4,
      drift: (Math.random() - 0.5) * 3,
      rotation: Math.random() * 360,
      spin: (Math.random() - 0.5) * 10,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: Math.random() > 0.5 ? "rect" : "circle"
    });
  }
  if (!animationId) animateConfetti();
}

function animateConfetti() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  pieces = pieces.filter(p => p.y < window.innerHeight + 30);
  pieces.forEach(p => {
    p.y += p.speed;
    p.x += p.drift + Math.sin(p.y / 35) * 0.6;
    p.rotation += p.spin;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation * Math.PI / 180);
    ctx.fillStyle = p.color;
    if (p.shape === "rect") ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.6);
    else { ctx.beginPath(); ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  });
  if (pieces.length) animationId = requestAnimationFrame(animateConfetti);
  else { cancelAnimationFrame(animationId); animationId = null; ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); }
}

/* Realistic Birthday Cake Cutting Interaction */

const birthdayCake = document.getElementById("birthdayCake");
const cakeHint = document.getElementById("cakeHint");
const cakeMessage = document.getElementById("cakeMessage");

let cakeStartY = 0;
let cakeStartX = 0;
let isCutting = false;
let cakeAlreadyCut = false;

birthdayCake.addEventListener("pointerdown", (event) => {
    if (cakeAlreadyCut) return;

    isCutting = true;
    cakeStartY = event.clientY;
    cakeStartX = event.clientX;

    birthdayCake.setPointerCapture(event.pointerId);
});

birthdayCake.addEventListener("pointerup", (event) => {
    if (!isCutting || cakeAlreadyCut) return;

    isCutting = false;

    const verticalDistance = event.clientY - cakeStartY;
    const horizontalDistance = Math.abs(event.clientX - cakeStartX);

    if (verticalDistance > 60 && horizontalDistance < 150) {

        cakeAlreadyCut = true;

        birthdayCake.classList.add("cut");

        cakeHint.textContent =
            "Yayyy! You cut your birthday cake! 🎉";

        launchConfetti(220);

        setTimeout(() => {
            cakeMessage.classList.add("show");

            cakeMessage.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }, 1000);

    } else {
        cakeHint.textContent =
            "Swipe down across the cake! Try again, birthday girl! 💗";
    }
});

birthdayCake.addEventListener("pointercancel", () => {
    isCutting = false;
});

