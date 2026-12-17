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
let openQrModal = () => {};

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
  initQrModal();
  initLiveBlessings();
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
  const dockLinks = Array.from(document.querySelectorAll('.dock-link'));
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
        <img src="${photo.src}" alt="${escapeHtml(photo.caption)}" loading="${idx < 4 ? 'eager' : 'lazy'}" decoding="async" />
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
  let frontIndex = -1;
  let lastTime = performance.now();
  let rafId = null;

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
      const opacity = 0.36 + Math.pow(norm, 1.12) * 0.64;
      const brightness = 0.56 + norm * 0.48;

      const el = items[i];
      el.style.zIndex = String(zIndex);
      el.style.opacity = opacity.toFixed(3);
      el.style.filter = `brightness(${brightness.toFixed(2)})`;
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

    if (!document.hidden) {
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
   9. Dải phim đôi chạy ngược chiều (t1..t5 trái, t6..t10 phải)
   -------------------------------------------------------------------------- */
function initFilmstrip() {
  const track1 = document.getElementById('filmstripTrack1');
  const track2 = document.getElementById('filmstripTrack2');
  const wrapper = document.querySelector('.filmstrip-wrapper');
  if (!track1 || !track2) return;

  const populate = (trackEl, indices) => {
    const doubled = [...indices, ...indices];
    doubled.forEach((photoIndex) => {
      const photo = WEDDING_PHOTOS[photoIndex];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filmstrip-tile';
      btn.setAttribute('aria-label', `Xem ảnh: ${photo.caption}`);
      btn.innerHTML = `<img src="${photo.src}" alt="${escapeHtml(photo.caption)}" loading="lazy" decoding="async" />`;
      btn.addEventListener('click', () => openLightboxAt(photoIndex));
      trackEl.appendChild(btn);
    });
  };

  populate(track1, [0, 1, 2, 3, 4]);
  populate(track2, [5, 6, 7, 8, 9]);

  if (wrapper) {
    wrapper.addEventListener('touchstart', () => wrapper.classList.add('is-paused'), { passive: true });
    wrapper.addEventListener('touchend', () => setTimeout(() => wrapper.classList.remove('is-paused'), 800), { passive: true });
  }
}

/* --------------------------------------------------------------------------
   10. CHÚC PHÚC & TẶNG QUÀ TRỰC TUYẾN (PHONG CÁCH TIKTOK LIVE)
   -------------------------------------------------------------------------- */
function initLiveBlessings() {
  const STORAGE_KEY = 'wedding_live_blessings_v1';
  const LIKES_KEY = 'wedding_live_likes_v1';

  const chatFeed = document.getElementById('liveChatFeed');
  const giftBanners = document.getElementById('liveGiftBanners');
  const vipFx = document.getElementById('liveVipFx');
  const heartsLayer = document.getElementById('liveHeartsLayer');
  const likeCountEl = document.getElementById('liveLikeCount');
  const senderInput = document.getElementById('liveSenderName');
  const commentForm = document.getElementById('liveCommentForm');
  const commentInput = document.getElementById('liveCommentInput');
  const likeBtn = document.getElementById('liveLikeBtn');
  const toggleGiftBtn = document.getElementById('toggleGiftTrayBtn');
  const closeGiftBtn = document.getElementById('closeGiftTrayBtn');
  const giftTray = document.getElementById('giftTray');
  const giftGrid = document.getElementById('giftGrid');
  const openQrQuickBtn = document.getElementById('openQrQuickBtn');
  const openQrFromTrayBtn = document.getElementById('openQrFromTrayBtn');

  if (!chatFeed) return;

  const DEFAULT_MESSAGES = [
    { author: 'Lan Phương', text: 'Chúc Tuấn Nam & Chi Xuân trăm năm hạnh phúc, sớm đón tin vui nhé! 🥂', isGift: false },
    { author: 'Gia đình chú Hùng', text: 'Chúc hai con luôn yêu thương, đồng hành và bình an bên nhau trọn đời ❤️', isGift: false },
    { author: 'Đức Minh', text: 'vừa gửi tặng 🌹 Hoa Hồng Đỏ ×3 — Cô dâu chú rể đẹp đôi quá!', isGift: true },
    { author: 'Thu Hà', text: 'Nhất định sẽ có mặt đúng giờ 17:30 để chung vui cùng hai bạn!', isGift: false },
    { author: 'Hội bạn Đại Học', text: 'vừa gửi tặng 🥂 Tháp Champagne — Chúc mừng ngày trọng đại!', isGift: true },
  ];

  let likeCount = 1286;
  try {
    const savedLikes = Number(localStorage.getItem(LIKES_KEY));
    if (savedLikes && savedLikes > likeCount) likeCount = savedLikes;
  } catch {}

  const formatNumber = (n) => n.toLocaleString('vi-VN');
  if (likeCountEl) likeCountEl.textContent = formatNumber(likeCount);

  const getInitials = (name) => {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'K';
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  };

  const appendMessageEl = (msg) => {
    const div = document.createElement('div');
    div.className = `live-msg${msg.isGift ? ' is-gift-msg' : ''}`;
    div.innerHTML = `
      <span class="live-msg-avatar">${escapeHtml(getInitials(msg.author))}</span>
      <span class="live-msg-body">
        <span class="live-msg-author">${escapeHtml(msg.author)}</span>${escapeHtml(msg.text)}
      </span>
    `;
    chatFeed.appendChild(div);
    // Giới hạn tối đa 30 tin gần nhất để tối ưu DOM trên mobile
    while (chatFeed.children.length > 30) {
      chatFeed.removeChild(chatFeed.firstChild);
    }
    chatFeed.scrollTop = chatFeed.scrollHeight;
  };

  // Tải tin mẫu + tin khách đã gửi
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

  // Thả tim bay lượn kiểu TikTok
  const HEART_COLORS = ['#ff4d6d', '#ff758f', '#ebd0a3', '#f5eee4', '#d63052'];
  const HEART_SHAPES = ['♥', '❤', '♥', '✦'];

  const spawnFloatingHearts = (count = 1) => {
    if (!heartsLayer) return;
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const el = document.createElement('span');
        el.className = 'floating-heart';
        el.textContent = HEART_SHAPES[Math.floor(Math.random() * HEART_SHAPES.length)];
        el.style.color = HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)];
        el.style.fontSize = `${16 + Math.floor(Math.random() * 11)}px`;
        el.style.right = `${10 + Math.floor(Math.random() * 26)}px`;
        el.style.setProperty('--sway-1', `${(Math.random() - 0.5) * 28}px`);
        el.style.setProperty('--sway-2', `${(Math.random() - 0.5) * 36}px`);
        el.style.setProperty('--sway-3', `${(Math.random() - 0.5) * 28}px`);
        heartsLayer.appendChild(el);
        setTimeout(() => el.remove(), 2200);
      }, i * 90);
    }
  };

  const bumpLikes = (delta = 1) => {
    likeCount += delta;
    if (likeCountEl) likeCountEl.textContent = formatNumber(likeCount);
    try {
      localStorage.setItem(LIKES_KEY, String(likeCount));
    } catch {}
  };

  if (likeBtn) {
    likeBtn.addEventListener('click', () => {
      bumpLikes(1);
      spawnFloatingHearts(2);
    });
  }

  // Nhẹ nhàng thả 1 trái tim tự nhiên mỗi ~4 giây tạo không khí livestream ấm áp
  if (!REDUCED_MOTION) {
    setInterval(() => {
      if (!document.hidden && !document.body.classList.contains('gate-locked')) {
        spawnFloatingHearts(1);
      }
    }, 4200);
  }

  // Quản lý Combo Banner quà tặng (nhấn liên tiếp cùng 1 món quà -> tăng ×2, ×3, ×4...)
  const activeCombos = new Map();

  const showGiftBanner = (sender, giftId, giftIcon, giftName) => {
    if (!giftBanners) return;
    const key = `${sender}__${giftId}`;
    const existing = activeCombos.get(key);

    if (existing) {
      clearTimeout(existing.timer);
      existing.count += 1;
      existing.comboEl.textContent = `×${existing.count}`;
      existing.comboEl.classList.remove('is-bump');
      void existing.comboEl.offsetWidth;
      existing.comboEl.classList.add('is-bump');
      existing.timer = setTimeout(() => {
        existing.el.classList.add('is-leaving');
        setTimeout(() => existing.el.remove(), 360);
        activeCombos.delete(key);
      }, 3200);
      return existing.count;
    }

    // Chỉ giữ tối đa 2 banner chồng lên nhau cho gọn trên mobile
    while (giftBanners.children.length >= 2) {
      giftBanners.removeChild(giftBanners.firstChild);
    }

    const banner = document.createElement('div');
    banner.className = 'gift-banner';
    banner.innerHTML = `
      <span class="gift-banner-avatar">${escapeHtml(getInitials(sender))}</span>
      <span class="gift-banner-text">
        <span class="gift-banner-sender">${escapeHtml(sender)}</span>
        <span class="gift-banner-action">đã tặng ${escapeHtml(giftName)}</span>
      </span>
      <span class="gift-banner-icon">${giftIcon}</span>
      <span class="gift-banner-combo is-bump">×1</span>
    `;
    const comboEl = banner.querySelector('.gift-banner-combo');
    giftBanners.appendChild(banner);

    const record = {
      el: banner,
      comboEl,
      count: 1,
      timer: setTimeout(() => {
        banner.classList.add('is-leaving');
        setTimeout(() => banner.remove(), 360);
        activeCombos.delete(key);
      }, 3200),
    };
    activeCombos.set(key, record);
    return 1;
  };

  const showVipStageEffect = (sender, giftIcon, giftName, tier) => {
    if (!vipFx) return;
    vipFx.innerHTML = '';
    const card = document.createElement('div');
    card.className = 'vip-burst-card';
    card.innerHTML = `
      <span class="vip-burst-emoji">${giftIcon}</span>
      <span class="vip-burst-title">${escapeHtml(giftName)}</span>
      <span class="vip-burst-sender">${escapeHtml(sender)} vừa gửi quà chúc phúc!</span>
    `;
    vipFx.appendChild(card);
    setTimeout(() => {
      if (card.parentNode === vipFx) card.remove();
    }, 2450);

    triggerCelebration(tier === 'grand' ? 56 : 28);
  };

  // Gửi bình luận chúc phúc
  if (commentForm && commentInput) {
    commentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = commentInput.value.trim();
      if (!text) {
        commentInput.focus();
        return;
      }
      const author = (senderInput && senderInput.value.trim()) || 'Khách quý';
      const msg = { author, text, isGift: false };
      appendMessageEl(msg);
      persistMessage(msg);
      commentInput.value = '';
      bumpLikes(2);
      spawnFloatingHearts(3);
    });
  }

  // Mở / Đóng khay quà tặng
  const setTrayOpen = (open) => {
    if (!giftTray || !toggleGiftBtn) return;
    giftTray.hidden = !open;
    toggleGiftBtn.setAttribute('aria-expanded', String(open));
  };

  if (toggleGiftBtn) {
    toggleGiftBtn.addEventListener('click', () => {
      setTrayOpen(giftTray.hidden);
    });
  }
  if (closeGiftBtn) {
    closeGiftBtn.addEventListener('click', () => setTrayOpen(false));
  }

  // Bấm tặng quà trong khay quà
  if (giftGrid) {
    giftGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.gift-item');
      if (!btn) return;
      const giftId = btn.dataset.giftId || 'rose';
      const giftIcon = btn.dataset.giftIcon || '🌹';
      const giftName = btn.dataset.giftName || 'Quà chúc phúc';
      const giftTier = btn.dataset.giftTier || 'normal';
      const sender = (senderInput && senderInput.value.trim()) || 'Khách quý';

      const combo = showGiftBanner(sender, giftId, giftIcon, giftName);
      bumpLikes(giftTier === 'grand' ? 20 : giftTier === 'vip' ? 10 : 5);
      spawnFloatingHearts(giftTier === 'grand' ? 8 : 5);

      if (combo === 1) {
        const msg = { author: sender, text: `vừa gửi tặng ${giftIcon} ${giftName}!`, isGift: true };
        appendMessageEl(msg);
        persistMessage(msg);
      }

      if (giftTier === 'vip' || giftTier === 'grand') {
        showVipStageEffect(sender, giftIcon, giftName, giftTier);
      }
    });
  }

  if (openQrQuickBtn) openQrQuickBtn.addEventListener('click', () => openQrModal());
  if (openQrFromTrayBtn) {
    openQrFromTrayBtn.addEventListener('click', () => {
      setTrayOpen(false);
      openQrModal();
    });
  }
}

