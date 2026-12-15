// Reveal blocks as they enter the viewport, once each. The hidden state lives
// behind html.has-js, so nothing disappears if this file fails to run.
const revealTargets = [...document.querySelectorAll('[data-reveal]')];
if (revealTargets.length) {
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -60px 0px', threshold: 0.1 });
    revealTargets.forEach((target) => revealObserver.observe(target));
  } else {
    revealTargets.forEach((target) => target.classList.add('is-revealed'));
  }
}

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
document.querySelectorAll('[data-theme-option]').forEach((button) => {
  button.addEventListener('click', () => setTheme(button.dataset.themeOption));
});
setTheme(document.documentElement.dataset.theme);

menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  updateMenuLabel();
  nav.classList.toggle('open', !open);
  document.body.classList.toggle('menu-open', !open);
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    updateMenuLabel();
    nav.classList.remove('open');
    document.body.classList.remove('menu-open');
  });
});

document.querySelectorAll('[data-tabs]').forEach((tabs) => {
  const tabButtons = [...tabs.querySelectorAll('[role="tab"]')];
  const panels = [...tabs.querySelectorAll('[role="tabpanel"]')];

  const activate = (nextTab) => {
    tabButtons.forEach((tab) => {
      const active = tab === nextTab;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel) => {
      panel.hidden = panel.id !== nextTab.getAttribute('aria-controls');
    });
  };

  tabButtons.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const direction = document.documentElement.dir === 'rtl' ? -1 : 1;
      const offset = (event.key === 'ArrowRight' ? 1 : -1) * direction;
      const next = tabButtons[(index + offset + tabButtons.length) % tabButtons.length];
      activate(next);
      next.focus();
    });
  });
});

const contactButton = document.querySelector('#contact-button');
const contactDetails = document.querySelector('#contact-details');
contactButton?.addEventListener('click', (event) => {
  event.preventDefault();
  contactDetails.classList.add('visible');
  contactButton.setAttribute('aria-expanded', 'true');
  contactDetails.focus();
});

const addressButton = document.querySelector('#address-button');
const addressDetails = document.querySelector('#address-details');
addressButton?.addEventListener('click', () => {
  const visible = addressDetails.classList.toggle('visible');
  addressButton.setAttribute('aria-expanded', String(visible));
  if (visible) addressDetails.focus();
});

const showcaseVideo = document.querySelector('.showcase-video');
if (showcaseVideo) {
  // Keep the clip silent and play it only while it is on screen, so it never
  // downloads for visitors who stay on the first screen.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    showcaseVideo.controls = true;
  } else if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const playing = showcaseVideo.play();
          if (playing) playing.catch(() => {});
        } else {
          showcaseVideo.pause();
        }
      });
    }, { threshold: 0.3 });
    observer.observe(showcaseVideo);
  } else {
    const playing = showcaseVideo.play();
    if (playing) playing.catch(() => {});
  }
}

const feedbackTrack = document.querySelector('.feedback-track');
if (feedbackTrack) {
  const feedbackButtons = [...document.querySelectorAll('[data-feedback-dir]')];
  const isRtl = () => document.documentElement.dir === 'rtl';
  const cardStep = () => {
    const card = feedbackTrack.querySelector('li');
    if (!card) return feedbackTrack.clientWidth * 0.8;
    const gap = parseFloat(getComputedStyle(feedbackTrack).columnGap) || 0;
    return card.getBoundingClientRect().width + gap;
  };
  const syncFeedbackButtons = () => {
    const max = feedbackTrack.scrollWidth - feedbackTrack.clientWidth - 1;
    const pos = Math.abs(feedbackTrack.scrollLeft);
    feedbackButtons.forEach((button) => {
      const backwards = Number(button.dataset.feedbackDir) < 0;
      button.disabled = backwards ? pos <= 1 : pos >= max;
    });
  };
  const scrollFeedback = (direction, cards) => {
    const sign = direction * (isRtl() ? -1 : 1);
    feedbackTrack.scrollBy({ left: sign * cardStep() * cards, behavior: 'smooth' });
  };
  feedbackButtons.forEach((button) => {
    button.addEventListener('click', () => {
      scrollFeedback(Number(button.dataset.feedbackDir), 2);
      restartAutoplay();
    });
  });
  feedbackTrack.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    scrollFeedback(event.key === 'ArrowRight' ? 1 : -1, 1);
    restartAutoplay();
  });
  feedbackTrack.addEventListener('scroll', syncFeedbackButtons, { passive: true });
  window.addEventListener('resize', syncFeedbackButtons);

  // Autoplay: drift one card at a time, loop back to the start, and stay out of
  // the way while the visitor is looking at, hovering or scrolling the strip.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const AUTOPLAY_DELAY = 4500;
  let autoplayTimer = null;
  let autoplayOnScreen = false;
  let autoplayHeld = false;

  const autoplayAllowed = () => !reduceMotion.matches && !document.hidden && autoplayOnScreen && !autoplayHeld && !document.body.classList.contains('lightbox-open');

  const stopAutoplay = () => {
    if (autoplayTimer) window.clearInterval(autoplayTimer);
    autoplayTimer = null;
  };

  const startAutoplay = () => {
    stopAutoplay();
    if (!autoplayAllowed()) return;
    autoplayTimer = window.setInterval(() => {
      if (!autoplayAllowed()) return;
      const max = feedbackTrack.scrollWidth - feedbackTrack.clientWidth - 1;
      if (Math.abs(feedbackTrack.scrollLeft) >= max) {
        feedbackTrack.scrollTo({ left: 0, behavior: 'auto' });
        syncFeedbackButtons();
      } else {
        scrollFeedback(1, 1);
      }
    }, AUTOPLAY_DELAY);
  };

  const restartAutoplay = () => startAutoplay();

  feedbackTrack.addEventListener('pointerenter', () => {
    autoplayHeld = true;
    stopAutoplay();
  });
  feedbackTrack.addEventListener('pointerleave', () => {
    autoplayHeld = false;
    startAutoplay();
  });
  feedbackTrack.addEventListener('focusin', () => {
    autoplayHeld = true;
    stopAutoplay();
  });
  feedbackTrack.addEventListener('focusout', () => {
    autoplayHeld = false;
    startAutoplay();
  });
  feedbackTrack.addEventListener('pointerdown', restartAutoplay, { passive: true });
  feedbackTrack.addEventListener('wheel', restartAutoplay, { passive: true });
  document.addEventListener('visibilitychange', () => (document.hidden ? stopAutoplay() : startAutoplay()));
  reduceMotion.addEventListener?.('change', () => (reduceMotion.matches ? stopAutoplay() : startAutoplay()));

  if ('IntersectionObserver' in window) {
    const autoplayObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        autoplayOnScreen = entry.isIntersecting;
        if (autoplayOnScreen) startAutoplay();
        else stopAutoplay();
      });
    }, { threshold: 0.35 });
    autoplayObserver.observe(feedbackTrack);
  } else {
    autoplayOnScreen = true;
    startAutoplay();
  }

  syncFeedbackButtons();

  // Full-size review viewer: click any card to open it, arrows / swipe to move.
  const lightbox = document.querySelector('#review-lightbox');
  if (lightbox) {
    const lightboxImage = lightbox.querySelector('.review-lightbox-image');
    const lightboxCount = lightbox.querySelector('.review-lightbox-count');
    const reviewImages = [...feedbackTrack.querySelectorAll('li img')];
    let lightboxIndex = 0;
    let heldBeforeLightbox = false;
    let pointerStart = null;
    let swipeStart = null;

    const renderLightbox = (index) => {
      const total = reviewImages.length;
      lightboxIndex = ((index % total) + total) % total;
      const source = reviewImages[lightboxIndex];
      lightboxImage.src = source.currentSrc || source.src;
      lightboxImage.alt = source.alt;
      lightboxCount.textContent = `${lightboxIndex + 1} / ${total}`;
    };

    const openLightbox = (index) => {
      renderLightbox(index);
      heldBeforeLightbox = autoplayHeld;
      autoplayHeld = true;
      stopAutoplay();
      document.body.classList.add('lightbox-open');
      lightbox.showModal();
    };

    const closeLightbox = () => lightbox.close();

    reviewImages.forEach((image, index) => {
      image.addEventListener('pointerdown', (event) => {
        pointerStart = { x: event.clientX, y: event.clientY };
      });
      image.addEventListener('click', (event) => {
        if (pointerStart && (Math.abs(event.clientX - pointerStart.x) > 8 || Math.abs(event.clientY - pointerStart.y) > 8)) return;
        openLightbox(index);
      });
    });

    lightbox.querySelectorAll('[data-lightbox-dir]').forEach((button) => {
      button.addEventListener('click', () => {
        renderLightbox(lightboxIndex + Number(button.dataset.lightboxDir) * (isRtl() ? -1 : 1));
      });
    });
    lightbox.querySelector('[data-lightbox-close]')?.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      renderLightbox(lightboxIndex + (event.key === 'ArrowRight' ? 1 : -1) * (isRtl() ? -1 : 1));
    });

    lightboxImage.addEventListener('touchstart', (event) => {
      swipeStart = event.changedTouches[0].clientX;
    }, { passive: true });
    lightboxImage.addEventListener('touchend', (event) => {
      if (swipeStart === null) return;
      const delta = event.changedTouches[0].clientX - swipeStart;
      swipeStart = null;
      if (Math.abs(delta) < 40) return;
      renderLightbox(lightboxIndex + (delta < 0 ? 1 : -1) * (isRtl() ? -1 : 1));
    }, { passive: true });

    lightbox.addEventListener('close', () => {
      document.body.classList.remove('lightbox-open');
      lightboxImage.removeAttribute('src');
      autoplayHeld = heldBeforeLightbox;
      startAutoplay();
    });
  }
}

