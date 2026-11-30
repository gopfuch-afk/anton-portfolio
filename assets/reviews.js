// Kind words: one review at a time with previous / next buttons
(function () {
  var slides = document.querySelectorAll('#quotes .quote');
  var count = document.querySelector('.q-count b');
  if (!slides.length || !count) return;
  var i = 0;
  function set(el, on) {
    el.classList.toggle('is-active', on);
    if (on) { el.removeAttribute('aria-hidden'); el.inert = false; }
    else { el.setAttribute('aria-hidden', 'true'); el.inert = true; }
  }
  function show(n) {
    set(slides[i], false);
    i = (n + slides.length) % slides.length;
    set(slides[i], true);
    count.textContent = i + 1;
  }
  document.querySelectorAll('.q-btn').forEach(function (b) {
    b.addEventListener('click', function () { show(i + Number(b.dataset.dir)); });
  });
})();
