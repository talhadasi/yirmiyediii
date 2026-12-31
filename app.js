/* ============================================================
   HİKÂYEMİZ — etkileşimler
   İçerikleri değiştirmek için "hikaye.js" dosyasını düzenle.
   ============================================================ */
(() => {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const pad = (n) => String(n).padStart(2, '0');
  const clampNum = (min, n, max) => Math.max(min, Math.min(max, n));
  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reduceMotion = () => reduceQuery.matches;
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const stripTags = (value) => {
    const d = document.createElement('div');
    d.innerHTML = String(value ?? '');
    return (d.textContent || '').replace(/\s+/g, ' ').trim();
  };
  const body = document.body;

  // ——— İÇERİK ———
  const DEFAULTS = {
    giris: {
      ustBaslik: '31 Aralık 2026 • Sana özel',
      baslik: 'Seninle<br><em>bir yıl daha.</em>',
      aciklama: 'Bu, seninle yaşadığımız anlardan küçük bir yolculuk. Birkaç fotoğraf, birkaç cümle ve yeni yıla dair kocaman bir dilek... Hazırsan başlayalım.',
      buton: 'Yolculuğa Başla',
      sessizButon: 'Sessiz başla'
    },
    final: {
      ustBaslik: 'Sana son sözüm',
      mesaj: '',
      baslik: 'Bu hikâyenin en güzel yanı:<br><em>devam ediyor</em> olması.',
      aciklama: 'Geriye dönüp baktığımda ne çok güzel an biriktirmişiz diyorum. Önümüze baktığımda ise daha nice fotoğraf, daha nice kahkaha ve daha nice “seninle” görüyorum.',
      buton: 'Yeni yıla geç'
    }
  };

  const CONFIG = (typeof HIKAYE !== 'undefined' && HIKAYE) || window.HIKAYE || {};
  const year = parseInt(CONFIG.yil, 10) || 2027;
  const herName = String(CONFIG.onunAdi || 'aşkım').trim() || 'aşkım';
  const yourName = String(CONFIG.seninAdin || 'Talha').trim() || 'Talha';
  const introCfg = Object.assign({}, DEFAULTS.giris, CONFIG.giris || {});
  const finalCfg = Object.assign({}, DEFAULTS.final, CONFIG.final || {});
  const photos = Array.isArray(CONFIG.bolumler) ? CONFIG.bolumler.filter((b) => b && typeof b === 'object') : [];
  const galleryOf = (item) => (item && Array.isArray(item.galeri) ? item.galeri.map((g) => String(g || '').trim()).filter(Boolean) : []);
  const totalPhotoCount = photos.reduce((n, p) => n + (galleryOf(p).length || 1), 0);
  const MUSIC_FILE = String(CONFIG.muzik || '').trim();
  const rawYtId = String(CONFIG.muzikYoutube || '').trim();
  const MUSIC_YT = /^[A-Za-z0-9_-]{6,20}$/.test(rawYtId) ? rawYtId : '';
  const MUSIC_TITLE = String(CONFIG.muzikBaslik || (MUSIC_YT ? 'Emre Altuğ – Neyleyim' : '')).trim();
  const targetDate = new Date(year, 0, 1, 0, 0, 0, 0);
  const totalSlides = photos.length + 1;
  const finaleIndex = totalSlides - 1;

  // ——— ELEMANLAR ———
  const el = {
    gate: $('#gate'), gateTitle: $('#gateTitle'), gateEyebrow: $('#gateEyebrow'), gateDesc: $('#gateDesc'), gateCount: $('#gateCount'),
    startJourney: $('#startJourney'), startSilent: $('#startSilent'), startJourneyLabel: $('#startJourneyLabel'), startSilentLabel: $('#startSilentLabel'),
    gateSong: $('#gateSong'), gateSongText: $('#gateSongText'), ytPlayerHost: $('#ytPlayerHost'),
    musicDock: $('#musicDock'), musicDockNote: $('#musicDockNote'), musicDockClose: $('#musicDockClose'),
    journey: $('#journey'), chapters: $('#chapters'), journeyDots: $('#journeyDots'), journeyCounter: $('#journeyCounter'), journeyHint: $('#journeyHint'),
    journeyProgress: $('#journeyProgress'), prevBtn: $('#prevBtn'), nextBtn: $('#nextBtn'), playBtn: $('#playBtn'), journeyLive: $('#journeyLive'),
    journeyMusic: $('#journeyMusic'), fullscreenBtn: $('#fullscreenBtn'),
    site: $('#site'), nav: $('#siteNav'), musicToggle: $('#musicToggle'),
    heroEyebrow: $('#heroEyebrow'), heroName: $('#heroName'), countdownNote: $('#countdownNote'),
    cdDays: $('#cdDays'), cdHours: $('#cdHours'), cdMinutes: $('#cdMinutes'), cdSeconds: $('#cdSeconds'),
    finDays: $('#finDays'), finHours: $('#finHours'), finMinutes: $('#finMinutes'), finSeconds: $('#finSeconds'), finaleCountLabel: $('#finaleCountLabel'),
    constellationStars: $('#constellationStars'), starNote: $('#starNote'), noteCount: $('#noteCount'), noteTitle: $('#noteTitle'), noteText: $('#noteText'),
    envelope: $('#envelope'), envLetterTitle: $('.env-letter-title'), openLetterBtn: $('#openLetterBtn'), letterModal: $('#letterModal'), letterGreeting: $('#letterGreeting'), letterSender: $('#letterSender'),
    footerName: $('#footerName'), footerSender: $('#footerSender'),
    wishForm: $('#wishForm'), wishInput: $('#wishInput'), wishCount: $('#wishCount'), wishNote: $('#wishNote'), wishSubmit: $('#wishSubmit'), wishSubmitLabel: $('#wishSubmitLabel'),
    lanternLayer: $('#lanternLayer'), toast: $('#toast')
  };

  let current = -1;
  let activeDuration = 9000;
  let slides = [];
  let dots = [];
  let started = false;
  let journeyOpen = false;
  let siteUnlocked = false;
  let autoPlay = true;
  let elapsed = 0;
  let lastTs = 0;
  let rafId = null;
  let journeyFxTimer = null;
  let revealReady = false;
  let newYearReached = false;
  let newYearFxDone = false;

  // ——— SABİT METİNLERİ DOLDUR ———
  function fillStatic() {
    $$('.js-year').forEach((n) => { n.textContent = String(year); });
    $$('.js-prev-year').forEach((n) => { n.textContent = String(year - 1); });

    document.title = `Seninle ${year} · Hikâyemiz`;
    if (el.gateEyebrow) el.gateEyebrow.innerHTML = `<span class="eyebrow-dot"></span>${introCfg.ustBaslik}`;
    if (el.gateTitle) el.gateTitle.innerHTML = introCfg.baslik;
    if (el.gateDesc) el.gateDesc.innerHTML = introCfg.aciklama;
    if (el.startJourneyLabel) el.startJourneyLabel.textContent = introCfg.buton;
    if (el.startSilentLabel) el.startSilentLabel.textContent = introCfg.sessizButon;
    if (el.gateSong && el.gateSongText) {
      const hasMusic = Boolean(MUSIC_FILE || MUSIC_YT);
      el.gateSong.hidden = !hasMusic;
      if (hasMusic) el.gateSongText.textContent = MUSIC_TITLE ? `${MUSIC_TITLE} eşliğinde` : 'Müzik eşliğinde';
    }
    if (el.gateCount) el.gateCount.textContent = `${totalPhotoCount} kare`;
    if (el.heroName) el.heroName.textContent = herName;
    if (el.footerName) el.footerName.textContent = herName;
    if (el.footerSender) el.footerSender.textContent = yourName;
    if (el.letterSender) el.letterSender.textContent = yourName;
    const greeting = herName.toLocaleLowerCase('tr') === 'aşkım' ? 'Sevgili aşkım,' : `Sevgili ${herName},`;
    if (el.letterGreeting) el.letterGreeting.textContent = greeting;
    if (el.envLetterTitle) el.envLetterTitle.textContent = greeting;
    if (el.gateEyebrow && !CONFIG.giris) el.gateEyebrow.innerHTML = `<span class="eyebrow-dot"></span>31 Aralık ${year - 1} • Sana özel`;
  }

  // ——— FOTOĞRAF BÖLÜMLERİNİ OLUŞTUR ———
  function durationOf(item) {
    const value = Number(item && item.sure);
    return Number.isFinite(value) && value >= 2500 ? Math.min(value, 60000) : 9000;
  }

  function buildSlides() {
    const frag = document.createDocumentFragment();

    photos.forEach((item, i) => {
      const index = i + 1;
      const titlePlain = stripTags(item.baslik || 'Bir anı');
      const kicker = item.ustBaslik || 'Bir anı';
      const text = item.aciklama || '';
      const meta = item.detay || '';
      const src = String(item.foto || '').trim();
      const gallery = galleryOf(item);
      const isGallery = gallery.length > 0;
      const alt = escapeHtml(item.alt || titlePlain);
      const side = i % 2 === 0 ? 'left' : 'right';
      const article = document.createElement('article');
      article.className = `chapter${isGallery ? ' is-gallery' : ''}`;
      article.dataset.index = String(i);
      article.dataset.side = side;
      article.dataset.tone = String(i % 5);
      article.setAttribute('aria-hidden', 'true');
      article.setAttribute('aria-label', `Bölüm ${index}: ${titlePlain}`);

      const photoMarkup = isGallery
        ? `<figure class="photo-wrap gallery-wrap">
            <div class="photo-frame gallery-frame">
              <div class="gallery-scroll" tabindex="0" role="group" aria-label="${escapeHtml(titlePlain)}: ${gallery.length} ekran görüntüsü. Kaydırarak hepsine bakabilir, birine dokunarak büyütebilirsin.">
                <div class="gallery-grid">
                  ${gallery.map((g, gi) => `<button type="button" class="gallery-item" data-shot="${gi}" aria-label="SS ${gi + 1}'i büyüt"><img class="gallery-shot" src="${escapeHtml(g)}" alt="SS ${gi + 1}" loading="lazy" draggable="false" decoding="async"></button>`).join('')}
                </div>
              </div>
              <span class="gallery-hint" aria-hidden="true">Kaydır <i>↓</i></span>
            </div>
            <figcaption class="photo-stamp" aria-hidden="true"><span>${pad(index)}</span><i></i><span>${gallery.length} SS</span></figcaption>
          </figure>`
        : `<figure class="photo-wrap">
            <div class="photo-frame">
              ${src ? `<img class="photo" src="${escapeHtml(src)}" alt="${alt}" draggable="false" decoding="async">` : ''}
              <div class="photo-fallback" aria-hidden="true"><span class="fallback-spark">✦</span><span>Fotoğraf ${pad(index)}</span></div>
            </div>
            <figcaption class="photo-stamp" aria-hidden="true"><span>${pad(index)}</span><i></i><span>Anı</span></figcaption>
          </figure>`;

      article.innerHTML = `
        <div class="chapter-bg" aria-hidden="true">${src && !isGallery ? `<img src="${escapeHtml(src)}" alt="" draggable="false">` : ''}</div>
        <div class="chapter-veil" aria-hidden="true"></div>
        <div class="chapter-inner">
          ${photoMarkup}
          <div class="chapter-copy">
            <p class="chapter-kicker"><span class="chapter-index">${pad(index)}</span><span class="chapter-rule"></span><span>${kicker}</span></p>
            <h2 class="chapter-title">${item.baslik || 'Bir anı'}</h2>
            <p class="chapter-text">${text}</p>
            ${meta ? `<p class="chapter-meta"><span class="meta-star" aria-hidden="true">✦</span><span>${meta}</span></p>` : ''}
          </div>
        </div>`;

      if (isGallery) {
        $$('.gallery-shot', article).forEach((img) => {
          img.addEventListener('error', () => { const b = img.closest('.gallery-item'); if (b) b.classList.add('is-broken'); }, { once: true });
        });
      } else {
        const photoImg = $('.photo', article);
        const markTall = () => {
          if (photoImg && photoImg.naturalWidth > 0 && photoImg.naturalHeight > photoImg.naturalWidth * 1.12) article.classList.add('has-tall-photo');
        };
        if (photoImg) {
          if (photoImg.complete && photoImg.naturalWidth > 0) markTall();
          else photoImg.addEventListener('load', markTall, { once: true });
        }
        $$('img', article).forEach((img) => {
          img.addEventListener('error', () => article.classList.add('has-error'), { once: true });
          if (img.complete && img.naturalWidth === 0) article.classList.add('has-error');
        });
      }
      frag.appendChild(article);
    });

    const finalTitle = String(finalCfg.ustBaslik || 'Sana son sözüm');
    const finalMessage = String(finalCfg.mesaj || '');
    const hasFinalMessage = finalMessage.trim().length > 0;
    const finalBody = hasFinalMessage
      ? `<div class="finale-letter">
          <span class="finale-quote" aria-hidden="true">“</span>
          <p class="finale-message" id="finaleMessage">${escapeHtml(finalMessage)}</p>
        </div>`
      : `<h2 class="finale-title">${finalCfg.baslik || ''}</h2>
        <p class="finale-text">${finalCfg.aciklama || ''}</p>`;

    const fin = document.createElement('article');
    fin.className = 'chapter finale';
    fin.dataset.index = String(finaleIndex);
    fin.dataset.side = 'center';
    fin.setAttribute('aria-hidden', 'true');
    fin.setAttribute('aria-label', finalTitle);
    fin.innerHTML = `
      <div class="finale-glow" aria-hidden="true"></div>
      <div class="finale-inner">
        <p class="chapter-kicker"><span class="chapter-index">${pad(totalSlides)}</span><span class="chapter-rule"></span><span>${finalTitle}</span></p>
        ${finalBody}
        <div class="finale-bottom">
          <div class="finale-count" aria-label="Yeni yıla kalan süre">
            <p class="finale-count-label" id="finaleCountLabel">${year}'ye kalan</p>
            <div class="finale-count-grid">
              <div><b id="finDays">00</b><span>Gün</span></div>
              <div><b id="finHours">00</b><span>Saat</span></div>
              <div><b id="finMinutes">00</b><span>Dakika</span></div>
              <div><b id="finSeconds">00</b><span>Saniye</span></div>
            </div>
          </div>
          <button type="button" class="btn btn-primary btn-finale" id="enterSiteBtn">${finalCfg.buton} <span class="btn-star" aria-hidden="true">✦</span></button>
        </div>
        <p class="finale-sign">— ${escapeHtml(yourName)}</p>
      </div>`;
    frag.appendChild(fin);

    el.chapters.appendChild(frag);
    slides = $$('.chapter', el.chapters);
    el.finDays = $('#finDays');
    el.finHours = $('#finHours');
    el.finMinutes = $('#finMinutes');
    el.finSeconds = $('#finSeconds');
    el.finaleCountLabel = $('#finaleCountLabel');

    // Noktalar
    const dotsFrag = document.createDocumentFragment();
    const dotLabels = photos.map((p, i) => `Bölüm ${i + 1}: ${stripTags(p.baslik || 'Bir anı')}`).concat(finalTitle);
    dotLabels.forEach((label, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `journey-dot${i === finaleIndex ? ' is-finale-dot' : ''}`;
      b.dataset.index = String(i);
      b.setAttribute('aria-label', `${label} bölümüne git`);
      dotsFrag.appendChild(b);
    });
    el.journeyDots.appendChild(dotsFrag);
    dots = $$('.journey-dot', el.journeyDots);

    const enterBtn = $('#enterSiteBtn');
    if (enterBtn) enterBtn.addEventListener('click', exitJourney);
  }

  // ——— MÜZİK (Web Audio ile yumuşak bir müzik kutusu) ———
  const Sound = (() => {
    let ctx = null;
    let master = null;
    let sfx = null;
    let music = null;
    let delay = null;
    let synthOn = false;
    let enabled = false;
    let timer = null;
    let step = 0;
    let nextTime = 0;
    let customAudio = null;
    let ytFrame = null;
    let ytReady = false;
    let ytConfirmed = false;
    let ytFailed = false;
    let ytPending = false;
    let ytState = null;
    let ytTime = 0;
    let ytAttempt = 0;
    let ytWatchdog = null;
    let ytWanted = false;
    let source = null;
    let fallbackNotified = false;
    let dockTimer = null;
    const DOCK_NOTE = 'Şarkı kendiliğinden başlamadıysa oynat ▶ düğmesine dokun.';
    const DOCK_ERROR = 'Şarkı burada başlatılamadı. “YouTube’da aç” ile dinleyebilirsin.';

    const STEP = 0.38;
    const BAR_STEPS = 6;
    const BARS = [
      { chord: [53, 57, 60, 64], notes: [69, 72, 76, 72, 69, 72] }, // Fmaj7
      { chord: [48, 55, 60, 64], notes: [67, 72, 76, 74, 72, 67] }, // C
      { chord: [50, 53, 57, 60], notes: [69, 74, 77, 76, 74, 69] }, // Dm7
      { chord: [46, 53, 57, 62], notes: [65, 70, 74, 72, 70, 65] }, // Bbmaj7
      { chord: [53, 57, 60, 64], notes: [69, 72, 77, 76, 72, 69] }, // Fmaj7
      { chord: [48, 55, 60, 64], notes: [67, 72, 76, 79, 76, 72] }, // C
      { chord: [46, 53, 57, 62], notes: [65, 70, 74, 77, 74, 70] }, // Bbmaj7
      { chord: [48, 55, 60, 64], notes: [76, 74, 72, 67, 72, 76] }  // C
    ];
    const freq = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

    function ensureCtx() {
      if (ctx) return ctx;
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return null;
      try {
        ctx = new AudioCtor();
        master = ctx.createGain();
        master.gain.value = 0.8;
        master.connect(ctx.destination);

        sfx = ctx.createGain();
        sfx.gain.value = 1;
        sfx.connect(master);

        delay = ctx.createDelay(1);
        delay.delayTime.value = 0.42;
        const feedback = ctx.createGain();
        feedback.gain.value = 0.26;
        const delayFilter = ctx.createBiquadFilter();
        delayFilter.type = 'lowpass';
        delayFilter.frequency.value = 2100;
        delay.connect(delayFilter);
        delayFilter.connect(feedback);
        feedback.connect(delay);
        delayFilter.connect(master);

        music = ctx.createGain();
        music.gain.value = 0.0001;
        music.connect(master);
        music.connect(delay);
      } catch (err) {
        ctx = null;
      }
      return ctx;
    }

    function pluck(midi, when, vol) {
      if (!ctx) return;
      const f = freq(midi);
      const o1 = ctx.createOscillator();
      o1.type = 'sine';
      o1.frequency.value = f;
      const g1 = ctx.createGain();
      g1.gain.setValueAtTime(0.0001, when);
      g1.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), when + 0.015);
      g1.gain.exponentialRampToValueAtTime(0.0001, when + 2.2);
      o1.connect(g1);
      g1.connect(music);

      const o2 = ctx.createOscillator();
      o2.type = 'triangle';
      o2.frequency.value = f * 2;
      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(0.0001, when);
      g2.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol * 0.22), when + 0.01);
      g2.gain.exponentialRampToValueAtTime(0.0001, when + 0.7);
      o2.connect(g2);
      g2.connect(music);

      o1.start(when);
      o2.start(when);
      o1.stop(when + 2.35);
      o2.stop(when + 0.8);
    }

    function pad(chord, when, dur) {
      if (!ctx) return;
      const g = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 920;
      filter.Q.value = 0.4;
      g.gain.setValueAtTime(0.0001, when);
      g.gain.linearRampToValueAtTime(0.032, when + 0.55);
      g.gain.setValueAtTime(0.032, when + dur * 0.62);
      g.gain.linearRampToValueAtTime(0.0001, when + dur);
      g.connect(filter);
      filter.connect(music);
      chord.forEach((midi, i) => {
        const o = ctx.createOscillator();
        o.type = i % 2 === 0 ? 'triangle' : 'sine';
        o.frequency.value = freq(midi);
        o.detune.value = (i - (chord.length - 1) / 2) * 3;
        o.connect(g);
        o.start(when);
        o.stop(when + dur + 0.08);
      });
    }

    function scheduleStep(stepIndex, when) {
      const bar = BARS[Math.floor(stepIndex / BAR_STEPS) % BARS.length];
      const pos = stepIndex % BAR_STEPS;
      if (pos === 0) pad(bar.chord, when, STEP * BAR_STEPS + 0.7);
      pluck(bar.notes[pos], when, pos === 0 ? 0.082 : 0.058);
      if (pos === 2) pluck(bar.notes[pos] + 12, when, 0.018);
    }

    function scheduler() {
      if (!synthOn || !ctx || ctx.state !== 'running') return;
      if (nextTime < ctx.currentTime - 0.2) nextTime = ctx.currentTime + 0.06;
      while (nextTime < ctx.currentTime + 0.32) {
        scheduleStep(step, nextTime);
        step = (step + 1) % (BARS.length * BAR_STEPS);
        nextTime += STEP;
      }
    }

    function startSynth() {
      if (!ensureCtx()) return false;
      if (ctx.state === 'suspended') ctx.resume();
      synthOn = true;
      step = 0;
      nextTime = ctx.currentTime + 0.14;
      const t = ctx.currentTime;
      music.gain.cancelScheduledValues(t);
      music.gain.setValueAtTime(Math.max(music.gain.value, 0.0001), t);
      music.gain.linearRampToValueAtTime(0.85, t + 1.1);
      clearInterval(timer);
      timer = setInterval(scheduler, 90);
      scheduler();
      return true;
    }

    function stopSynth() {
      synthOn = false;
      clearInterval(timer);
      timer = null;
      if (ctx) {
        const t = ctx.currentTime;
        music.gain.cancelScheduledValues(t);
        music.gain.setValueAtTime(Math.max(music.gain.value, 0.0001), t);
        music.gain.linearRampToValueAtTime(0.0001, t + 0.35);
      }
    }

    function notifyFallback() {
      if (fallbackNotified) return;
      fallbackNotified = true;
      if (typeof showToast === 'function') showToast('Neyleyim şu an yüklenemedi; sana müzik kutusuyla eşlik ediyorum. ✦', 4600);
    }

    function clearYtWatchdog() {
      clearTimeout(ytWatchdog);
      ytWatchdog = null;
    }

    function fallbackToSynth(notify = true) {
      ytPending = false;
      ytConfirmed = false;
      clearYtWatchdog();
      source = 'synth';
      startSynth();
      updateMusicUI();
      if (notify) notifyFallback();
    }

    function showMusicDock(note) {
      const dock = el.musicDock || $('#musicDock');
      if (!dock || !enabled || MUSIC_FILE || source !== 'youtube') return;
      if (note && el.musicDockNote) el.musicDockNote.textContent = note;
      dock.classList.add('is-open');
      dock.removeAttribute('aria-hidden');
      try { dock.inert = false; } catch (err) { /* yok say */ }
    }

    function hideMusicDock() {
      clearTimeout(dockTimer);
      dockTimer = null;
      const dock = el.musicDock || $('#musicDock');
      if (!dock) return;
      dock.classList.remove('is-open');
      dock.setAttribute('aria-hidden', 'true');
      try { dock.inert = true; } catch (err) { /* yok say */ }
    }

    function scheduleMusicDock(delay = 2200) {
      clearTimeout(dockTimer);
      dockTimer = window.setTimeout(() => {
        if (enabled && source === 'youtube' && !ytConfirmed) showMusicDock(DOCK_NOTE);
      }, delay);
    }

    function confirmYouTube() {
      if (!enabled) return;
      ytPending = false;
      ytConfirmed = true;
      ytFailed = false;
      clearYtWatchdog();
      if (synthOn) stopSynth();
      source = 'youtube';
      hideMusicDock();
      updateMusicUI();
    }

    function ytPost(func, args = []) {
      if (!ytFrame || !ytFrame.contentWindow) return;
      try {
        ytFrame.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args }), 'https://www.youtube.com');
      } catch (err) { /* yok say */ }
    }

    function createEagerPlayer() {
      if (ytFrame || ytFailed || !MUSIC_YT) return false;
      const host = el.ytPlayerHost || $('#ytPlayerHost');
      if (!host) return false;
      const params = new URLSearchParams({
        autoplay: '1',
        controls: '1',
        disablekb: '0',
        fs: '1',
        playsinline: '1',
        rel: '0',
        modestbranding: '1',
        iv_load_policy: '3',
        loop: '1',
        playlist: MUSIC_YT,
        enablejsapi: '1'
      });
      const origin = window.location.origin;
      if (origin && origin !== 'null') params.set('origin', origin);
      const frame = document.createElement('iframe');
      frame.src = `https://www.youtube.com/embed/${MUSIC_YT}?${params.toString()}`;
      frame.width = '320';
      frame.height = '180';
      frame.setAttribute('frameborder', '0');
      frame.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
      frame.setAttribute('allowfullscreen', '');
      frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      frame.setAttribute('tabindex', '-1');
      frame.setAttribute('title', 'Emre Altuğ – Neyleyim');
      if (el.musicDockNote) el.musicDockNote.textContent = DOCK_NOTE;
      ytFrame = frame;
      ytReady = true;
      host.innerHTML = '';
      host.appendChild(frame);
      // YouTube'un ham iframe'i ancak "listening" mesajından sonra durum bilgisi gönderir.
      const ping = () => {
        if (!ytFrame || !ytFrame.contentWindow) return;
        try {
          ytFrame.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'ytPlayer', channel: 'widget' }), 'https://www.youtube.com');
        } catch (err) { /* yok say */ }
      };
      frame.addEventListener('load', () => {
        ping();
        window.setTimeout(ping, 350);
        window.setTimeout(ping, 1200);
      });
      window.setTimeout(ping, 700);
      return true;
    }

    function startYouTubeAttempt() {
      if (!enabled || ytFailed || !MUSIC_YT) return false;
      ytPending = true;
      ytConfirmed = false;
      ytState = null;
      ytTime = 0;
      clearYtWatchdog();
      const attempt = ++ytAttempt;
      if (ytFrame) {
        ytPost('playVideo');
      } else if (!createEagerPlayer()) {
        ytPending = false;
        showMusicDock(DOCK_ERROR);
        return false;
      }
      // Otomatik başlamazsa (özellikle iPad/iPhone sesli otomatik oynatmayı engeller) kartı aç.
      // Apple dokunmatik cihazlarda hemen, masaüstünde şarkıya başlama şansı tanıyarak.
      const appleTouch = /iPad|iPhone|iPod/.test(navigator.userAgent)
        || (navigator.platform === 'MacIntel' && (navigator.maxTouchPoints || 0) > 1);
      scheduleMusicDock(appleTouch ? 1800 : 4200);
      let tries = 0;
      const check = (delay) => {
        ytWatchdog = window.setTimeout(() => {
          if (attempt !== ytAttempt || !enabled || !ytPending || ytConfirmed) return;
          tries += 1;
          if (tries === 1) {
            ytPost('playVideo');
            check(4000);
            return;
          }
          // Israrla başlamadı: yedek melodi ÇALMA; kullanıcı ▶'a kendisi dokunsun.
          ytPending = false;
          showMusicDock(DOCK_NOTE);
        }, delay);
      };
      check(4500);
      return true;
    }

    // YouTube oynatıcısından gelen "çalıyor" / "hata" mesajları
    window.addEventListener('message', (event) => {
      if (event.origin !== 'https://www.youtube.com') return;
      if (ytFrame && event.source && event.source !== ytFrame.contentWindow) return;
      let data = event.data;
      if (typeof data === 'string') {
        try { data = JSON.parse(data); } catch (err) { return; }
      }
      if (!data || typeof data !== 'object' || !data.event) return;
      if (data.event === 'onError') {
        ytPending = false;
        clearYtWatchdog();
        clearTimeout(dockTimer);
        ytConfirmed = false;
        if (enabled) {
          source = 'youtube';
          showMusicDock(DOCK_ERROR);
          updateMusicUI();
        }
        return;
      }
      const isInfo = data.event === 'infoDelivery' && data.info && typeof data.info === 'object';
      if (data.event === 'onStateChange') {
        ytState = Number(data.info);
      } else if (isInfo) {
        if ('playerState' in data.info && data.info.playerState !== null && data.info.playerState !== undefined) {
          ytState = Number(data.info.playerState);
        }
        if ('currentTime' in data.info && data.info.currentTime !== null) {
          ytTime = Number(data.info.currentTime);
        }
      } else {
        return;
      }
      if (ytState === 1) {
        // Gerçekten çaldığından emin ol: süre ilerlemeden "çalıyor" demek yetmez
        // (iPad/iPhone sesli otomatik oynatmayı engelleyince oynatıcı takılı kalır).
        if (enabled && !MUSIC_FILE && ytTime > 0.15) confirmYouTube();
      } else if (ytState === 0 && enabled && source === 'youtube') {
        ytTime = 0;
        ytPost('seekTo', [0, true]);
        ytPost('playVideo');
      }
    });

    function startCustom() {
      if (!customAudio) {
        customAudio = new Audio(MUSIC_FILE);
        customAudio.loop = true;
        customAudio.preload = 'auto';
        customAudio.volume = 0.55;
      }
      try {
        const promise = customAudio.play();
        if (promise && typeof promise.catch === 'function') {
          promise.catch(() => {
            if (!enabled || source !== 'file') return;
            try { customAudio.pause(); } catch (err) { /* yok say */ }
            fallbackToSynth(true);
          });
        }
      } catch (err) {
        fallbackToSynth(true);
      }
    }

    function enable() {
      if (enabled) return true;
      enabled = true;
      fallbackNotified = false;
      if (MUSIC_FILE) {
        source = 'file';
        startCustom();
      } else if (MUSIC_YT && !ytFailed) {
        // Önemli: iframe doğrudan bu tıklamanın içinde, autoplay=1 ile oluşturulur.
        // Böylece tarayıcı (özellikle telefonlar) sesli otomatik oynatmayı engellemez.
        source = 'youtube';
        ytConfirmed = false;
        startYouTubeAttempt();
      } else {
        source = 'synth';
        startSynth();
      }
      updateMusicUI();
      return true;
    }

    function disable() {
      if (!enabled) return false;
      enabled = false;
      ytPending = false;
      ytConfirmed = false;
      ytAttempt += 1;
      ytWanted = false;
      clearYtWatchdog();
      hideMusicDock();
      if (el.musicDockNote) el.musicDockNote.textContent = DOCK_NOTE;
      if (customAudio) { try { customAudio.pause(); } catch (err) { /* yok say */ } }
      ytPost('pauseVideo');
      stopSynth();
      source = null;
      updateMusicUI();
      return false;
    }

    function toggle() { return enabled ? disable() : enable(); }

    function chime(freqValue = 880) {
      if (!enabled || source !== 'synth' || !ctx || ctx.state !== 'running') return;
      const t = ctx.currentTime + 0.02;
      [1, 2].forEach((mult, i) => {
        const o = ctx.createOscillator();
        o.type = i === 0 ? 'sine' : 'triangle';
        o.frequency.value = freqValue * mult;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(i === 0 ? 0.075 : 0.02, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + (i === 0 ? 1.5 : 0.55));
        o.connect(g);
        g.connect(sfx);
        if (delay) g.connect(delay);
        o.start(t);
        o.stop(t + 1.6);
      });
    }

    return {
      toggle, enable, disable, chime,
      loadYouTube: () => {},
      isEnabled: () => enabled,
      source: () => source,
      isYouTubeReady: () => ytReady,
      isYouTubeFailed: () => ytFailed
    };
  })();

  function updateMusicUI() {
    const on = Sound.isEnabled();
    [el.journeyMusic, el.musicToggle].forEach((btn) => {
      if (!btn) return;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', on ? 'Müziği kapat' : 'Müziği aç');
    });
    body.dataset.musicSource = on ? (Sound.source() || '') : '';
    if (el.ytPlayerHost) el.ytPlayerHost.classList.toggle('is-active', on && Sound.source() === 'youtube');
  }

  // ——— GÖKYÜZÜ: yıldızlar, kayan yıldızlar ve havai fişekler ———
  const Sky = (() => {
    const canvas = $('#sky');
    const ctx = canvas.getContext('2d');
    const PALETTE = ['#ffd58a', '#ff9db4', '#8fe3ff', '#c8a8ff', '#fff4dc', '#ffe6ad'];
    let w = 0;
    let h = 0;
    let stars = [];
    let particles = [];
    let shooting = [];
    let nextShoot = 0;
    let lastFrame = 0;
    let staticDirty = true;

    function makeStars() {
      const count = Math.round(clampNum(88, (w * h) / 8200, 230));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.3 + Math.random() * 1.25,
        base: 0.28 + Math.random() * 0.5,
        amp: 0.14 + Math.random() * 0.36,
        speed: 0.3 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        gold: Math.random() < 0.2
      }));
    }

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeStars();
      staticDirty = true;
    }

    function paintStars(clock, animated) {
      stars.forEach((s) => {
        const twinkle = animated ? Math.sin(clock * 0.001 * s.speed + s.phase) * s.amp : 0;
        const alpha = clampNum(0.04, s.base + twinkle, 1);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.gold ? '#ffdca8' : '#e8ecff';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.r > 1.28 && animated) {
          ctx.globalAlpha = alpha * 0.3;
          ctx.strokeStyle = '#fff1d4';
          ctx.lineWidth = 0.7;
          const len = s.r * 4.2;
          ctx.beginPath();
          ctx.moveTo(s.x - len, s.y);
          ctx.lineTo(s.x + len, s.y);
          ctx.moveTo(s.x, s.y - len);
          ctx.lineTo(s.x, s.y + len);
          ctx.stroke();
        }
      });
      ctx.globalAlpha = 1;
    }

    function drawStatic() {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
      paintStars(0, false);
    }

    function burst(x, y, opts = {}) {
      if (reduceMotion()) return;
      const count = opts.count || 72;
      const color = opts.color || PALETTE[Math.floor(Math.random() * PALETTE.length)];
      const spread = opts.spread || 1;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (1.5 + Math.random() * 6.3) * spread;
        particles.push({
          x, y, px: x, py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.007 + Math.random() * 0.011,
          color: Math.random() < 0.2 ? PALETTE[Math.floor(Math.random() * PALETTE.length)] : color,
          size: 0.8 + Math.random() * 2.1,
          gravity: 0.035 + Math.random() * 0.035,
          friction: 0.975
        });
      }
      if (particles.length > 1400) particles.splice(0, particles.length - 1400);
    }

    function randomBurst(count = 1) {
      if (reduceMotion()) return;
      for (let i = 0; i < count; i++) {
        const x = w * (0.12 + Math.random() * 0.76);
        const y = h * (0.12 + Math.random() * 0.4);
        burst(x, y, { count: 62 + Math.floor(Math.random() * 46) });
      }
    }

    function drawFrame(ts) {
      if (!lastFrame) lastFrame = ts;
      const stepFactor = clampNum(0.3, (ts - lastFrame) / 16.667, 3);
      lastFrame = ts;
      ctx.clearRect(0, 0, w, h);

      ctx.globalCompositeOperation = 'source-over';
      paintStars(ts, true);

      // Kayan yıldızlar
      if (ts > nextShoot) {
        nextShoot = ts + 4200 + Math.random() * 5600;
        if (shooting.length < 2) {
          shooting.push({
            x: w * (0.08 + Math.random() * 0.5),
            y: h * (0.04 + Math.random() * 0.26),
            vx: 6 + Math.random() * 4.5,
            vy: 2.2 + Math.random() * 1.8,
            life: 1,
            decay: 0.012 + Math.random() * 0.007
          });
        }
      }
      for (let i = shooting.length - 1; i >= 0; i--) {
        const s = shooting[i];
        const prevX = s.x;
        const prevY = s.y;
        s.x += s.vx * stepFactor;
        s.y += s.vy * stepFactor;
        s.life -= s.decay * stepFactor;
        if (s.life <= 0 || s.x > w + 80 || s.y > h + 80) {
          shooting.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = clampNum(0, s.life * 0.8, 1);
        const grad = ctx.createLinearGradient(prevX, prevY, s.x - s.vx * 13, s.y - s.vy * 13);
        grad.addColorStop(0, 'rgba(255,244,225,0.95)');
        grad.addColorStop(1, 'rgba(255,244,225,0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(prevX, prevY);
        ctx.lineTo(s.x - s.vx * 13, s.y - s.vy * 13);
        ctx.stroke();
      }

      // Havai fişek parçacıkları
      ctx.globalCompositeOperation = 'lighter';
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.px = p.x;
        p.py = p.y;
        p.vx *= Math.pow(p.friction, stepFactor);
        p.vy = p.vy * Math.pow(p.friction, stepFactor) + p.gravity * stepFactor;
        p.x += p.vx * stepFactor;
        p.y += p.vy * stepFactor;
        p.life -= p.decay * stepFactor;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = clampNum(0, p.life, 1);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.px, p.py);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
    }

    function frame(ts) {
      requestAnimationFrame(frame);
      if (reduceMotion()) {
        if (staticDirty) {
          drawStatic();
          staticDirty = false;
        }
        lastFrame = 0;
        return;
      }
      drawFrame(ts);
    }

    window.addEventListener('resize', resize, { passive: true });
    if (typeof reduceQuery.addEventListener === 'function') {
      reduceQuery.addEventListener('change', () => { staticDirty = true; lastFrame = 0; });
    }
    resize();
    requestAnimationFrame(frame);

    return { burst, randomBurst };
  })();

  // ——— KONFETİ & BİLDİRİM ———
  let confettiLayer = null;
  let toastTimer = null;

  function showToast(message, duration = 3600) {
    if (!el.toast) return;
    el.toast.textContent = message;
    el.toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('is-visible'), duration);
  }

  function confettiBurst(count = 80, opts = {}) {
    if (reduceMotion()) return;
    if (!confettiLayer) {
      confettiLayer = document.createElement('div');
      confettiLayer.className = 'confetti-layer';
      confettiLayer.setAttribute('aria-hidden', 'true');
      body.appendChild(confettiLayer);
    }
    const colors = ['#f7d38c', '#ff9db4', '#c8a8ff', '#8fe3ff', '#fff4dc', '#e8a15c'];
    const origin = opts.origin || 'center';
    const W = window.innerWidth;
    const H = window.innerHeight;

    for (let i = 0; i < count; i++) {
      const piece = document.createElement('i');
      piece.className = 'confetti-piece';
      const sw = 5 + Math.random() * 7;
      piece.style.width = `${sw}px`;
      piece.style.height = `${sw * (0.55 + Math.random() * 1.1)}px`;
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      if (Math.random() < 0.3) piece.style.borderRadius = '50%';

      let x0; let y0; let dx; let dy;
      if (origin === 'top') {
        x0 = Math.random() * W;
        y0 = -30 - Math.random() * 90;
        dx = (Math.random() - 0.5) * 200;
        dy = H * (0.78 + Math.random() * 0.5);
      } else if (origin === 'sides') {
        const leftSide = Math.random() < 0.5;
        x0 = leftSide ? -20 : W + 20;
        y0 = H * (0.12 + Math.random() * 0.46);
        dx = (leftSide ? 1 : -1) * W * (0.34 + Math.random() * 0.42);
        dy = H * (0.12 + Math.random() * 0.36);
      } else {
        x0 = W * (0.35 + Math.random() * 0.3);
        y0 = H * (0.32 + Math.random() * 0.2);
        dx = (Math.random() - 0.5) * W * 0.95;
        dy = H * (0.28 + Math.random() * 0.55);
      }
      const rot = Math.random() * 900 - 450;
      const sc = 0.6 + Math.random() * 0.6;
      piece.style.transform = `translate3d(${x0}px, ${y0}px, 0)`;
      confettiLayer.appendChild(piece);

      if (typeof piece.animate !== 'function') {
        setTimeout(() => piece.remove(), 3600);
        continue;
      }
      const anim = piece.animate([
        { transform: `translate3d(${x0}px, ${y0}px, 0) rotate(0deg) scale(${sc})`, opacity: 1 },
        { transform: `translate3d(${x0 + dx * 0.55}px, ${y0 + dy * 0.55 - H * 0.05}px, 0) rotate(${rot * 0.55}deg) scale(${sc})`, opacity: 1, offset: 0.55 },
        { transform: `translate3d(${x0 + dx}px, ${y0 + dy}px, 0) rotate(${rot}deg) scale(${sc * 0.85})`, opacity: 0 }
      ], {
        duration: 2600 + Math.random() * 1600,
        easing: 'cubic-bezier(.15,.65,.3,1)',
        fill: 'forwards'
      });
      const remove = () => piece.remove();
      if (anim.finished) anim.finished.then(remove).catch(remove);
      else setTimeout(remove, 4600);
    }
  }

  // ——— YOLCULUK DURUMU ———
  function setFinaleState(on) {
    el.journey.classList.toggle('is-finale', on);
    body.classList.toggle('finale-mode', on && journeyOpen);
    if (!on) {
      clearInterval(journeyFxTimer);
      journeyFxTimer = null;
    }
  }

  function updatePlayUI() {
    if (el.playBtn) {
      el.playBtn.classList.toggle('is-playing', autoPlay);
      el.playBtn.setAttribute('aria-pressed', String(autoPlay));
      el.playBtn.setAttribute('aria-label', autoPlay ? 'Otomatik geçişi duraklat' : 'Otomatik geçişi başlat');
    }
    if (current >= 0 && current < photos.length) {
      el.journeyHint.textContent = 'Kendi hızında';
    }
  }

  function updateJourneyUI(index, isFinale) {
    dots.forEach((dot, i) => {
      const active = i === index;
      dot.classList.toggle('is-active', active);
      dot.classList.toggle('is-done', i < index);
      if (active) dot.setAttribute('aria-current', 'step');
      else dot.removeAttribute('aria-current');
    });
    const finalLabel = String(finalCfg.ustBaslik || 'Sana son sözüm');
    el.journeyCounter.textContent = `${pad(index + 1)} / ${pad(totalSlides)}`;
    el.journeyHint.textContent = isFinale ? finalLabel : 'Kendi hızında';
    el.prevBtn.disabled = index === 0;
    el.nextBtn.setAttribute('aria-label', index === photos.length - 1 ? `${finalLabel} bölümüne geç` : 'Sonraki bölüm');
    el.journeyLive.textContent = isFinale ? finalLabel : `Bölüm ${index + 1} / ${photos.length}: ${stripTags(photos[index].baslik || 'Bir anı')}`;
  }

  function goTo(index, dir = 1, opts = {}) {
    index = clampNum(0, index, finaleIndex);
    if (index === current) return;
    const previous = current;
    const outgoing = previous >= 0 ? slides[previous] : null;
    const incoming = slides[index];
    const backward = dir < 0;

    incoming.classList.toggle('is-backward', backward);
    incoming.classList.remove('is-leaving', 'is-active');
    if (outgoing) {
      outgoing.classList.toggle('is-backward', backward);
      outgoing.classList.remove('is-active');
      outgoing.classList.add('is-leaving');
      outgoing.setAttribute('aria-hidden', 'true');
      clearTimeout(outgoing._leaveTimer);
      outgoing._leaveTimer = window.setTimeout(() => outgoing.classList.remove('is-leaving'), 1050);
    }
    void incoming.offsetWidth;
    incoming.classList.add('is-active');
    incoming.setAttribute('aria-hidden', 'false');
    incoming.scrollTop = 0;

    current = index;
    elapsed = 0;
    lastTs = 0;
    const isFinale = index === finaleIndex;
    activeDuration = isFinale ? 0 : durationOf(photos[index]);
    el.journeyProgress.style.transform = `scaleX(${(((index + 1) / totalSlides)).toFixed(4)})`;

    setFinaleState(isFinale);
    updateJourneyUI(index, isFinale);
    if (isFinale) beginFinaleFx();
    else endFinaleFx();
    updateCountdown();
  }

  function tick(ts) {
    if (!journeyOpen) {
      rafId = null;
      return;
    }
    if (!lastTs) lastTs = ts;
    const dt = Math.min(ts - lastTs, 100);
    lastTs = ts;
    if (autoPlay && current >= 0 && current < photos.length && activeDuration > 0) {
      elapsed += dt;
      const progress = Math.min(1, elapsed / activeDuration);
      el.journeyProgress.style.transform = `scaleX(${progress.toFixed(4)})`;
      if (progress >= 1) {
        goTo(current + 1, 1, { auto: true });
      }
    }
    rafId = requestAnimationFrame(tick);
  }

  function setAutoPlay(value) {
    if (current >= finaleIndex) return;
    autoPlay = Boolean(value);
    lastTs = 0;
    updatePlayUI();
    if (autoPlay && !rafId && journeyOpen) rafId = requestAnimationFrame(tick);
  }

  function nextSlide() {
    if (!journeyOpen) return;
    if (current < finaleIndex) goTo(current + 1, 1, { user: true });
  }

  function prevSlide() {
    if (!journeyOpen) return;
    if (current > 0) goTo(current - 1, -1, { user: true });
  }

  function beginFinaleFx() {
    endFinaleFx();
    if (reduceMotion() || !journeyOpen) return;
    const guard = () => journeyOpen && current === finaleIndex;
    if (!guard()) return;
    confettiBurst(92, { origin: 'top' });
    Sky.randomBurst(2);
    window.setTimeout(() => {
      if (!guard()) return;
      Sky.randomBurst(1);
      confettiBurst(46, { origin: 'sides' });
    }, 650);
    window.setTimeout(() => {
      if (guard()) Sky.randomBurst(2);
    }, 1350);
    journeyFxTimer = setInterval(() => {
      if (guard() && !document.hidden) Sky.randomBurst(1 + (Math.random() < 0.35 ? 1 : 0));
    }, 3200);
  }

  function endFinaleFx() {
    clearInterval(journeyFxTimer);
    journeyFxTimer = null;
  }

  // ——— SS GALERİSİ: BÜYÜTME ———
  let lightboxEl = null;
  let lightboxList = [];
  let lightboxIndex = 0;

  function ensureLightbox() {
    if (lightboxEl) return lightboxEl;
    lightboxEl = document.createElement('div');
    lightboxEl.className = 'gallery-lightbox';
    lightboxEl.id = 'galleryLightbox';
    lightboxEl.hidden = true;
    lightboxEl.setAttribute('role', 'dialog');
    lightboxEl.setAttribute('aria-modal', 'true');
    lightboxEl.setAttribute('aria-label', 'SS görüntüsü');
    lightboxEl.innerHTML = `
      <button type="button" class="gallery-lightbox-close" aria-label="Kapat"><span aria-hidden="true">×</span></button>
      <figure class="gallery-lightbox-paper">
        <img class="gallery-lightbox-img" alt="" decoding="async">
        <figcaption class="gallery-lightbox-cap"></figcaption>
      </figure>`;
    lightboxEl.addEventListener('click', (event) => {
      if (event.target === lightboxEl || event.target.closest('.gallery-lightbox-close')) closeLightbox();
    });
    document.body.appendChild(lightboxEl);
    return lightboxEl;
  }

  function renderLightbox() {
    if (!lightboxEl) return;
    const shot = lightboxList[lightboxIndex];
    if (!shot) return;
    const img = $('.gallery-lightbox-img', lightboxEl);
    img.src = shot.src;
    img.alt = shot.alt;
    $('.gallery-lightbox-cap', lightboxEl).textContent = `${shot.alt} / ${lightboxList.length} · Kapatmak için boşluğa dokun`;
  }

  function openLightbox(list, index) {
    if (!list.length) return;
    ensureLightbox();
    lightboxList = list;
    lightboxIndex = clampNum(0, index, list.length - 1);
    renderLightbox();
    lightboxEl.hidden = false;
    void lightboxEl.offsetWidth;
    lightboxEl.classList.add('is-open');
    const closeBtn = $('.gallery-lightbox-close', lightboxEl);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closeLightbox() {
    if (!lightboxEl || lightboxEl.hidden) return;
    lightboxEl.classList.remove('is-open');
    lightboxEl.hidden = true;
    lightboxList = [];
    if (journeyOpen) {
      const active = slides[current];
      const scroller = active && active.querySelector('.gallery-scroll');
      if (scroller) scroller.focus({ preventScroll: true });
    }
  }

  function shiftLightbox(step) {
    if (!lightboxEl || lightboxEl.hidden || lightboxList.length < 2) return;
    lightboxIndex = (lightboxIndex + step + lightboxList.length) % lightboxList.length;
    renderLightbox();
  }

  function startJourney(withMusic) {
    if (started) return;
    started = true;
    if (withMusic) Sound.enable();

    body.classList.add('is-locked', 'in-journey');
    el.startJourney.disabled = true;
    el.startSilent.disabled = true;
    el.gate.classList.add('is-leaving');
    el.gate.setAttribute('aria-hidden', 'true');
    el.journey.classList.add('is-open');
    el.journey.setAttribute('aria-hidden', 'false');
    journeyOpen = true;

    autoPlay = false; // Otomatik geçiş yok; her bölüme butonla/oklarla geçilir.
    goTo(0, 1, { initial: true });
    updatePlayUI();
    window.setTimeout(() => el.gate.classList.add('is-gone'), reduceMotion() ? 260 : 1100);

    if (!reduceMotion()) {
      confettiBurst(34, { origin: 'center' });
      window.setTimeout(() => { if (journeyOpen) Sky.randomBurst(1); }, 560);
    }
    if (withMusic) Sound.chime(880);
  }

  function exitJourney() {
    if (!journeyOpen) return;
    journeyOpen = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    endFinaleFx();
    setFinaleState(false);
    el.journey.classList.add('is-closing');
    body.classList.add('is-unlocked');
    window.scrollTo(0, 0);

    const delay = reduceMotion() ? 160 : 850;
    window.setTimeout(() => {
      el.journey.classList.remove('is-open', 'is-closing');
      el.journey.setAttribute('aria-hidden', 'true');
      body.classList.remove('is-locked', 'in-journey');
      el.site.inert = false;
      el.site.removeAttribute('aria-hidden');
      siteUnlocked = true;
      setupReveal();
      const heroTitle = $('#heroTitle');
      if (heroTitle) heroTitle.focus({ preventScroll: true });
      if (newYearReached && !newYearFxDone) celebrateMain();
    }, delay);
  }

  function setupReveal() {
    if (revealReady) return;
    revealReady = true;
    const items = $$('[data-reveal]');
    if (reduceMotion() || !('IntersectionObserver' in window)) {
      items.forEach((n) => n.classList.add('in-view'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach((n) => io.observe(n));
  }

  // ——— GERİ SAYIM & YENİ YIL ———
  function setZero(nodes) {
    nodes.forEach((node) => { if (node) node.textContent = '00'; });
  }

  function updateCountdown() {
    const remaining = targetDate.getTime() - Date.now();
    const countNodes = [el.cdDays, el.cdHours, el.cdMinutes, el.cdSeconds];
    const finaleNodes = [el.finDays, el.finHours, el.finMinutes, el.finSeconds];

    if (remaining <= 0) {
      setZero(countNodes);
      setZero(finaleNodes);
      if (el.finaleCountLabel) el.finaleCountLabel.textContent = 'Mutlu yıllar! ✦';
      if (!newYearReached) {
        newYearReached = true;
        if (el.heroEyebrow) el.heroEyebrow.innerHTML = `<span class="eyebrow-dot"></span>Mutlu Yıllar ${year} • Seninle`;
        if (el.countdownNote) el.countdownNote.textContent = 'Mutlu yıllar! Bu yıl da seninle.';
        if (siteUnlocked) celebrateMain();
      }
      return;
    }

    const totalSeconds = Math.floor(remaining / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const values = [pad(days), pad(hours), pad(minutes), pad(seconds)];

    countNodes.forEach((node, i) => { if (node) node.textContent = values[i]; });
    finaleNodes.forEach((node, i) => { if (node) node.textContent = values[i]; });
    if (el.finaleCountLabel) el.finaleCountLabel.textContent = `${year}'ye kalan`;
  }

  function celebrateMain() {
    if (newYearFxDone) return;
    newYearFxDone = true;
    showToast(`Mutlu yıllar, ${herName}! ✦`, 5200);
    if (reduceMotion()) return;
    Sky.randomBurst(3);
    confettiBurst(96, { origin: 'center' });
    window.setTimeout(() => {
      if (!siteUnlocked) return;
      Sky.randomBurst(2);
      confettiBurst(46, { origin: 'top' });
    }, 700);
    window.setTimeout(() => { if (siteUnlocked) Sky.randomBurst(2); }, 1500);
    window.setTimeout(() => { if (siteUnlocked) Sky.randomBurst(1); }, 2800);
  }

  // ——— YILDIZ HARİTASI ———
  const STAR_DATA = [
    { title: 'Gülüşün', text: 'Bir gün moralim bozuk olsa bile senin bir gülüşün bütün haftamı yeniden başlatıyor. İyi ki gülüyorsun; hele bana.' },
    { title: 'Gözlerin', text: 'İçinde kaybolmak istediğim, her baktığımda “iyi ki” dediğim en sevdiğim yer. Kalabalıkta bile seni bulmamı sağlıyorlar.' },
    { title: 'Kalbin', text: 'Kimse fark etmeden üzüldüğün şeyleri bile sevgiyle onarmayı biliyorsun. Bu kadar iyi bir kalbe sahip olduğun için sana hayranım.' },
    { title: 'Sarılışın', text: 'Bütün gürültüyü susturan, “burada güvendesin” dedirten o an. Dünyanın en huzurlu yeri hâlâ kolların.' },
    { title: 'Bizim “biz” oluşumuz', text: 'Sen “ben” derken ben “biz” demeyi öğrendim. En sevdiğim cümle, en sevdiğim ihtimal: sen ve ben.' },
    { title: 'Hayallerin', text: 'Işıklarını gözlerinde gördüğüm her hayalin peşinden gitmeni izlemek çok güzel. Bu yıl da yanında olacağım.' },
    { title: 'İçtenliğin', text: 'Söylediğin her sözün arkasında duruşun, insanlara yaklaşımındaki o temiz kalplilik... Yanında hiçbir şeyi saklamak zorunda kalmıyorum.' },
    { title: 'Seninle her şey', text: 'En sıradan gün bile seninle bir anıya dönüşüyor. Yeni yılın en güzel yanı, içinde senin olman.' }
  ];
  const STAR_COORDS = [[50, 30.77], [25, 18.27], [13, 46.15], [31.67, 77.88], [50, 91.92], [68.33, 77.88], [87, 46.15], [75, 18.27]];
  const STAR_FREQ = [698.46, 783.99, 880, 1046.5, 1174.66, 1396.91, 1567.98, 1760];
  const SPARK_PATH = 'M12 0c.9 7.2 4 10.3 12 12-8 1.7-11.1 4.8-12 12-.9-7.2-4-10.3-12-12C8 10.3 11.1 7.2 12 0Z';

  function buildConstellation() {
    const frag = document.createDocumentFragment();
    STAR_DATA.forEach((star, i) => {
      const [x, y] = STAR_COORDS[i];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'star-btn';
      btn.dataset.star = String(i);
      btn.style.setProperty('--x', `${x}%`);
      btn.style.setProperty('--y', `${y}%`);
      btn.setAttribute('aria-label', `${i + 1}. yıldız: ${star.title}`);
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = `<span class="star-index" aria-hidden="true">${pad(i + 1)}</span><svg class="star-shape" viewBox="0 0 24 24" aria-hidden="true"><path d="${SPARK_PATH}"/></svg>`;
      frag.appendChild(btn);
    });
    el.constellationStars.appendChild(frag);
    selectStar(0, false, false);
  }

  function selectStar(index, animate = true, withSound = true) {
    const star = STAR_DATA[index];
    if (!star) return;
    $$('.star-btn', el.constellationStars).forEach((btn, i) => {
      const active = i === index;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    el.noteCount.textContent = `${pad(index + 1)} / ${pad(STAR_DATA.length)}`;
    el.noteTitle.textContent = star.title;
    el.noteText.textContent = star.text;
    if (animate && !reduceMotion() && typeof el.starNote.animate === 'function') {
      el.starNote.animate([
        { opacity: 0.35, transform: 'translateY(8px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
    }
    if (withSound) Sound.chime(STAR_FREQ[index]);
  }

  // ——— MEKTUP PENCERESİ ———
  let lastFocusedBeforeModal = null;

  function openLetter(opener) {
    if (el.letterModal.classList.contains('is-open')) return;
    lastFocusedBeforeModal = opener || document.activeElement;
    el.letterModal.classList.add('is-open');
    el.letterModal.setAttribute('aria-hidden', 'false');
    body.classList.add('modal-open');
    el.letterModal.scrollTop = 0;
    const closeBtn = el.letterModal.querySelector('.modal-close');
    if (closeBtn) {
      window.setTimeout(() => {
        if (el.letterModal.classList.contains('is-open')) closeBtn.focus({ preventScroll: true });
      }, 60);
    }
    Sound.chime(1046.5);
  }

  function closeLetter() {
    if (!el.letterModal.classList.contains('is-open')) return;
    el.letterModal.classList.remove('is-open');
    el.letterModal.setAttribute('aria-hidden', 'true');
    body.classList.remove('modal-open');
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus({ preventScroll: true });
    }
  }

  // ——— DİLEK FENERİ ———
  const WISH_NOTE_DEFAULT = el.wishNote ? el.wishNote.textContent : '';
  const WISH_SUBMIT_DEFAULT = el.wishSubmitLabel ? el.wishSubmitLabel.textContent : 'Feneri gökyüzüne bırak';
  const LANTERN_SVG = `
    <svg class=\"lantern-svg\" viewBox=\"0 0 120 170\" aria-hidden=\"true\" focusable=\"false\">
      <ellipse cx=\"60\" cy=\"96\" rx=\"8\" ry=\"17\" fill=\"url(#lanternFlame)\"/>
      <path d=\"M60 28 C82 28 100 48 100 78 C100 100 86 118 72 132 L48 132 C34 118 20 100 20 78 C20 48 38 28 60 28 Z\" fill=\"url(#lanternBody)\" stroke=\"rgba(255,236,196,.55)\" stroke-width=\"1\"/>
      <path d=\"M43 34 C34 56 33 98 50 131 M60 29 L60 132 M77 34 C86 56 87 98 70 131\" fill=\"none\" stroke=\"rgba(255,255,255,.26)\" stroke-width=\"1\"/>
      <rect x=\"45\" y=\"23\" width=\"30\" height=\"8\" rx=\"3.5\" fill=\"#6a392c\"/>
      <rect x=\"42\" y=\"130\" width=\"36\" height=\"8\" rx=\"3.5\" fill=\"#6a392c\"/>
      <path d=\"M60 138 C57 146 64 151 60 160\" fill=\"none\" stroke=\"rgba(255,205,138,.55)\" stroke-width=\"1.2\" stroke-linecap=\"round\"/>
    </svg>`;

  let wishBusy = false;
  let wishNoteTimer = null;
  let wishResetTimer = null;

  function setWishNote(text, warn = false) {
    if (!el.wishNote) return;
    el.wishNote.textContent = text;
    el.wishNote.classList.toggle('is-warn', warn);
  }

  function resetWishNoteSoon(delay = 4200) {
    clearTimeout(wishNoteTimer);
    wishNoteTimer = setTimeout(() => {
      if (!wishBusy) setWishNote(WISH_NOTE_DEFAULT, false);
    }, delay);
  }

  function updateWishCount() {
    if (!el.wishInput || !el.wishCount) return;
    el.wishCount.textContent = `${el.wishInput.value.length} / 140`;
  }

  function launchLantern(text) {
    if (!el.lanternLayer) return;
    const node = document.createElement('div');
    node.className = 'wish-lantern';
    if (text.length > 76) node.classList.add('is-xlong');
    else if (text.length > 40) node.classList.add('is-long');
    node.innerHTML = `
      <span class=\"lantern-halo\" aria-hidden=\"true\"></span>
      ${LANTERN_SVG}
      <div class=\"lantern-paper\">
        <span class=\"lantern-paper-label\">Dileğim</span>
        <p></p>
      </div>`;
    const p = node.querySelector('.lantern-paper p');
    if (p) p.textContent = text;
    el.lanternLayer.appendChild(node);

    const W = window.innerWidth;
    const H = window.innerHeight;
    const mobile = W < 620;
    const startX = (Math.random() - 0.5) * Math.min(W * 0.24, 200);
    const dir = Math.random() < 0.5 ? -1 : 1;
    const drift = dir * (Math.min(W * 0.16, 190) + 48);
    const rise = H + 900;
    const rot = (Math.random() - 0.5) * 12;
    const baseScale = mobile ? 0.62 : 0.86;
    const midScale = mobile ? 0.72 : 0.98;
    const endScale = mobile ? 0.5 : 0.7;
    const duration = 7600 + Math.random() * 1400;
    const frames = [
      { transform: `translate3d(${startX}px, 0px, 0) rotate(${-rot}deg) scale(${baseScale})`, opacity: 0.9, offset: 0 },
      { opacity: 1, offset: 0.12 },
      { transform: `translate3d(${startX + drift * 0.55}px, ${-rise * 0.5}px, 0) rotate(${rot * 0.6}deg) scale(${midScale})`, opacity: 1, offset: 0.5 },
      { transform: `translate3d(${startX + drift}px, ${-rise}px, 0) rotate(${rot}deg) scale(${endScale})`, opacity: 0.78, offset: 1 }
    ];

    const remove = () => node.remove();
    if (typeof node.animate === 'function' && !reduceMotion()) {
      const anim = node.animate(frames, { duration, easing: 'cubic-bezier(.3,.24,.38,1)', fill: 'forwards' });
      if (anim.finished) anim.finished.then(remove).catch(remove);
      else setTimeout(remove, duration + 200);
    } else {
      node.style.opacity = '0';
      setTimeout(remove, 400);
    }

    // Gökyüzünde feneri selamlayan küçük havai fişekler
    const burstAt = (delay, count) => setTimeout(() => {
      if (reduceMotion() || !siteUnlocked) return;
      const x = clampNum(W * 0.12, W * 0.5 + startX + drift * 0.5, W * 0.88);
      const y = H * (0.16 + Math.random() * 0.2);
      Sky.burst(x, y, { count, spread: 0.9 });
    }, delay);
    burstAt(650, 46);
    burstAt(1900, 58);
    burstAt(3300, 40);

    if (Sound.isEnabled() && Sound.source() === 'synth') {
      setTimeout(() => Sound.chime(880), 180);
      setTimeout(() => Sound.chime(1046.5), 760);
      setTimeout(() => Sound.chime(1318.5), 1480);
    }
  }

  function handleWishSubmit(event) {
    event.preventDefault();
    if (!el.wishInput || wishBusy) return;
    const value = el.wishInput.value.replace(/\\s+/g, ' ').trim().slice(0, 140);

    if (!value) {
      el.wishForm.classList.remove('is-shake');
      void el.wishForm.offsetWidth;
      el.wishForm.classList.add('is-shake');
      setWishNote('Önce içinden geçen bir dilek yazmalısın. ✦', true);
      el.wishInput.focus({ preventScroll: false });
      clearTimeout(wishNoteTimer);
      wishNoteTimer = setTimeout(() => setWishNote(WISH_NOTE_DEFAULT, false), 3400);
      return;
    }

    wishBusy = true;
    el.wishForm.classList.remove('is-shake');
    el.wishSubmit.disabled = true;
    el.wishSubmitLabel.textContent = 'Fener yükseliyor...';
    setWishNote('Fenerin gökyüzüne yükseliyor... Gözlerini gökyüzünden ayırma. ✦', false);

    launchLantern(value);
    showToast('Dileğin gökyüzüne bırakıldı. Ben de aynı dileği tutuyorum. ✦', 4200);

    el.wishInput.value = '';
    updateWishCount();

    clearTimeout(wishResetTimer);
    wishResetTimer = setTimeout(() => {
      wishBusy = false;
      el.wishSubmit.disabled = false;
      el.wishSubmitLabel.textContent = WISH_SUBMIT_DEFAULT;
      setWishNote(WISH_NOTE_DEFAULT, false);
    }, 4200);
  }

  // ——— ODAK YÖNETİMİ (MEKTUP) ———
  function trapModalFocus(event) {
    if (event.key !== 'Tab') return;
    const focusables = $$('button, [href], input, textarea, select, [tabindex]:not([tabindex=\"-1\"])', el.letterModal)
      .filter((n) => !n.disabled && n.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    } else if (!el.letterModal.contains(document.activeElement)) {
      event.preventDefault();
      first.focus();
    }
  }

  // ——— TAM EKRAN ———
  function toggleFullscreen() {
    const doc = document;
    const root = document.documentElement;
    if (doc.fullscreenElement) {
      if (doc.exitFullscreen) doc.exitFullscreen().catch(() => {});
    } else if (root.requestFullscreen) {
      root.requestFullscreen().catch(() => {
        showToast('Tam ekran bu tarayıcıda başlatılamadı.', 2600);
      });
    }
  }

  function syncFullscreenUI() {
    const active = Boolean(document.fullscreenElement);
    if (!el.fullscreenBtn) return;
    el.fullscreenBtn.setAttribute('aria-label', active ? 'Tam ekrandan çık' : 'Tam ekran');
    el.fullscreenBtn.setAttribute('title', active ? 'Tam ekrandan çık' : 'Tam ekran');
  }

  // ——— OLAYLAR ———
  function bindEvents() {
    // Açılış
    el.startJourney.addEventListener('click', () => startJourney(true));
    el.startSilent.addEventListener('click', () => startJourney(false));

    // Yolculuk kontrolleri
    el.prevBtn.addEventListener('click', prevSlide);
    el.nextBtn.addEventListener('click', nextSlide);
    el.journeyDots.addEventListener('click', (event) => {
      const dot = event.target.closest('.journey-dot');
      if (!dot || !journeyOpen) return;
      const index = Number(dot.dataset.index);
      if (Number.isFinite(index)) goTo(index, index < current ? -1 : 1, { user: true });
    });
    el.chapters.addEventListener('click', (event) => {
      const btn = event.target.closest('.gallery-item');
      if (!btn || !journeyOpen) return;
      const wrap = btn.closest('.chapter');
      if (!wrap || !wrap.classList.contains('is-active')) return;
      const items = $$('.gallery-item', wrap);
      const list = items.map((item, gi) => {
        const img = $('img', item);
        return { src: img ? (img.currentSrc || img.src) : '', alt: `SS ${gi + 1}` };
      });
      openLightbox(list, Math.max(0, items.indexOf(btn)));
    });
    el.journeyMusic.addEventListener('click', () => { Sound.toggle(); });
    if (el.musicToggle) el.musicToggle.addEventListener('click', () => { Sound.toggle(); });
    if (el.musicDockClose) el.musicDockClose.addEventListener('click', () => { Sound.disable(); });
    if (el.musicDock) {
      el.musicDock.inert = true;
      el.musicDock.addEventListener('click', (event) => {
        if (event.target === el.musicDock) Sound.disable();
      });
    }
    el.fullscreenBtn.addEventListener('click', toggleFullscreen);
    document.addEventListener('fullscreenchange', syncFullscreenUI);
    if (!document.fullscreenEnabled || !document.documentElement.requestFullscreen) {
      el.fullscreenBtn.hidden = true;
    }

    // Kaydırma (dokunmatik)
    let sx = 0;
    let sy = 0;
    let st = 0;
    let tracking = false;
    el.chapters.addEventListener('touchstart', (event) => {
      if (!journeyOpen || event.touches.length !== 1) { tracking = false; return; }
      const t = event.touches[0];
      sx = t.clientX; sy = t.clientY; st = Date.now(); tracking = true;
    }, { passive: true });
    el.chapters.addEventListener('touchend', (event) => {
      if (!tracking || !journeyOpen) return;
      tracking = false;
      const t = event.changedTouches && event.changedTouches[0];
      if (!t) return;
      const dx = t.clientX - sx;
      const dy = t.clientY - sy;
      const dt = Date.now() - st;
      if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.35 && dt < 900) {
        if (dx < 0) nextSlide();
        else prevSlide();
      }
    }, { passive: true });
    el.chapters.addEventListener('touchcancel', () => { tracking = false; }, { passive: true });

    // Klavye
    document.addEventListener('keydown', (event) => {
      if (lightboxEl && !lightboxEl.hidden) {
        if (event.key === 'Escape') {
          event.preventDefault();
          closeLightbox();
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          shiftLightbox(1);
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          shiftLightbox(-1);
        }
        return;
      }
      const modalOpen = el.letterModal.classList.contains('is-open');
      if (modalOpen) {
        if (event.key === 'Escape') {
          event.preventDefault();
          closeLetter();
          return;
        }
        trapModalFocus(event);
        return;
      }
      if (!journeyOpen) return;
      const target = event.target;
      const tag = target && target.tagName ? target.tagName : '';
      const interactive = /^(BUTTON|A|INPUT|TEXTAREA|SELECT)$/.test(tag) || (target && target.isContentEditable);

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        nextSlide();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        prevSlide();
      } else if (event.key === ' ' || event.code === 'Space') {
        if (interactive) return;
        event.preventDefault();
        if (current < finaleIndex) nextSlide();
        else {
          const enter = $('#enterSiteBtn');
          if (enter) enter.click();
        }
      } else if (event.key === 'Home') {
        event.preventDefault();
        goTo(0, -1, { user: true });
      } else if (event.key === 'End') {
        event.preventDefault();
        goTo(finaleIndex, 1, { user: true });
      }
    });

    // Mektup
    el.envelope.addEventListener('click', () => openLetter(el.envelope));
    el.openLetterBtn.addEventListener('click', () => openLetter(el.openLetterBtn));
    $$('[data-close-letter]', el.letterModal).forEach((n) => n.addEventListener('click', closeLetter));

    // Yıldızlar
    el.constellationStars.addEventListener('click', (event) => {
      const btn = event.target.closest('.star-btn');
      if (!btn) return;
      const index = Number(btn.dataset.star);
      if (Number.isFinite(index)) selectStar(index, true, true);
    });

    // Dilek feneri
    if (el.wishForm) {
      el.wishForm.addEventListener('submit', handleWishSubmit);
      el.wishForm.addEventListener('animationend', () => el.wishForm.classList.remove('is-shake'));
    }
    if (el.wishInput) {
      el.wishInput.addEventListener('input', () => {
        if (el.wishInput.value.length > 140) el.wishInput.value = el.wishInput.value.slice(0, 140);
        updateWishCount();
        if (el.wishNote && el.wishNote.classList.contains('is-warn') && el.wishInput.value.trim()) {
          setWishNote(WISH_NOTE_DEFAULT, false);
        }
      });
    }

    // Kaydırma çubuğu ve navigasyon
    let scrollRaf = null;
    const syncNav = () => {
      scrollRaf = null;
      if (el.nav) el.nav.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(syncNav);
    }, { passive: true });
    syncNav();

    // Sayfa görünürlüğü: sekme arka plandayken zamanı ilerletme
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) lastTs = 0;
    });

    // Dış bağlantı hash'leri: kilitliyken site bölümlerine atlamayı engelle
    $$('.nav-links a, .brand, .scroll-cue, .footer a, .hero-actions a').forEach((link) => {
      link.addEventListener('click', (event) => {
        if (!siteUnlocked) event.preventDefault();
      });
    });
  }

  // ——— BAŞLAT ———
  function init() {
    fillStatic();
    buildSlides();
    buildConstellation();
    bindEvents();
    updateWishCount();
    Sound.loadYouTube();
    updateMusicUI();
    syncFullscreenUI();

    // Açılış boyunca sayfa kaydırılamaz; site, yolculuk bitene kadar etkileşime kapalı
    body.classList.add('is-locked');
    el.site.inert = true;
    el.site.setAttribute('aria-hidden', 'true');

    updateCountdown();
    setInterval(updateCountdown, 250);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