// Booking links inside the price list: open Telegram with the service name
// already in the message, in the language the visitor is reading.
const serviceBookLinks = [...document.querySelectorAll('[data-service-book]')];
const giftBookLinks = [...document.querySelectorAll('[data-gift-book]')];
const serviceMessages = {
  ru: (name, duration) => `Здравствуйте, Тамер! Хочу записаться на «${name}» (${duration}).`,
  en: (name, duration) => `Hello, Tamer! I would like to book “${name}” (${duration}).`,
  ar: (name, duration) => `مرحباً تامر! أرغب في حجز «${name}» (${duration}).`
};
const giftMessages = {
  ru: (name, price) => `Здравствуйте, Тамер! Хочу подарить сертификат «${name}» (${price}).`,
  en: (name, price) => `Hello, Tamer! I would like to gift a certificate “${name}” (${price}).`,
  ar: (name, price) => `مرحباً تامر! أرغب في إهداء شهادة «${name}» (${price}).`
};
const whatsappMessages = {
  ru: 'Здравствуйте, Тамер! Хочу записаться на массаж.',
  en: 'Hello, Tamer! I would like to book a massage.',
  ar: 'مرحباً تامر! أرغب في حجز جلسة تدليك.'
};
function updateServiceLinks() {
  const language = document.documentElement.lang || 'ru';
  const build = serviceMessages[language] || serviceMessages.ru;
  serviceBookLinks.forEach((link) => {
    const card = link.closest('.service-card');
    const name = card?.querySelector('h3')?.textContent.trim() || '';
    const duration = [...new Set(
      [...(card?.querySelectorAll('.service-price span') || [])]
        .map((element) => element.textContent.trim())
        .filter(Boolean)
    )].join(' / ');
    link.href = `https://t.me/Tamelmawardy?text=${encodeURIComponent(build(name, duration))}`;
  });
  const buildGift = giftMessages[language] || giftMessages.ru;
  giftBookLinks.forEach((link) => {
    const card = link.closest('.gift-card');
    const name = card?.querySelector('h3')?.textContent.trim() || '';
    const price = card?.querySelector('strong')?.textContent.trim() || '';
    link.href = `https://t.me/Tamelmawardy?text=${encodeURIComponent(buildGift(name, price))}`;
  });
  const whatsappText = whatsappMessages[language] || whatsappMessages.ru;
  document.querySelectorAll('[data-whatsapp]').forEach((link) => {
    link.href = `https://wa.me/79818554031?text=${encodeURIComponent(whatsappText)}`;
  });
}
window.updateServiceLinks = updateServiceLinks;
updateServiceLinks();

// Gift certificate: draw a 1600x1000 PNG in the current language so the buyer
// can download it and send it to the person they are treating.
const giftCertificateForm = document.querySelector('[data-gift-certificate]');
const giftServiceSelect = document.querySelector('[data-gift-service]');
const giftTemplateInputs = [...document.querySelectorAll('[data-gift-certificate] input[name="template"]')];
const giftSessionsInput = giftCertificateForm?.querySelector('[name="sessions"]');
const giftDateInput = giftCertificateForm?.querySelector('[name="date"]');
const giftTotalOutput = document.querySelector('[data-gift-total]');

function currentGiftTemplate() {
  return giftTemplateInputs.find((input) => input.checked)?.value || 'classic';
}

// Read "3 500 ₽" back into a number so the total can be calculated.
function parsePrice(text) {
  const digits = String(text).replace(/[^\d]/g, '');
  return digits ? Number(digits) : 0;
}

// "3500" -> "3 500 ₽", with a no-break space so the amount never wraps.
function formatPrice(value) {
  return `${Math.round(value).toLocaleString('ru-RU')} ₽`;
}

// Certificates use a plain, unambiguous DD.MM.YYYY date in every language.
function formatCertificateDate(date) {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${day}.${month}.${date.getFullYear()}`;
}

// <input type="date"> speaks YYYY-MM-DD, while the certificate shows DD.MM.YYYY.
function toDateInputValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseInputDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value));
  if (!match) return new Date();
  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

function giftServices() {
  return [...document.querySelectorAll('.service-card')].flatMap((card) => {
    const name = card.querySelector('h3')?.textContent.trim() || '';
    if (!name) return [];
    // A card can list several durations: every price row becomes its own option.
    const rows = [...card.querySelectorAll('.service-price')].flatMap((block) => {
      const chips = [...block.querySelectorAll('.service-price-row')];
      return chips.length ? chips : [block];
    });
    return rows.map((row) => {
      const priceText = (row.querySelector('strong')?.textContent.trim() || '')
        .replace(/(\d)[ \u00A0\u202F](?=\d)/g, '$1\u00A0');
      const duration = row.querySelector('span')?.textContent.trim() || '';
      return {
        name,
        duration,
        priceText,
        price: parsePrice(priceText),
        // "from 3 500 ₽" carries words around the number; a fixed price does not.
        from: !/^[\d\s\u00A0\u202F₽]+$/.test(priceText)
      };
    }).filter((service) => service.priceText);
  });
}

// Booking and gift dropdowns show the duration too, so three prices of one
// service stay distinguishable.
function serviceOptionText(service) {
  const label = [service.name, service.duration].filter(Boolean).join(' — ');
  return service.priceText ? `${label} · ${service.priceText}` : label;
}

function clampSessions(value) {
  return Math.max(1, Math.min(10, Math.round(Number(value) || 1)));
}

function currentGiftService() {
  const services = giftServices();
  const index = Number(giftServiceSelect?.value || 0);
  return services[index] || services[0] || { name: '', duration: '', priceText: '', price: 0, from: false };
}

function priceTextFor(value, from) {
  const formatted = formatPrice(value);
  return from ? `${translate('от')} ${formatted}` : formatted;
}

function updateGiftTotal() {
  if (!giftTotalOutput) return;
  const service = currentGiftService();
  const sessions = clampSessions(giftSessionsInput?.value);
  giftTotalOutput.textContent = priceTextFor(service.price * sessions, service.from);
}

function buildGiftServices() {
  if (!giftServiceSelect) return;
  const previous = giftServiceSelect.selectedIndex;
  const services = giftServices();
  giftServiceSelect.replaceChildren(...services.map((service, index) => {
    const option = document.createElement('option');
    option.value = String(index);
    option.textContent = serviceOptionText(service);
    return option;
  }));
  giftServiceSelect.selectedIndex = Math.max(0, Math.min(previous, services.length - 1));
  updateGiftTotal();
}

// Russian, English and Arabic all count sessions differently.
function sessionWord(count, lang) {
  if (lang === 'en') return count === 1 ? 'session' : 'sessions';
  if (lang === 'ar') {
    if (count === 1) return 'جلسة';
    if (count === 2) return 'جلستان';
    if (count >= 3 && count <= 10) return 'جلسات';
    return 'جلسة';
  }
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return 'сеанс';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'сеанса';
  return 'сеансов';
}

function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

function fitCanvasText(ctx, text, x, y, maxWidth, startSize, family, weight = '400') {
  let size = startSize;
  do {
    ctx.font = `${weight} ${size}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 2;
  } while (size > 16);
  ctx.fillText(text, x, y);
}

