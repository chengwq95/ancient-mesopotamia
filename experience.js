(function () {
  var nav = document.querySelector('.nav');
  var soundButton = document.getElementById('soundBtn');
  var menuButton = document.getElementById('menuBtn');
  var navLinks = document.getElementById('links');
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (soundButton && !soundButton.querySelector('.audio-wave')) {
    var audioWave = document.createElement('span');
    audioWave.className = 'audio-wave';
    audioWave.setAttribute('aria-hidden', 'true');
    soundButton.appendChild(audioWave);
  }

  var riverLabel = document.createElement('div');
  riverLabel.className = 'river-label';
  riverLabel.setAttribute('aria-hidden', 'true');
  riverLabel.textContent = 'TIGRIS / EUPHRATES · 𒀀 𒂍 𒆠';
  document.body.appendChild(riverLabel);

  function updateNav() {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 36);
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  document.addEventListener('click', function (event) {
    var navLink = event.target.closest('#links a');
    if (navLink && navLinks) navLinks.classList.remove('open');

    var anchor = event.target.closest('a[href^="#"]');
    if (anchor) {
      var href = anchor.getAttribute('href');
      var target = href && href.length > 1 ? document.querySelector(href) : null;
      if (target) {
        event.preventDefault();
        if (navLinks) navLinks.classList.remove('open');
        if (menuButton) menuButton.setAttribute('aria-expanded', 'false');
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        if (window.history && window.history.replaceState) window.history.replaceState(null, '', href);
      }
    }

    var card = event.target.closest('.flip');
    if (card) {
      card.classList.toggle('open');
      card.setAttribute('aria-expanded', card.classList.contains('open') ? 'true' : 'false');
    }

    var bookButton = event.target.closest('.book-nav button, .book-dots button, .tl-item');
    if (bookButton) {
      var book = bookButton.closest('section') && bookButton.closest('section').querySelector('.book');
      if (book) {
        book.classList.remove('is-turning');
        requestAnimationFrame(function () {
          book.classList.add('is-turning');
          window.setTimeout(function () { book.classList.remove('is-turning'); }, 460);
        });
      }
    }
  });

  document.addEventListener('keydown', function (event) {
    var card = event.target.closest('.flip');
    if (card && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      card.click();
    }
  });

  if (!reducedMotion) {
    var hero = document.querySelector('.hero');
    if (hero) {
      hero.addEventListener('pointermove', function (event) {
        var x = (event.clientX / window.innerWidth - .5) * 10;
        var y = (event.clientY / window.innerHeight - .5) * 6;
        hero.style.setProperty('--hero-x', x + 'px');
        hero.style.setProperty('--hero-y', y + 'px');
      }, { passive: true });
    }
  }
})();
