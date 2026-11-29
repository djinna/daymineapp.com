// The site's type and appearance switcher, from Blyglet's site (2026-11-29), without its color themes: Daymine
// has light and dark only. The choices persist in this browser's localStorage only. Load it in <head> so the page
// never flashes the default look; the bar mounts itself into <div id="theme-bar"> once the page is parsed.
(function () {
  'use strict';

  var FONTS = {
    daymine: 'Daymine',
    jetbrains: 'JetBrains',
    martian: 'Martian',
    plex: 'Plex',
    geist: 'Geist',
    literata: 'Literata',
    'ibm-serif': 'Plex Serif',
    'source-serif': 'Source Serif',
    newsreader: 'Newsreader',
  };
  var GROUPS = [
    { label: 'The app’s own', keys: ['daymine'] },
    { label: 'Mono/Sans', keys: ['jetbrains', 'martian', 'plex', 'geist'] },
    { label: 'Serif', keys: ['literata', 'ibm-serif', 'source-serif', 'newsreader'] },
  ];
  var MODES = ['system', 'light', 'dark'];
  var MODE_GLYPH = { system: '◐', light: '☀', dark: '☾' };
  var MODE_LABEL = {
    system: 'Appearance: system (click for light)',
    light: 'Appearance: light (click for dark)',
    dark: 'Appearance: dark (click for system)',
  };
  var STORAGE = 'daymine-site-look-v1';

  var root = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var state = { font: 'jetbrains', mode: 'system' }; // the default look; the layout's CSS matches it
  try {
    var saved = JSON.parse(localStorage.getItem(STORAGE));
    if (saved) {
      if (FONTS[saved.font]) state.font = saved.font;
      if (MODES.indexOf(saved.mode) >= 0) state.mode = saved.mode;
    }
  } catch (e) { /* first visit, or storage blocked: the defaults */ }

  function save() {
    try { localStorage.setItem(STORAGE, JSON.stringify(state)); } catch (e) {}
  }

  function apply(bar) {
    root.setAttribute('data-font', state.font);
    root.classList.toggle('dark', state.mode === 'dark');
    root.classList.toggle('light', state.mode === 'light');
    if (!bar) return;
    bar.querySelector('.font-name').textContent = FONTS[state.font];
    bar.querySelectorAll('.theme-opt').forEach(function (b) {
      var active = b.dataset.font === state.font;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
      b.querySelector('.theme-current').hidden = !active;
    });
    var mode = bar.querySelector('.dark-btn');
    mode.textContent = MODE_GLYPH[state.mode];
    mode.title = MODE_LABEL[state.mode];
    mode.setAttribute('aria-label', MODE_LABEL[state.mode]);
  }

  function option(key, name) {
    return '<button type="button" class="theme-opt" data-font="' + key + '" aria-pressed="false">' +
      '<span class="theme-opt-main"><span class="theme-opt-name">' + name +
      '</span><span class="theme-current" hidden>[current]</span></span>' +
      '<span class="theme-sample">A quiet line of proof text</span>' +
    '</button>';
  }

  function mount(bar) {
    bar.classList.add('theme-bar');
    bar.innerHTML =
      '<button type="button" class="font-name" aria-haspopup="true" aria-expanded="false" title="Type"></button>' +
      '<div class="font-options" aria-label="Type">' +
        GROUPS.map(function (g) {
          return '<div class="theme-opt-group"><div class="theme-opt-label">' + g.label + '</div>' +
            g.keys.map(function (k) { return option(k, FONTS[k]); }).join('') + '</div>';
        }).join('') +
      '</div>' +
      '<span class="theme-sep"></span>' +
      '<button type="button" class="dark-btn"></button>';

    var nameEl = bar.querySelector('.font-name');
    var options = bar.querySelector('.font-options');
    var expanded = false;
    function fit() {
      if (!expanded) return;
      options.style.left = ''; options.style.right = '';
      var rect = options.getBoundingClientRect();
      var left = Math.max(12, Math.min(rect.left, window.innerWidth - rect.width - 12));
      if (left !== rect.left) {
        options.style.left = (left - bar.getBoundingClientRect().left) + 'px';
        options.style.right = 'auto';
      }
      options.style.maxHeight = Math.max(0, window.innerHeight - rect.top - 12) + 'px';
    }
    function setExpanded(next) {
      expanded = next;
      bar.classList.toggle('expanded', expanded);
      nameEl.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      fit();
    }
    window.addEventListener('resize', fit);
    nameEl.addEventListener('click', function () { setExpanded(!expanded); });
    document.addEventListener('click', function (e) { if (expanded && !bar.contains(e.target)) setExpanded(false); });
    document.addEventListener('keydown', function (e) { if (expanded && e.key === 'Escape') setExpanded(false); });
    bar.querySelectorAll('.theme-opt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.font = this.dataset.font;
        setExpanded(false);
        apply(bar); save();
      });
    });
    bar.querySelector('.dark-btn').addEventListener('click', function () {
      state.mode = MODES[(MODES.indexOf(state.mode) + 1) % MODES.length];
      apply(bar); save();
    });
    if (mq) {
      var onChange = function () { if (state.mode === 'system') apply(bar); };
      if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
    }
    apply(bar);
  }

  apply(null); // before first paint
  document.addEventListener('DOMContentLoaded', function () {
    var bar = document.getElementById('theme-bar');
    if (bar) mount(bar);
  });
})();