// Small deterministic noise so the paper looks printed rather than flat.
function seededRandom(seed) {
  let value = seed;
  return () => {
    value |= 0;
    value = (value + 0x6d2b79f5) | 0;
    let t = Math.imul(value ^ (value >>> 15), 1 | value);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Letter-spaced text. Only for Cyrillic/Latin: drawing Arabic letter by letter
// would break the joins.
function drawTracked(ctx, text, x, y, spacing, align = 'left') {
  const chars = [...text];
  const widths = chars.map((char) => ctx.measureText(char).width);
  const total = widths.reduce((sum, width) => sum + width, 0) + spacing * (chars.length - 1);
  let cursor = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
  chars.forEach((char, index) => {
    ctx.fillText(char, cursor, y);
    cursor += widths[index] + spacing;
  });
}

// Visual palettes for the certificate templates chosen in the gift form.
const giftTemplates = {
  birthday: {
    kicker: 'С днём рождения!',
    ink: '#7b2d3b',
    paper: '#fdf3e7',
    accent: '#c0624a',
    muted: '#8a6b62',
    ornament: '#e9b46a',
    ornamentStrong: '#d98b5f',
    sealRing: '#e0b06c',
    grain: 'rgba(123, 45, 59, .055)',
    frameInner: 'rgba(123, 45, 59, .22)',
    hair: 'rgba(123, 45, 59, .14)',
    rule: 'rgba(123, 45, 59, .18)',
    domain: 'rgba(123, 45, 59, .82)'
  },
  anniversary: {
    kicker: 'С годовщиной!',
    ink: '#1f3552',
    paper: '#f7f2e6',
    accent: '#8a6533',
    muted: '#5f6774',
    ornament: '#d4b483',
    ornamentStrong: '#b08d57',
    sealRing: '#c3a06a',
    grain: 'rgba(31, 53, 82, .05)',
    frameInner: 'rgba(31, 53, 82, .22)',
    hair: 'rgba(31, 53, 82, .14)',
    rule: 'rgba(31, 53, 82, .18)',
    domain: 'rgba(31, 53, 82, .82)'
  },
  classic: {
    kicker: 'Подарочный сертификат',
    ink: '#123d2d',
    paper: '#f7f5ec',
    accent: '#6d9145',
    muted: '#5f6d60',
    ornament: '#b7cf7a',
    ornamentStrong: '#8fb45f',
    sealRing: '#a9c46f',
    grain: 'rgba(18, 61, 45, .05)',
    frameInner: 'rgba(18, 61, 45, .22)',
    hair: 'rgba(18, 61, 45, .14)',
    rule: 'rgba(18, 61, 45, .18)',
    domain: 'rgba(18, 61, 45, .8)'
  }
};

function giftTemplateKey(value) {
  return Object.prototype.hasOwnProperty.call(giftTemplates, value) ? value : 'classic';
}

function hexToRgba(hex, alpha) {
  const value = hex.replace('#', '');
  const full = value.length === 3 ? value.split('').map((char) => char + char).join('') : value;
  const number = parseInt(full, 16);
  return `rgba(${(number >> 16) & 255}, ${(number >> 8) & 255}, ${number & 255}, ${alpha})`;
}

function drawHeart(ctx, x, y, size, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 16, size / 16);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 7);
  ctx.bezierCurveTo(-10, -2, -8, -11, 0, -5);
  ctx.bezierCurveTo(8, -11, 10, -2, 0, 7);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawStar(ctx, x, y, points, outer, inner, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  for (let index = 0; index < points * 2; index += 1) {
    const radius = index % 2 === 0 ? outer : inner;
    const angle = -Math.PI / 2 + (index * Math.PI) / points;
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;
    if (index === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

// The illustration that doubles as logo and watermark.
const giftLogo = new Image();
let giftLogoReady = false;
giftLogo.decoding = 'async';
giftLogo.addEventListener('load', () => { giftLogoReady = true; });
giftLogo.addEventListener('error', () => { giftLogoReady = false; });
giftLogo.src = 'assets/certificate-logo.png';

function drawGiftCertificate({ to, from, service, duration, sessions, total, priceFrom, date, template = 'classic' }) {
  const theme = giftTemplates[giftTemplateKey(template)];
  const rtl = document.documentElement.dir === 'rtl';
  const canvas = document.createElement('canvas');
  canvas.width = 1600;
  canvas.height = 1000;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const forest = theme.ink;
  const cream = theme.paper;
  const moss = theme.accent;
  const muted = theme.muted;
  const sans = '"Manrope", Arial, sans-serif';
  const serif = rtl ? sans : '"Prata", Georgia, serif';
  const tracking = (text) => (rtl ? text : text.toUpperCase());
  // Arabic reads right to left, so brand, footer and seal mirror to the right.
  const mirror = (x) => (rtl ? W - x : x);
  const side = rtl ? 'right' : 'left';
  const issued = date instanceof Date && !Number.isNaN(date.getTime()) ? date : new Date();
  const dateText = formatCertificateDate(issued);

  ctx.fillStyle = cream;
  ctx.fillRect(0, 0, W, H);

  // Paper grain.
  const random = seededRandom(20261207);
  ctx.fillStyle = theme.grain;
  for (let i = 0; i < 1500; i += 1) {
    ctx.beginPath();
    ctx.arc(random() * W, random() * H, 0.5 + random() * 1.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Birthday confetti, kept in the margins so the type stays clean.
  if (giftTemplateKey(template) === 'birthday') {
    const confetti = seededRandom(20260712);
    const colors = [theme.ornament, theme.ornamentStrong, theme.ink, '#c98f8f'];
    for (let i = 0; i < 64; i += 1) {
      const side = confetti() < 0.72;
      const x = side
        ? (confetti() < 0.5 ? 64 + confetti() * 58 : W - 64 - confetti() * 58)
        : 170 + confetti() * (W - 340);
      const y = side
        ? 120 + confetti() * (H - 240)
        : 64 + confetti() * 66;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(confetti() * Math.PI);
      ctx.globalAlpha = 0.52;
      ctx.fillStyle = colors[Math.floor(confetti() * colors.length)];
      if (confetti() < 0.42) {
        ctx.beginPath();
        ctx.arc(0, 0, 3 + confetti() * 3.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-2.5, -6, 5, 12);
      }
      ctx.restore();
    }
  }

  // Frame: heavy outer rule, hairline inside.
  ctx.strokeStyle = forest;
  ctx.lineWidth = 9;
  ctx.strokeRect(28, 28, W - 56, H - 56);
  ctx.strokeStyle = theme.frameInner;
  ctx.lineWidth = 1.4;
  ctx.strokeRect(56, 56, W - 112, H - 112);

  // Anniversary gets a second fine gold rule just inside the frame.
  if (giftTemplateKey(template) === 'anniversary') {
    ctx.strokeStyle = theme.ornament;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(74, 74, W - 148, H - 148);
  }

  // Corner brackets.
  ctx.strokeStyle = theme.ornament;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  const bracket = (x, y, dx, dy) => {
    ctx.beginPath();
    ctx.moveTo(x, y + dy * 46);
    ctx.lineTo(x, y);
    ctx.lineTo(x + dx * 46, y);
    ctx.stroke();
  };
  bracket(80, 80, 1, 1);
  bracket(W - 80, 80, -1, 1);
  bracket(80, H - 80, 1, -1);
  bracket(W - 80, H - 80, -1, -1);

  // Watermark: the same illustration, very faint, behind the text.
  if (giftLogoReady) {
    const ratio = Math.min(820 / giftLogo.naturalWidth, 560 / giftLogo.naturalHeight);
    const width = giftLogo.naturalWidth * ratio;
    const height = giftLogo.naturalHeight * ratio;
    ctx.save();
    ctx.globalAlpha = 0.05;
    ctx.drawImage(giftLogo, W / 2 - width / 2, 500 - height / 2, width, height);
    ctx.restore();

    // Lift the type off the watermark with a soft paper glow.
    const glow = ctx.createRadialGradient(W / 2, 520, 60, W / 2, 520, 470);
    glow.addColorStop(0, hexToRgba(cream, .95));
    glow.addColorStop(0.62, hexToRgba(cream, .78));
    glow.addColorStop(1, hexToRgba(cream, 0));
    ctx.fillStyle = glow;
    ctx.fillRect(120, 250, W - 240, 540);
  }

  // Brand: illustration (or monogram fallback) plus wordmark.
  let brandTextX = mirror(190);
  if (giftLogoReady) {
    const boxW = 172;
    const boxH = 148;
    const ratio = Math.min(boxW / giftLogo.naturalWidth, boxH / giftLogo.naturalHeight);
    const width = giftLogo.naturalWidth * ratio;
    const height = giftLogo.naturalHeight * ratio;
    const boxX = rtl ? W - 104 - boxW : 104;
    ctx.drawImage(giftLogo, boxX + (boxW - width) / 2, 96 + (boxH - height) / 2, width, height);
    brandTextX = mirror(104 + boxW + 26);
  } else {
    ctx.fillStyle = forest;
    ctx.beginPath();
    ctx.arc(mirror(150), 152, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = cream;
    ctx.direction = 'ltr';
    ctx.font = '700 46px "Prata", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(rtl ? 'ت' : 'Т', mirror(150), 156);
    brandTextX = mirror(214);
  }

  ctx.direction = rtl ? 'rtl' : 'ltr';
  ctx.textAlign = side;
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = forest;
  ctx.font = `700 36px ${serif}`;
  ctx.fillText(translate('Тамер'), brandTextX, 152);
  ctx.fillStyle = muted;
  ctx.font = `600 16px ${sans}`;
  ctx.fillText(translate('массаж & восстановление'), brandTextX, 184);

  // Place and issue date, top right.
  ctx.fillStyle = muted;
  ctx.font = `600 15px ${sans}`;
  if (rtl) {
    ctx.textAlign = 'left';
    ctx.fillText(translate('Санкт-Петербург'), 112, 152);
  } else {
    ctx.textAlign = 'right';
    drawTracked(ctx, translate('Санкт-Петербург').toUpperCase(), W - 112, 152, 2.6, 'right');
  }
  ctx.fillStyle = hexToRgba(theme.muted, .82);
  ctx.font = `600 14px ${sans}`;
  ctx.direction = rtl ? 'rtl' : 'ltr';
  if (rtl) {
    ctx.textAlign = 'left';
    ctx.fillText(`${translate('Дата')}: ${dateText}`, 112, 182);
  } else {
    ctx.textAlign = 'right';
    ctx.fillText(`${translate('Дата').toUpperCase()} · ${dateText}`, W - 112, 182);
  }
  ctx.textAlign = 'center';

  // Title.
  ctx.fillStyle = moss;
  ctx.font = `700 21px ${sans}`;
  const kicker = translate(theme.kicker);
  if (rtl) ctx.fillText(kicker, W / 2, 292);
  else drawTracked(ctx, kicker.toUpperCase(), W / 2, 292, 7, 'center');

  ctx.fillStyle = forest;
  ctx.direction = rtl ? 'rtl' : 'ltr';
  ctx.textAlign = 'center';
  fitCanvasText(ctx, service || translate('На сеанс массажа'), W / 2, 384, 1180, 78, serif);

  // Which session and how many, right under the title.
  const lang = document.documentElement.lang || 'ru';
  const count = clampSessions(sessions);
  const subtitle = [duration, `${count} ${sessionWord(count, lang)}`].filter(Boolean).join(' · ');
  ctx.fillStyle = muted;
  ctx.font = `600 22px ${sans}`;
  ctx.fillText(subtitle, W / 2, 426);

  // Ornament rule: each template gets its own divider.
  ctx.strokeStyle = theme.ornament;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  const ornamentY = 466;
  const lineStart = W / 2 - 250;
  const lineEnd = W / 2 - 52;
  const lineStart2 = W / 2 + 52;
  const lineEnd2 = W / 2 + 250;
  if (giftTemplateKey(template) === 'anniversary') {
    // Two fine gold rules with a small heart between them.
    ctx.lineWidth = 1.4;
    [ornamentY - 7, ornamentY + 7].forEach((y) => {
      ctx.beginPath();
      ctx.moveTo(lineStart, y);
      ctx.lineTo(lineEnd, y);
      ctx.moveTo(lineStart2, y);
      ctx.lineTo(lineEnd2, y);
      ctx.stroke();
    });
    drawHeart(ctx, W / 2, ornamentY, 12, theme.ornamentStrong);
  } else if (giftTemplateKey(template) === 'birthday') {
    // Dotted confetti lines and a star.
    ctx.setLineDash([2, 8]);
    ctx.beginPath();
    ctx.moveTo(lineStart, ornamentY);
    ctx.lineTo(lineEnd, ornamentY);
    ctx.moveTo(lineStart2, ornamentY);
    ctx.lineTo(lineEnd2, ornamentY);
    ctx.stroke();
    ctx.setLineDash([]);
    drawStar(ctx, W / 2, ornamentY, 5, 12, 5, theme.ornamentStrong);
  } else {
    ctx.beginPath();
    ctx.moveTo(lineStart, ornamentY);
    ctx.lineTo(W / 2 - 46, ornamentY);
    ctx.moveTo(W / 2 + 46, ornamentY);
    ctx.lineTo(lineEnd2, ornamentY);
    ctx.stroke();
    ctx.fillStyle = theme.ornamentStrong;
    ctx.beginPath();
    ctx.moveTo(W / 2, ornamentY - 10);
    ctx.lineTo(W / 2 + 11, ornamentY);
    ctx.lineTo(W / 2, ornamentY + 10);
    ctx.lineTo(W / 2 - 11, ornamentY);
    ctx.closePath();
    ctx.fill();
  }

  // Names, side by side when both are given.
  const hasBoth = Boolean(to && from);
  const label = (text, x, y) => {
    ctx.fillStyle = moss;
    ctx.font = `700 14px ${sans}`;
    ctx.direction = rtl ? 'rtl' : 'ltr';
    ctx.textAlign = 'center';
    if (rtl) ctx.fillText(text, x, y);
    else drawTracked(ctx, text.toUpperCase(), x, y, 4.5, 'center');
  };
  const value = (text, x, y, maxWidth) => {
    ctx.fillStyle = forest;
    ctx.direction = rtl ? 'rtl' : 'ltr';
    ctx.textAlign = 'center';
    fitCanvasText(ctx, text, x, y, maxWidth, 44, serif);
  };
  if (hasBoth) {
    const offset = 300;
    const firstX = rtl ? W / 2 + offset : W / 2 - offset;
    const secondX = rtl ? W / 2 - offset : W / 2 + offset;
    ctx.strokeStyle = theme.hair;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(W / 2, 520);
    ctx.lineTo(W / 2, 604);
    ctx.stroke();
    label(translate('Кому'), firstX, 542);
    value(to, firstX, 594, 470);
    label(translate('От кого'), secondX, 542);
    value(from, secondX, 594, 470);
  } else if (to || from) {
    label(translate(to ? 'Кому' : 'От кого'), W / 2, 558);
    value(to || from, W / 2, 612, 900);
  }

  // Price: what the certificate is worth.
  if (total) {
    ctx.fillStyle = moss;
    ctx.font = `700 14px ${sans}`;
    ctx.textAlign = 'center';
    if (rtl) {
      ctx.direction = 'rtl';
      ctx.fillText(translate('Стоимость'), W / 2, 674);
    } else {
      ctx.direction = 'ltr';
      drawTracked(ctx, translate('Стоимость').toUpperCase(), W / 2, 674, 4.5, 'center');
    }

    const amount = priceTextFor(total, priceFrom);
    ctx.font = `700 30px ${sans}`;
    ctx.direction = 'ltr';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const pillWidth = Math.max(240, ctx.measureText(amount).width + 84);
    const pillHeight = 54;
    const pillY = 694;
    roundedRect(ctx, W / 2 - pillWidth / 2, pillY, pillWidth, pillHeight, pillHeight / 2);
    ctx.fillStyle = forest;
    ctx.fill();
    ctx.fillStyle = cream;
    ctx.fillText(amount, W / 2, pillY + pillHeight / 2 + 1);
    ctx.textBaseline = 'alphabetic';
  }

  // Footer rule.
  ctx.strokeStyle = theme.rule;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(112, 800);
  ctx.lineTo(W - 112, 800);
  ctx.stroke();

  ctx.textAlign = side;
  ctx.direction = rtl ? 'rtl' : 'ltr';
  ctx.fillStyle = muted;
  ctx.font = `400 20px ${sans}`;
  ctx.fillText(translate('Действует 3 месяца'), mirror(112), 836);
  ctx.direction = 'ltr';
  ctx.fillStyle = forest;
  ctx.font = `700 32px ${sans}`;
  ctx.fillText('+7 981 855-40-31', mirror(112), 878);
  ctx.direction = rtl ? 'rtl' : 'ltr';
  ctx.fillStyle = muted;
  ctx.font = `400 19px ${sans}`;
  ctx.fillText(translate('Санкт-Петербург'), mirror(112), 910);

  // Domain line so the gift can be traced back to the site.
  ctx.textAlign = 'left';
  ctx.direction = 'ltr';
  ctx.fillStyle = theme.domain;
  ctx.font = `700 30px ${sans}`;
  drawTracked(ctx, 'TAM.COM.RU', W / 2, 938, 3, 'center');

  // Wax-style seal, stamped over the rule.
  const sealX = mirror(W - 236);
  const sealY = 860;
  ctx.fillStyle = cream;
  ctx.beginPath();
  ctx.arc(sealX, sealY, 80, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = theme.sealRing;
  ctx.lineWidth = 2.4;
  ctx.setLineDash([3, 6]);
  ctx.beginPath();
  ctx.arc(sealX, sealY, 70, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(sealX, sealY, 56, 0, Math.PI * 2);
  ctx.stroke();
  ctx.direction = 'ltr';
  ctx.textAlign = 'center';
  ctx.fillStyle = forest;
  ctx.font = '400 44px "Prata", Georgia, serif';
  ctx.fillText('14+', sealX, sealY + 3);
  ctx.fillStyle = muted;
  ctx.font = `600 13px ${sans}`;
  ctx.direction = rtl ? 'rtl' : 'ltr';
  ctx.fillText(translate('лет заботы'), sealX, sealY + 30);

  return canvas;
}

if (giftCertificateForm) {
  const giftResult = document.querySelector('[data-gift-result]');
  const giftImage = giftResult?.querySelector('[data-gift-image]');
  const giftDownload = giftResult?.querySelector('[data-gift-download]');
  const giftShare = giftResult?.querySelector('[data-gift-share]');
  const giftStatus = giftResult?.querySelector('[data-gift-status]');
  let giftFile = null;
  let giftUrl = null;
  let giftHref = '';
  let giftStatusKey = '';
  let giftRenderToken = 0;

  const setGiftStatus = (key) => {
    giftStatusKey = key;
    if (!giftStatus) return;
    giftStatus.textContent = key ? translate(key) : '';
    giftStatus.hidden = !key;
  };

  const certificateViewer = document.querySelector('[data-certificate-viewer]');
  const certificateViewerImage = certificateViewer?.querySelector('[data-certificate-viewer-image]');
  const certificateViewerDownload = certificateViewer?.querySelector('[data-certificate-viewer-download]');
  const certificateViewerClose = certificateViewer?.querySelector('[data-certificate-viewer-close]');
  let certificateViewerOpener = null;

  const openCertificateViewer = (opener) => {
    if (!certificateViewer || !giftImage?.src) return;
    certificateViewerOpener = opener || giftDownload || giftImage;
    if (certificateViewerImage) certificateViewerImage.src = giftImage.src;
    if (certificateViewerDownload && giftHref) certificateViewerDownload.href = giftHref;
    certificateViewer.hidden = false;
    document.body.classList.add('certificate-viewer-open');
    certificateViewerClose?.focus({ preventScroll: true });
  };

  const closeCertificateViewer = () => {
    if (!certificateViewer || certificateViewer.hidden) return;
    certificateViewer.hidden = true;
    document.body.classList.remove('certificate-viewer-open');
    certificateViewerImage?.removeAttribute('src');
    certificateViewerOpener?.focus?.({ preventScroll: true });
  };

  certificateViewerClose?.addEventListener('click', closeCertificateViewer);
  certificateViewer?.addEventListener('click', (event) => {
    if (event.target === certificateViewer) closeCertificateViewer();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && certificateViewer && !certificateViewer.hidden) closeCertificateViewer();
  });

  const isInAppBrowser = () => /Telegram|Instagram|FBAN|FBAV|FB_IAB|Line\/|VKAndroid|OKApp|Snapchat|;\s*wv\)/i.test(navigator.userAgent);

  // Warm the two faces used on the certificate so the canvas never falls back
  // to Arial when someone fills the form a second after landing.
  if (document.fonts?.load) {
    document.fonts.load('700 74px "Prata"').catch(() => {});
    document.fonts.load('600 34px "Manrope"').catch(() => {});
  }

  const resetGiftFile = () => {
    if (giftUrl) URL.revokeObjectURL(giftUrl);
    giftUrl = null;
    giftHref = '';
    giftFile = null;
    setGiftStatus('');
    if (giftDownload) giftDownload.hidden = true;
    if (giftShare) giftShare.hidden = true;
  };

  const renderGiftCertificate = (reveal) => {
    const token = ++giftRenderToken;
    const data = new FormData(giftCertificateForm);
    const to = String(data.get('to') || '').trim().slice(0, 40);
    const from = String(data.get('from') || '').trim().slice(0, 40);
    const date = parseInputDate(data.get('date'));
    const service = currentGiftService();
    const sessions = clampSessions(data.get('sessions'));
    const template = currentGiftTemplate();
    const canvas = drawGiftCertificate({
      to,
      from,
      service: service.name,
      duration: service.duration,
      sessions,
      total: service.price * sessions,
      priceFrom: service.from,
      date,
      template
    });

    // Show the picture first: in-app browsers (Telegram, Instagram) and iOS
    // Safari block programmatic downloads, but a visible image can always be
    // saved with a long press.
    resetGiftFile();
    if (giftImage) giftImage.src = canvas.toDataURL('image/png');
    if (giftResult) {
      giftResult.hidden = false;
      if (reveal) {
        giftResult.focus({ preventScroll: true });
        giftResult.scrollIntoView({
          block: 'nearest',
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
        });
      }
    }

    const finalizeGiftFile = (blob) => {
      if (token !== giftRenderToken) return;
      if (blob) {
        giftFile = new File([blob], 'tamer-gift-certificate.png', { type: 'image/png' });
        giftUrl = URL.createObjectURL(blob);
      }
      // Some WebViews fail to produce a blob; the data URL still works for a
      // direct download and for the full-screen viewer.
      giftHref = giftUrl || canvas.toDataURL('image/png');
      if (giftDownload) {
        giftDownload.href = giftHref;
        giftDownload.hidden = false;
      }
      // The share button is always offered when a file is available; the click
      // handler falls back to copying the image or opening it.
      if (giftShare) giftShare.hidden = !giftFile;
    };
    if (canvas.toBlob) canvas.toBlob(finalizeGiftFile, 'image/png');
    else finalizeGiftFile(null);
  };

  giftCertificateForm.addEventListener('submit', (event) => {
    event.preventDefault();
    renderGiftCertificate(true);
  });

  // Changing the design refreshes an already visible certificate right away.
  giftTemplateInputs.forEach((input) => {
    input.addEventListener('change', () => {
      if (giftResult && !giftResult.hidden) renderGiftCertificate(false);
    });
  });

  giftShare?.addEventListener('click', async () => {
    if (!giftFile) return;
    setGiftStatus('');
    const title = translate('Подарочный сертификат');
    const text = translate('Подарочный сертификат на массаж от Тамера');
    let canShareFiles = false;
    try {
      canShareFiles = Boolean(navigator.canShare?.({ files: [giftFile] }));
    } catch { /* Some browsers throw for files they cannot share. */ }
    if (canShareFiles) {
      try {
        await navigator.share({ files: [giftFile], title, text });
        return;
      } catch (error) {
        if (error?.name === 'AbortError') return;
      }
    }
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url: 'https://tamelmawardy.github.io/TamerMassage/#gift' });
        return;
      } catch (error) {
        if (error?.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard?.write && window.ClipboardItem) {
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': giftFile })]);
        setGiftStatus('Сертификат скопирован — вставьте его в чат или письмо.');
        return;
      } catch { /* Clipboard access may be blocked. */ }
    }
    openCertificateViewer(giftShare);
  });

  // In-app browsers (Telegram, Instagram, Android WebView) and touch devices
  // ignore the download attribute, so the certificate is shown in a full-screen
  // viewer where it can be saved with a long press. Desktop keeps the direct
  // download, with a status line in case the browser blocks it.
  giftDownload?.addEventListener('click', (event) => {
    if (!giftHref) {
      event.preventDefault();
      return;
    }
    const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const framed = window.self !== window.top;
    const canDownload = 'download' in HTMLAnchorElement.prototype;
    if (!isInAppBrowser() && !isIOS && !framed && canDownload) {
      setGiftStatus('Сертификат скачивается. Если файл не появился, откройте картинку и сохраните её.');
      return;
    }
    event.preventDefault();
    openCertificateViewer(giftDownload);
  });

  giftImage?.addEventListener('click', () => openCertificateViewer(giftImage));
  giftImage?.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    openCertificateViewer(giftImage);
  });

  giftServiceSelect?.addEventListener('change', updateGiftTotal);
  giftSessionsInput?.addEventListener('input', () => {
    if (giftSessionsInput.value !== '') giftSessionsInput.value = String(clampSessions(giftSessionsInput.value));
    updateGiftTotal();
  });
  giftSessionsInput?.addEventListener('change', () => {
    giftSessionsInput.value = String(clampSessions(giftSessionsInput.value));
    updateGiftTotal();
  });

  if (giftDateInput && !giftDateInput.value) giftDateInput.value = toDateInputValue(new Date());

  buildGiftServices();
  window.refreshGiftForm = () => {
    buildGiftServices();
    if (giftResult && !giftResult.hidden) renderGiftCertificate(false);
  };
  window.refreshGiftStatus = () => { if (giftStatusKey) setGiftStatus(giftStatusKey); };
}

// Booking request: builds a ready-to-send message in the visitor's language and
// opens it in Telegram or WhatsApp. No backend and no stored data.
const bookingForm = document.querySelector('[data-booking-form]');
const bookingServiceSelect = document.querySelector('[data-booking-service]');
const bookingDays = document.querySelector('[data-booking-days]');
const bookingTimes = document.querySelector('[data-booking-times]');
const bookingDateInput = document.querySelector('[data-booking-date]');
const bookingTimeInput = document.querySelector('[data-booking-time]');
const bookingCalendar = document.querySelector('[data-booking-calendar]');
const bookingCalendarSummary = document.querySelector('[data-booking-calendar-summary]');
const bookingCalendarDownload = document.querySelector('[data-booking-calendar-download]');
const bookingCalendarGoogle = document.querySelector('[data-booking-calendar-google]');
const bookingNameInput = bookingForm?.querySelector('[name="name"]') || null;
const bookingCommentInput = bookingForm?.querySelector('[name="comment"]') || null;
const bookingPrepared = document.querySelector('[data-booking-prepared]');
const bookingCopyButton = document.querySelector('[data-booking-copy-button]');

// Slots always follow the studio's clock, not the visitor's device.
const BOOKING_TIME_ZONE = 'Europe/Moscow';

function bookingMoscowParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: BOOKING_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(date).reduce((result, part) => {
    result[part.type] = part.value;
    return result;
  }, {});
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    hour: Number(parts.hour) % 24,
    minute: Number(parts.minute)
  };
}

