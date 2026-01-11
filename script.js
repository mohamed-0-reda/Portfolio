(function () {
  // create full-window canvas behind content
  const canvas = document.createElement("canvas");
  canvas.id = "bg-canvas";
  canvas.style.position = "fixed";
  canvas.style.left = "0";
  canvas.style.top = "0";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.zIndex = "-1";
  canvas.style.pointerEvents = "none";
  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  // time driver and lightweight particles
  let t = 0;
  const particles = Array.from({ length: 18 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 0.25 + Math.random() * 0.7,
    vx: (Math.random() - 0.5) * 0.06,
    vy: (Math.random() - 0.5) * 0.06,
  }));

  // slow drifting color blobs (very low alpha, behind particles)
  const blobs = Array.from({ length: 4 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 80 + Math.random() * 220,
    vx: (Math.random() - 0.5) * 0.015,
    vy: (Math.random() - 0.5) * 0.015,
    hue: 180 + Math.random() * 80,
  }));

  // mouse for subtle interaction
  const mouse = { x: -9999, y: -9999 };
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener("mouseout", () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  function draw() {
    t += 0.0025; // even slower

    // animated background gradient (very subtle)
    const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    g.addColorStop(0, "rgba(1,3,12,1)");
    g.addColorStop(0.45 + Math.sin(t) * 0.02, "rgba(0,80,100,0.01)");
    g.addColorStop(0.65 + Math.cos(t) * 0.02, "rgba(60,50,120,0.01)");
    g.addColorStop(1, "rgba(6,4,18,1)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // draw slow drifting color blobs (behind particles)
    blobs.forEach((b) => {
      b.x += b.vx;
      b.y += b.vy;
      if (b.x > canvas.width + b.r) b.x = -b.r;
      if (b.x < -b.r) b.x = canvas.width + b.r;
      if (b.y > canvas.height + b.r) b.y = -b.r;
      if (b.y < -b.r) b.y = canvas.height + b.r;

      const radial = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      radial.addColorStop(0, `hsla(${b.hue},70%,55%,0.028)`);
      radial.addColorStop(1, `hsla(${b.hue},70%,30%,0)`);
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    });

    // subtle floating particles (very low alpha)
    // use normal composite to avoid additive brightness buildup
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      // gentle attraction to mouse when near
      const dx = mouse.x - p.x;
      const dy = mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 160) {
        p.vx += (dx / dist) * 0.002;
        p.vy += (dy / dist) * 0.002;
        // limit small velocities
        p.vx *= 0.98;
        p.vy *= 0.98;
      }
      if (p.x > canvas.width) p.x = 0;
      if (p.x < 0) p.x = canvas.width;
      if (p.y > canvas.height) p.y = 0;
      if (p.y < 0) p.y = canvas.height;

      ctx.beginPath();
      // very, very low alpha for subtlety
      const alpha = 0.005 + (p.r / 3) * 0.0025;
      ctx.fillStyle = `rgba(56,189,248,${alpha})`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalCompositeOperation = "source-over";

    // subtle dark overlay to give a darker mood (non-destructive)
    ctx.fillStyle = "rgba(0,0,0,0.12)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // mouse glow (very subtle)
    if (mouse.x > -1000) {
      const mg = ctx.createRadialGradient(
        mouse.x,
        mouse.y,
        0,
        mouse.x,
        mouse.y,
        220
      );
      mg.addColorStop(0, "rgba(56,189,248,0.06)");
      mg.addColorStop(1, "rgba(56,189,248,0)");
      ctx.fillStyle = mg;
      ctx.fillRect(mouse.x - 220, mouse.y - 220, 440, 440);
    }

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
})();
