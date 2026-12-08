(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var root = document.documentElement;

    /* ---- burger menu ---- */
    var burger = document.querySelector('.burger');
    var nav = document.getElementById('site-nav');
    function setMenu(open) {
      root.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    window.VL_closeMenu = function () { setMenu(false); };
    if (burger && nav) {
      burger.addEventListener('click', function () { setMenu(!root.classList.contains('menu-open')); });
      nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
      window.matchMedia('(min-width: 821px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });
    }

    /* ---- showcase tabs ---- */
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
    function selectTab(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).classList.toggle('active', on);
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { selectTab(t); });
      t.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') n = tabs[0];
        else if (e.key === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); selectTab(n, true); }
      });
    });

    /* ---- hero video: autoplay muted, click to unmute ---- */
    var v = document.getElementById('hero-video');
    if (!v) return;
    var frame = document.getElementById('video-frame');
    var soundBtn = document.getElementById('sound-btn');
    var soundIcon = document.getElementById('sound-icon');
    var soundLabel = document.getElementById('sound-label');
    var playBtn = document.getElementById('play-btn');

    function paintSound() {
      var on = !v.muted;
      soundIcon.setAttribute('href', on ? '#i-vol-on' : '#i-vol-off');
      soundLabel.textContent = on ? 'Mute' : 'Tap to unmute';
      soundBtn.setAttribute('aria-pressed', String(on));
      soundBtn.setAttribute('aria-label', on ? 'Mute video' : 'Unmute video');
    }
    function toggleSound() {
      v.muted = !v.muted;
      if (!v.muted) { v.volume = 1; if (v.paused) v.play().catch(function () {}); }
      paintSound();
    }
    function paintPlay() { frame.classList.toggle('paused', v.paused); }

    soundBtn.addEventListener('click', toggleSound);
    v.addEventListener('click', toggleSound);
    playBtn.addEventListener('click', function () { v.play().catch(function () {}); });
    v.addEventListener('play', paintPlay);
    v.addEventListener('pause', paintPlay);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.removeAttribute('autoplay');
      v.pause();
    } else {
      var p = v.play();
      if (p && p.catch) p.catch(paintPlay);
    }
    paintSound();
    paintPlay();
  });
})();
