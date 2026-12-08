'use strict';

function closeMenu() {
  const toolbar = document.getElementById('toolbar');
  const toggle = document.getElementById('menuToggle');
  const overlay = document.getElementById('menuOverlay');
  if (toolbar) toolbar.classList.remove('open');
  if (toggle) toggle.setAttribute('aria-expanded', 'false');
  if (overlay) overlay.classList.remove('open');
  document.body.classList.remove('menu-open');
}

function openMenu() {
  const toolbar = document.getElementById('toolbar');
  const toggle = document.getElementById('menuToggle');
  const overlay = document.getElementById('menuOverlay');
  if (toolbar) {
    toolbar.classList.add('open');
    toolbar.scrollTop = 0;
  }
  if (toggle) toggle.setAttribute('aria-expanded', 'true');
  if (overlay) overlay.classList.add('open');
  document.body.classList.add('menu-open');
}

function setupMenuEvents() {
  const menuToggle = document.getElementById('menuToggle');
  const toolbar = document.getElementById('toolbar');
  menuToggle.addEventListener('click', e => {
    e.stopPropagation();
    if (toolbar.classList.contains('open')) closeMenu();
    else openMenu();
  });

  const homeBtn = document.getElementById('homeBtn');
  if (homeBtn) {
    const goHome = () => setMode('flashcards');
    homeBtn.addEventListener('click', goHome);
    homeBtn.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        goHome();
      }
    });
  }

  const selectionToggle = document.getElementById('selectionToggle');
  const selectionBody = document.getElementById('selectionBody');
  if (selectionToggle && selectionBody) {
    selectionToggle.addEventListener('click', () => {
      const expanded = selectionToggle.getAttribute('aria-expanded') === 'true';
      selectionToggle.setAttribute('aria-expanded', String(!expanded));
      selectionBody.classList.toggle('is-collapsed', expanded);
    });
  }

  // The drawer stays open while options are selected; only the X (the
  // toggle button) closes it. It is collapsed when the layout no longer
  // needs a drawer.
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) closeMenu();
  });
}