// Local midnight that stands for today's calendar date in Moscow.
function bookingMoscowToday() {
  const today = bookingMoscowParts();
  return new Date(today.year, today.month - 1, today.day);
}

// Tamer's slot rules: two-hour steps, a short Friday and a late Sunday.
function bookingHoursFor(date) {
  const day = date.getDay();
  if (day === 6) return [];
  if (day === 5) return ['12:00', '14:00', '16:00'];
  if (day === 0) return ['16:00', '18:00', '20:00', '22:00'];
  return ['12:00', '14:00', '16:00', '18:00', '20:00', '22:00'];
}

// Availability comes from the public "DAILY SCHEDULE" tabs, one per week:
// an x in a date/time cell hides that slot. Uncovered dates keep all slots.
const BOOKING_SHEET_ID = '1jD32k3isBERR-9ZIMFhBuPJ7UiHkgnLj7tBTrqVXW9c';
const BOOKING_SHEET_VIEW_URL = `https://docs.google.com/spreadsheets/d/${BOOKING_SHEET_ID}/htmlview`;
const BOOKING_SHEET_CSV_URL = `https://docs.google.com/spreadsheets/d/${BOOKING_SHEET_ID}/export?format=csv`;
let bookingAvailability = null;
let bookingAvailabilityState = 'idle';

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (quoted) {
      if (char === '"' && text[index + 1] === '"') { cell += '"'; index += 1; }
      else if (char === '"') quoted = false;
      else cell += char;
    } else if (char === '"') quoted = true;
    else if (char === ',') { row.push(cell); cell = ''; }
    else if (char === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (char !== '\r') cell += char;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

function parseSheetDate(value, reference) {
  const match = String(value).trim().match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/);
  if (!match) return '';
  let year = match[3] ? Number(match[3]) : reference.getFullYear();
  if (year < 100) year += 2000;
  const date = new Date(year, Number(match[1]) - 1, Number(match[2]));
  // A sheet still showing December dates in January belongs to the next year.
  if (!match[3] && date.getTime() < reference.getTime() - 1000 * 60 * 60 * 24 * 180) {
    date.setFullYear(date.getFullYear() + 1);
  }
  return toDateInputValue(date);
}

