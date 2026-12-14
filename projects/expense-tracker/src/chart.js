// Bar chart on a <canvas>. layoutBars is pure (tested); drawBars paints.

export function niceMax(value) {
  if (value <= 0) return 1;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const step = [1, 2, 2.5, 5, 10].find((s) => s * magnitude >= value);
  return step * magnitude;
}

export function layoutBars(series, { width, height, padding = { top: 16, right: 12, bottom: 28, left: 56 } }) {
  const max = niceMax(Math.max(0, ...series.map((d) => d.total)));
  const plotW = width - padding.left - padding.right;
  const plotH = height - padding.top - padding.bottom;
  const slot = plotW / Math.max(series.length, 1);
  const barW = Math.min(48, slot * 0.6);
  const bars = series.map((d, i) => {
    const h = (d.total / max) * plotH;
    return {
      ...d,
      x: padding.left + i * slot + (slot - barW) / 2,
      y: padding.top + plotH - h,
      w: barW,
      h,
    };
  });
  const ticks = [0, 0.2, 0.4, 0.6, 0.8, 1].map((f) => ({ value: max * f, y: padding.top + plotH - f * plotH }));
  return { bars, ticks, max, padding, plotW, plotH };
}

export function drawBars(canvas, series, { format = String, label = (d) => d.month, highlight } = {}) {
  const dpr = globalThis.devicePixelRatio ?? 1;
  const { width, height } = canvas.getBoundingClientRect();
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  const style = getComputedStyle(canvas);
  const ink = style.color;
  const accent = style.getPropertyValue('--accent').trim() || '#2563eb';
  const muted = style.getPropertyValue('--muted').trim() || '#94a3b8';

  const { bars, ticks, padding, plotW } = layoutBars(series, { width, height });
  ctx.clearRect(0, 0, width, height);
  ctx.font = '12px system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  for (const t of ticks) {
    ctx.strokeStyle = muted;
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.moveTo(padding.left, Math.round(t.y) + 0.5);
    ctx.lineTo(padding.left + plotW, Math.round(t.y) + 0.5);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = ink;
    ctx.textAlign = 'right';
    ctx.fillText(format(t.value), padding.left - 8, t.y);
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  for (const b of bars) {
    ctx.fillStyle = b.month === highlight ? accent : muted;
    ctx.beginPath();
    ctx.roundRect(b.x, b.y, b.w, b.h, [4, 4, 0, 0]);
    ctx.fill();
    ctx.fillStyle = ink;
    ctx.fillText(label(b), b.x + b.w / 2, height - padding.bottom + 8);
  }
}
