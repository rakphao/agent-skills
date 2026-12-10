(() => {
  'use strict';
  const deck = document.getElementById('deck');
  const slides = [...deck.querySelectorAll(':scope > .slide')];
  if (!slides.length) return;
  const controls = document.getElementById('controls');
  const count = document.getElementById('slide-count');
  const progress = document.getElementById('progress');
  const fill = document.getElementById('progress-fill');
  const contents = document.getElementById('contents');
  const panel = document.getElementById('contents-panel');
  const list = document.getElementById('contents-list');
  const prev = controls.querySelector('[data-action="prev"]');
  const next = controls.querySelector('[data-action="next"]');
  const contentsButton = controls.querySelector('[data-action="contents"]');
  const fullButton = controls.querySelector('[data-action="fullscreen"]');
  let current = 0, idleTimer, focusBeforeModal = null, gesture = null;
  const entries = [];
  let section = null, group = null;
  slides.forEach((slide, i) => {
    const label = slide.dataset.section || list.dataset.defaultSection || 'Slides';
    if (label !== section) {
      section = label;
      const heading = document.createElement('h3');
      heading.textContent = label;
      group = document.createElement('ol');
      list.append(heading, group);
    }
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = '#' + (i + 1);
    link.dataset.slide = String(i);
    const number = document.createElement('span');
    number.className = 'number'; number.textContent = String(i + 1);
    const title = document.createElement('span');
    title.textContent = slide.dataset.title || slide.querySelector('h1,h2,h3')?.textContent || String(i + 1);
    link.append(number, title); li.append(link); group.append(li); entries.push(link);
  });
  function fit() {
    const scale = Math.min(window.innerWidth / deck.offsetWidth, window.innerHeight / 1080);
    deck.style.setProperty('--scale', String(scale));
  }
  function hashIndex() {
    const match = /^#(\d+)$/.exec(location.hash);
    return match ? Math.min(slides.length, Math.max(1, Number(match[1]))) - 1 : 0;
  }
  function wake() {
    controls.classList.remove('idle');
    clearTimeout(idleTimer);
    if (contents.hidden) idleTimer = setTimeout(() => controls.classList.add('idle'), 2500);
  }
  function go(index, push = true) {
    current = Math.max(0, Math.min(slides.length - 1, index));
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
      entries[i].toggleAttribute('data-current', active);
      if (active) entries[i].setAttribute('aria-current', 'page');
      else entries[i].removeAttribute('aria-current');
    });
    count.textContent = (current + 1) + ' / ' + slides.length;
    progress.setAttribute('aria-valuemax', String(slides.length));
    progress.setAttribute('aria-valuenow', String(current + 1));
    fill.style.width = (100 * (current + 1) / slides.length) + '%';
    prev.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    const hash = '#' + (current + 1);
    if (location.hash !== hash) {
      if (push) location.hash = hash;
      else history.replaceState(null, '', hash);
    }
    wake();
  }
  function toggleContents(open = contents.hidden) {
    if (open) {
      if (!contents.hidden) return;
      focusBeforeModal = document.activeElement;
      contents.hidden = false; deck.inert = true; controls.inert = true;
      contentsButton.setAttribute('aria-expanded', 'true');
      entries[current].focus();
      entries[current].scrollIntoView({block: 'nearest'});
    } else {
      if (contents.hidden) return;
      contents.hidden = true; deck.inert = false; controls.inert = false;
      contentsButton.setAttribute('aria-expanded', 'false');
      if (focusBeforeModal instanceof HTMLElement && focusBeforeModal !== document.body) focusBeforeModal.focus();
      else contentsButton.focus();
    }
    wake();
  }
  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
    } catch (_) { /* Browser may restrict fullscreen; navigation remains available. */ }
    wake();
  }
  fullButton.disabled = !document.fullscreenEnabled;
  document.addEventListener('fullscreenchange', () => {
    fullButton.setAttribute('aria-pressed', String(Boolean(document.fullscreenElement)));
    fit(); wake();
  });
  controls.addEventListener('click', e => {
    const action = e.target.closest('[data-action]')?.dataset.action;
    if (action === 'prev') go(current - 1);
    if (action === 'next') go(current + 1);
    if (action === 'contents') toggleContents();
    if (action === 'fullscreen') fullscreen();
  });
  contents.addEventListener('click', e => {
    const link = e.target.closest('[data-slide]');
    if (link) { e.preventDefault(); go(Number(link.dataset.slide)); toggleContents(false); }
    else if (e.target === contents || e.target.closest('#contents-close')) toggleContents(false);
  });
  document.addEventListener('keydown', e => {
    wake();
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (!contents.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); toggleContents(false); }
      else if (e.key === 'Tab') {
        const focusable = [...panel.querySelectorAll('button:not(:disabled),a[href]')];
        const first = focusable[0], last = focusable.at(-1);
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      return;
    }
    if (e.target.closest?.('input,textarea,select,button,a,[contenteditable]')) {
      if (e.key === ' ' || e.key === 'Enter' || e.target.closest('input,textarea,select,[contenteditable]')) return;
    }
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (['ArrowRight','ArrowDown',' ','Enter','PageDown'].includes(key)) { e.preventDefault(); go(current + 1); }
    else if (['ArrowLeft','ArrowUp','Backspace','PageUp'].includes(key)) { e.preventDefault(); go(current - 1); }
    else if (key === 'Home') { e.preventDefault(); go(0); }
    else if (key === 'End') { e.preventDefault(); go(slides.length - 1); }
    else if (key === 't' || key === 'm') { e.preventDefault(); toggleContents(); }
    else if (key === 'f') { e.preventDefault(); fullscreen(); }
  });
  deck.addEventListener('touchstart', e => {
    if (e.touches.length !== 1 || e.target.closest('a,button,input,textarea,select,[contenteditable]')) return;
    const t = e.touches[0]; gesture = {x:t.clientX,y:t.clientY};
    wake();
  }, {passive:true});
  deck.addEventListener('touchend', e => {
    if (!gesture || !contents.hidden) { gesture = null; return; }
    const t = e.changedTouches[0]; const dx = t.clientX - gesture.x, dy = t.clientY - gesture.y;
    gesture = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(current + (dx < 0 ? 1 : -1));
  }, {passive:true});
  deck.addEventListener('touchcancel', () => { gesture = null; });
  document.addEventListener('pointermove', wake);
  document.addEventListener('pointerdown', wake);
  controls.addEventListener('focusin', wake);
  window.addEventListener('resize', fit);
  window.addEventListener('hashchange', () => go(hashIndex(), false));
  fit(); go(hashIndex(), false);
})();