function parseSheetTime(value) {
  const match = String(value).trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!match) return '';
  let hour = Number(match[1]);
  const minute = match[2];
  const meridiem = (match[3] || '').toUpperCase();
  if (meridiem === 'AM' && hour === 12) hour = 0;
  if (meridiem === 'PM' && hour < 12) hour += 12;
  return `${String(hour).padStart(2, '0')}:${minute}`;
}

function parseBookingTab(csv) {
  const rows = parseCsv(csv);
  const reference = bookingMoscowToday();
  let dateRowIndex = -1;
  let dateColumns = [];
  for (let rowIndex = 0; rowIndex < rows.length; rowIndex += 1) {
    const columns = rows[rowIndex]
      .map((value, column) => ({ key: parseSheetDate(value, reference), column }))
      .filter((entry) => entry.key);
    if (columns.length >= 3) {
      dateRowIndex = rowIndex;
      dateColumns = columns;
      break;
    }
  }
  if (!dateColumns.length) return null;

  const availability = new Map();
  dateColumns.forEach(({ key }) => availability.set(key, new Set()));
  for (let rowIndex = dateRowIndex + 1; rowIndex < rows.length; rowIndex += 1) {
    const row = rows[rowIndex];
    const time = parseSheetTime(row[1]);
    if (!time) continue;
    dateColumns.forEach(({ key, column }) => {
      if (/^[xх✕×]$/i.test(String(row[column] || '').trim())) {
        availability.get(key).add(time);
      }
    });
  }
  return availability;
}

function mergeBookingAvailability(target, source) {
  if (!source) return;
  source.forEach((times, date) => {
    const entry = target.get(date) || new Set();
    times.forEach((time) => entry.add(time));
    target.set(date, entry);
  });
}

// The spreadsheet holds one tab per week. Discover them from the public
// HTML view so new weeks are picked up without touching the site.
function parseBookingSheetTabs(html) {
  const tabs = [];
  const pattern = /items\.push\(\{name:\s*"((?:[^"\\]|\\.)*)"[\s\S]*?gid:\s*"(\d+)"/g;
  let match;
  while ((match = pattern.exec(html))) {
    const name = match[1]
      .replace(/\\x3d/g, '=')
      .replace(/\\"/g, '"')
      .replace(/&amp;/g, '&')
      .replace(/\s+/g, ' ')
      .trim();
    tabs.push({ name, gid: match[2] });
  }
  return tabs;
}

function bookingTabsToLoad(tabs, reference) {
  const monthFormat = new Intl.DateTimeFormat('en-US', { month: 'long' });
  const monthKeys = [-1, 0, 1].map((offset) => monthFormat.format(
    new Date(reference.getFullYear(), reference.getMonth() + offset, 1)
  ).toLowerCase());
  const relevant = tabs.filter((tab) => monthKeys.some((key) => tab.name.toLowerCase().includes(key)));
  // Unknown naming: keep the most recent tabs, which cover the coming weeks.
  return (relevant.length ? relevant : tabs.slice(-20)).slice(0, 24);
}

function bookingSheetCsvUrl(gid) {
  const suffix = gid ? `&gid=${encodeURIComponent(gid)}` : '';
  return `${BOOKING_SHEET_CSV_URL}${suffix}&_=${Date.now()}`;
}

async function fetchBookingAvailability() {
  const reference = bookingMoscowToday();
  const view = await fetch(`${BOOKING_SHEET_VIEW_URL}?_=${Date.now()}`, { cache: 'no-store' });
  if (!view.ok) throw new Error(`HTTP ${view.status}`);
  const tabs = bookingTabsToLoad(parseBookingSheetTabs(await view.text()), reference);
  if (!tabs.length) throw new Error('No tabs');
  const csvs = await Promise.all(tabs.map(async (tab) => {
    try {
      const response = await fetch(bookingSheetCsvUrl(tab.gid), { cache: 'no-store' });
      return response.ok ? await response.text() : '';
    } catch (error) {
      return '';
    }
  }));
  const availability = new Map();
  csvs.forEach((csv) => mergeBookingAvailability(availability, parseBookingTab(csv)));
  return availability.size ? availability : null;
}

async function loadBookingAvailability() {
  if (bookingAvailabilityState === 'loading' || bookingAvailabilityState === 'ready') return;
  bookingAvailabilityState = 'loading';
  try {
    bookingAvailability = await fetchBookingAvailability();
  } catch (error) {
    bookingAvailability = null;
  }
  if (!bookingAvailability) {
    // Fall back to the first tab so at least the current week still works.
    try {
      const response = await fetch(bookingSheetCsvUrl(), { cache: 'no-store' });
      bookingAvailability = response.ok ? parseBookingTab(await response.text()) : null;
    } catch (error) {
      bookingAvailability = null;
    }
  }
  bookingAvailabilityState = bookingAvailability ? 'ready' : 'error';
  buildBookingDays();
}

function bookingAvailabilityFor(date) {
  if (bookingAvailabilityState !== 'ready' || !bookingAvailability) return null;
  return bookingAvailability.get(toDateInputValue(date)) || null;
}

// Today only keeps slots that are still ahead in Moscow; other days show every
// slot, minus anything the sheet marks with an x.
function bookingSlotsFor(date) {
  let slots = bookingHoursFor(date);
  const today = bookingMoscowToday();
  if (toDateInputValue(date) === toDateInputValue(today)) {
    const now = bookingMoscowParts();
    const nowMinutes = now.hour * 60 + now.minute;
    slots = slots.filter((slot) => {
      const [hour, minute] = slot.split(':').map(Number);
      return hour * 60 + minute > nowMinutes;
    });
  }
  const unavailable = bookingAvailabilityFor(date);
  if (unavailable) slots = slots.filter((slot) => !unavailable.has(slot));
  return slots;
}

function bookingLocale() {
  const language = document.documentElement.lang || 'ru';
  if (language === 'en') return 'en-GB';
  if (language === 'ar') return 'ar-u-nu-latn';
  return 'ru-RU';
}

