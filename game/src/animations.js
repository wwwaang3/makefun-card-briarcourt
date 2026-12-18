// Tactile card animation, felt snap-ripples, braided synergy sparks, popups, and confetti.

export function createAnimationEngine() {
  return {
    time: 0,
    ripples: [], // { x, y, radius, maxRadius, alpha, color }
    particles: [], // { x, y, vx, vy, life, maxLife, size, color, kind, rot, vrot }
    popups: [], // { x, y, vy, text, color, life, maxLife }
    confetti: [], // { x, y, vx, vy, rot, vrot, size, color, kind }
    screenShake: 0,
    cardFlights: [], // { card, sx, sy, ex, ey, t, duration }
  };
}

export function spawnSnapRipple(anim, x, y, color = '#E8C55A') {
  anim.ripples.push({
    x,
    y,
    radius: 26,
    maxRadius: 156,
    alpha: 0.78,
    color,
  });
}

export function spawnImpactSparks(anim, x, y, color, count = 14) {
  for (let i = 0; i < count; i += 1) {
    const angle = (Math.PI * 2 * i) / count + (i % 3) * 0.14;
    const speed = 75 + (i % 5) * 38;
    anim.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 20,
      life: 0,
      maxLife: 0.45 + (i % 4) * 0.08,
      size: 2.5 + (i % 3) * 1.4,
      color,
      kind: 'spark',
      rot: angle,
      vrot: 4,
    });
  }
}

export function spawnPopup(anim, x, y, text, color = '#FFE394') {
  anim.popups.push({
    x,
    y,
    vy: -42,
    text,
    color,
    life: 0,
    maxLife: 1.05,
  });
}

export function seedVictoryConfetti(anim) {
  anim.confetti = [];
  const colors = ['#F4C542', '#1A9E5C', '#FFE69C', '#1A75D2', '#E89B12', '#F7F1DF'];
  for (let i = 0; i < 42; i += 1) {
    anim.confetti.push({
      x: 160 + ((i * 93) % 960),
      y: 128 + ((i * 67) % 440),
      vx: ((i % 7) - 3) * 12,
      vy: 38 + (i % 5) * 16,
      rot: (i * 0.7) % (Math.PI * 2),
      vrot: ((i % 2 === 0 ? 1 : -1) * (1.8 + (i % 4) * 0.7)),
      size: 5 + (i % 4) * 2.2,
      color: colors[i % colors.length],
      kind: i % 3 === 0 ? 'coin' : 'ribbon',
    });
  }
}

export function seedMidDuelMotion(anim, snapX, snapY) {
  anim.ripples = [
    { x: snapX, y: snapY, radius: 74, maxRadius: 162, alpha: 0.56, color: '#F3C852' },
    { x: snapX, y: snapY, radius: 108, maxRadius: 185, alpha: 0.28, color: '#45D08A' },
  ];
  spawnImpactSparks(anim, snapX, snapY, '#FFD668', 12);
}

export function stepAnimations(anim, duel, dt) {
  anim.time += dt;
  anim.screenShake = Math.max(0, anim.screenShake - dt * 16);

  if (duel) {
    for (const item of duel.playedLane) {
      if (item.snapProgress < 1) {
        item.snapProgress = Math.min(1, item.snapProgress + dt * 4.8);
        item.angle = -0.09 * (1 - item.snapProgress);
      }
    }
  }

  for (let i = anim.ripples.length - 1; i >= 0; i -= 1) {
    const r = anim.ripples[i];
    r.radius += (r.maxRadius - r.radius) * Math.min(1, dt * 5.2);
    r.alpha -= dt * 1.15;
    if (r.alpha <= 0.02) anim.ripples.splice(i, 1);
  }

  for (let i = anim.particles.length - 1; i >= 0; i -= 1) {
    const p = anim.particles[i];
    p.life += dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 120 * dt;
    p.rot += p.vrot * dt;
    if (p.life >= p.maxLife) anim.particles.splice(i, 1);
  }

  for (let i = anim.popups.length - 1; i >= 0; i -= 1) {
    const pop = anim.popups[i];
    pop.life += dt;
    pop.y += pop.vy * dt;
    if (pop.life >= pop.maxLife) anim.popups.splice(i, 1);
  }

  for (const c of anim.confetti) {
    c.x += c.vx * dt;
    c.y += c.vy * dt;
    c.rot += c.vrot * dt;
    if (c.y > 740) {
      c.y = -20;
      c.x = ((c.x + 170) % 1180) + 50;
    }
  }
}

export function drawAnimations(ctx, anim) {
  // Radial snap ripples on table felt
  for (const r of anim.ripples) {
    ctx.save();
    ctx.strokeStyle = r.color;
    ctx.globalAlpha = Math.max(0, r.alpha);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Sparks & motes
  for (const p of anim.particles) {
    const t = p.life / p.maxLife;
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - t);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size * 1.4, p.size * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Floating combat popups (kept inside arena center)
  for (const pop of anim.popups) {
    const t = pop.life / pop.maxLife;
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - t * t);
    ctx.font = 'bold 20px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#1E1108';
    ctx.strokeText(pop.text, pop.x, pop.y);
    ctx.fillStyle = pop.color;
    ctx.fillText(pop.text, pop.x, pop.y);
    ctx.restore();
  }
}

export function drawVictoryConfetti(ctx, anim) {
  for (const c of anim.confetti) {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.rot);
    if (c.kind === 'coin') {
      ctx.fillStyle = '#F2C041';
      ctx.strokeStyle = '#92610E';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, c.size, c.size * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.size, -c.size * 0.35, c.size * 2, c.size * 0.7);
    }
    ctx.restore();
  }
}
