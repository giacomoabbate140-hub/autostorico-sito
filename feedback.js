/* Blocco finale "Ti è piaciuto il servizio?": recensione su Google o condivisione con un amico */
(function () {
  var REVIEW = 'https://search.google.com/local/writereview?placeid=ChIJozt8ZOboGRMRqjKZ6SlLCsA';
  var SHARE = 'https://wa.me/?text=' + encodeURIComponent('Ti consiglio il Centro Revisione Abbate e Figli a Palermo: prenoti online e controlli la scadenza della revisione. https://abbaterevisioniauto.it');
  var css = '.feedback{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin:34px 0 0;padding:20px 22px;border:1px solid #3d5566;border-radius:14px;background:#0e1c27}' +
    '.feedback .fb-text b{display:block;font-size:21px;font-style:italic}.feedback .fb-text span{color:#b9c8d4;font-size:15.5px}' +
    '.feedback .fb-actions{display:flex;flex-wrap:wrap;gap:12px}' +
    '.feedback .fb-actions a{display:inline-flex;align-items:center;justify-content:center;padding:13px 18px;border:2px solid #ffc400;border-radius:8px;color:#ffc400;font-weight:900;text-decoration:none}' +
    '.feedback .fb-actions a.fb-main{background:#ffc400;color:#06131d}.feedback .fb-actions a:hover{filter:brightness(1.08)}' +
    '@media(max-width:760px){.feedback{flex-direction:column;align-items:stretch}.feedback .fb-actions>a{flex:1 1 100%}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var host = document.querySelector('main .wrap') || document.querySelector('main');
  if (!host) return;
  var box = document.createElement('div'); box.className = 'feedback';
  box.innerHTML = '<div class="fb-text"><b>Ti è piaciuto il servizio?</b><span>Una recensione ci aiuta tantissimo: bastano 30 secondi.</span></div>' +
    '<div class="fb-actions"><a class="fb-main" href="' + REVIEW + '" target="_blank" rel="noopener noreferrer">⭐ Lascia una recensione</a>' +
    '<a href="' + SHARE + '" target="_blank" rel="noopener noreferrer">👍 Consigliaci a un amico</a></div>';
  host.appendChild(box);
})();
