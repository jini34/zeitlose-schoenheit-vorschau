/* Wimpern-Test "Was passt am besten zu mir?"
   Läuft nur im Browser, es wird nichts gespeichert oder verschickt. Erst ein Klick auf den
   Termin-Knopf öffnet WhatsApp mit dem Ergebnis. Preise hier und in build/leistungen_daten.py pflegen. */
(() => {
  const SETS = [
    { id: 'eins-zu-eins', name: '1:1 Technik', preis: '119 €', text: 'Auf jede deiner Wimpern kommt genau eine Extension. Das wirkt wie frisch getuscht und bleibt ganz natürlich.' },
    { id: 'softvolumen', name: 'Softvolumen', preis: '129 €', text: 'Kleine, leichte Fächer machen deinen Wimpernkranz dichter. Es bleibt weich und natürlich, hat aber mehr Fülle als 1:1.' },
    { id: 'volumen', name: 'Volumen', preis: '139 €', text: 'Feine Fächer geben dir einen vollen, ausdrucksstarken Blick. Man darf sehen, dass deine Wimpern gemacht sind.' },
    { id: 'megavolumen', name: 'Megavolumen', preis: '159 €', text: 'Große Fächer aus hauchfeinen Wimpern. Der dichteste Look, richtig glamourös und nicht zu übersehen.' }
  ];
  const LIFT = { id: 'lifting', name: 'Lash Lifting', preis: '80 €, als Korean Lash Lift 89 €', text: 'Beim Lifting bekommen deine eigenen Wimpern einen schönen Schwung. Ganz ohne Extensions und ohne Auffüllen.' };
  const FRAGEN = [
    { f: 'Magst du es lieber natürlich oder auffällig?', a: [
      ['Ganz natürlich, es soll keiner merken', 0], ['Natürlich, aber etwas voller', 1], ['Voll, man darf es ruhig sehen', 2], ['Richtig auffällig und dicht', 3]] },
    { f: 'Wie sind deine eigenen Wimpern?', a: [
      ['Dicht und kräftig', 'dicht'], ['Ganz normal', 'normal'], ['Eher fein oder wenige', 'fein'], ['Das weiß ich nicht genau', 'unklar']] },
    { f: 'Wie schminkst du deine Augen im Alltag?', a: [
      ['Am liebsten gar nicht', 0], ['Nur ein bisschen Mascara', 1], ['Mascara und Lidstrich', 2], ['Ich liebe das volle Programm', 3]] },
    { f: 'Wann möchtest du deine Wimpern tragen?', a: [
      ['Jeden Tag, ganz unkompliziert', 0], ['Im Alltag und zum Ausgehen', 1], ['Für einen besonderen Anlass', 2], ['Immer, ich bin gern gestylt', 3]] },
    { f: 'Extensions werden nach 2 bis 3,5 Wochen aufgefüllt. Passt das für dich?', a: [
      ['Ja, das mache ich gern', 'ja'], ['Ja, wenn es sich lohnt', 'ja'], ['Lieber etwas ohne Auffüllen', 'nein']] }
  ];

  const auswerten = w => {
    const [look, eigene, schminke, wann, auff] = w;
    if (auff === 'nein') return {
      set: LIFT, stufe: -1,
      warum: look >= 2 ? 'Du möchtest lieber nichts auffüllen lassen. Dann ist ein Lifting der beste Anfang. So voll wie mit Extensions wird es damit nicht, das sage ich dir ganz ehrlich.'
                       : 'Du magst es unkompliziert und möchtest nichts auffüllen lassen. Dafür ist ein Lifting perfekt.' };
    /* Der gewünschte Look zählt am meisten, der Rest verschiebt höchstens um eine Stufe */
    let p = look * .5 + schminke * .25 + wann * .25;
    if (eigene === 'fein' && look < 2) p += .4;
    if (eigene === 'dicht' && look < 2) p -= .2;
    const i = Math.max(0, look - 1, Math.min(3, look + 1, Math.round(p)));
    const warum = [
      ['Du magst es am liebsten natürlich.', 'Du magst es natürlich, aber mit etwas mehr Fülle.', 'Du magst es voll und ausdrucksstark.', 'Du magst es richtig auffällig.'][look]];
    if (eigene === 'fein') warum.push(i >= 2 ? 'Weil deine Wimpern eher fein sind, schaue ich mir vorher genau an, wie viel sie gut tragen können.' : i === 1 ? 'Weil deine Wimpern eher fein sind, bringen dir kleine Fächer mehr Dichte.' : 'Weil deine Wimpern eher fein sind, wähle ich besonders leichte Extensions.');
    else if (eigene === 'dicht' && i === 0) warum.push('Deine Wimpern sind schon schön dicht, da reicht oft eine einzelne Extension pro Wimper.');
    else if (eigene === 'unklar') warum.push('Wie deine eigenen Wimpern sind, schaue ich mir bei der Beratung in Ruhe an.');
    return { set: SETS[i], stufe: i, warum: warum.join(' ') };
  };

  document.querySelectorAll('[data-wimpern-finder]').forEach(box => {
    const p = box.dataset.p || '';
    let w = [], n = 0;
    const fokus = () => { const h = box.querySelector('h3'); h.focus({ preventScroll: true }); };
    const frage = erst => {
      const q = FRAGEN[n];
      box.innerHTML = `<div class="wf-top"><span>Frage ${n + 1} von ${FRAGEN.length}</span><div class="wf-bar" aria-hidden="true"><i style="width:${n / FRAGEN.length * 100}%"></i></div></div>
        <div class="wf-in"><h3 tabindex="-1">${q.f}</h3><div class="wf-a">${q.a.map(([t], i) => `<button type="button" data-i="${i}"${w[n] && w[n].i === i ? ' class="on"' : ''}>${t}</button>`).join('')}</div>
        ${n ? '<button type="button" class="wf-back">Eine Frage zurück</button>' : ''}</div>`;
      const balken = box.querySelector('.wf-bar i'), weite = (n + 1) / FRAGEN.length * 100 + '%';
      requestAnimationFrame(() => requestAnimationFrame(() => { balken.style.width = weite; }));
      if (!erst) fokus();
    };
    const ergebnis = () => {
      const { set, stufe, warum } = auswerten(w.map(x => x.v));
      const wa = 'https://wa.me/436604912003?text=' + encodeURIComponent(`Hallo Amra, ich habe auf deiner Webseite den Test gemacht, welche Wimpern zu mir passen. Mein Ergebnis: ${set.name}. Ich hätte gern einen Termin. Magst du mich anrufen, damit wir ihn gemeinsam ausmachen?`);
      const mehr = stufe < 0 ? 'services/wimpernlifting/' : `services/wimpernverlaengerung/#${set.id}`;
      box.innerHTML = `<div class="wf-in wf-e"><small>Das passt zu dir</small><h3 tabindex="-1">${set.name}</h3>
        ${stufe < 0 ? '' : `<img src="${p}img/wimpern/${set.id}.svg" alt="" width="260" height="128"><div class="wf-sk" aria-hidden="true"><span>natürlich</span>${SETS.map((_, i) => `<i${i === stufe ? ' class="on"' : ''}></i>`).join('')}<span>auffällig</span></div>`}
        <p class="wf-w">${warum}</p><p>${set.text}</p><b>${set.preis}</b>
        <div class="wf-b"><a class="btn btn-champ" href="${wa}" target="_blank" rel="noopener">Termin anfragen</a><a class="btn btn-line" href="${p}${mehr}">Mehr dazu</a></div>
        <p class="wf-n">Das ist eine erste Orientierung. Was wirklich zu deinen Wimpern passt, schaue ich mir bei der Beratung genau an.</p>
        <button type="button" class="wf-back" data-neu>Noch einmal von vorn</button></div>`;
      fokus();
    };
    box.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.hasAttribute('data-neu')) { w = []; n = 0; return frage(); }
      if (b.classList.contains('wf-back')) { n--; return frage(); }
      const i = +b.dataset.i;
      w[n] = { i, v: FRAGEN[n].a[i][1] };
      ++n < FRAGEN.length ? frage() : ergebnis();
    });
    frage(true);
  });
})();
