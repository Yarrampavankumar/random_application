const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const forceYesBtn = document.getElementById("forceYesBtn");
const noReaction = document.getElementById("noReaction");

function continueToWishes() {
  window.location.href = "wishes.html";
}

yesBtn.addEventListener("click", continueToWishes);
forceYesBtn.addEventListener("click", continueToWishes);

noBtn.addEventListener("click", () => {
  noReaction.classList.remove("hidden");
  noBtn.textContent = "Still no? 🤨";
  launchConfetti(55);
  noReaction.scrollIntoView({ behavior: "smooth", block: "center" });
});

// Small celebration effect for the playful "No" response.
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
  const colors = ["#ff5f91", "#ffc857", "#8bd3dd", "#b69cff", "#ff9b71"];
  for (let i = 0; i < amount; i++) {
    pieces.push({
      x: Math.random() * window.innerWidth,
      y: -15 - Math.random() * 180,
      size: 4 + Math.random() * 6,
      speed: 2 + Math.random() * 4,
      drift: (Math.random() - 0.5) * 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 6
    });
  }
  if (!animationId) animate();
}
function animate() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  pieces = pieces.filter(p => p.y < window.innerHeight + 25);
  pieces.forEach(p => {
    p.y += p.speed;
    p.x += p.drift;
    p.rotation += 0.08;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.5);
    ctx.restore();
  });
  if (pieces.length) animationId = requestAnimationFrame(animate);
  else {
    cancelAnimationFrame(animationId);
    animationId = null;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}
