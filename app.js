/* ─── FLOATING HEARTS ─────────────────────────────────────── */
(function () {
  const canvas = document.getElementById('hc');
  const ctx    = canvas.getContext('2d');
  const PINKS  = ['#FFB6C8','#FF8FAB','#E8829A','#FFD6E0','#FFAEC0','#F5A0B8'];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  function Heart() { this.reset(true); }
  Heart.prototype = {
    reset(initial) {
      this.x       = Math.random() * canvas.width;
      this.y       = initial ? Math.random() * canvas.height : canvas.height + 20;
      this.s       = Math.random() * 13 + 5;
      this.vy      = Math.random() * 0.7 + 0.25;
      this.vx      = (Math.random() - 0.5) * 0.45;
      this.alpha   = Math.random() * 0.45 + 0.1;
      this.rot     = Math.random() * Math.PI * 2;
      this.rotv    = (Math.random() - 0.5) * 0.018;
      this.color   = PINKS[0 | (Math.random() * PINKS.length)];
    },
    draw() {
      const { x, y, s, rot, color, alpha } = this;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.scale(s / 28, s / 28);
      ctx.globalAlpha = alpha;
      ctx.fillStyle   = color;
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.bezierCurveTo( 4,-14, 18,-14, 18, -1);
      ctx.bezierCurveTo(18,  9,  9, 19,  0, 25);
      ctx.bezierCurveTo(-9, 19,-18,  9,-18, -1);
      ctx.bezierCurveTo(-18,-14, -4,-14, 0, -4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    },
    tick() {
      this.y   -= this.vy;
      this.x   += this.vx;
      this.rot += this.rotv;
      if (this.y < -26) this.reset(false);
    }
  };

  const COUNT  = window.innerWidth < 430 ? 22 : 34;
  const hearts = Array.from({ length: COUNT }, () => new Heart());

  (function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach(h => { h.tick(); h.draw(); });
    requestAnimationFrame(loop);
  })();
})();


/* ─── SCROLL REVEAL ──────────────────────────────────────── */
(function () {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.14 });

  document.querySelectorAll('.reveal, .c-grid').forEach(el => io.observe(el));
})();


/* ─── AUDIO PLAYER (song.mp3 on scroll) ──────────────────────────────– */
(function () {
  let triggered = false;
  const audioElement = new Audio('song.mp3');
  audioElement.loop = true;
  audioElement.volume = 0.5;

  // auto-start on scroll (when user scrolls from top to bottom)
  window.addEventListener('scroll', function onScroll() {
    if (!triggered && window.scrollY > 80) {
      triggered = true;
      window.removeEventListener('scroll', onScroll);
      try {
        audioElement.play().catch(err => {
          console.log('Audio autoplay prevented:', err);
        });
      } catch (_) {}
    }
  }, { passive: true });
})();
