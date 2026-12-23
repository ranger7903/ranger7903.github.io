/* 받은 뒤 «여는 법» 안내 — 손님이 .exe 를 받는 순간 띄운다.
   윈도우가 막는 것은 고장이 아니라는 것과, 눌러야 할 자리를 그림으로 보여 준다. */
(function () {
  var en = (document.documentElement.lang || 'ko').slice(0, 2) === 'en';
  var T = en ? {
    h: 'Downloaded. Here is how to open it',
    s: 'Windows stops programs it does not know yet. This is not an error. Two clicks and you are in.',
    a: 'Open your <b>Downloads</b> folder and double-click <b class="f"></b>.',
    b: 'When the blue window appears, click <b>More info</b>.',
    c: 'Click <b>Run anyway</b> at the bottom.',
    w1: 'Windows protected your PC', w2: 'Microsoft Defender SmartScreen prevented an unrecognized app from starting.',
    more: 'More info', run: 'Run anyway', no: 'Don’t run', x: 'Got it',
    n: 'If the browser says the file is not commonly downloaded, choose <b>Keep</b>. Only do this for files you downloaded from valuestools.kr.'
  } : {
    h: '받았습니다. 이렇게 여세요',
    s: '윈도우는 처음 보는 프로그램을 한 번 막습니다. 고장이 아닙니다. 두 번만 누르면 열립니다.',
    a: '<b>다운로드</b> 폴더에 있는 이 파일을 두 번 누릅니다 — <b class="f"></b>',
    b: '파란 창이 뜨면 <b>추가 정보</b>를 누릅니다.',
    c: '아래에 새로 생긴 <b>실행</b>을 누릅니다.',
    w1: 'Windows의 PC 보호', w2: 'Microsoft Defender SmartScreen에서 인식할 수 없는 앱의 시작을 차단했습니다.',
    more: '추가 정보', run: '실행', no: '실행 안 함', x: '알겠습니다',
    n: '브라우저가 «일반적으로 다운로드되지 않는 파일»이라고 하면 <b>계속</b>(엣지는 <b>유지</b>)을 누르세요. valuestools.kr 에서 받은 파일에만 이렇게 하세요.'
  };
  var css = '#og-b{position:fixed;inset:0;background:rgba(20,30,28,.5);z-index:9999;display:flex;align-items:center;justify-content:center;padding:14px}' +
    '#og{background:#fff;color:#1d2a28;border-radius:16px;max-width:760px;width:100%;max-height:94vh;overflow:auto;padding:24px 26px;box-sizing:border-box;font-size:16px;line-height:1.65}' +
    '#og h2{margin:0 0 6px;font-size:22px;line-height:1.35;color:#0B7A6E}#og p{margin:0 0 14px}' +
    '#og .g{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:0 0 14px}@media(max-width:620px){#og .g{grid-template-columns:1fr}}' +
    '#og .n{display:inline-flex;width:26px;height:26px;border-radius:50%;background:#0B7A6E;color:#fff;font-weight:700;font-size:15px;align-items:center;justify-content:center;margin-right:8px}' +
    '#og .st{margin:0 0 8px}#og .w{background:#0063B1;color:#fff;padding:16px;min-height:178px;display:flex;flex-direction:column;box-sizing:border-box;font-size:13px;line-height:1.5}' +
    '#og .w i{font-style:normal;font-size:19px;margin-bottom:8px}#og .w .k{margin-top:auto;text-align:right}' +
    '#og .w .k span{display:inline-block;background:#fff;color:#111;padding:6px 14px;margin-left:8px}' +
    '#og .hit{outline:3px solid #FFD400;outline-offset:3px;font-weight:700}#og .m{align-self:flex-start;text-decoration:underline;margin-top:6px}' +
    '#og small{display:block;font-size:14px;line-height:1.6;color:#55625f;margin:0 0 16px}' +
    '#og button{font:inherit;font-weight:700;background:#0B7A6E;color:#fff;border:0;border-radius:10px;padding:12px 26px;cursor:pointer}';
  function show(file) {
    var old = document.getElementById('og-b'); if (old) old.remove();
    if (!document.getElementById('og-c')) { var s = document.createElement('style'); s.id = 'og-c'; s.textContent = css; document.head.appendChild(s); }
    var b = document.createElement('div'); b.id = 'og-b';
    b.innerHTML = '<div id="og" role="dialog" aria-modal="true" aria-labelledby="og-h"><h2 id="og-h">' + T.h + '</h2><p>' + T.s + '</p>' +
      '<p class="st"><span class="n">1</span>' + T.a + '</p><div class="g"><div><p class="st"><span class="n">2</span>' + T.b + '</p>' +
      '<div class="w" aria-hidden="true"><i>' + T.w1 + '</i>' + T.w2 + '<span class="m hit">' + T.more + '</span><div class="k"><span>' + T.no + '</span></div></div></div>' +
      '<div><p class="st"><span class="n">3</span>' + T.c + '</p><div class="w" aria-hidden="true"><i>' + T.w1 + '</i>' + T.w2 +
      '<div class="k"><span class="hit">' + T.run + '</span><span>' + T.no + '</span></div></div></div></div><small>' + T.n + '</small><button type="button">' + T.x + '</button></div>';
    b.querySelector('.f').textContent = file;
    function close() { b.remove(); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    b.addEventListener('click', function (e) { if (e.target === b) close(); });
    b.querySelector('button').onclick = close; document.addEventListener('keydown', esc);
    document.body.appendChild(b); b.querySelector('button').focus();
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[download]') : null;
    var f = a && (a.getAttribute('download') || a.getAttribute('href') || '');
    if (f && /\.exe$/i.test(f)) setTimeout(function () { show(decodeURIComponent(f.split('/').pop())); }, 400);
  }, true);
})();