// The next two weeks of open days, skipping Saturday, past slots and days
// the sheet marks as fully unavailable.
function bookingOpenDays(count) {
  const days = [];
  const cursor = bookingMoscowToday();
  for (let step = 0; step < 40 && days.length < count; step += 1) {
    if (bookingSlotsFor(cursor).length) days.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

function renderBookingTimes(dateValue, timeValue) {
  if (!bookingTimes) return;
  const hint = document.createElement('span');
  hint.className = 'booking-times-hint';
  if (!dateValue) {
    hint.textContent = translate('Сначала выберите день');
    bookingTimes.replaceChildren(hint);
    return;
  }
  const slots = bookingSlotsFor(parseInputDate(dateValue));
  if (!slots.length) {
    hint.textContent = translate('На этот день окон нет');
    bookingTimes.replaceChildren(hint);
    return;
  }
  bookingTimes.replaceChildren(...slots.map((slot) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'booking-time';
    button.dataset.slotTime = slot;
    button.setAttribute('aria-pressed', String(slot === timeValue));
    button.textContent = slot;
    return button;
  }));
}

function buildBookingDays() {
  if (!bookingDays) return;
  const locale = bookingLocale();
  const weekdayFormat = new Intl.DateTimeFormat(locale, { weekday: 'short' });
  const dateFormat = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' });
  const days = bookingOpenDays(15);
  const previousDate = bookingDateInput?.value || '';
  const stillOpen = days.some((day) => toDateInputValue(day) === previousDate);
  if (bookingDateInput) bookingDateInput.value = stillOpen ? previousDate : '';
  if (bookingTimeInput && !stillOpen) bookingTimeInput.value = '';
  // Availability can arrive after a time was picked; drop it if it is now closed.
  if (bookingTimeInput?.value && bookingDateInput?.value
    && !bookingSlotsFor(parseInputDate(bookingDateInput.value)).includes(bookingTimeInput.value)) {
    bookingTimeInput.value = '';
  }

  bookingDays.replaceChildren(...days.map((day) => {
    const value = toDateInputValue(day);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'booking-day';
    button.dataset.slotDate = value;
    button.setAttribute('aria-pressed', String(value === bookingDateInput?.value));
    const weekday = document.createElement('span');
    weekday.className = 'booking-day-weekday';
    weekday.textContent = weekdayFormat.format(day).replace(/\.$/, '');
    const label = document.createElement('span');
    label.className = 'booking-day-date';
    label.textContent = dateFormat.format(day);
    button.append(weekday, label);
    return button;
  }));

  renderBookingTimes(bookingDateInput?.value || '', bookingTimeInput?.value || '');
  updateBookingCalendar();
}

const bookingMessages = {
  ru: ({ name, service, date, time, comment }) => {
    const lines = ['Здравствуйте, Тамер! Хочу записаться на сеанс.'];
    if (name) lines.push(`Имя: ${name}`);
    if (service) lines.push(`Услуга: ${service}`);
    if (date) lines.push(`Дата: ${date}`);
    if (time) lines.push(`Время: ${time}`);
    if (comment) lines.push(`Комментарий: ${comment}`);
    return lines.join('\n');
  },
  en: ({ name, service, date, time, comment }) => {
    const lines = ['Hello, Tamer! I would like to book a session.'];
    if (name) lines.push(`Name: ${name}`);
    if (service) lines.push(`Service: ${service}`);
    if (date) lines.push(`Date: ${date}`);
    if (time) lines.push(`Time: ${time}`);
    if (comment) lines.push(`Comment: ${comment}`);
    return lines.join('\n');
  },
  ar: ({ name, service, date, time, comment }) => {
    const lines = ['مرحباً تامر! أرغب في حجز جلسة.'];
    if (name) lines.push(`الاسم: ${name}`);
    if (service) lines.push(`الخدمة: ${service}`);
    if (date) lines.push(`التاريخ: ${date}`);
    if (time) lines.push(`الوقت: ${time}`);
    if (comment) lines.push(`ملاحظة: ${comment}`);
    return lines.join('\n');
  }
};

const bookingCalendarMessages = {
  ru: {
    summary: 'Массаж у Тамера',
    description: 'Предварительная заявка с сайта. Время подтвердим в переписке.',
    service: 'Услуга',
    duration: 'Продолжительность',
    address: 'Адрес',
    reminder: 'Напоминание о сеансе',
    downloaded: 'Файл календаря скачан. Время подтвердим в переписке.'
  },
  en: {
    summary: 'Massage with Tamer',
    description: 'Tentative request from the website. We will confirm the time in chat.',
    service: 'Service',
    duration: 'Duration',
    address: 'Address',
    reminder: 'Session reminder',
    downloaded: 'Calendar file downloaded. We will confirm the time in chat.'
  },
  ar: {
    summary: 'تدليك مع تامر',
    description: 'طلب مبدئي من الموقع. سنؤكد الوقت في المحادثة.',
    service: 'الخدمة',
    duration: 'المدة',
    address: 'العنوان',
    reminder: 'تذكير بالجلسة',
    downloaded: 'تم تنزيل ملف التقويم. سنؤكد الوقت في المحادثة.'
  }
};

function bookingCalendarMessage() {
  const language = document.documentElement.lang || 'ru';
  return bookingCalendarMessages[language] || bookingCalendarMessages.ru;
}

function bookingAddress() {
  return `${translate('Комендантский проспект')}, ${translate('Санкт-Петербург')}`;
}

function bookingSelectedService() {
  const services = giftServices();
  const index = Number(bookingServiceSelect?.value || 0);
  const service = services[index] || services[0] || { name: '', duration: '' };
  const minutesMatch = String(service.duration).match(/\d+/);
  return {
    name: service.name,
    duration: service.duration,
    minutes: minutesMatch ? Number(minutesMatch[0]) : 60
  };
}

// Moscow is UTC+3 all year, so a precise UTC event works in every calendar app.
function bookingUtcDate(date, time) {
  const [hour, minute] = String(time).split(':').map(Number);
  return new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), hour - 3, minute || 0));
}

function bookingCalendarData() {
  const dateValue = bookingDateInput?.value || '';
  const time = bookingTimeInput?.value || '';
  if (!dateValue || !time) return null;
  const date = parseInputDate(dateValue);
  const service = bookingSelectedService();
  const start = bookingUtcDate(date, time);
  const end = new Date(start.getTime() + service.minutes * 60000);
  return { dateValue, time, date, service, start, end };
}

