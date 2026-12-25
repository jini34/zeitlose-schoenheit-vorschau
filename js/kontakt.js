/* Klick auf die Telefonnummer: kleine Auswahl "Anrufen" oder "WhatsApp".
   Gilt für jeden tel:-Link, in dem die Nummer selbst steht. Knöpfe wie "Anrufen" rufen direkt an.
   Ohne JavaScript oder <dialog> bleibt der Link ein normaler Anruf-Link. */
(() => {
  if (!window.HTMLDialogElement) return;
  let dlg, call, wa, nr;
  const build = () => {
    dlg = document.createElement('dialog');
    dlg.className = 'kw';
    dlg.setAttribute('aria-labelledby', 'kw-t');
    dlg.innerHTML = `<div class="kw-in"><button class="kw-x" type="button" aria-label="Schließen">×</button>
      <h2 id="kw-t">Wie möchtest du dich melden?</h2><p class="kw-nr"></p>
      <a class="btn btn-champ kw-wa" target="_blank" rel="noopener">WhatsApp schreiben</a>
      <a class="btn btn-line kw-call">Anrufen</a></div>`;
    document.body.append(dlg);
    call = dlg.querySelector('.kw-call'); wa = dlg.querySelector('.kw-wa'); nr = dlg.querySelector('.kw-nr');
    dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('.kw-x,.btn')) dlg.close(); });
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="tel:"]');
    if (!a || a.closest('.kw') || !/\d{4}/.test(a.textContent)) return;
    e.preventDefault();
    if (!dlg) build();
    const tel = a.getAttribute('href'), digits = tel.replace(/\D/g, '');
    const page = document.querySelector('a.wa');
    call.href = tel;
    wa.href = page ? page.href : 'https://wa.me/' + digits;
    nr.textContent = a.textContent.match(/\+?[\d ]{8,}/)[0].trim();
    dlg.showModal();
  });
})();
