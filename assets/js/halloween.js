/* =====================================================
   🎃 Halloween Decoration Script — Masitha Portfolio
   Auto-activates Oct 24 – Nov 1 each year.
   ===================================================== */
(function () {
    'use strict';

    // ── Date Gate ──────────────────────────────────────
    const now = new Date();
    const month = now.getMonth() + 1; // 1-indexed
    const day = now.getDate();
    const isHalloweenSeason = (month === 10 && day >= 20) || (month === 11 && day === 1);
    if (!isHalloweenSeason) return;

    // ── Config ─────────────────────────────────────────
    const BAT_COUNT = 8;
    const PARTICLE_COUNT = 18;
    const BATS_EMOJI = ['🦇'];
    const PARTICLES = ['🍂', '🍁', '🌿', '💀', '🕷️', '✨'];
    const BANNER_MSG = '🎃 Happy Halloween! Trick or Treat? 👻 Hope your code doesn\'t scare you today! 🦇';

    document.body.classList.add('hw-active', 'hw-banner-active');

    // ── Banner ─────────────────────────────────────────
    const banner = document.createElement('div');
    banner.id = 'hw-banner';
    banner.innerHTML = `
    <span>🎃</span>
    <span id="hw-banner-text">${BANNER_MSG}</span>
    <span>🎃</span>
    <button id="hw-banner-close" aria-label="Close Halloween banner">✕</button>
  `;
    document.body.prepend(banner);

    document.getElementById('hw-banner-close').addEventListener('click', () => {
        banner.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
        banner.style.transform = 'translateY(-100%)';
        banner.style.opacity = '0';
        document.body.classList.remove('hw-banner-active');
        setTimeout(() => banner.remove(), 350);
    });

    // ── Moon ───────────────────────────────────────────
    const moon = document.createElement('div');
    moon.className = 'hw-moon';
    moon.textContent = '🌕';
    document.body.appendChild(moon);

    // ── Spider Webs ────────────────────────────────────
    const webL = document.createElement('div');
    webL.className = 'hw-web-tl';
    webL.textContent = '🕸️';
    document.body.appendChild(webL);

    const webR = document.createElement('div');
    webR.className = 'hw-web-tr';
    webR.textContent = '🕸️';
    document.body.appendChild(webR);

    // ── Pumpkin Corner ─────────────────────────────────
    const pumpkin = document.createElement('div');
    pumpkin.className = 'hw-pumpkin-corner';
    pumpkin.textContent = '🎃';
    document.body.appendChild(pumpkin);

    // ── Fog ────────────────────────────────────────────
    const fogWrap = document.createElement('div');
    fogWrap.className = 'hw-fog-container';
    fogWrap.innerHTML = '<div class="hw-fog"></div><div class="hw-fog"></div>';
    document.body.appendChild(fogWrap);

    // ── Bats Container ─────────────────────────────────
    const batsWrap = document.createElement('div');
    batsWrap.className = 'hw-bats-container';
    document.body.appendChild(batsWrap);

    function spawnBat() {
        const bat = document.createElement('div');
        bat.className = 'hw-bat';
        bat.textContent = BATS_EMOJI[0];
        bat.style.left = Math.random() * 100 + 'vw';
        const dur = (9 + Math.random() * 10).toFixed(2) + 's';
        const delay = (Math.random() * 20).toFixed(2) + 's';
        bat.style.animationDuration = dur;
        bat.style.animationDelay = delay;
        bat.style.fontSize = (1 + Math.random() * 0.8).toFixed(2) + 'rem';
        batsWrap.appendChild(bat);
    }
    for (let i = 0; i < BAT_COUNT; i++) spawnBat();

    // ── Falling Particles ──────────────────────────────
    const particlesWrap = document.createElement('div');
    particlesWrap.className = 'hw-particles-container';
    document.body.appendChild(particlesWrap);

    function spawnParticle() {
        const p = document.createElement('div');
        p.className = 'hw-particle';
        p.textContent = PARTICLES[Math.floor(Math.random() * PARTICLES.length)];
        p.style.left = Math.random() * 100 + 'vw';
        const dur = (8 + Math.random() * 12).toFixed(2) + 's';
        const delay = (Math.random() * 18).toFixed(2) + 's';
        p.style.animationDuration = dur;
        p.style.animationDelay = delay;
        p.style.fontSize = (0.8 + Math.random() * 0.8).toFixed(2) + 'rem';
        particlesWrap.appendChild(p);
    }
    for (let i = 0; i < PARTICLE_COUNT; i++) spawnParticle();

    // ── Occasional Spooky Sound Hint (visual only) ─────
    // No audio — purely visual. Console Easter Egg!
    console.log('%c🎃 Boo! Happy Halloween from Masitha Bandara! 👻',
        'color: #f97316; font-size: 18px; font-weight: bold; background: #1a0020; padding: 10px 20px; border-radius: 8px; border: 2px solid #7e22ce;');

})();
