/* Videos starten von selbst, sobald man in ihre Nähe scrollt.
   Blockiert das Handy den Start (z. B. iPhone im Stromsparmodus), geht es beim ersten Antippen los.
   Bricht das Laden ab, wird es beim nächsten Hinscrollen oder Antippen noch einmal versucht. */
(() => {
  const nah = new Set();
  const start = v => {
    if (!nah.has(v) || !v.paused) return;
    v.muted = true; v.playsInline = true;
    if (v.error) v.load();
    const p = v.play(); if (p) p.catch(() => {});
  };
  const alle = () => nah.forEach(start);
  const io = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { nah.add(v); start(v); } else { nah.delete(v); v.pause(); }
  }), { rootMargin: '250px' });
  let los = false;
  const beginn = () => { if (los) return; los = true; document.querySelectorAll('video').forEach(v => io.observe(v)); };
  // Erst die Seite, dann die Videos, aber bei langsamem Netz nicht ewig warten
  if (document.readyState === 'complete') beginn(); else { addEventListener('load', beginn); setTimeout(beginn, 2000); }
  ['touchend', 'click', 'keydown'].forEach(n => addEventListener(n, alle, { passive: true, capture: true }));
  ['pageshow', 'online'].forEach(n => addEventListener(n, alle));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) alle(); });
})();