/* --------------------------------------------------------------------------
   11. Modal Hộp Mừng Cưới QR (Chuyển đổi Chú Rể / Cô Dâu & Sao chép STK)
   -------------------------------------------------------------------------- */
function initQrModal() {
  const modal = document.getElementById('qrModal');
  const closeBtn = document.getElementById('closeQrBtn');
  const tabs = Array.from(document.querySelectorAll('.qr-tab'));
  const bankNameEl = document.getElementById('qrBankName');
  const ownerEl = document.getElementById('qrOwner');
  const numberEl = document.getElementById('qrNumber');
  const copyBtn = document.getElementById('copyBankBtn');
  const toastEl = document.getElementById('qrCopyToast');

  if (!modal || !closeBtn) return;

  const ACCOUNTS = {
    groom: { bank: 'Vietcombank', owner: 'NGUYỄN TUẤN NAM', number: '0123 4567 8999' },
    bride: { bank: 'Techcombank', owner: 'TRẦN CHI XUÂN', number: '1903 8866 9999' },
  };

  let activeBank = 'groom';

  const renderBank = (key) => {
    activeBank = key;
    const acc = ACCOUNTS[key] || ACCOUNTS.groom;
    if (bankNameEl) bankNameEl.textContent = acc.bank;
    if (ownerEl) ownerEl.textContent = acc.owner;
    if (numberEl) numberEl.textContent = acc.number;
    if (toastEl) toastEl.textContent = '';
    tabs.forEach((t) => {
      const isActive = t.dataset.bank === key;
      t.classList.toggle('is-active', isActive);
      t.setAttribute('aria-selected', String(isActive));
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => renderBank(tab.dataset.bank || 'groom'));
  });

  openQrModal = () => {
    renderBank(activeBank);
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  if (copyBtn && toastEl) {
    copyBtn.addEventListener('click', async () => {
      const rawNum = ACCOUNTS[activeBank].number.replace(/\s+/g, '');
      try {
        await navigator.clipboard.writeText(rawNum);
        toastEl.textContent = 'Đã sao chép số tài khoản!';
      } catch {
        const temp = document.createElement('textarea');
        temp.value = rawNum;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
        toastEl.textContent = 'Đã sao chép số tài khoản!';
      }
      setTimeout(() => {
        toastEl.textContent = '';
      }, 2600);
    });
  }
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
}
