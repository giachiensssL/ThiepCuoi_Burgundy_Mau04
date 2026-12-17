/* ==========================================================================
   THIỆP CƯỚI BURGUNDY VELVET & MAU_04 — INTERACTIVE ENGINE v2 (MOBILE-FIRST)
   - Màn mở đầu điện ảnh: phong bì trung tâm -> 2 bàn tay nắm thiệp -> mở lời mời
   - Cuộn phim 3D & đĩa nhạc nằm ngang quay đồng bộ 1:1 cùng chiều cùng lúc
   - Chúc phúc & Tặng quà trực tuyến phong cách TikTok Live + Hộp Mừng Cưới QR
   ========================================================================== */

const WEDDING_PHOTOS = [
  { src: 'assets/photos/t1.webp', caption: 'Chữ Hỷ trao tay — Nguyện ước trăm năm' },
  { src: 'assets/photos/t2.webp', caption: 'Dạo bước cùng đèn cá chép đỏ rực rỡ' },
  { src: 'assets/photos/t3.webp', caption: 'Nét dịu dàng rạng ngời của cô dâu Chi Xuân' },
  { src: 'assets/photos/t4.webp', caption: 'Sắc đỏ giao duyên — Hạnh phúc viên mãn' },
  { src: 'assets/photos/t5.webp', caption: 'Khoảnh khắc ngọt ngào giao thoa cổ điển & hiện đại' },
  { src: 'assets/photos/t6.webp', caption: 'Định ước uyên ương — Nghi lễ trang trọng' },
  { src: 'assets/photos/t7.webp', caption: 'Nụ cười ấm áp bên người thương trọn đời' },
  { src: 'assets/photos/t8.webp', caption: 'Tay trong tay dưới ánh đèn lồng song hỷ' },
  { src: 'assets/photos/t9.webp', caption: 'Giữa muôn sắc hoa — Đôi mình nên duyên' },
  { src: 'assets/photos/t10.webp', caption: 'Ánh đèn song hỷ — Soi sáng chặng đường chung đôi' },
];

const REDUCED_MOTION = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let openLightboxAt = () => {};
let triggerCelebration = () => {};
let toggleWeddingMusic = () => {};

document.addEventListener('DOMContentLoaded', () => {
  initAmbientMusic();
  initOpeningGate();
  initAmbientParticles();
  initCelebrationCanvas();
  initLightbox();
  initScrollEffects();
  initHeroSlideshow();
  initCountdown();
  initFilmCylinder();
  initDuoMorphing();
  initFilmstrip();
  initLiveBlessings();
  initGiftModal();
  initMapModal();
  initRsvpForm();
});

/* --------------------------------------------------------------------------
   1. Màn mở đầu điện ảnh: Phong bì trung tâm -> 2 bàn tay nắm thiệp -> Thông tin -> Mở lời mời
   -------------------------------------------------------------------------- */
function initOpeningGate() {
  const gate = document.getElementById('openingGate');
  const openBtn = document.getElementById('openGateBtn');
  const guestNameEl = document.getElementById('gateGuestName');
  const rsvpNameInput = document.getElementById('guestName');
  const liveNameInput = document.getElementById('liveSenderName');

  if (!gate || !openBtn) {
    document.body.classList.remove('gate-locked');
    return;
  }

  // Cá nhân hóa tên khách mời qua URL (?guest=Tên+Khách hoặc ?to=Tên+Khách)
  try {
    const params = new URLSearchParams(window.location.search);
    const guestParam = (params.get('guest') || params.get('to') || '').trim();
    if (guestParam) {
      if (guestNameEl) guestNameEl.textContent = guestParam;
      if (rsvpNameInput && !rsvpNameInput.value) rsvpNameInput.value = guestParam;
      if (liveNameInput && !liveNameInput.value) liveNameInput.value = guestParam;
    }
  } catch {}

  if (REDUCED_MOTION) {
    gate.classList.add('is-envelope-ready', 'is-grasped', 'is-info-shown');
  } else {
    setTimeout(() => gate.classList.add('is-envelope-ready'), 120);
    setTimeout(() => gate.classList.add('is-grasped'), 520);
    setTimeout(() => gate.classList.add('is-info-shown'), 1450);
  }

  let opened = false;

  const openInvitation = () => {
    if (opened) return;
    opened = true;

    gate.classList.add('is-envelope-ready', 'is-grasped', 'is-opening');
    triggerCelebration(34);

    setTimeout(() => {
      gate.classList.add('is-opened');
      gate.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('gate-locked');

      document.querySelectorAll('.section-hero .reveal').forEach((el, idx) => {
        setTimeout(() => el.classList.add('is-visible'), 160 + idx * 140);
      });
    }, 520);
  };

  openBtn.addEventListener('click', openInvitation);
  openBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openInvitation();
    }
  });
}

/* --------------------------------------------------------------------------
   2. Bụi vàng champagne & ánh nhung bay nhẹ (Canvas tối ưu pin mobile)
   -------------------------------------------------------------------------- */
