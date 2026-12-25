/* "Leistungen" im Menü: Klick oder Tippen öffnet die Auswahl und lässt sie offen.
   Geschlossen wird sie mit einem zweiten Klick, einem Klick daneben, Escape oder nach der Auswahl. */
(() => {
  const dd = document.querySelector('.nav-dd'), t = dd && dd.querySelector('.dd-t');
  if (!t) return;
  const set = o => { dd.classList.toggle('open', o); t.setAttribute('aria-expanded', o); };
  t.setAttribute('role', 'button');
  set(false);
  t.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); set(!dd.classList.contains('open')); });
  t.addEventListener('keydown', e => { if (e.key === ' ') { e.preventDefault(); t.click(); } });
  document.addEventListener('click', e => { if (!dd.contains(e.target) || e.target.closest('.dd a')) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && dd.classList.contains('open')) { set(false); t.focus(); } });
})();
