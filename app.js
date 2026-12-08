(() => {
  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual';
  }
  if (!window.location.hash) {
    window.scrollTo(0, 0);
  }

  const CFG = window.GRAD_CONFIG || {};
  const MEDIA = CFG.MEDIA || {};
  const EVENT = CFG.EVENT || {};
  const STAGES = CFG.GALLERY_STAGES || [];
  const PHOTOS = CFG.PHOTOS || [];
  const API = (CFG.API_URL || '').trim();
  const LOCAL_KEY = 'thuhien-grad-wishes-v2';

  const STAGE_ICONS = {
    honors: '🏆',
    campus: '🏛️',
    club: '🎉',
    guest: '📷',
    pre: '🌻'
  };

  /* -------------------- HELPERS -------------------- */
  function escapeHTML(str) {
    return String(str || '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
  }

  function safeImgSrc(src) {
    return escapeHTML(encodeURI(String(src || '').trim()));
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  function formatRelativeTime(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} · ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function getStageLabel(stageId) {
    const found = STAGES.find((s) => s.id === stageId);
    return found ? found.label : stageId;
  }

  /* -------------------- 1. PERSONALIZED GUEST & VERSION -------------------- */
  const params = new URLSearchParams(window.location.search);
  const rawGuest = (params.get('to') || '').trim();
  const rawType = (params.get('type') || 'banbe').trim().toLowerCase();
  const VERSIONS = CFG.VERSIONS || {};
  const activeVersion = VERSIONS[rawType] || VERSIONS.banbe || {};
  const guestDisplay = rawGuest || activeVersion.defaultGuest || 'Người bạn thân mến';

  const coverNotiText = document.getElementById('coverNotiText');
  const coverDear = document.getElementById('coverDear');
  const coverBubbleTitle = document.getElementById('coverBubbleTitle');
  const coverBubbleText = document.getElementById('coverBubbleText');
  const coverBtnText = document.getElementById('coverBtnText');
  const heroSubtitle = document.getElementById('heroSubtitle');
  const coverGuestEl = document.getElementById('coverGuestName');
  const heroGuestEl = document.getElementById('guestName');
  const closingGuestEl = document.getElementById('closingGuest');
  const closingLine2El = document.getElementById('closingLine2');
  const closingSignEl = document.getElementById('closingSign');
  const plaqueClosingEl = document.getElementById('plaqueClosing');
  const senderInput = document.getElementById('sender');
  const relationSelect = document.getElementById('relation');

  if (coverNotiText && activeVersion.notiPill) coverNotiText.textContent = activeVersion.notiPill;
  if (coverDear && activeVersion.coverDear) coverDear.textContent = activeVersion.coverDear;
  if (coverBubbleTitle && activeVersion.coverBubbleTitle) coverBubbleTitle.textContent = activeVersion.coverBubbleTitle;
  if (coverBubbleText && activeVersion.coverBubbleHtml) coverBubbleText.innerHTML = activeVersion.coverBubbleHtml;
  if (coverBtnText && activeVersion.coverBtnText) coverBtnText.textContent = activeVersion.coverBtnText;
  if (heroSubtitle && activeVersion.heroSubtitleHtml) heroSubtitle.innerHTML = activeVersion.heroSubtitleHtml;
  if (closingLine2El && activeVersion.closingLine2) closingLine2El.textContent = activeVersion.closingLine2;
  if (closingSignEl && activeVersion.closingSign) closingSignEl.textContent = activeVersion.closingSign;
  if (plaqueClosingEl && activeVersion.plaqueClosing) plaqueClosingEl.textContent = activeVersion.plaqueClosing;
  if (relationSelect && activeVersion.defaultRelation) {
    relationSelect.placeholder = `Ví dụ: ${activeVersion.defaultRelation}...`;
  }

  if (coverGuestEl) coverGuestEl.textContent = guestDisplay;
  if (heroGuestEl) heroGuestEl.textContent = guestDisplay;
  if (closingGuestEl) closingGuestEl.textContent = rawGuest || activeVersion.closingDefaultGuest || 'bạn';
  if (rawGuest) {
    document.title = `Thiệp mời ${rawGuest} | Lễ Tốt Nghiệp Thu Hiền · UTH 2026`;
    if (senderInput && !senderInput.value) senderInput.value = rawGuest;
  }

  /* -------------------- 1B. EMBEDDED INVITE PHOTO, UTH LOGO & MILESTONES -------------------- */
  const inviteCirclePhoto = document.getElementById('inviteCirclePhoto');
  const uthLogoSlot = document.getElementById('uthLogoSlot');
  const portraitFrame = document.getElementById('portraitFrame');
  const milestonesGrid = document.getElementById('milestonesGrid');

  if (MEDIA.invitePhoto && MEDIA.invitePhoto.trim() && inviteCirclePhoto) {
    inviteCirclePhoto.innerHTML = `<div class="gold-ring-clip"><img src="${escapeHTML(MEDIA.invitePhoto.trim())}" alt="Trần Thị Thu Hiền"></div>`;
  }

  if (MEDIA.uthLogo && MEDIA.uthLogo.trim() && uthLogoSlot) {
    const logoSrc = escapeHTML(MEDIA.uthLogo.trim());
    uthLogoSlot.innerHTML = `<img class="bk-uth-logo" src="${logoSrc}" alt="Logo Trường Đại học Giao thông vận tải TP.HCM (UTH)">`;
  }

  const coverAvatar = document.getElementById('coverAvatar');
  if (MEDIA.avatarPhoto && MEDIA.avatarPhoto.trim() && portraitFrame) {
    portraitFrame.innerHTML = `<img src="${safeImgSrc(MEDIA.avatarPhoto)}" alt="Trần Thị Thu Hiền">`;
  }
  const coverSrc = (MEDIA.invitePhoto && MEDIA.invitePhoto.trim()) || (MEDIA.avatarPhoto && MEDIA.avatarPhoto.trim()) || '';
  if (coverSrc && coverAvatar) {
    coverAvatar.innerHTML = `<img src="${safeImgSrc(coverSrc)}" alt="Thu Hiền">`;
  }

  const MILESTONES = CFG.MILESTONES || [];
  if (milestonesGrid && MILESTONES.length) {
    milestonesGrid.innerHTML = MILESTONES.map((m) => `
      <article class="milestone-card">
        <div class="milestone-top">
          <span class="milestone-icon" aria-hidden="true">${escapeHTML(m.icon || '✨')}</span>
          <span class="milestone-badge">${escapeHTML(m.badge || '')}</span>
        </div>
        <h4>${escapeHTML(m.title || '')}</h4>
        <p>${escapeHTML(m.desc || '')}</p>
      </article>
    `).join('');
  }

  /* -------------------- 1C. DIAMOND SPONSOR (FAMILY) -------------------- */
  const SPONSOR = CFG.SPONSOR || {};
  const sponsorPhotoFrame = document.getElementById('sponsorPhotoFrame');
  const sponsorBadge = document.getElementById('sponsorBadge');
  const sponsorKicker = document.getElementById('sponsorKicker');
  const sponsorTitle = document.getElementById('sponsorTitle');
  const sponsorMessage = document.getElementById('sponsorMessage');
  const sponsorTags = document.getElementById('sponsorTags');

  if (sponsorBadge && SPONSOR.badge) sponsorBadge.textContent = SPONSOR.badge;
  if (sponsorKicker && SPONSOR.kicker) sponsorKicker.textContent = SPONSOR.kicker;
  if (sponsorTitle && SPONSOR.title) sponsorTitle.textContent = SPONSOR.title;
  if (sponsorMessage && SPONSOR.message) sponsorMessage.textContent = SPONSOR.message;

  if (sponsorPhotoFrame && SPONSOR.photo && SPONSOR.photo.trim()) {
    sponsorPhotoFrame.innerHTML = `<img src="${safeImgSrc(SPONSOR.photo)}" alt="${escapeHTML(SPONSOR.title || 'Nhà tài trợ kim cương')}" loading="lazy">`;
  }

  if (sponsorTags && Array.isArray(SPONSOR.tags)) {
    sponsorTags.innerHTML = SPONSOR.tags
      .map((t) => `<span class="sponsor-tag">${escapeHTML(t)}</span>`)
      .join('');
  }

  const sponsorMembersGrid = document.getElementById('sponsorMembersGrid');
  if (sponsorMembersGrid && Array.isArray(SPONSOR.members) && SPONSOR.members.length) {
    sponsorMembersGrid.innerHTML = SPONSOR.members.map((mem) => {
      const pal = escapeHTML(mem.palette || 'sky');
      const styleAttr = mem.imgStyle ? ` style="${escapeHTML(mem.imgStyle)}"` : '';
      const mediaHtml = (mem.src && mem.src.trim())
        ? `<img src="${safeImgSrc(mem.src)}" alt="${escapeHTML(mem.name)}" loading="lazy"${styleAttr}>`
        : `
          <div class="member-art pal-${pal}">
            <span class="member-art-icon" aria-hidden="true">${escapeHTML(mem.icon || '💛')}</span>
            <small>Thêm ảnh trong config.js</small>
          </div>
        `;

      return `
        <article class="sponsor-member-card member-theme-${pal}">
          <div class="member-photo">${mediaHtml}</div>
          <div class="member-info">
            <h4>${escapeHTML(mem.name || '')}</h4>
            <span>${escapeHTML(mem.role || '')}</span>
          </div>
        </article>
      `;
    }).join('');
  }

  /* -------------------- 2. AUDIO ENGINE (CHIME + MUSIC BOX), COVER OVERLAY & CONFETTI -------------------- */
  const coverOverlay = document.getElementById('coverOverlay');
  const openInviteBtn = document.getElementById('openInviteBtn');
  const musicToggleBtn = document.getElementById('musicToggleBtn');
  const MUSIC_URL = (CFG.MUSIC_URL || '').trim();

  let audioCtx = null;
  let bgmAudio = null;
  let musicPlaying = false;
  let melodyTimer = null;
  let melodyStep = 0;

  // Soft graduation music-box melody notes (Hz) — gentle C major / A minor pastel progression
  const MELODY_NOTES = [
    523.25, 659.25, 783.99, 987.77, 880.0, 783.99, 659.25, 587.33,
    440.0, 523.25, 659.25, 880.0, 783.99, 659.25, 523.25, 587.33,
    349.23, 440.0, 523.25, 659.25, 587.33, 523.25, 493.88, 587.33,
    392.0, 493.88, 587.33, 783.99, 659.25, 587.33, 523.25, 0
  ];

  function ensureAudioCtx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playTone(freq, startOffset, duration, volume = 0.06, type = 'sine') {
    const ctx = ensureAudioCtx();
    if (!ctx || !freq) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  function playOpenChime() {
    // Sparkling crystal arpeggio (Cmaj9) on opening the invitation
    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66, 1567.98];
    notes.forEach((n, i) => {
      playTone(n, i * 0.075, 0.9, 0.065, 'sine');
      playTone(n * 2, i * 0.075, 0.45, 0.018, 'triangle');
    });
  }

  function playSuccessChime() {
    [659.25, 783.99, 1046.5].forEach((n, i) => playTone(n, i * 0.09, 0.6, 0.055, 'sine'));
  }

  function updateMusicBtn() {
    if (!musicToggleBtn) return;
    musicToggleBtn.classList.toggle('is-playing', musicPlaying);
    musicToggleBtn.setAttribute('aria-pressed', String(musicPlaying));
    musicToggleBtn.title = musicPlaying ? 'Tắt nhạc nền' : 'Bật nhạc nền';
  }

  function startBuiltInMelody() {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    musicPlaying = true;
    updateMusicBtn();
    clearInterval(melodyTimer);
    melodyTimer = setInterval(() => {
      if (!musicPlaying) return;
      const freq = MELODY_NOTES[melodyStep % MELODY_NOTES.length];
      melodyStep += 1;
      if (freq) {
        playTone(freq, 0, 1.05, 0.036, 'sine');
        playTone(freq * 0.5, 0, 1.15, 0.016, 'triangle');
      }
    }, 560);
  }

  function startMusic() {
    if (musicPlaying) return;
    if (MUSIC_URL) {
      if (!bgmAudio) {
        bgmAudio = new Audio(encodeURI(MUSIC_URL));
        bgmAudio.loop = true;
        bgmAudio.volume = 0.38;
        bgmAudio.addEventListener('error', () => {
          bgmAudio = null;
          startBuiltInMelody();
        }, { once: true });
      }
      bgmAudio.play().then(() => {
        musicPlaying = true;
        updateMusicBtn();
      }).catch(() => {
        startBuiltInMelody();
      });
      return;
    }
    startBuiltInMelody();
  }

  function stopMusic() {
    musicPlaying = false;
    clearInterval(melodyTimer);
    melodyTimer = null;
    if (bgmAudio) {
      bgmAudio.pause();
    }
    updateMusicBtn();
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', () => {
      if (musicPlaying) {
        stopMusic();
        showToast('Đã tắt nhạc nền 🔇');
      } else {
        startMusic();
        showToast('Đang phát giai điệu nhẹ nhàng 🎵');
      }
    });
  }

  function launchConfetti(count = 64) {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#8BC4F0', '#F6D365', '#B8DDF8', '#FEF0B2', '#F8C6D6', '#A7E8C9', '#FFFFFF'];
    const shapes = ['rect', 'circle', 'star'];
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: -20 - Math.random() * 180,
      w: 6 + Math.random() * 7,
      h: 4 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 2.8,
      vy: 2.0 + Math.random() * 3.4,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.14,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      alpha: 1
    }));

    let frames = 0;
    function tick() {
      frames += 1;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = false;
      for (const p of particles) {
        p.x += p.vx + Math.sin(frames * 0.04 + p.rot) * 0.45;
        p.y += p.vy;
        p.rot += p.vrot;
        if (frames > 85) p.alpha -= 0.014;
        if (p.alpha > 0 && p.y < window.innerHeight + 30) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          if (p.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, p.w * 0.45, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.shape === 'star') {
            ctx.beginPath();
            const r = p.w * 0.65;
            ctx.moveTo(0, -r);
            ctx.quadraticCurveTo(0, 0, r, 0);
            ctx.quadraticCurveTo(0, 0, 0, r);
            ctx.quadraticCurveTo(0, 0, -r, 0);
            ctx.quadraticCurveTo(0, 0, 0, -r);
            ctx.fill();
          } else {
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          }
          ctx.restore();
        }
      }
      if (alive && frames < 190) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    }
    requestAnimationFrame(tick);
  }

  function openInvitation() {
    if (!coverOverlay) return;
    window.scrollTo(0, 0);
    playOpenChime();
    setTimeout(startMusic, 420);
    coverOverlay.classList.add('is-hidden');
    document.body.classList.remove('cover-locked');
    launchConfetti(68);
    setTimeout(() => {
      coverOverlay.setAttribute('hidden', '');
    }, 580);
  }

  if (openInviteBtn) {
    openInviteBtn.addEventListener('click', openInvitation);
  }

  const reopenCoverBtn = document.getElementById('reopenCoverBtn');
  if (reopenCoverBtn && coverOverlay) {
    reopenCoverBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      coverOverlay.removeAttribute('hidden');
      requestAnimationFrame(() => {
        coverOverlay.classList.remove('is-hidden');
        document.body.classList.add('cover-locked');
      });
    });
  }
  // Allow pressing Enter on cover
  if (params.get('open') === '1') {
    document.body.classList.remove('cover-locked');
    if (coverOverlay) coverOverlay.setAttribute('hidden', '');
  }

  /* -------------------- 3. COUNTDOWN TIMER -------------------- */
  const targetTime = new Date(EVENT.dateISO || '2026-12-27T16:00:00+07:00').getTime();
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMinutes = document.getElementById('cdMinutes');
  const cdSeconds = document.getElementById('cdSeconds');
  const cdDone = document.getElementById('countdownDone');
  const cdGrid = document.getElementById('countdownGrid');

  function updateCountdown() {
    const diff = targetTime - Date.now();
    if (diff <= 0) {
      if (cdGrid) cdGrid.hidden = true;
      if (cdDone) cdDone.hidden = false;
      return;
    }
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    if (cdDays) cdDays.textContent = String(days).padStart(2, '0');
    if (cdHours) cdHours.textContent = String(hours).padStart(2, '0');
    if (cdMinutes) cdMinutes.textContent = String(mins).padStart(2, '0');
    if (cdSeconds) cdSeconds.textContent = String(secs).padStart(2, '0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* -------------------- 4. MAPS & ADD TO CALENDAR (.ICS) -------------------- */
  const mapsLink = document.getElementById('mapsLink');
  const mapIframe = document.getElementById('mapIframe');
  const venueAddress = document.getElementById('venueAddress');
  const addCalBtn = document.getElementById('addCalendarBtn');

  if (mapsLink && EVENT.mapsUrl) mapsLink.href = EVENT.mapsUrl;
  if (mapIframe && EVENT.mapsEmbedUrl) mapIframe.src = EVENT.mapsEmbedUrl;
  if (venueAddress && EVENT.address) venueAddress.textContent = EVENT.address;

  const contactPhoneLink = document.getElementById('contactPhoneLink');
  const callPhoneBtn = document.getElementById('callPhoneBtn');
  const zaloLinkBtn = document.getElementById('zaloLinkBtn');
  const facebookLinkBtn = document.getElementById('facebookLinkBtn');
  if (EVENT.contactPhone) {
    if (contactPhoneLink) {
      contactPhoneLink.href = `tel:${EVENT.contactPhone}`;
      contactPhoneLink.textContent = EVENT.contactPhoneDisplay || EVENT.contactPhone;
    }
    if (callPhoneBtn) callPhoneBtn.href = `tel:${EVENT.contactPhone}`;
  }
  if (zaloLinkBtn && EVENT.zaloUrl) zaloLinkBtn.href = EVENT.zaloUrl;
  if (facebookLinkBtn && EVENT.facebookUrl) facebookLinkBtn.href = EVENT.facebookUrl;

  if (addCalBtn) {
    addCalBtn.addEventListener('click', () => {
      const ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Thu Hien Graduation 2026//VI',
        'BEGIN:VEVENT',
        'DTSTART:20261227T090000Z',
        'DTEND:20261227T113000Z',
        'SUMMARY:Lễ Tốt Nghiệp Cử Nhân — Trần Thị Thu Hiền (UTH)',
        `DESCRIPTION:Chung vui Lễ Tốt Nghiệp Cử Nhân ngành Hệ thống thông tin quản lý cùng Trần Thị Thu Hiền. Google Maps: ${EVENT.mapsUrl || ''}`,
        `LOCATION:${EVENT.venue || 'Sân Trường CS1'} - ${EVENT.address || 'UTH TP.HCM'}`,
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\r\n');

      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Le-Tot-Nghiep-Thu-Hien-27-12-2026.ics';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Đã tải tệp lịch hẹn 27/12/2026!');
    });
  }

  /* -------------------- 5. MULTI-STAGE PHOTO GALLERY & LIGHTBOX -------------------- */
  const stageTabsEl = document.getElementById('stageTabs');
  const stageSubtitleEl = document.getElementById('stageSubtitle');
  const photoCounterEl = document.getElementById('photoCounter');
  const galleryGridEl = document.getElementById('galleryGrid');
  const galleryMoreWrap = document.getElementById('galleryMoreWrap');
  const PRE_GRAD = CFG.PRE_GRAD_PHOTOS || [];
  const preGradGrid = document.getElementById('preGradGrid');
  const albumCoversGrid = document.getElementById('albumCoversGrid');
  const openAllAlbumBtn = document.getElementById('openAllAlbumBtn');
  const openAllAlbumText = document.getElementById('openAllAlbumText');
  const albumModal = document.getElementById('albumModal');
  const albumModalBackdrop = document.getElementById('albumModalBackdrop');
  const albumModalClose = document.getElementById('albumModalClose');
  const albumModalTitle = document.getElementById('albumModalTitle');
  const loadMoreBtn = document.getElementById('loadMorePhotosBtn');

  const LOCAL_PHOTOS_KEY = 'thuhien-grad-guest-photos-v1';
  let activeStage = 'all';
  let visibleLimit = 24;
  let currentFiltered = [];
  let guestPhotos = [];

  const COVER_PALETTES = ['sky', 'butter', 'blush', 'mint'];

  function getAllPhotos() {
    return [...PHOTOS, ...guestPhotos];
  }

  function getFilteredPhotos(stageId) {
    const combined = getAllPhotos();
    if (stageId === 'all') return combined;
    return combined.filter((p) => p.stage === stageId);
  }

  function renderPreGradShowcase() {
    if (!preGradGrid || !PRE_GRAD.length) return;
    const prePals = ['sky', 'butter', 'blush', 'mint', 'sky'];
    preGradGrid.innerHTML = PRE_GRAD.slice(0, 5).map((item, i) => {
      const pal = prePals[i % prePals.length];
      const num = String(i + 1).padStart(2, '0');
      const isHero = i === 0;
      const mediaHtml = (item.src && item.src.trim())
        ? `<img src="${safeImgSrc(item.src)}" alt="${escapeHTML(item.title || 'Pre-Graduation')}" loading="lazy">`
        : `
          <div class="pregrad-placeholder pal-${pal}">
            <span class="pregrad-num">${num}</span>
            <span class="pregrad-icon" aria-hidden="true">🌻</span>
            <strong>${escapeHTML(item.title || `Pre-Graduation ${num}`)}</strong>
            <small>Chừa sẵn cho ảnh Pre-Grad</small>
          </div>
        `;
      return `
        <button type="button" class="pregrad-slot${isHero ? ' is-hero' : ''}" data-pre-idx="${i}" aria-label="${escapeHTML(item.title || 'Pre-Graduation')}">
          ${mediaHtml}
          <span class="pregrad-slot-badge">${num}</span>
        </button>
      `;
    }).join('');
  }

  if (preGradGrid) {
    preGradGrid.addEventListener('click', (e) => {
      const slot = e.target.closest('[data-pre-idx]');
      if (!slot) return;
      const idx = Number(slot.dataset.preIdx || 0);
      const list = PRE_GRAD.slice(0, 5).map((p, i) => ({
        id: p.id || `pre-${i}`,
        stage: 'pre',
        src: p.src || '',
        title: p.title || `Pre-Graduation 0${i + 1}`,
        caption: p.caption || '',
        date: p.date || '2026',
        palette: 'sky'
      }));
      currentFiltered = list;
      openLightbox(idx);
    });
  }

  renderPreGradShowcase();

  function renderAlbumCovers() {
    if (!albumCoversGrid) return;
    const realStages = STAGES.filter((s) => s.id !== 'all');
    if (openAllAlbumText) {
      openAllAlbumText.textContent = `Xem toàn bộ ${getAllPhotos().length} khoảnh khắc`;
    }

    albumCoversGrid.innerHTML = realStages.map((st, idx) => {
      const items = getFilteredPhotos(st.id);
      const firstReal = items.find((p) => p.src && p.src.trim());
      const pal = COVER_PALETTES[idx % COVER_PALETTES.length];
      const icon = STAGE_ICONS[st.id] || '✨';
      const num = String(idx + 1).padStart(2, '0');

      const coverMedia = firstReal
        ? `<img src="${safeImgSrc(firstReal.src)}" alt="${escapeHTML(st.label)}" loading="lazy">`
        : `
          <div class="cover-art pal-${pal}">
            <span class="cover-art-num">${num}</span>
            <span class="cover-art-icon" aria-hidden="true">${icon}</span>
            <span class="cover-art-tag">${escapeHTML(st.label)}</span>
          </div>
        `;

      const guestNote = st.id === 'guest'
        ? `<small class="album-guest-note">Bạn có thể tải ảnh lên ở đây</small>`
        : '';

      return `
        <button type="button" class="album-cover-card cover-theme-${pal}" data-open-stage="${escapeHTML(st.id)}" title="${escapeHTML(st.label)}" aria-label="${escapeHTML(st.label)}">
          <div class="album-cover-media">
            ${coverMedia}
            <span class="album-count-pill">${icon} ${items.length}</span>
          </div>
          <div class="album-cover-body album-cover-icon-only">
            <span class="album-only-icon" aria-hidden="true">${icon}</span>
            ${guestNote}
          </div>
        </button>
      `;
    }).join('');
  }

  function openAlbumModal(stageId) {
    if (!albumModal) return;
    activeStage = stageId || 'all';
    visibleLimit = 24;
    renderStageTabs();
    renderGallery();
    albumModal.hidden = false;
    document.body.classList.add('lightbox-open');
  }

  function closeAlbumModal() {
    if (!albumModal) return;
    albumModal.hidden = true;
    if (!lightbox || lightbox.hidden) {
      document.body.classList.remove('lightbox-open');
    }
  }

  if (albumCoversGrid) {
    albumCoversGrid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-open-stage]');
      if (!card) return;
      openAlbumModal(card.dataset.openStage || 'all');
    });
  }

  if (openAllAlbumBtn) {
    openAllAlbumBtn.addEventListener('click', () => openAlbumModal('all'));
  }
  if (albumModalClose) albumModalClose.addEventListener('click', closeAlbumModal);
  if (albumModalBackdrop) albumModalBackdrop.addEventListener('click', closeAlbumModal);

  function renderStageTabs() {
    if (!stageTabsEl) return;
    stageTabsEl.innerHTML = STAGES.map((st) => {
      const count = getFilteredPhotos(st.id).length;
      const isActive = st.id === activeStage;
      return `
        <button
          type="button"
          class="stage-tab${isActive ? ' active' : ''}"
          role="tab"
          aria-selected="${isActive}"
          data-stage="${escapeHTML(st.id)}">
          <span>${escapeHTML(st.label)}</span>
          <span class="tab-count">${count}</span>
        </button>
      `;
    }).join('');
  }

  function renderGallery() {
    const rawList = getFilteredPhotos(activeStage);
    const portraitItems = rawList.filter((p) => p.aspect !== 'landscape');
    const landscapeItems = rawList.filter((p) => p.aspect === 'landscape');
    currentFiltered = [...portraitItems, ...landscapeItems];

    const stageObj = STAGES.find((s) => s.id === activeStage) || {};
    if (albumModalTitle) albumModalTitle.textContent = stageObj.label || 'Album kỷ niệm';
    if (stageSubtitleEl) stageSubtitleEl.textContent = stageObj.subtitle || '';
    if (photoCounterEl) photoCounterEl.textContent = `${currentFiltered.length} ảnh`;

    const slice = currentFiltered.slice(0, visibleLimit);
    if (!galleryGridEl) return;

    if (!slice.length) {
      galleryGridEl.innerHTML = `<p class="wish-empty">Chặng này đang chờ thêm ảnh mới từ Hiền &amp; bạn bè ✨</p>`;
      if (galleryMoreWrap) galleryMoreWrap.hidden = true;
      return;
    }

    const tapeColors = ['tape-sky', 'tape-butter', 'tape-blush', 'tape-mint'];

    function buildPhotoCard(photo, globalIdx) {
      const aspectKey = photo.aspect === 'landscape' ? 'landscape' : 'portrait';
      const palClass = `pal-${photo.palette || 'sky'}`;
      const tapeClass = tapeColors[globalIdx % tapeColors.length];
      const stageName = getStageLabel(photo.stage);
      const icon = STAGE_ICONS[photo.stage] || '✨';
      const num = String(globalIdx + 1).padStart(2, '0');
      const swayDelay = ((globalIdx * 0.65) % 4.5).toFixed(2);
      const swayDur = (5.2 + (globalIdx % 4) * 0.7).toFixed(1);

      const mediaInner = photo.src
        ? `<img src="${safeImgSrc(photo.src)}" alt="${escapeHTML(photo.title || 'Ảnh kỷ niệm')}" loading="lazy">`
        : `
          <div class="photo-art ${palClass}">
            <div class="art-top">
              <span class="art-index">${num}</span>
              <span class="art-stage-pill">${escapeHTML(stageName)}</span>
            </div>
            <div class="art-center">
              <span class="art-icon" aria-hidden="true">${icon}</span>
            </div>
          </div>
        `;

      return `
        <button type="button" class="photo-item photo-only taped-photo ${tapeClass}" data-index="${globalIdx}" style="--sway-delay:-${swayDelay}s;--sway-dur:${swayDur}s;" aria-label="Xem ảnh phóng to">
          <div class="photo-media aspect-${aspectKey}">
            ${mediaInner}
            <span class="photo-zoom-hint" aria-hidden="true">⤢</span>
          </div>
        </button>
      `;
    }

    const slicePortraits = [];
    const sliceLandscapes = [];
    slice.forEach((photo, idx) => {
      if (photo.aspect === 'landscape') sliceLandscapes.push({ photo, idx });
      else slicePortraits.push({ photo, idx });
    });

    let html = '';
    if (slicePortraits.length) {
      html += `<div class="album-group album-group-portrait">${slicePortraits.map((x) => buildPhotoCard(x.photo, x.idx)).join('')}</div>`;
    }
    if (sliceLandscapes.length) {
      html += `<div class="album-group album-group-landscape">${sliceLandscapes.map((x) => buildPhotoCard(x.photo, x.idx)).join('')}</div>`;
    }
    galleryGridEl.innerHTML = html;

    if (galleryMoreWrap) {
      galleryMoreWrap.hidden = currentFiltered.length <= visibleLimit;
    }
  }

  if (stageTabsEl) {
    stageTabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.stage-tab');
      if (!btn) return;
      activeStage = btn.dataset.stage || 'all';
      visibleLimit = 12;
      renderStageTabs();
      renderGallery();
    });
  }

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      visibleLimit += 12;
      renderGallery();
    });
  }

  /* Lightbox */
  const lightbox = document.getElementById('lightbox');
  const lbBackdrop = document.getElementById('lbBackdrop');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const lbContent = document.getElementById('lbContent');
  const lbStage = document.getElementById('lbStage');
  const lbStageBadge = document.getElementById('lbStageBadge');
  const lbCounter = document.getElementById('lbCounter');
  const lbTitle = document.getElementById('lbTitle');
  const lbCaption = document.getElementById('lbCaption');
  const lbDate = document.getElementById('lbDate');
  const lbThumbs = document.getElementById('lbThumbs');

  let lbIndex = 0;

  function renderLightbox() {
    const photo = currentFiltered[lbIndex];
    if (!photo) return;
    const stageName = getStageLabel(photo.stage);
    const icon = STAGE_ICONS[photo.stage] || '✨';

    if (lbStageBadge) lbStageBadge.textContent = stageName;
    if (lbCounter) lbCounter.textContent = `${lbIndex + 1} / ${currentFiltered.length}`;
    if (lbTitle) lbTitle.textContent = photo.title || '';
    if (lbCaption) lbCaption.textContent = photo.caption || '';
    if (lbDate) lbDate.textContent = photo.date || '';

    if (lbContent) {
      if (photo.src) {
        lbContent.innerHTML = `<img src="${safeImgSrc(photo.src)}" alt="${escapeHTML(photo.title)}">`;
      } else {
        lbContent.innerHTML = `
          <div class="lb-art-preview photo-art pal-${escapeHTML(photo.palette || 'sky')}">
            <span class="art-icon">${icon}</span>
            <strong>${escapeHTML(photo.title)}</strong>
            <span>Khung ảnh mẫu — chỉ cần thêm đường dẫn ảnh thật vào mục PHOTOS trong config.js</span>
          </div>
        `;
      }
    }

    if (lbThumbs) {
      lbThumbs.innerHTML = currentFiltered.map((item, i) => {
        const inner = item.src
          ? `<img src="${safeImgSrc(item.src)}" alt="">`
          : `<span>${STAGE_ICONS[item.stage] || '✨'}</span>`;
        return `<button type="button" class="lb-thumb${i === lbIndex ? ' active' : ''}" data-lb-idx="${i}" aria-label="Ảnh ${i + 1}">${inner}</button>`;
      }).join('');

      const activeThumb = lbThumbs.querySelector('.lb-thumb.active');
      if (activeThumb) {
        activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  }

  function openLightbox(index) {
    if (!lightbox || !currentFiltered.length) return;
    lbIndex = Math.max(0, Math.min(index, currentFiltered.length - 1));
    renderLightbox();
    lightbox.hidden = false;
    document.body.classList.add('lightbox-open');
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    if (!albumModal || albumModal.hidden) {
      document.body.classList.remove('lightbox-open');
    }
  }

  function stepLightbox(delta) {
    if (!currentFiltered.length) return;
    lbIndex = (lbIndex + delta + currentFiltered.length) % currentFiltered.length;
    renderLightbox();
  }

  if (galleryGridEl) {
    galleryGridEl.addEventListener('click', (e) => {
      const card = e.target.closest('.photo-item');
      if (!card) return;
      openLightbox(Number(card.dataset.index || 0));
    });
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbBackdrop) lbBackdrop.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => stepLightbox(-1));
  if (lbNext) lbNext.addEventListener('click', () => stepLightbox(1));

  if (lbThumbs) {
    lbThumbs.addEventListener('click', (e) => {
      const btn = e.target.closest('.lb-thumb');
      if (!btn) return;
      lbIndex = Number(btn.dataset.lbIdx || 0);
      renderLightbox();
    });
  }

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (lightbox && !lightbox.hidden) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
      return;
    }
    if (uploadPhotoModal && !uploadPhotoModal.hidden && e.key === 'Escape') {
      closeUploadModal();
      return;
    }
    if (albumModal && !albumModal.hidden && e.key === 'Escape') {
      closeAlbumModal();
    }
  });

  // Mobile Touch Swipe in Lightbox
  let touchStartX = 0;
  let touchStartY = 0;
  if (lbStage) {
    lbStage.addEventListener('touchstart', (e) => {
      const t = e.changedTouches[0];
      touchStartX = t.clientX;
      touchStartY = t.clientY;
    }, { passive: true });

    lbStage.addEventListener('touchend', (e) => {
      const t = e.changedTouches[0];
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
        stepLightbox(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
  }

  /* -------------------- 5B. INSTANT CAMERA / UPLOAD PHOTO TO ALBUM -------------------- */
  const openUploadPhotoBtn = document.getElementById('openUploadPhotoBtn');
  const uploadPhotoModal = document.getElementById('uploadPhotoModal');
  const uploadModalBackdrop = document.getElementById('uploadModalBackdrop');
  const uploadModalClose = document.getElementById('uploadModalClose');
  const uploadPhotoForm = document.getElementById('uploadPhotoForm');
  const cameraPhotoInput = document.getElementById('cameraPhotoInput');
  const galleryPhotoInput = document.getElementById('galleryPhotoInput');
  const pickCameraBtn = document.getElementById('pickCameraBtn');
  const pickGalleryBtn = document.getElementById('pickGalleryBtn');
  const uploadPreviewWrap = document.getElementById('uploadPreviewWrap');
  const uploadPreviewImg = document.getElementById('uploadPreviewImg');
  const clearPhotoBtn = document.getElementById('clearPhotoBtn');
  const photoSenderInput = document.getElementById('photoSender');
  const photoCaptionInput = document.getElementById('photoCaption');
  const submitPhotoBtn = document.getElementById('submitPhotoBtn');
  const uploadStatus = document.getElementById('uploadStatus');

  let preparedPhotoDataUrl = '';

  if (rawGuest && photoSenderInput && !photoSenderInput.value) {
    photoSenderInput.value = rawGuest;
  }

  function openUploadModal() {
    if (!uploadPhotoModal) return;
    uploadPhotoModal.hidden = false;
    document.body.classList.add('lightbox-open');
    if (uploadStatus) {
      uploadStatus.textContent = '';
      uploadStatus.classList.remove('is-error');
    }
  }

  function closeUploadModal() {
    if (!uploadPhotoModal) return;
    uploadPhotoModal.hidden = true;
    if ((!albumModal || albumModal.hidden) && (!lightbox || lightbox.hidden)) {
      document.body.classList.remove('lightbox-open');
    }
  }

  function clearSelectedPhoto() {
    preparedPhotoDataUrl = '';
    if (cameraPhotoInput) cameraPhotoInput.value = '';
    if (galleryPhotoInput) galleryPhotoInput.value = '';
    if (uploadPreviewImg) uploadPreviewImg.src = '';
    if (uploadPreviewWrap) uploadPreviewWrap.hidden = true;
  }

  function compressImageToDataURL(file, maxDim = 1400, quality = 0.82) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Không đọc được ảnh'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('File không phải ảnh hợp lệ'));
        img.onload = () => {
          let w = img.naturalWidth || img.width;
          let h = img.naturalHeight || img.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function handleFileSelected(file) {
    if (!file) return;
    if (uploadStatus) {
      uploadStatus.classList.remove('is-error');
      uploadStatus.textContent = 'Đang xử lý ảnh...';
    }
    try {
      preparedPhotoDataUrl = await compressImageToDataURL(file);
      if (uploadPreviewImg) uploadPreviewImg.src = preparedPhotoDataUrl;
      if (uploadPreviewWrap) uploadPreviewWrap.hidden = false;
      if (uploadStatus) uploadStatus.textContent = '';
    } catch {
      clearSelectedPhoto();
      if (uploadStatus) {
        uploadStatus.textContent = 'Không đọc được ảnh này, bạn chọn ảnh khác nhé!';
        uploadStatus.classList.add('is-error');
      }
    }
  }

  if (openUploadPhotoBtn) openUploadPhotoBtn.addEventListener('click', openUploadModal);
  if (uploadModalClose) uploadModalClose.addEventListener('click', closeUploadModal);
  if (uploadModalBackdrop) uploadModalBackdrop.addEventListener('click', closeUploadModal);
  if (pickCameraBtn && cameraPhotoInput) pickCameraBtn.addEventListener('click', () => cameraPhotoInput.click());
  if (pickGalleryBtn && galleryPhotoInput) pickGalleryBtn.addEventListener('click', () => galleryPhotoInput.click());
  if (clearPhotoBtn) clearPhotoBtn.addEventListener('click', clearSelectedPhoto);

  if (cameraPhotoInput) {
    cameraPhotoInput.addEventListener('change', (e) => handleFileSelected(e.target.files?.[0]));
  }
  if (galleryPhotoInput) {
    galleryPhotoInput.addEventListener('change', (e) => handleFileSelected(e.target.files?.[0]));
  }

  function mapRemotePhoto(p, i) {
    return {
      id: p.id || `guest-remote-${i}`,
      stage: p.stage || 'guest',
      src: p.src || '',
      title: p.sender ? `Ảnh từ ${p.sender}` : 'Ảnh từ khách mời',
      caption: p.caption || 'Khoảnh khắc kỷ niệm cùng Thu Hiền.',
      date: formatRelativeTime(p.createdAt) || 'Khách mời gửi',
      aspect: 'portrait',
      palette: 'mint'
    };
  }

  function getLocalGuestPhotos() {
    try {
      const parsed = JSON.parse(localStorage.getItem(LOCAL_PHOTOS_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  async function loadGuestPhotos() {
    if (API) {
      try {
        const sep = API.includes('?') ? '&' : '?';
        const res = await fetch(`${API}${sep}action=photos`);
        const data = await res.json();
        if (data && Array.isArray(data.photos)) {
          guestPhotos = data.photos.map(mapRemotePhoto).reverse();
          renderAlbumCovers();
          renderStageTabs();
          renderGallery();
          return;
        }
      } catch {
        // Fallback to local guest photos
      }
    }
    guestPhotos = getLocalGuestPhotos();
    renderAlbumCovers();
    renderStageTabs();
    renderGallery();
  }

  if (uploadPhotoForm) {
    uploadPhotoForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const sender = (photoSenderInput?.value || '').trim();
      const caption = (photoCaptionInput?.value || '').trim();

      if (!preparedPhotoDataUrl) {
        if (uploadStatus) {
          uploadStatus.textContent = 'Bạn hãy chụp ảnh hoặc chọn 1 ảnh từ thư viện trước nhé!';
          uploadStatus.classList.add('is-error');
        }
        return;
      }
      if (!sender) {
        if (uploadStatus) {
          uploadStatus.textContent = 'Bạn vui lòng nhập tên của mình nhé!';
          uploadStatus.classList.add('is-error');
        }
        return;
      }

      if (submitPhotoBtn) submitPhotoBtn.disabled = true;
      if (uploadStatus) {
        uploadStatus.classList.remove('is-error');
        uploadStatus.textContent = 'Đang lưu ảnh vào Album...';
      }

      const newPhotoItem = {
        id: `guest-local-${Date.now()}`,
        stage: 'guest',
        src: preparedPhotoDataUrl,
        title: `Ảnh từ ${sender}`,
        caption: caption || 'Khoảnh khắc kỷ niệm cùng Thu Hiền.',
        date: 'Vừa gửi',
        aspect: 'portrait',
        palette: 'mint'
      };

      try {
        if (API) {
          await fetch(API, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
              action: 'uploadPhoto',
              sender,
              caption,
              stage: 'guest',
              guest: rawGuest,
              imageBase64: preparedPhotoDataUrl
            })
          });
        } else {
          const localList = [newPhotoItem, ...getLocalGuestPhotos()].slice(0, 12);
          try { localStorage.setItem(LOCAL_PHOTOS_KEY, JSON.stringify(localList)); } catch {}
        }

        guestPhotos = [newPhotoItem, ...guestPhotos];
        renderAlbumCovers();
        renderStageTabs();
        renderGallery();
        launchConfetti(48);
        playSuccessChime();
        showToast('Đã lưu ảnh vào Album kỷ niệm 📸');

        clearSelectedPhoto();
        uploadPhotoForm.reset();
        if (rawGuest && photoSenderInput) photoSenderInput.value = rawGuest;
        closeUploadModal();
        openAlbumModal('guest');

        if (API) setTimeout(loadGuestPhotos, 3500);
      } catch {
        if (uploadStatus) {
          uploadStatus.textContent = 'Gửi ảnh chưa thành công, bạn thử lại nhé!';
          uploadStatus.classList.add('is-error');
        }
      } finally {
        if (submitPhotoBtn) submitPhotoBtn.disabled = false;
      }
    });
  }

  renderAlbumCovers();
  renderStageTabs();
  renderGallery();
  loadGuestPhotos();

  /* -------------------- 6. WISHES & GUESTBOOK -------------------- */
  const wishForm = document.getElementById('wishForm');
  const wishTextarea = document.getElementById('wish');
  const charCountEl = document.getElementById('charCount');
  const stickerPicker = document.getElementById('stickerPicker');
  const formStatus = document.getElementById('formStatus');
  const wishListEl = document.getElementById('wishList');
  const wishSummaryEl = document.getElementById('wishSummary');
  const wishSearchInput = document.getElementById('wishSearch');
  const submitWishBtn = document.getElementById('submitWishBtn');

  let selectedSticker = '🎓';
  let allWishes = [];

  if (stickerPicker) {
    stickerPicker.addEventListener('click', (e) => {
      const btn = e.target.closest('.sticker-btn');
      if (!btn) return;
      selectedSticker = btn.dataset.sticker || '🎓';
      stickerPicker.querySelectorAll('.sticker-btn').forEach((b) => {
        const isOn = b === btn;
        b.classList.toggle('active', isOn);
        b.setAttribute('aria-pressed', String(isOn));
      });
    });
  }

  if (wishTextarea && charCountEl) {
    wishTextarea.addEventListener('input', () => {
      charCountEl.textContent = `${wishTextarea.value.length} / 1000`;
    });
  }

  function getLocalWishes() {
    try {
      const parsed = JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveLocalWishes(items) {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota errors
    }
  }

  function renderWishes() {
    if (!wishListEl) return;
    const query = (wishSearchInput ? wishSearchInput.value : '').trim().toLowerCase();
    const list = allWishes.slice().reverse().filter((item) => {
      if (!query) return true;
      return (
        String(item.sender || '').toLowerCase().includes(query) ||
        String(item.wish || '').toLowerCase().includes(query) ||
        String(item.relation || '').toLowerCase().includes(query)
      );
    });

    const goingCount = allWishes.filter((w) =>
      String(w.attendance || '').toLowerCase().includes('chắc chắn')
    ).length;

    if (wishSummaryEl) {
      wishSummaryEl.textContent = `${allWishes.length} lời chúc đã lưu · ${goingCount} khách xác nhận tham dự`;
    }

    if (!list.length) {
      wishListEl.innerHTML = `<p class="wish-empty">${query ? 'Không tìm thấy lời chúc phù hợp.' : 'Chưa có lời chúc nào. Bạn sẽ là người đầu tiên gửi lời chúc cho Thu Hiền chứ? ✨'}</p>`;
      return;
    }

    wishListEl.innerHTML = list.map((w) => {
      const relBadge = w.relation ? `<span class="wish-tag">${escapeHTML(w.relation)}</span>` : '';
      const rsvpBadge = w.attendance ? `<span class="wish-tag rsvp">${escapeHTML(w.attendance)}</span>` : '';
      const timeStr = formatRelativeTime(w.createdAt);

      return `
        <article class="wish-card">
          <div class="wish-card-head">
            <div class="wish-author">
              <div class="wish-avatar" aria-hidden="true">${escapeHTML(w.sticker || '✨')}</div>
              <div>
                <strong>${escapeHTML(w.sender)}</strong>
                <div class="wish-badges">${relBadge}${rsvpBadge}</div>
              </div>
            </div>
            <span class="wish-time">${escapeHTML(timeStr)}</span>
          </div>
          <p class="wish-text">${escapeHTML(w.wish)}</p>
        </article>
      `;
    }).join('');
  }

  async function loadWishes() {
    if (API) {
      try {
        const res = await fetch(API);
        const data = await res.json();
        const remote = Array.isArray(data) ? data : (data.wishes || []);
        allWishes = remote.length ? remote : (CFG.SAMPLE_WISHES || []);
        renderWishes();
        return;
      } catch {
        // Fallback to local
      }
    }

    const local = getLocalWishes();
    allWishes = local.length ? local : (CFG.SAMPLE_WISHES || []);
    renderWishes();
  }

  if (wishSearchInput) {
    wishSearchInput.addEventListener('input', renderWishes);
  }

  if (wishForm) {
    wishForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const sender = (document.getElementById('sender')?.value || '').trim();
      const relation = (document.getElementById('relation')?.value || '').trim();
      const attendance = (wishForm.querySelector('input[name="attendance"]:checked')?.value || '').trim();
      const wish = (document.getElementById('wish')?.value || '').trim();

      if (!sender || !wish) {
        if (formStatus) {
          formStatus.textContent = 'Bạn vui lòng nhập tên và lời chúc dành cho Hiền nhé!';
          formStatus.classList.add('is-error');
        }
        return;
      }

      const item = {
        sender,
        relation,
        attendance,
        sticker: selectedSticker,
        wish,
        guest: rawGuest,
        createdAt: new Date().toISOString()
      };

      if (submitWishBtn) submitWishBtn.disabled = true;
      if (formStatus) {
        formStatus.classList.remove('is-error');
        formStatus.textContent = 'Đang gửi lời chúc...';
      }

      try {
        if (API) {
          await fetch(API, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(item)
          });
          allWishes = [...allWishes, item];
          renderWishes();
          if (formStatus) formStatus.textContent = 'Cảm ơn bạn thật nhiều! Lời chúc đã được gửi thành công đến Thu Hiền ✦';
          setTimeout(loadWishes, 1500);
        } else {
          const existing = getLocalWishes();
          const next = existing.length ? [...existing, item] : [...(CFG.SAMPLE_WISHES || []), item];
          saveLocalWishes(next);
          allWishes = next;
          renderWishes();
          if (formStatus) formStatus.textContent = 'Đã lưu lời chúc trên thiết bị này! Kết nối Google Sheets để đồng bộ cho mọi khách mời nhé.';
        }

        launchConfetti(48);
        playSuccessChime();
        showToast('Đã gửi lời chúc thành công 🎓');
        wishForm.reset();
        if (rawGuest && senderInput) senderInput.value = rawGuest;
        if (charCountEl) charCountEl.textContent = '0 / 1000';
      } catch {
        if (formStatus) {
          formStatus.textContent = 'Gửi chưa thành công, bạn vui lòng thử lại nhé!';
          formStatus.classList.add('is-error');
        }
      } finally {
        if (submitWishBtn) submitWishBtn.disabled = false;
      }
    });
  }

  loadWishes();

  /* -------------------- 7. SCROLL REVEAL & MOBILE NAV ACTIVE -------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Highlight active desktop & mobile nav items on scroll
  const mobNavItems = document.querySelectorAll('.mob-nav-item');
  const desktopNavItems = document.querySelectorAll('.desktop-nav a');
  const sectionIds = ['top', 'about', 'details', 'gallery', 'wishes'];
  const sectionEls = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  if ((mobNavItems.length || desktopNavItems.length) && sectionEls.length && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          mobNavItems.forEach((a) => a.classList.toggle('active', a.dataset.section === id));
          desktopNavItems.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
        }
      }
    }, { rootMargin: '-35% 0px -55% 0px' });
    sectionEls.forEach((el) => navObserver.observe(el));
  }
})();