function initAmbientParticles() {
  const canvas = document.getElementById('ambientCanvas');
  if (!canvas || REDUCED_MOTION) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = null;

  const particles = [];
  const COUNT = window.innerWidth <= 500 ? 20 : 26;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth || Math.min(window.innerWidth, 430);
    height = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const resetParticle = (p, randomY = false) => {
    p.x = Math.random() * width;
    p.y = randomY ? Math.random() * height : height + 10 + Math.random() * 40;
    p.r = 0.8 + Math.random() * 1.9;
    p.vy = 0.14 + Math.random() * 0.28;
    p.drift = (Math.random() - 0.5) * 0.26;
    p.phase = Math.random() * Math.PI * 2;
    p.alpha = 0.16 + Math.random() * 0.4;
    p.hue = Math.random() > 0.25 ? '238, 208, 156' : '246, 232, 214';
  };

  resize();
  for (let i = 0; i < COUNT; i++) {
    const p = {};
    resetParticle(p, true);
    particles.push(p);
  }

  let tick = 0;
  const draw = () => {
    if (document.hidden) {
      rafId = requestAnimationFrame(draw);
      return;
    }

    tick += 0.012;
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.y -= p.vy;
      p.x += Math.sin(tick + p.phase) * 0.22 + p.drift;

      if (p.y < -16 || p.x < -16 || p.x > width + 16) {
        resetParticle(p, false);
      }

      const twinkle = 0.65 + 0.35 * Math.sin(tick * 2.1 + p.phase);
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.8);
      grad.addColorStop(0, `rgba(${p.hue}, ${(p.alpha * twinkle).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${p.hue}, 0)`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    rafId = requestAnimationFrame(draw);
  };

  window.addEventListener('resize', resize, { passive: true });
  rafId = requestAnimationFrame(draw);

  window.addEventListener('beforeunload', () => {
    if (rafId) cancelAnimationFrame(rafId);
  });
}

/* --------------------------------------------------------------------------
   3. Hiệu ứng pháo hoa / cánh hoa ánh vàng
   -------------------------------------------------------------------------- */
