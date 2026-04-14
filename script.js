// ===== "No" button runs away =====
const noBtn = document.getElementById('no-button');
if (noBtn) {
  noBtn.addEventListener('mouseenter', runAway);
  noBtn.addEventListener('touchstart', runAway);
}

function runAway() {
  const btn = document.getElementById('no-button');
  // Lock the button size on first hover so it never changes
  if (!btn.dataset.locked) {
    const rect = btn.getBoundingClientRect();
    btn.style.width = rect.width + 'px';
    btn.style.height = rect.height + 'px';
    btn.dataset.locked = 'true';
  }
  const maxX = window.innerWidth - btn.offsetWidth - 20;
  const maxY = window.innerHeight - btn.offsetHeight - 20;
  const x = Math.random() * maxX;
  const y = Math.random() * maxY;
  btn.style.position = 'fixed';
  btn.style.left = x + 'px';
  btn.style.top = y + 'px';
  btn.style.zIndex = '999';
}

// ===== Floating hearts background =====
function createFloatingHeart() {
  const container = document.getElementById('hearts-bg');
  if (!container) return;

  const heart = document.createElement('div');
  heart.classList.add('floating-heart');
  const hearts = ['💗', '💖', '🩷', '🌸', '✨', '💜'];
  heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
  heart.style.left = Math.random() * 100 + '%';
  heart.style.fontSize = Math.random() * 18 + 12 + 'px';
  heart.style.animationDuration = Math.random() * 6 + 6 + 's';

  container.appendChild(heart);
  setTimeout(() => heart.remove(), 12000);
}

// Start floating hearts
setInterval(createFloatingHeart, 800);
// Initial burst
for (let i = 0; i < 8; i++) {
  setTimeout(createFloatingHeart, i * 200);
}
