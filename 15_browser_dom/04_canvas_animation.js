// Canvas and requestAnimationFrame
// Bouncing particles. Movement uses elapsed time, so speed does not depend
// on the screen's refresh rate.

const canvas = document.querySelector('#stage');
const ctx = canvas.getContext('2d');
const fps = document.querySelector('#fps');

const balls = Array.from({ length: 25 }, (_, i) => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  vx: (Math.random() - 0.5) * 300,
  vy: (Math.random() - 0.5) * 300,
  r: 6 + Math.random() * 10,
  hue: (i * 360) / 25,
}));

let running = true;
let last = performance.now();

function frame(now) {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const b of balls) {
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    if (b.x < b.r || b.x > canvas.width - b.r) b.vx *= -1;
    if (b.y < b.r || b.y > canvas.height - b.r) b.vy *= -1;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fillStyle = `hsl(${b.hue} 70% 55%)`;
    ctx.fill();
  }
  fps.textContent = `${Math.round(1 / Math.max(dt, 0.001))} fps`;
  if (running) requestAnimationFrame(frame);
}

document.querySelector('#toggle').addEventListener('click', (event) => {
  running = !running;
  event.target.textContent = running ? 'Pause' : 'Resume';
  if (running) {
    last = performance.now();
    requestAnimationFrame(frame);
  }
});

requestAnimationFrame(frame);