function initCelebrationCanvas() {
  const canvas = document.getElementById('celebrationCanvas');
  if (!canvas || REDUCED_MOTION) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let pieces = [];
  let running = false;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth || Math.min(window.innerWidth, 430);
    height = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resize();
  window.addEventListener('resize', resize, { passive: true });

  const palette = ['#ebd0a3', '#d4b895', '#f5eee4', '#b8243a', '#ff758f'];

  const animate = () => {
    ctx.clearRect(0, 0, width, height);
    for (let i = pieces.length - 1; i >= 0; i--) {
      const p = pieces[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.085;
      p.vx *= 0.99;
      p.rot += p.vrot;
      p.life -= 0.012;

      if (p.life <= 0 || p.y > height + 30) {
        pieces.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.w, p.h, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (pieces.length > 0) {
      requestAnimationFrame(animate);
    } else {
      running = false;
      ctx.clearRect(0, 0, width, height);
    }
  };

  triggerCelebration = (count = 40) => {
    resize();
    const originX = width * 0.5;
    const originY = height * 0.44;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const speed = 1.6 + Math.random() * 4.6;
      pieces.push({
        x: originX + (Math.random() - 0.5) * 36,
        y: originY + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.3,
        w: 2.6 + Math.random() * 3.8,
        h: 1.8 + Math.random() * 2.5,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.16,
        color: palette[i % palette.length],
        life: 0.95 + Math.random() * 0.45,
      });
    }
    if (!running) {
      running = true;
      requestAnimationFrame(animate);
    }
  };
}

/* --------------------------------------------------------------------------
   4. Cuộn mượt: Scroll Reveal, vẽ trái tim, vẽ timeline, parallax & ScrollSpy
   -------------------------------------------------------------------------- */
function initScrollEffects() {
  const reveals = document.querySelectorAll('.reveal');
  const calendar = document.getElementById('miniCalendar');
  const timeline = document.getElementById('weddingTimeline');
  const progressBar = document.getElementById('scrollProgress');
  const parallaxEls = document.querySelectorAll('.parallax-silk, .parallax-floral');
  const dockLinks = Array.from(document.querySelectorAll('.dock-nav-item[data-section]'));
  const trackedSections = dockLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );
    reveals.forEach((el) => revealObs.observe(el));

    if (calendar) {
      const calObs = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            calendar.classList.add('is-drawn');
            calObs.disconnect();
          }
        },
        { threshold: 0.35 }
      );
      calObs.observe(calendar);
    }

    if (timeline) {
      const tlObs = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            timeline.classList.add('is-animated');
            tlObs.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      tlObs.observe(timeline);
    }
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
    if (calendar) calendar.classList.add('is-drawn');
    if (timeline) timeline.classList.add('is-animated');
  }

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBar && docHeight > 0) {
        const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
        progressBar.style.width = `${pct.toFixed(2)}%`;
      }

      if (!REDUCED_MOTION) {
        const vh = window.innerHeight;
        parallaxEls.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.bottom < -60 || rect.top > vh + 60) return;
          const speed = parseFloat(el.dataset.speed || '0.04');
          const offset = (rect.top - vh * 0.5) * speed;
          const baseRotate = el.classList.contains('silk-divider-2') ? ' rotate(-1.5deg)' : '';
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)${baseRotate}`;
        });
      }

      const probeY = scrollTop + window.innerHeight * 0.38;
      let activeId = trackedSections[0]?.id;
      for (let i = 0; i < trackedSections.length; i++) {
        if (trackedSections[i].offsetTop <= probeY) {
          activeId = trackedSections[i].id;
        }
      }
      dockLinks.forEach((link) => {
        link.classList.toggle('is-active', link.dataset.section === activeId);
      });

      ticking = false;
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* --------------------------------------------------------------------------
   5. Trình chiếu Hero Ken Burns 4 ảnh chủ đạo + hỗ trợ vuốt tay mobile
   -------------------------------------------------------------------------- */
function initHeroSlideshow() {
  const showcase = document.getElementById('heroShowcase');
  const slides = Array.from(document.querySelectorAll('#heroSlides .hero-slide'));
  const dots = Array.from(document.querySelectorAll('#heroDots .hero-dot'));
  if (!showcase || !slides.length) return;

  let current = 0;
  let timer = null;

  const goTo = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === current));
    dots.forEach((d, i) => d.classList.toggle('is-active', i === current));
  };

  const restartAuto = () => {
    if (timer) clearInterval(timer);
    if (REDUCED_MOTION) return;
    timer = setInterval(() => goTo(current + 1), 4800);
  };

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      goTo(Number(dot.dataset.slide || 0));
      restartAuto();
    });
  });

  let startX = 0;
  let startY = 0;
  let moved = false;

  const frame = showcase.querySelector('.hero-arch-frame');
  if (frame) {
    frame.addEventListener('pointerdown', (e) => {
      startX = e.clientX;
      startY = e.clientY;
      moved = false;
    });

    frame.addEventListener('pointermove', (e) => {
      if (Math.abs(e.clientX - startX) > 10) moved = true;
    });

    frame.addEventListener('pointerup', (e) => {
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
        goTo(dx < 0 ? current + 1 : current - 1);
        restartAuto();
      } else if (!moved) {
        const photoIndex = Number(slides[current].dataset.photoIndex || 0);
        openLightboxAt(photoIndex);
      }
    });
  }

  restartAuto();
}

/* --------------------------------------------------------------------------
   6. Đếm ngược ngày thành hôn (01/05/2027 17:30 GMT+7)
   -------------------------------------------------------------------------- */
function initCountdown() {
  const daysEl = document.getElementById('cdDays');
  const hoursEl = document.getElementById('cdHours');
  const minsEl = document.getElementById('cdMins');
  const secsEl = document.getElementById('cdSecs');
  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  const targetTs = new Date('2027-05-01T17:30:00+07:00').getTime();

  const updateNum = (el, val) => {
    const formatted = String(val).padStart(2, '0');
    if (el.textContent !== formatted) {
      el.textContent = formatted;
      el.classList.remove('is-ticking');
      void el.offsetWidth;
      el.classList.add('is-ticking');
    }
  };

  const render = () => {
    const diff = Math.max(0, targetTs - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    updateNum(daysEl, days);
    updateNum(hoursEl, hours);
    updateNum(minsEl, mins);
    updateNum(secsEl, secs);
  };

  render();
  setInterval(render, 1000);
}

/* --------------------------------------------------------------------------
   7. Cuộn phim 35mm hình trụ 3D + Mâm đĩa nhạc nằm ngang phía dưới
      QUAY ĐỒNG BỘ 1:1 CÙNG CHIỀU CÙNG LÚC (kể cả khi tự xoay hoặc vuốt tay)
   -------------------------------------------------------------------------- */
function initFilmCylinder() {
  const stage = document.getElementById('cylinderStage');
  const ring = document.getElementById('cylinderRing');
  const vinylBtn = document.getElementById('vinylDiscBtn');
  const vinylStatusPill = document.getElementById('vinylStatusPill');
  const vinylPlatter = document.getElementById('vinylPlatter');
  const vinylCover = document.getElementById('vinylCoverImg');
  const counterEl = document.getElementById('deckCounter');
  const captionEl = document.getElementById('deckCaption');
  const prevBtn = document.getElementById('deckPrev');
  const nextBtn = document.getElementById('deckNext');
  const orbitToggleBtn = document.getElementById('orbitToggleBtn');

  if (!stage || !ring) return;

  const total = WEDDING_PHOTOS.length;
  const stepRad = (Math.PI * 2) / total;

  const items = WEDDING_PHOTOS.map((photo, idx) => {
    const el = document.createElement('div');
    el.className = 'film-cylinder-item';
    el.dataset.index = String(idx);
    el.innerHTML = `
      <div class="film-frame-inner">
        <img src="${photo.src}" alt="${escapeHtml(photo.caption)}" loading="eager" decoding="async" />
        <span class="film-frame-code">${String(idx + 1).padStart(2, '0')}A</span>
      </div>
    `;
    ring.appendChild(el);
    return el;
  });

  // Một biến góc duy nhất điều khiển ĐỒNG THỜI cả cuộn phim 3D và mâm đĩa nhạc nằm ngang
  let angle = 0;
  let velocity = 0;
  let targetAngle = null;
  let autoOrbit = !REDUCED_MOTION;
  let isDragging = false;
  let isStageVisible = true;
  let frontIndex = -1;
  let lastTime = performance.now();
  let rafId = null;

  if ('IntersectionObserver' in window) {
    const stageObs = new IntersectionObserver(
      (entries) => {
        isStageVisible = Boolean(entries[0] && entries[0].isIntersecting);
        if (isStageVisible) lastTime = performance.now();
      },
      { rootMargin: '120px 0px 120px 0px' }
    );
    stageObs.observe(stage);
  }

  const updateFrontMeta = (idx) => {
    if (idx === frontIndex) return;
    frontIndex = idx;
    const photo = WEDDING_PHOTOS[idx];
    if (counterEl) {
      counterEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    }
    if (captionEl) {
      captionEl.textContent = photo.caption;
    }
    if (vinylCover && vinylCover.getAttribute('src') !== photo.src) {
      vinylCover.setAttribute('src', photo.src);
    }
  };

  const renderCylinderAndTurntable = () => {
    const stageW = stage.clientWidth || 390;
    const radiusX = Math.min(168, Math.max(132, stageW * 0.4));
    const tiltY = stageW <= 380 ? 22 : 26;

    let bestIdx = 0;
    let bestDepth = -2;

    for (let i = 0; i < total; i++) {
      const theta = angle + i * stepRad;
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);

      if (cosT > bestDepth) {
        bestDepth = cosT;
        bestIdx = i;
      }

      const norm = (cosT + 1) * 0.5;
      const x = sinT * radiusX;
      const y = cosT * tiltY;
      const scale = 0.64 + norm * 0.4;
      const rotY = sinT * 52;
      const zIndex = 10 + Math.round(norm * 25);
      const opacity = 0.34 + Math.pow(norm, 1.15) * 0.66;

      const el = items[i];
      el.style.zIndex = String(zIndex);
      el.style.opacity = opacity.toFixed(3);
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotateY(${rotY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
    }

    for (let i = 0; i < total; i++) {
      items[i].classList.toggle('is-front', i === bestIdx);
    }

    // Đồng bộ 1:1 góc xoay của mâm đĩa vinyl nằm ngang với vòng cuộn phim:
    // Khi angle giảm (ảnh trước di chuyển từ phải -> trái), rotateZ(+deg) cũng kéo cạnh trước đĩa từ phải -> trái!
    if (vinylPlatter) {
      const vinylDeg = (-angle * 180) / Math.PI;
      vinylPlatter.style.transform = `rotateZ(${vinylDeg.toFixed(2)}deg)`;
    }

    updateFrontMeta(bestIdx);
  };

  const animate = (now) => {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (!document.hidden && (isStageVisible || isDragging)) {
      if (!isDragging) {
        if (targetAngle !== null) {
          const diff = targetAngle - angle;
          angle += diff * Math.min(1, dt * 8.5);
          if (Math.abs(diff) < 0.002) {
            angle = targetAngle;
            targetAngle = null;
          }
        } else if (Math.abs(velocity) > 0.0005) {
          angle += velocity;
          velocity *= 0.935;
        } else if (autoOrbit) {
          angle -= dt * 0.28;
        }
      }
      renderCylinderAndTurntable();
    }

    rafId = requestAnimationFrame(animate);
  };

  const rotateToIndex = (idx) => {
    const desired = -idx * stepRad;
    let delta = (desired - angle) % (Math.PI * 2);
    if (delta > Math.PI) delta -= Math.PI * 2;
    if (delta < -Math.PI) delta += Math.PI * 2;
    targetAngle = angle + delta;
    velocity = 0;
  };

  const stepBy = (dir) => {
    const nextIdx = (frontIndex + dir + total) % total;
    rotateToIndex(nextIdx);
  };

  let dragLastX = 0;
  let dragDistance = 0;

  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('#vinylDiscBtn') || e.target.closest('#vinylStatusPill')) return;
    isDragging = true;
    targetAngle = null;
    velocity = 0;
    dragLastX = e.clientX;
    dragDistance = 0;
    stage.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragLastX;
    dragLastX = e.clientX;
    dragDistance += Math.abs(dx);
    const deltaAngle = dx * 0.0085;
    angle += deltaAngle;
    velocity = deltaAngle;
  });

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    stage.classList.remove('is-dragging');
  };

  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  items.forEach((el, idx) => {
    el.addEventListener('click', (e) => {
      if (dragDistance > 12) return;
      e.stopPropagation();
      if (idx === frontIndex) {
        openLightboxAt(idx);
      } else {
        rotateToIndex(idx);
      }
    });
  });

  const handleVinylToggle = (e) => {
    e.stopPropagation();
    toggleWeddingMusic();
  };

  if (vinylBtn) vinylBtn.addEventListener('click', handleVinylToggle);
  if (vinylStatusPill) vinylStatusPill.addEventListener('click', handleVinylToggle);

  if (prevBtn) prevBtn.addEventListener('click', () => stepBy(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => stepBy(1));

  if (orbitToggleBtn) {
    const syncOrbitLabel = () => {
      orbitToggleBtn.textContent = autoOrbit ? 'Đang xoay đồng bộ' : 'Chạm để xoay tiếp';
    };
    syncOrbitLabel();
    orbitToggleBtn.addEventListener('click', () => {
      autoOrbit = !autoOrbit;
      syncOrbitLabel();
    });
  }

  renderCylinderAndTurntable();
  rafId = requestAnimationFrame(animate);

  window.addEventListener('beforeunload', () => {
    if (rafId) cancelAnimationFrame(rafId);
  });
}

/* --------------------------------------------------------------------------
   8. Bộ đôi khung vòm chuyển ảnh nhịp nhàng
   -------------------------------------------------------------------------- */
function initDuoMorphing() {
  const setupCard = (btnId, intervalMs, initialDelay) => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    const imgs = Array.from(btn.querySelectorAll('.duo-img'));
    if (!imgs.length) return;

    let idx = 0;

    btn.addEventListener('click', () => {
      const photoIdx = Number(imgs[idx].dataset.photoIndex || 0);
      openLightboxAt(photoIdx);
    });

    if (REDUCED_MOTION) return;

    setTimeout(() => {
      setInterval(() => {
        if (document.hidden) return;
        imgs[idx].classList.remove('is-active');
        idx = (idx + 1) % imgs.length;
        imgs[idx].classList.add('is-active');
      }, intervalMs);
    }, initialDelay);
  };

  setupCard('duoLeft', 4200, 600);
  setupCard('duoRight', 4900, 2100);
}

/* --------------------------------------------------------------------------
   9. Dải phim đôi chạy ngược chiều mượt 60fps trên iOS & Android
      (dùng 2 cụm .filmstrip-group khớp 50% tuyệt đối, tải sẵn eager chống lỗi trống ảnh WebKit)
   -------------------------------------------------------------------------- */
function initFilmstrip() {
  const track1 = document.getElementById('filmstripTrack1');
  const track2 = document.getElementById('filmstripTrack2');
  if (!track1 || !track2) return;

  const createGroup = (indices) => {
    const group = document.createElement('div');
    group.className = 'filmstrip-group';
    indices.forEach((photoIndex) => {
      const photo = WEDDING_PHOTOS[photoIndex];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filmstrip-tile';
      btn.setAttribute('aria-label', `Xem ảnh: ${photo.caption}`);
      btn.innerHTML = `<img src="${photo.src}" alt="${escapeHtml(photo.caption)}" loading="eager" decoding="async" />`;
      btn.addEventListener('click', () => openLightboxAt(photoIndex));
      group.appendChild(btn);
    });
    return group;
  };

  const populate = (trackEl, indices) => {
    trackEl.innerHTML = '';
    trackEl.appendChild(createGroup(indices));
    trackEl.appendChild(createGroup(indices));
  };

  populate(track1, [0, 1, 2, 3, 4]);
  populate(track2, [5, 6, 7, 8, 9]);
}

/* --------------------------------------------------------------------------
   10. BÌNH LUẬN CHÚC PHÚC, THẢ TIM HỒNG & THANH PILL ĐÁY THEO MẪU
   -------------------------------------------------------------------------- */
function initLiveBlessings() {
  const STORAGE_KEY = 'wedding_live_blessings_v3';

  const dockWrap = document.getElementById('unifiedDockWrap');
  const streamBox = document.getElementById('dockBlessingStream');
  const nameBar = document.getElementById('dockNameBar');
  const closeNameBarBtn = document.getElementById('closeNameBarBtn');
  const navMenu = document.getElementById('dockNavMenu');
  const navBtn = document.getElementById('dockNavBtn');
  const toggleStreamBtn = document.getElementById('toggleStreamBtn');
  const navLinks = Array.from(document.querySelectorAll('.dock-nav-item[data-section]'));

  const chatFeed = document.getElementById('liveChatFeed');
  const heartsLayer = document.getElementById('liveHeartsLayer');
  const senderInput = document.getElementById('liveSenderName');
  const commentForm = document.getElementById('liveCommentForm');
  const commentInput = document.getElementById('liveCommentInput');
  const likeBtn = document.getElementById('liveLikeBtn');

  if (!chatFeed) return;

  let isNavOpen = false;
  let isStreamVisible = true;

  const setNavOpen = (open) => {
    isNavOpen = Boolean(open);
    if (navMenu) navMenu.hidden = !isNavOpen;
    if (navBtn) {
      navBtn.classList.toggle('is-open', isNavOpen);
      navBtn.setAttribute('aria-expanded', String(isNavOpen));
    }
  };

  const setStreamVisible = (visible) => {
    isStreamVisible = Boolean(visible);
    if (streamBox) streamBox.hidden = !isStreamVisible;
    if (toggleStreamBtn) {
      toggleStreamBtn.textContent = isStreamVisible ? 'Ẩn luồng lời chúc' : 'Hiện luồng lời chúc';
    }
    if (isStreamVisible) {
      requestAnimationFrame(() => {
        chatFeed.scrollTop = chatFeed.scrollHeight;
      });
    }
  };

  if (navBtn) {
    navBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (nameBar) nameBar.hidden = true;
      setNavOpen(!isNavOpen);
    });
  }

  if (toggleStreamBtn) {
    toggleStreamBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setStreamVisible(!isStreamVisible);
      setNavOpen(false);
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setNavOpen(false));
  });

  if (commentInput && nameBar) {
    commentInput.addEventListener('focus', () => {
      setNavOpen(false);
      nameBar.hidden = false;
    });
  }

  if (closeNameBarBtn && nameBar) {
    closeNameBarBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      nameBar.hidden = true;
    });
  }

  document.addEventListener('click', (e) => {
    if (!dockWrap || dockWrap.contains(e.target)) return;
    if (isNavOpen) setNavOpen(false);
    if (nameBar && !nameBar.hidden) nameBar.hidden = true;
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (isNavOpen) setNavOpen(false);
      if (nameBar && !nameBar.hidden) nameBar.hidden = true;
    }
  });

  const formatNowStamp = () => {
    const d = new Date();
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${hh}:${mm} · ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
  };

  const DEFAULT_MESSAGES = [
    { author: 'Lan Phương', time: '08:15 · 25/4/2027', text: 'Chúc Tuấn Nam & Chi Xuân trăm năm hạnh phúc nha!' },
    { author: 'Anh Minh Quân', time: '10:42 · 28/4/2027', text: 'Chúc mừng 2 vợ chồng, nhất định có mặt đúng 17:30!' },
    { author: 'Thu Hà', time: '13:48 · 30/4/2027', text: 'Chúc mừng hai vợ chồngg nha ❤️' },
  ];

  const appendMessageEl = (msg) => {
    const div = document.createElement('div');
    div.className = 'live-msg';
    div.innerHTML = `
      <div class="live-msg-head">
        <span class="live-msg-author">${escapeHtml(msg.author)}</span>
        <span class="live-msg-time">${escapeHtml(msg.time || formatNowStamp())}</span>
      </div>
      <div class="live-msg-text">${escapeHtml(msg.text)}</div>
    `;
    chatFeed.appendChild(div);
    while (chatFeed.children.length > 25) {
      chatFeed.removeChild(chatFeed.firstChild);
    }
    chatFeed.scrollTop = chatFeed.scrollHeight;
  };

  let savedMessages = [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) savedMessages = parsed;
    }
  } catch {}

  [...DEFAULT_MESSAGES, ...savedMessages].forEach(appendMessageEl);

  const persistMessage = (msg) => {
    savedMessages.push(msg);
    if (savedMessages.length > 20) savedMessages = savedMessages.slice(-20);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedMessages));
    } catch {}
  };

  const HEART_COLORS = ['#ec4872', '#f26a8d', '#d9385f', '#f497ad', '#e05378'];

  const spawnFloatingHearts = (count = 1) => {
    if (!heartsLayer) return;
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const el = document.createElement('span');
        el.className = 'floating-heart';
        el.textContent = '♥';
        el.style.color = HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)];
        el.style.fontSize = `${13 + Math.floor(Math.random() * 11)}px`;
        el.style.right = `${14 + Math.floor(Math.random() * 58)}px`;
        el.style.setProperty('--sway-1', `${(Math.random() - 0.5) * 26}px`);
        el.style.setProperty('--sway-2', `${(Math.random() - 0.5) * 34}px`);
        el.style.setProperty('--sway-3', `${(Math.random() - 0.5) * 26}px`);
        heartsLayer.appendChild(el);
        setTimeout(() => el.remove(), 2650);
      }, i * 110);
    }
  };

  if (likeBtn) {
    likeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      spawnFloatingHearts(3);
    });
  }

  if (!REDUCED_MOTION) {
    setInterval(() => {
      if (!document.hidden && !document.body.classList.contains('gate-locked')) {
        spawnFloatingHearts(1);
      }
    }, 2800);
  }

  if (commentForm && commentInput) {
    commentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = commentInput.value.trim();
      if (!text) {
        commentInput.focus();
        return;
      }
      const author = (senderInput && senderInput.value.trim()) || 'Khách quý';
      const msg = { author, time: formatNowStamp(), text };
      if (!isStreamVisible) setStreamVisible(true);
      appendMessageEl(msg);
      persistMessage(msg);
      commentInput.value = '';
      if (nameBar) nameBar.hidden = true;
      spawnFloatingHearts(4);
    });
  }
}

/* --------------------------------------------------------------------------
   11. Modal Hộp Mừng Cưới (mở từ nút hộp quà trên thanh chúc phúc)
   -------------------------------------------------------------------------- */
function initGiftModal() {
  const modal = document.getElementById('giftModal');
  const openBtn = document.getElementById('dockGiftBtn');
  const closeBtn = document.getElementById('closeGiftBtn');
  const toastEl = document.getElementById('giftCopyToast');
  const copyBtns = Array.from(document.querySelectorAll('.gift-copy-btn'));

  if (!modal || !openBtn || !closeBtn) return;

  const openModal = () => {
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (toastEl) toastEl.textContent = '';
  };

  openBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openModal();
  });
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  copyBtns.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy || '';
      const label = btn.dataset.label || '';
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const temp = document.createElement('textarea');
        temp.value = value;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
      }
      if (toastEl) {
        toastEl.textContent = `Đã sao chép STK ${label}: ${value}`;
        setTimeout(() => {
          toastEl.textContent = '';
        }, 2800);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   12. Lightbox toàn màn hình (vuốt mobile, bàn phím, thanh thumbnail 10 ảnh)
   -------------------------------------------------------------------------- */
function initLightbox() {
  const modal = document.getElementById('lightboxModal');
  const imgEl = document.getElementById('lightboxImg');
  const indexEl = document.getElementById('lightboxIndex');
  const captionEl = document.getElementById('lightboxCaption');
  const thumbsEl = document.getElementById('lightboxThumbs');
  const stageEl = document.getElementById('lightboxStage');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  if (!modal || !imgEl || !thumbsEl) return;

  let current = 0;

  const thumbBtns = WEDDING_PHOTOS.map((photo, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lightbox-thumb';
    btn.setAttribute('aria-label', `Xem ảnh ${idx + 1}`);
    btn.innerHTML = `<img src="${photo.src}" alt="" loading="lazy" decoding="async" />`;
    btn.addEventListener('click', () => showPhoto(idx));
    thumbsEl.appendChild(btn);
    return btn;
  });

  const showPhoto = (idx, immediate = false) => {
    current = (idx + WEDDING_PHOTOS.length) % WEDDING_PHOTOS.length;
    const item = WEDDING_PHOTOS[current];

    const apply = () => {
      imgEl.src = item.src;
      imgEl.alt = item.caption;
      if (indexEl) {
        indexEl.textContent = `${String(current + 1).padStart(2, '0')} / ${String(WEDDING_PHOTOS.length).padStart(2, '0')}`;
      }
      if (captionEl) captionEl.textContent = item.caption;

      thumbBtns.forEach((b, i) => {
        const active = i === current;
        b.classList.toggle('is-active', active);
        if (active) b.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      });
      imgEl.classList.remove('is-switching');
    };

    if (immediate) {
      apply();
    } else {
      imgEl.classList.add('is-switching');
      setTimeout(apply, 170);
    }
  };

  openLightboxAt = (idx) => {
    showPhoto(idx, true);
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  };

  const closeLightbox = () => {
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', () => showPhoto(current - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showPhoto(current + 1));

  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target === stageEl) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') showPhoto(current - 1);
    else if (e.key === 'ArrowRight') showPhoto(current + 1);
  });

  if (stageEl) {
    let sx = 0;
    stageEl.addEventListener('pointerdown', (e) => {
      sx = e.clientX;
    });
    stageEl.addEventListener('pointerup', (e) => {
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 45) {
        showPhoto(dx < 0 ? current + 1 : current - 1);
      }
    });
  }
}

/* --------------------------------------------------------------------------
   13. Modal Bản đồ & Sao chép địa chỉ
   -------------------------------------------------------------------------- */
function initMapModal() {
  const modal = document.getElementById('mapModal');
  const openBtn = document.getElementById('openMapBtn');
  const closeBtn = document.getElementById('closeMapBtn');
  const copyBtn = document.getElementById('copyAddressBtn');
  const copyToast = document.getElementById('copyToast');

  if (!modal || !openBtn || !closeBtn) return;

  const addressText = 'Nhà hàng Biệt Thự Hoa Hồng — 20 Phan Đình Phùng, Hoàn Kiếm, Hà Nội';

  const openModal = () => {
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (copyToast) copyToast.textContent = '';
    openBtn.focus();
  };

  openBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  if (copyBtn && copyToast) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(addressText);
        copyToast.textContent = 'Đã sao chép địa chỉ vào bộ nhớ tạm!';
      } catch {
        const temp = document.createElement('textarea');
        temp.value = addressText;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
        copyToast.textContent = 'Đã sao chép địa chỉ!';
      }
      setTimeout(() => {
        copyToast.textContent = '';
      }, 2800);
    });
  }
}

/* --------------------------------------------------------------------------
   14. Form Xác nhận tham dự (RSVP gọn gàng — không còn mục đồ uống)
   -------------------------------------------------------------------------- */
function initRsvpForm() {
  const STORAGE_KEY = 'wedding_rsvp_tuannam_chixuan_v2';
  const form = document.getElementById('rsvpForm');
  const successBox = document.getElementById('rsvpSuccess');
  const successSummary = document.getElementById('successSummary');
  const editBtn = document.getElementById('editRsvpBtn');
  const formError = document.getElementById('formError');

  if (!form || !successBox || !successSummary) return;

  const attendanceRadios = Array.from(form.querySelectorAll('input[name="attendance"]'));
  attendanceRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      formError.textContent = '';
    });
  });

  const renderSuccess = (data) => {
    const statusLine =
      data.attendance === 'yes'
        ? 'Chúng tôi rất hạnh phúc khi biết bạn sẽ đến chung vui cùng gia đình.'
        : 'Chúng tôi rất tiếc khi bạn không thể sắp xếp tham dự, cảm ơn bạn đã gửi lời phản hồi.';

    successSummary.innerHTML = `Cảm ơn <strong>${escapeHtml(data.name)}</strong>!<br />${statusLine}`;
    form.hidden = true;
    successBox.hidden = false;
  };

  try {
    const savedRaw = localStorage.getItem(STORAGE_KEY);
    if (savedRaw) {
      const saved = JSON.parse(savedRaw);
      if (saved && saved.name) {
        form.guestName.value = saved.name;
        const radio = form.querySelector(`input[name="attendance"][value="${saved.attendance}"]`);
        if (radio) radio.checked = true;
        renderSuccess(saved);
      }
    }
  } catch {}

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    formError.textContent = '';

    const name = form.guestName.value.trim();
    const attendanceEl = form.querySelector('input[name="attendance"]:checked');

    if (!name) {
      formError.textContent = 'Vui lòng nhập họ và tên của bạn.';
      form.guestName.focus();
      return;
    }

    if (!attendanceEl) {
      formError.textContent = 'Vui lòng chọn xác nhận khả năng tham dự của bạn.';
      return;
    }

    const payload = {
      name,
      attendance: attendanceEl.value,
      submittedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {}

    renderSuccess(payload);
    triggerCelebration(48);
  });

  if (editBtn) {
    editBtn.addEventListener('click', () => {
      successBox.hidden = true;
      form.hidden = false;
      form.guestName.focus();
    });
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* --------------------------------------------------------------------------
   15. Nhạc nền cổ điển (Web Audio API) — đồng bộ nút góc phải & Mâm đĩa nhạc
   -------------------------------------------------------------------------- */
function initAmbientMusic() {
  const toggleBtn = document.getElementById('musicToggle');
  const dockMusicBtn = document.getElementById('dockMusicBtn');
  const vinylHub = document.getElementById('vinylHub');
  const vinylStatusPill = document.getElementById('vinylStatusPill');

  let audioCtx = null;
  let timerId = null;
  let isPlaying = false;
  let step = 0;

  const notes = [
    261.63, 329.63, 392.0, 523.25,
    220.0, 261.63, 329.63, 440.0,
    174.61, 261.63, 349.23, 440.0,
    196.0, 246.94, 293.66, 392.0,
  ];

  const syncMusicUI = () => {
    if (toggleBtn) toggleBtn.classList.toggle('is-playing', isPlaying);
    if (dockMusicBtn) dockMusicBtn.classList.toggle('is-playing', isPlaying);
    if (vinylHub) vinylHub.classList.toggle('is-playing', isPlaying);
    if (vinylStatusPill) {
      vinylStatusPill.textContent = isPlaying ? '♫ Đang phát nhạc' : '♪ Chạm đĩa phát nhạc';
    }
  };

  const playNote = (freq) => {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.032, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 1.95);
  };

  const startMusic = () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    isPlaying = true;
    syncMusicUI();
    playNote(notes[step % notes.length]);
    step += 1;
    timerId = setInterval(() => {
      playNote(notes[step % notes.length]);
      step += 1;
    }, 760);
  };

  const stopMusic = () => {
    isPlaying = false;
    syncMusicUI();
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  };

  toggleWeddingMusic = () => {
    if (isPlaying) stopMusic();
    else startMusic();
  };

  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleWeddingMusic);
  }
  if (dockMusicBtn) {
    dockMusicBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleWeddingMusic();
    });
  }
}
