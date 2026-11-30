// Runs in <head> before the page paints. Kept as a file (not inline) so the
// Content-Security-Policy in vercel.json can allow scripts from this site only.

// theme: light unless dark was picked in this tab
var d = document.documentElement;
try { localStorage.removeItem('theme'); if (sessionStorage.getItem('theme') !== 'dark') d.setAttribute('data-theme', 'light'); }
catch (e) { d.setAttribute('data-theme', 'light'); }

// entrance animation (site.css), skipped for reduced motion
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  d.classList.add('enter');
  setTimeout(function () { d.classList.remove('enter'); }, 5000);
}

// a card image marked data-fallback that fails to load is removed, so its gradient shows
document.addEventListener('error', function (e) {
  var t = e.target;
  if (t && t.tagName === 'IMG' && t.hasAttribute('data-fallback')) t.remove();
}, true);

// Vercel Web Analytics queue (the script itself loads from /_vercel/insights/script.js)
window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