function icsDateTime(date) {
  const pad = (value) => String(value).padStart(2, '0');
  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}00Z`;
}

function icsEscape(value) {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

// RFC 5545 folds long lines at 75 octets; continuation lines start with a space.
function foldIcsLine(line) {
  const encoder = new TextEncoder();
  let result = '';
  let current = '';
  let limit = 75;
  for (const char of line) {
    if (encoder.encode(current + char).length > limit) {
      result += `${current}\r\n `;
      current = char;
      limit = 74;
    } else {
      current += char;
    }
  }
  return result + current;
}

function bookingCalendarCopy(data) {
  const copy = bookingCalendarMessage();
  const address = bookingAddress();
  const summary = data.service.name ? `${copy.summary} — ${data.service.name}` : copy.summary;
  const description = [
    copy.description,
    data.service.name ? `${copy.service}: ${data.service.name}` : '',
    data.service.duration ? `${copy.duration}: ${data.service.duration}` : '',
    `${copy.address}: ${address}`
  ].filter(Boolean).join('\n');
  return { copy, summary, description, address };
}

function bookingIcsFile(data) {
  const { copy, summary, description, address } = bookingCalendarCopy(data);
  const uid = `tamer-${data.dateValue.replace(/-/g, '')}-${data.time.replace(':', '')}-${data.service.minutes}@tam.com.ru`;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Tamer Massage//Booking//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${icsDateTime(new Date())}`,
    `DTSTART:${icsDateTime(data.start)}`,
    `DTEND:${icsDateTime(data.end)}`,
    `SUMMARY:${icsEscape(summary)}`,
    `DESCRIPTION:${icsEscape(description)}`,
    `LOCATION:${icsEscape(address)}`,
    'STATUS:TENTATIVE',
    'TRANSP:OPAQUE',
    'BEGIN:VALARM',
    'TRIGGER:-PT2H',
    'ACTION:DISPLAY',
    `DESCRIPTION:${icsEscape(copy.reminder)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ];
  const ics = `\uFEFF${lines.map(foldIcsLine).join('\r\n')}\r\n`;
  return {
    blob: new Blob([ics], { type: 'text/calendar;charset=utf-8' }),
    filename: `tamer-massage-${data.dateValue}-${data.time.replace(':', '')}.ics`
  };
}

function bookingGoogleCalendarUrl(data) {
  const { summary, description, address } = bookingCalendarCopy(data);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: summary,
    dates: `${icsDateTime(data.start)}/${icsDateTime(data.end)}`,
    details: description,
    location: address
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function updateBookingCalendar() {
  if (!bookingCalendar) return;
  const data = bookingCalendarData();
  if (!data) {
    bookingCalendar.hidden = true;
    return;
  }
  if (bookingCalendarSummary) {
    const dateText = new Intl.DateTimeFormat(bookingLocale(), {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    }).format(data.date);
    const duration = data.service.duration ? ` (${data.service.duration})` : '';
    bookingCalendarSummary.textContent = [dateText, data.time, `${data.service.name}${duration}`]
      .filter(Boolean)
      .join(' · ');
  }
  if (bookingCalendarGoogle) bookingCalendarGoogle.href = bookingGoogleCalendarUrl(data);
  bookingCalendar.hidden = false;
}

function buildBookingServices() {
  if (!bookingServiceSelect) return;
  const previous = bookingServiceSelect.selectedIndex;
  const services = giftServices();
  bookingServiceSelect.replaceChildren(...services.map((service, index) => {
    const option = document.createElement('option');
    option.value = String(index);
    option.textContent = serviceOptionText(service);
    return option;
  }));
  bookingServiceSelect.selectedIndex = Math.max(0, Math.min(previous, services.length - 1));
}

// Keep the filled request while the visitor switches to a messenger and back.
// Mobile browsers sometimes reload the page when the messaging app opens.
const BOOKING_STATE_KEY = 'tamer-booking-request';

function saveBookingState() {
  if (!bookingForm) return;
  try {
    sessionStorage.setItem(BOOKING_STATE_KEY, JSON.stringify({
      name: bookingNameInput?.value || '',
      serviceIndex: bookingServiceSelect?.selectedIndex ?? 0,
      date: bookingDateInput?.value || '',
      time: bookingTimeInput?.value || '',
      comment: bookingCommentInput?.value || ''
    }));
  } catch { /* Storage may be disabled. */ }
}

function loadBookingState() {
  try {
    const raw = sessionStorage.getItem(BOOKING_STATE_KEY);
    const state = raw ? JSON.parse(raw) : null;
    return state && typeof state === 'object' ? state : null;
  } catch {
    return null;
  }
}

bookingDays?.addEventListener('click', (event) => {
  const button = event.target.closest('[data-slot-date]');
  if (!button) return;
  if (bookingDateInput) bookingDateInput.value = button.dataset.slotDate;
  if (bookingTimeInput) bookingTimeInput.value = '';
  bookingDays.querySelectorAll('[data-slot-date]').forEach((dayButton) => {
    dayButton.setAttribute('aria-pressed', String(dayButton === button));
  });
  renderBookingTimes(button.dataset.slotDate, '');
  updateBookingCalendar();
  saveBookingState();
});

bookingTimes?.addEventListener('click', (event) => {
  const button = event.target.closest('[data-slot-time]');
  if (!button) return;
  if (bookingTimeInput) bookingTimeInput.value = button.dataset.slotTime;
  bookingTimes.querySelectorAll('[data-slot-time]').forEach((timeButton) => {
    timeButton.setAttribute('aria-pressed', String(timeButton === button));
  });
  updateBookingCalendar();
  saveBookingState();
});

bookingServiceSelect?.addEventListener('change', updateBookingCalendar);
bookingForm?.addEventListener('input', saveBookingState);

const bookingStatus = document.querySelector('[data-booking-status]');
const bookingCopy = document.querySelector('[data-booking-copy]');
let bookingStatusKey = '';

const setBookingStatus = (key) => {
  bookingStatusKey = key;
  if (!bookingStatus) return;
  bookingStatus.textContent = key ? translate(key) : '';
  bookingStatus.hidden = !key;
};

const hideBookingCopy = () => {
  if (bookingPrepared) bookingPrepared.hidden = true;
  if (bookingCopy) {
    bookingCopy.hidden = true;
    bookingCopy.value = '';
  }
};

// Always keep the composed request visible on the page: some messengers open
// an empty chat (MAX never prefills, VK may ignore ?msg=, mobile apps sometimes
// drop ?text=), so the visitor must be able to copy and paste it by hand.
const showBookingCopy = (text) => {
  if (!bookingCopy) return;
  bookingCopy.value = text;
  bookingCopy.hidden = false;
  if (bookingPrepared) bookingPrepared.hidden = false;
};

function fallbackCopyText(text) {
  const helper = document.createElement('textarea');
  helper.value = text;
  helper.setAttribute('readonly', '');
  helper.style.position = 'fixed';
  helper.style.top = '0';
  helper.style.opacity = '0';
  document.body.append(helper);
  try {
    helper.focus();
    helper.select();
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    helper.remove();
  }
}

function copyTextToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    try {
      return Promise.resolve(navigator.clipboard.writeText(text))
        .then(() => true)
        .catch(() => fallbackCopyText(text));
    } catch { /* Fall through to the legacy copy command. */ }
  }
  return Promise.resolve(fallbackCopyText(text));
}

function openBookingLink(url) {
  // A real anchor click survives mobile WebViews where window.open is blocked.
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.append(link);
  link.click();
  link.remove();
}

if (bookingForm) {
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    saveBookingState();
    const data = new FormData(bookingForm);
    const name = String(data.get('name') || '').trim().slice(0, 60);
    if (!name) {
      bookingForm.querySelector('[name="name"]')?.focus();
      return;
    }
    const service = bookingServiceSelect?.selectedOptions?.[0]?.textContent.trim() || '';
    const dateValue = String(data.get('date') || '');
    const date = dateValue ? formatCertificateDate(parseInputDate(dateValue)) : '';
    const time = String(data.get('time') || '').trim();
    const comment = String(data.get('comment') || '').trim().slice(0, 300);
    const language = document.documentElement.lang || 'ru';
    const build = bookingMessages[language] || bookingMessages.ru;
    const text = build({ name, service, date, time, comment });
    const channel = event.submitter?.dataset.bookingSend || 'telegram';
    const encoded = encodeURIComponent(text);
    const links = {
      telegram: `https://t.me/Tamelmawardy?text=${encoded}`,
      whatsapp: `https://wa.me/79818554031?text=${encoded}`,
      vk: `https://vk.ru/write562836020?msg=${encoded}`,
      max: 'https://max.ru/u/f9LHodD0cOLDI2wrZfigZPBUtih61NG9aYY1iOvPqY6wb19BAAxeo-qLFcI'
    };
    showBookingCopy(text);
    setBookingStatus('Текст заявки готов. Если он не появился в чате, вставьте его или скопируйте ниже.');
    copyTextToClipboard(text).then((copied) => {
      setBookingStatus(copied
        ? 'Сообщение скопировано. Если оно не появилось в чате, вставьте его.'
        : 'Скопируйте сообщение и вставьте его в чат.');
    });
    openBookingLink(links[channel] || links.telegram);
  });

  bookingCopyButton?.addEventListener('click', () => {
    if (!bookingCopy?.value) return;
    copyTextToClipboard(bookingCopy.value).then((copied) => {
      setBookingStatus(copied
        ? 'Сообщение скопировано. Если оно не появилось в чате, вставьте его.'
        : 'Скопируйте сообщение и вставьте его в чат.');
    });
  });

  bookingCopy?.addEventListener('focus', () => bookingCopy.select());

  const savedBooking = loadBookingState();
  buildBookingServices();
  if (savedBooking) {
    if (bookingNameInput && typeof savedBooking.name === 'string') {
      bookingNameInput.value = savedBooking.name.slice(0, 60);
    }
    if (bookingCommentInput && typeof savedBooking.comment === 'string') {
      bookingCommentInput.value = savedBooking.comment.slice(0, 300);
    }
    if (typeof savedBooking.serviceIndex === 'number' && bookingServiceSelect?.options.length) {
      bookingServiceSelect.selectedIndex = Math.max(0, Math.min(
        savedBooking.serviceIndex,
        bookingServiceSelect.options.length - 1
      ));
    }
    if (typeof savedBooking.date === 'string' && bookingDateInput) {
      bookingDateInput.value = savedBooking.date;
    }
    if (typeof savedBooking.time === 'string' && bookingTimeInput) {
      bookingTimeInput.value = savedBooking.time;
    }
  }
  buildBookingDays();
  saveBookingState();
  loadBookingAvailability();

  bookingCalendarDownload?.addEventListener('click', () => {
    const data = bookingCalendarData();
    if (!data) return;
    const file = bookingIcsFile(data);
    const url = URL.createObjectURL(file.blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.filename;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setBookingStatus(bookingCalendarMessage().downloaded);
  });

  window.refreshBookingForm = () => {
    buildBookingServices();
    buildBookingDays();
    setBookingStatus(bookingStatusKey);
  };
}

// Keep thousands groups together in right-to-left layouts: with a regular
// space the browser treats "3 500" as two runs and reorders them in Arabic.
// A no-break space keeps the amount as one left-to-right unit.
const priceElements = [...document.querySelectorAll('.service-price strong, .gift-card-foot strong, .quiz-result-meta strong')];
function fixPriceSpacing() {
  priceElements.forEach((element) => {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      const fixed = node.nodeValue.replace(/(\d)[ \u00A0\u202F](?=\d)/g, '$1\u00A0');
      if (fixed !== node.nodeValue) node.nodeValue = fixed;
      node = walker.nextNode();
    }
  });
}
window.fixPriceSpacing = fixPriceSpacing;
fixPriceSpacing();

