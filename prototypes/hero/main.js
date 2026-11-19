// Hero video: NOT active yet (no assets/hero.mp4). To activate it, uncomment this block together with the <video> in index.html.
// When active it loads only on wide screens, and only when motion and data savings allow.
// Mobile and reduced-motion visitors see the poster image.
/*
(function () {
  var video = document.querySelector('.hero-video');
  if (!video) return;

  var source = video.querySelector('source[data-src]');
  var wide = window.matchMedia('(min-width: 769px)').matches;
  var poster = wide ? video.getAttribute('data-poster') : (video.getAttribute('data-poster-mobile') || video.getAttribute('data-poster'));
  video.muted = true; // muted is also set in the markup; this covers browsers that ignore the attribute
  if (poster) video.poster = poster;

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saveData = !!(navigator.connection && navigator.connection.saveData);

  if (source && wide && !calm && !saveData) {
    source.src = source.getAttribute('data-src');
    video.load();
    var playing = video.play();
    if (playing && playing.catch) playing.catch(function () {}); // autoplay blocked: the poster stays
  }
})();
*/

// Hero photo: fade it in once it has loaded.
(function () {
  var img = document.querySelector('.hero-img');
  if (!img) return;
  var show = function () { img.classList.add('is-loaded'); };
  if (img.complete && img.naturalWidth > 0) show();
  else img.addEventListener('load', show);
})();

// Header: solid state after scrolling, and the mobile menu.
(function () {
  var header = document.getElementById('site-header');
  var toggle = header.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  var desktop = window.matchMedia('(min-width: 960px)');
  var SCROLL_AT = 80;

  // Solid header after 80px of scroll.
  function updateScrolled() {
    header.classList.toggle('is-scrolled', window.scrollY > SCROLL_AT);
  }
  updateScrolled();
  window.addEventListener('scroll', updateScrolled, { passive: true });

  function setMenu(open, returnFocus) {
    nav.classList.toggle('is-open', open);
    header.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
    if (open) {
      var first = nav.querySelector('a');
      if (first) first.focus();
    } else if (returnFocus) {
      toggle.focus();
    }
  }

  var isOpen = function () { return nav.classList.contains('is-open'); };

  toggle.addEventListener('click', function () {
    setMenu(!isOpen(), false);
  });

  // Escape closes the menu and returns focus to the toggle.
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isOpen()) setMenu(false, true);
  });

  // Choosing a link closes the menu so the destination is visible.
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setMenu(false, false);
    // Tapping the empty panel area (not a link or control) also closes it.
    if (event.target === nav) setMenu(false, false);
  });

  // Tapping anywhere outside the header closes the menu.
  document.addEventListener('click', function (event) {
    if (isOpen() && !header.contains(event.target)) setMenu(false, false);
  });

  // Going back to the desktop layout resets the menu and the scroll lock.
  var resetOnDesktop = function (e) {
    if (e.matches && isOpen()) setMenu(false, false);
  };
  if (desktop.addEventListener) desktop.addEventListener('change', resetOnDesktop);
})();
