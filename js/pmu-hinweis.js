/* Terminfenster: Unter den ausgewählten Behandlungen steht gleich die passende Einverständniserklärung mit der Terminregel, nach dem Absenden noch einmal als Erinnerung. Bei Permanent Make-up kommen die Infos dazu, bei Wimpern auffüllen der Hinweis zu Arbeiten aus anderen Studios. */
(() => {
  const root = (document.currentScript && document.currentScript.dataset.root) || '';
  const svc = document.querySelector('#svc'), done = document.querySelector('#done .done-b');
  if (!svc || !done) return;
  svc.insertAdjacentHTML('afterend', `<div class="pmu-info" id="erkl-info" aria-live="polite" hidden>
   <p class="pmu-t"></p>
   <p>Lies sie dir vor deinem Termin gern in Ruhe durch. Ausfüllen kannst du sie zu Hause oder bei mir im Studio.</p>
   <div class="erkl-b"></div>
   <p class="erkl-r">Dein Termin ist fest für dich reserviert. Bis 24&nbsp;Stunden vorher kannst du kostenlos absagen. Sagst du später ab oder kommst nicht, verrechne ich 50&nbsp;% vom Preis der Behandlung.</p></div>`);
  svc.insertAdjacentHTML('afterend', `<div class="pmu-info" id="pmu-info" aria-live="polite" hidden>
   <p class="pmu-t">Gut zu wissen vor deinem Permanent Make-up</p>
   <ul><li>In den ersten Tagen ist die Farbe kräftiger als später.</li><li>Plane danach zwei bis drei Wochen ohne Sauna und Schwimmbad ein und drei bis vier Wochen ohne direkte Sonne.</li><li>Auch Sport lässt du in der ersten Zeit bitte weg, damit du nicht schwitzt.</li><li>Bist du schwanger, stillst du, nimmst du Blutverdünner oder hast du eine Erkrankung? Dann <a class="wa-link" href="tel:+436604912003">ruf mich bitte vorher an</a>.</li></ul></div>`);
  done.insertAdjacentHTML('beforebegin', '<p class="pmu-done" hidden></p>');
  // Zu jeder ausgewählten Behandlung die passende Erklärung
  const erkl = [
    [/Powder|Lippenpigment|Wimpernkranz|Permanent/, 'permanent-make-up', 'Permanent Make-up'],
    [/Wimpernverlängerung|auffüllen/, 'wimpern-extensions', 'Wimpernverlängerung'],
    [/Lash|Wimpern färben/, 'wimpernlifting-und-faerben', 'Lash Lifting und Wimpern färben'],
    [/Brow Lifting|Henna|Augenbrauen färben/, 'augenbrauen', 'Augenbrauen'],
    [/Fadentechnik/, 'fadentechnik', 'Fadentechnik']];
  svc.insertAdjacentHTML('afterend', `<div class="pmu-info" id="ext-info" aria-live="polite" hidden>
   <p class="pmu-t">Deine Wimpern sind aus einem anderen Studio?</p>
   <p>Dann schaue ich sie mir zuerst an. Meistens gilt der Preis für ein neues Set, also 119&nbsp;bis&nbsp;159&nbsp;€.</p><div class="chips"><button type="button" id="ext-ja" aria-pressed="false">Ja, aus einem anderen Studio</button></div></div>`);
  const ext = document.querySelector('#ext-info'), extJa = ext.querySelector('#ext-ja'), satz = 'Meine Wimpern sind aus einem anderen Studio.';
  // Ein Tipp genügt: der Satz steht dann schon in der Nachricht
  const setzeExt = an => {
    const fm = document.querySelector('#fm'), rest = fm.value.replace(satz, '').trim();
    extJa.setAttribute('aria-pressed', an); fm.value = an ? (satz + ' ' + rest).trim() : rest;
  };
  extJa.addEventListener('click', () => setzeExt(extJa.getAttribute('aria-pressed') !== 'true'));
  const box = document.querySelector('#pmu-info'), eb = document.querySelector('#erkl-info'), end = document.querySelector('.pmu-done');
  const pruefen = () => {
    const ja = [...svc.querySelectorAll('[aria-pressed=true]')].some(b => /Powder|Lippenpigment|Wimpernkranz|Permanent/.test(b.textContent));
    box.hidden = !ja;
    const namen = [...svc.querySelectorAll('[aria-pressed=true]')].map(b => b.textContent);
    const passt = erkl.filter(e => namen.some(n => e[0].test(n)));
    const l = passt.map(e => `<a class="kw-link" href="${root}formulare/einverstaendnis-${e[1]}.pdf" target="_blank" rel="noopener">${e[2]}</a>`);
    end.hidden = eb.hidden = !l.length;
    const kn = passt.map(e => `<a class="btn btn-line" href="${root}formulare/einverstaendnis-${e[1]}.pdf" target="_blank" rel="noopener">${e[2]}</a>`).join('');
    if (kn && eb.dataset.l !== kn) {
      eb.dataset.l = kn; eb.querySelector('.erkl-b').innerHTML = kn;
      eb.querySelector('.pmu-t').textContent = passt.length > 1 ? 'Deine Einverständniserklärungen' : 'Deine Einverständniserklärung';
    }
    const html = 'Bitte lies dir vor deinem Termin noch die Einverständniserklärung durch: ' + l.join(', ');
    if (l.length && end.dataset.l !== html) { end.dataset.l = html; end.innerHTML = html; }
    ext.hidden = ![...svc.querySelectorAll('[aria-pressed=true]')].some(b => /auffüllen/.test(b.textContent));
    if (ext.hidden && extJa.getAttribute('aria-pressed') === 'true') setzeExt(false);
  };
  new MutationObserver(pruefen).observe(svc, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-pressed'] });
  pruefen();
})();