// Two-tap format quiz: zone -> preferred format -> a recommendation from the
// price list, with a ready-to-send Telegram message.
const quizSection = document.querySelector('#quiz');
if (quizSection) {
  const quizSteps = [...quizSection.querySelectorAll('[data-quiz-step]')];
  const quizProgress = quizSection.querySelector('[data-quiz-progress]');
  const quizProgressFill = quizSection.querySelector('[data-quiz-progress-fill]');
  const quizZoneButtons = [...quizSection.querySelectorAll('[data-quiz-zone]')];
  const quizFormatButtons = [...quizSection.querySelectorAll('[data-quiz-format]')];
  const quizBackButtons = [...quizSection.querySelectorAll('[data-quiz-back]')];
  const quizRestartButton = quizSection.querySelector('[data-quiz-restart]');
  const quizApplyButton = quizSection.querySelector('[data-quiz-apply]');
  const quizBookLink = quizSection.querySelector('[data-quiz-book]');
  const quizResultName = quizSection.querySelector('[data-quiz-result-name]');
  const quizResultPrice = quizSection.querySelector('[data-quiz-result-price]');
  const quizResultDuration = quizSection.querySelector('[data-quiz-result-duration]');
  const quizResultWhy = quizSection.querySelector('[data-quiz-result-why]');

  const quizZoneLabels = {
    neck: 'Шея и плечи',
    back: 'Спина',
    legs: 'Ноги',
    fatigue: 'Общая усталость'
  };
  const quizFormatLabels = {
    hands: 'Только массаж',
    device: 'Массаж + аппарат',
    max: 'Максимальный комплекс'
  };
  const quizWhy = {
    neck: 'Шея и плечи любят постепенность: сначала мягко снимаем поверхностное напряжение, затем работаем глубже — без резких движений.',
    back: 'Спине нужен полный сеанс: прогреваем мышцы, прорабатываем вдоль позвоночника и закрепляем результат спокойным дыханием.',
    legs: 'Ногам помогает сочетание ручной проработки и аппаратной стимуляции — уходит тяжесть, возвращается лёгкость шага.',
    fatigue: 'Когда устало всё тело, важнее не сила, а ритм: спокойный сеанс помогает нервной системе переключиться и выдохнуть.'
  };
  // Columns: hands-on only, hands + device, full programme.
  const quizMatrix = {
    neck: {
      hands: { name: 'Лечебный массаж', price: '3 500 ₽', duration: '90 минут' },
      device: { name: 'Лечебный + роликовый массаж', price: '5 000 ₽', duration: '90 минут' },
      max: { name: 'Лечебный + EMS + HI-FEM + RF', price: '5 000 ₽', duration: '90 минут' }
    },
    back: {
      hands: { name: 'Лечебный плюс', price: '4 000 ₽', duration: '90 минут' },
      device: { name: 'Лечебный + роликовый массаж', price: '5 000 ₽', duration: '90 минут' },
      max: { name: 'Комплекс на тело и лицо', price: '5 500 ₽', duration: '90 минут' }
    },
    legs: {
      hands: { name: 'Лечебный массаж', price: '3 500 ₽', duration: '90 минут' },
      device: { name: 'Лечебный + роликовый массаж', price: '5 000 ₽', duration: '90 минут' },
      max: { name: 'Лечебный + EMS + HI-FEM + RF', price: '5 000 ₽', duration: '90 минут' }
    },
    fatigue: {
      hands: { name: 'Лечебный массаж', price: '3 500 ₽', duration: '90 минут' },
      device: { name: 'Лечебный + роликовый массаж', price: '5 000 ₽', duration: '90 минут' },
      max: { name: 'Комплекс на тело и лицо', price: '5 500 ₽', duration: '90 минут' }
    }
  };
  const quizMessages = {
    ru: (zone, format, name, duration) => `Здравствуйте, Тамер! Прошёл подбор на сайте: беспокоит «${zone}», удобнее формат «${format}». Рекомендация — «${name}» (${duration}). Хочу записаться.`,
    en: (zone, format, name, duration) => `Hello, Tamer! I used the quiz on your site: my concern is “${zone}” and I prefer “${format}”. The recommendation is “${name}” (${duration}). I would like to book.`,
    ar: (zone, format, name, duration) => `مرحباً تامر! استخدمت أداة الاختيار على موقعك: ما يزعجني هو «${zone}»، وأفضّل «${format}». التوصية هي «${name}» (${duration}). أرغب في الحجز.`
  };

  let quizZone = null;
  let quizFormat = null;
  let quizStep = 1;

  const quizProgressText = (step) => (step === 1 ? 'Вопрос 1 из 2' : step === 2 ? 'Вопрос 2 из 2' : 'Готово');

  const renderQuizResult = () => {
    const service = quizMatrix[quizZone]?.[quizFormat];
    if (!service) return;
    quizResultName.textContent = translate(service.name);
    quizResultPrice.textContent = translate(service.price);
    quizResultDuration.textContent = translate(service.duration);
    quizResultWhy.textContent = translate(quizWhy[quizZone]);
    fixPriceSpacing();
    const language = document.documentElement.lang || 'ru';
    const build = quizMessages[language] || quizMessages.ru;
    quizBookLink.href = `https://t.me/Tamelmawardy?text=${encodeURIComponent(build(
      translate(quizZoneLabels[quizZone]),
      translate(quizFormatLabels[quizFormat]),
      translate(service.name),
      translate(service.duration)
    ))}`;
  };

  const showQuizStep = (step, focusTarget) => {
    quizStep = step;
    quizSteps.forEach((panel) => {
      panel.hidden = Number(panel.dataset.quizStep) !== step;
    });
    quizProgressFill.style.width = step === 1 ? '50%' : '100%';
    quizProgress.textContent = translate(quizProgressText(step));
    const panel = quizSection.querySelector('.quiz-panel');
    if (panel.getBoundingClientRect().top < 0) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      panel.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
    }
    const activePanel = quizSteps.find((panel) => Number(panel.dataset.quizStep) === step);
    if (focusTarget === false) return;
    const target = focusTarget || activePanel?.querySelector('h3');
    if (target) window.requestAnimationFrame(() => target.focus({ preventScroll: true }));
  };

  quizZoneButtons.forEach((button) => {
    button.addEventListener('click', () => {
      quizZone = button.dataset.quizZone;
      quizZoneButtons.forEach((option) => option.setAttribute('aria-pressed', String(option === button)));
      showQuizStep(2);
    });
  });

  quizFormatButtons.forEach((button) => {
    button.addEventListener('click', () => {
      quizFormat = button.dataset.quizFormat;
      quizFormatButtons.forEach((option) => option.setAttribute('aria-pressed', String(option === button)));
      renderQuizResult();
      showQuizStep(3);
    });
  });

  quizBackButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (button.dataset.quizBack === 'result') {
        const selected = quizFormatButtons.find((option) => option.dataset.quizFormat === quizFormat);
        showQuizStep(2, selected);
        return;
      }
      const selected = quizZoneButtons.find((option) => option.dataset.quizZone === quizZone);
      showQuizStep(1, selected);
    });
  });

  quizRestartButton?.addEventListener('click', () => {
    quizZone = null;
    quizFormat = null;
    [...quizZoneButtons, ...quizFormatButtons].forEach((button) => button.setAttribute('aria-pressed', 'false'));
    showQuizStep(1);
  });

  // Carries the recommendation into the booking form: preselects the service,
  // scrolls the form into view and puts the cursor in the name field.
  quizApplyButton?.addEventListener('click', () => {
    const service = quizMatrix[quizZone]?.[quizFormat];
    if (!service || !bookingForm) return;
    if (bookingServiceSelect) {
      const target = translate(service.name);
      const match = [...bookingServiceSelect.options]
        .find((option) => option.textContent.split(' — ')[0].trim() === target);
      if (match) bookingServiceSelect.value = match.value;
      updateBookingCalendar();
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    bookingForm.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
    bookingForm.querySelector('[name="name"]')?.focus({ preventScroll: true });
    bookingForm.classList.add('is-prefilled');
    window.setTimeout(() => bookingForm.classList.remove('is-prefilled'), 2400);
  });

  // Called from setLanguage() so a switch mid-quiz keeps the current step,
  // recommendation and Telegram message in the new language.
  window.refreshQuiz = () => {
    quizProgress.textContent = translate(quizProgressText(quizStep));
    if (quizStep === 3) renderQuizResult();
  };

  showQuizStep(1, false);
}

// Sticky call / Telegram bar on phones: appears once the hero is scrolled past
// and hides again while the booking section is on screen.
const quickActions = document.querySelector('#quick-actions');
const heroSection = document.querySelector('#top');
const contactSection = document.querySelector('#contact');
if (quickActions && heroSection) {
  let quickFrame = null;
  const setQuickVisible = (visible) => {
    quickActions.classList.toggle('is-visible', visible);
    quickActions.setAttribute('aria-hidden', String(!visible));
    if ('inert' in quickActions) quickActions.inert = !visible;
    document.body.classList.toggle('quick-actions-visible', visible);
  };
  const updateQuickActions = () => {
    quickFrame = null;
    const pastHero = heroSection.getBoundingClientRect().bottom < 120;
    let atContact = false;
    if (contactSection) {
      const rect = contactSection.getBoundingClientRect();
      atContact = rect.top < window.innerHeight * 0.8 && rect.bottom > 0;
    }
    setQuickVisible(pastHero && !atContact);
  };
  const queueQuickUpdate = () => {
    if (quickFrame === null) quickFrame = window.requestAnimationFrame(updateQuickActions);
  };
  window.addEventListener('scroll', queueQuickUpdate, { passive: true });
  window.addEventListener('resize', queueQuickUpdate);
  updateQuickActions();
}

// Interactive contraindications checklist: a short self-check before booking.
// It never diagnoses anything; it only points to a doctor when needed.
const safetyChecklist = document.querySelector('[data-safety-checklist]');
if (safetyChecklist) {
  const safetyInputs = [...safetyChecklist.querySelectorAll('input[type="checkbox"]')];
  const safetyReset = safetyChecklist.querySelector('[data-safety-reset]');
  const safetyCount = safetyChecklist.querySelector('[data-safety-count]');
  const safetyResult = document.querySelector('[data-safety-result]');
  const safetyKicker = safetyResult?.querySelector('[data-safety-kicker]');
  const safetyTitle = safetyResult?.querySelector('[data-safety-title]');
  const safetyText = safetyResult?.querySelector('[data-safety-text]');

  const safetyPlural = (count, one, few, many) => {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  };

  const safetyMessages = {
    ru: {
      count: (checked, total) => `Отмечено: ${checked} из ${total}`,
      kickerEmpty: 'Проверка пройдена',
      titleEmpty: 'Явных противопоказаний нет',
      textEmpty: 'Если ни один пункт не относится к вам, можно выбирать время. Если сомневаетесь — напишите Тамеру, он подскажет.',
      kickerCaution: 'Нужно согласование',
      titleCaution: 'Сначала — к врачу',
      textCaution: (checked, total) => `Вы отметили ${checked} ${safetyPlural(checked, 'пункт', 'пункта', 'пунктов')} из ${total}. При этих состояниях сеанс не проводится или требует согласования с врачом. Напишите Тамеру: он подскажет, когда можно вернуться к массажу.`
    },
    en: {
      count: (checked, total) => `Selected: ${checked} of ${total}`,
      kickerEmpty: 'Check complete',
      titleEmpty: 'No obvious contraindications',
      textEmpty: 'If none of these apply to you, you can pick a time. If you are unsure, message Tamer and he will advise.',
      kickerCaution: 'Needs approval',
      titleCaution: 'See your doctor first',
      textCaution: (checked, total) => `You selected ${checked} ${checked === 1 ? 'item' : 'items'} of ${total}. In these cases a session is not held or needs your doctor’s approval. Message Tamer and he will tell you when you can return to massage.`
    },
    ar: {
      count: (checked, total) => `المحدد: ${checked} من ${total}`,
      kickerEmpty: 'تمت المراجعة',
      titleEmpty: 'لا توجد موانع واضحة',
      textEmpty: 'إذا لم ينطبق عليك أي بند، يمكنك اختيار الوقت. وإذا كنت متردداً، راسل تامر وسينصحك.',
      kickerCaution: 'يلزم استشارة',
      titleCaution: 'راجع الطبيب أولاً',
      textCaution: (checked, total) => `حددت ${checked} من ${total}. في هذه الحالات لا تُجرى الجلسة أو تحتاج إلى موافقة الطبيب. راسل تامر وسيخبرك متى يمكنك العودة إلى التدليك.`
    }
  };

  const safetyLanguage = () => {
    const language = document.documentElement.lang;
    return ['ru', 'en', 'ar'].includes(language) ? language : 'ru';
  };

  const refreshSafety = () => {
    const checked = safetyInputs.filter((input) => input.checked).length;
    const total = safetyInputs.length;
    const copy = safetyMessages[safetyLanguage()];
    safetyInputs.forEach((input) => {
      input.closest('.safety-item')?.classList.toggle('is-checked', input.checked);
    });
    if (safetyCount) safetyCount.textContent = copy.count(checked, total);
    if (safetyReset) safetyReset.hidden = checked === 0;
    if (!safetyResult) return;
    const caution = checked > 0;
    safetyResult.dataset.state = caution ? 'caution' : 'empty';
    if (safetyKicker) safetyKicker.textContent = caution ? copy.kickerCaution : copy.kickerEmpty;
    if (safetyTitle) safetyTitle.textContent = caution ? copy.titleCaution : copy.titleEmpty;
    if (safetyText) safetyText.textContent = caution ? copy.textCaution(checked, total) : copy.textEmpty;
  };

  safetyInputs.forEach((input) => input.addEventListener('change', refreshSafety));
  safetyReset?.addEventListener('click', () => {
    safetyInputs.forEach((input) => { input.checked = false; });
    refreshSafety();
    safetyInputs[0]?.focus();
  });

  window.refreshSafety = refreshSafety;
  refreshSafety();
}

document.querySelector('#year').textContent = new Date().getFullYear();
