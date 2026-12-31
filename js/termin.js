/* Terminanfrage auf den Unterseiten: dasselbe Formular wie auf der Startseite.
   Jeder Knopf mit data-book öffnet es, data-svc wählt die Leistung vor.
   Ohne JavaScript führt der Knopf zur Startseite (#termin). */
(() => {
  const root = (document.currentScript && document.currentScript.dataset.root) || '';
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  if (!$('#bk')) document.body.insertAdjacentHTML('beforeend', `<div id="bk" aria-hidden="true">
 <div class="shade" data-close></div>
 <div class="bx" role="dialog" aria-modal="true" aria-labelledby="bkt">
  <div class="bxh"><h3 id="bkt">Termin <em>anfragen</em></h3><button class="x" data-close aria-label="Schließen">×</button></div>
  <div id="bkform-wrap">
   <p class="lbl">Wofür interessierst du dich?</p><p class="chips-h">Du kannst auch mehrere Behandlungen antippen.</p>
   <div class="chips" id="svc"></div>
   <p class="lbl">An welchen Tagen passt es dir?</p><p class="chips-h">Du kannst auch mehrere Tage antippen.</p>
   <div class="chips" id="days"></div>
   <p class="lbl">Und zu welcher Zeit?</p>
   <div class="chips" id="when"></div>
   <form class="form" id="bkform" novalidate>
    <label>Vor- und Nachname*<input id="fn" autocomplete="name"></label>
    <label>Telefon*<input id="fp" type="tel" autocomplete="tel" inputmode="tel"></label>
    <label class="full">Deine Frage oder dein Wunsch (optional)<textarea id="fm" placeholder="z. B. Ich hätte gern natürlichere Brauen"></textarea></label>
    <label class="chk full"><input type="checkbox" id="fc"><span>Ich bin einverstanden, dass meine Angaben per WhatsApp an Amra gehen und sie mich für den Termin anruft. Mehr dazu im <a href="${root}datenschutzerklaerung/" target="_blank">Datenschutz</a>.*</span></label>
    <div class="err full" id="ferr" aria-live="polite"></div>
    <button class="btn btn-bronze full" type="submit">Weiter zu WhatsApp</button>
    <p class="demo full">WhatsApp öffnet sich mit deiner fertigen Nachricht. Du musst dort nur noch auf Senden tippen.</p>
   </form>
  </div>
  <div class="done" id="done" hidden><h4 id="doneh" tabindex="-1">Fast geschafft</h4><p>Tippe in WhatsApp noch auf <b>Senden</b>, dann ist deine Anfrage bei mir. Ich rufe dich an und wir machen gemeinsam einen Termin aus.</p><div class="done-b"><a class="btn btn-champ" id="wago" target="_blank" rel="noopener">WhatsApp noch einmal öffnen</a><a class="btn btn-line" href="tel:+436604912003">Lieber anrufen</a></div></div>
 </div>
</div>`);

  const bk = $('#bk'); let svc = '', when = '', days = '';
  const chips = (id, list, set, mehr) => {
    const el = $(id);
    el.innerHTML = list.map(t => t[0] === '#' ? `<span class="chips-g">${t.slice(1)}</span>` : `<button type="button" aria-pressed="false">${t}</button>`).join('');
    el.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (mehr) {
        b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
        return set([...el.querySelectorAll('[aria-pressed=true]')].map(x => x.textContent).join(', '));
      }
      el.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      set(b.textContent);
    });
  };
  chips('#svc', ['#Permanent Make-up', 'Powder Brows', 'Lippenpigmentierung', 'Wimpernkranzverdichtung', 'Permanent Make-up Korrektur', '#Lifting', 'Brow Lifting', 'Brow Lifting Deluxe', 'Lash Lifting', 'Korean Lash Lift', '#Farbe und Form', 'Henna Brows', 'Fadentechnik', 'Augenbrauen färben', 'Wimpern färben', '#Wimpern-Extensions', 'Wimpernverlängerung', 'Wimpern auffüllen', '#Noch unsicher?', 'Erst mal beraten lassen'], t => svc = t, true);
  chips('#days', ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'], t => days = t, true);
  chips('#when', ['Vormittag', 'Nachmittag', 'Abend', 'Egal'], t => when = t);

  const open = s => {
    bk.classList.add('open'); bk.setAttribute('aria-hidden', 'false');
    $('#bkform-wrap').hidden = false; $('#done').hidden = true;
    if (s) {
      const box = $('#svc'), wahl = s.split('|');   // mehrere Behandlungen: "A|B"
      wahl.filter(t => ![...box.children].some(b => b.textContent === t)).forEach(t => box.insertAdjacentHTML('afterbegin', `<button type="button" aria-pressed="false">${t}</button>`));
      svc = wahl.join(', '); $$('#svc button').forEach(b => b.setAttribute('aria-pressed', wahl.includes(b.textContent)));
    }
    {const x=$('#bk .bx');x.tabIndex=-1;x.style.outline='none';x.scrollTop=0;setTimeout(()=>x.focus({preventScroll:true}),300)};
  };
  const close = () => { bk.classList.remove('open'); bk.setAttribute('aria-hidden', 'true'); };

  document.addEventListener('click', e => {
    const a = e.target.closest('[data-book]'); if (!a) return;
    e.preventDefault();
    const nav = $('#nav'), burger = $('#burger');
    if (nav) nav.classList.remove('open');
    document.body.classList.remove('menu');
    if (burger) burger.setAttribute('aria-expanded', 'false');
    open(a.dataset.svc);
  });
  bk.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  $('#bkform').addEventListener('submit', e => {
    e.preventDefault();
    const err = !$('#fn').value.trim() ? 'Bitte gib deinen Namen an.'
      : $('#fp').value.replace(/\D/g, '').length < 6 ? 'Bitte gib deine Telefonnummer an, damit ich dich erreiche.'
      : !$('#fc').checked ? 'Bitte bestätige noch die Einwilligung.' : '';
    $('#ferr').textContent = err; if (err) return;
    const v = id => $(id).value.trim(), line = (k, t) => t ? `${k}: ${t}\n` : '';
    const url = 'https://wa.me/436604912003?text=' + encodeURIComponent('Hallo Amra, ich möchte gern einen Termin anfragen.\n\n'
      + line('Name', v('#fn')) + line('Telefon', v('#fp')) + line('Interesse', svc) + line('Tage', days) + line('Uhrzeit', when) + line('Mein Wunsch', v('#fm'))
      + '\nBitte ruf mich an, damit wir gemeinsam einen Termin ausmachen können.');
    $('#wago').href = url; $('#bkform-wrap').hidden = true; $('#done').hidden = false; $('#doneh').focus();
    const w = window.open(url, '_blank'); if (w) w.opener = null; else location.href = url;
  });
})();
