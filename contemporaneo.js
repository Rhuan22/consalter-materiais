/* Consalter — interações contemporâneas: glow do cursor, tilt 3D, parallax leve */
const calmoC = matchMedia('(prefers-reduced-motion:reduce)').matches;
const finoC = matchMedia('(pointer:fine)').matches;

/* Brilho ambiente que segue o cursor (suavizado) */
if (!calmoC && finoC) {
  const glow = document.createElement('div');
  glow.id = 'cursor-glow';
  glow.setAttribute('aria-hidden', 'true');
  document.body.prepend(glow);
  let tx = innerWidth * .5, ty = innerHeight * .42, cx = tx, cy = ty, ativo = false;
  addEventListener('pointermove', e => {
    tx = e.clientX; ty = e.clientY;
    if (!ativo) { ativo = true; document.body.classList.add('glow-on'); }
  }, { passive: true });
  document.addEventListener('pointerleave', () => document.body.classList.remove('glow-on'));
  (function loopGlow() {
    cx += (tx - cx) * .09; cy += (ty - cy) * .09;
    glow.style.setProperty('--mx', cx + 'px');
    glow.style.setProperty('--my', cy + 'px');
    requestAnimationFrame(loopGlow);
  })();
}

/* Tilt 3D: hero (foto) e cartões principais */
if (!calmoC && finoC) {
  const aplicarTilt = (el, max) => {
    if (!el || el.dataset.tiltOk) return;
    el.dataset.tiltOk = '1';
    el.classList.add('tilt');
    let raf = null;
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.setProperty('--cx', (px * 100) + '%');
      el.style.setProperty('--cy', (py * 100) + '%');
      if (raf) return;
      raf = requestAnimationFrame(() => {
        el.style.transform = `perspective(1100px) rotateX(${((0.5 - py) * max).toFixed(2)}deg) rotateY(${((px - 0.5) * max).toFixed(2)}deg)`;
        raf = null;
      });
    });
    el.addEventListener('pointerleave', () => {
      el.style.transition = 'transform .55s cubic-bezier(.16,1,.3,1)';
      el.style.transform = '';
      setTimeout(() => el.style.transition = '', 560);
    });
  };
  aplicarTilt(document.querySelector('.hero-midia .reel'), 7);
  // .sobre-cards>div fica fora do tilt: o hover dele é subir (translateY), sem conflito de transform
  const observarTilt = () => document.querySelectorAll('.card,.teaser-card,.serv li,.casos button')
    .forEach(el => aplicarTilt(el, 5));
  observarTilt();
  const listaC = document.querySelector('#lista');
  if (listaC) new MutationObserver(observarTilt).observe(listaC, { childList: true });
}

/* Parallax suave: camadas decorativas da hero em velocidades diferentes */
if (!calmoC) {
  const camadas = [
    { el: document.querySelector('.hero-arco'), f: 0.05 },
    { el: document.querySelector('.hero-pontos'), f: -0.08 },
    { el: document.querySelector('.hero-selo'), f: 0.12 }
  ].filter(x => x.el);
  if (camadas.length) {
    let tick = false;
    const aplicar = () => {
      const vh = innerHeight;
      camadas.forEach(({ el, f }) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) return;
        const centro = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.translate = `0 ${(centro * f * 180).toFixed(1)}px`;
      });
      tick = false;
    };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(aplicar); } }, { passive: true });
    aplicar();
  }
}
