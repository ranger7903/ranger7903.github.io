/* 받은 뒤 «여는 법» 안내 — 손님이 .exe·.zip 을 받는 순간 띄운다. 닫아도 왼쪽 아래 단추로 다시 볼 수 있다.
   윈도우가 막는 것은 고장이 아니라는 것과, 눌러야 할 자리를 그림으로 보여 준다. */
(function () {
  var EN = {
    h: 'Downloaded. Here is how to open it', hb: 'Downloading. When it finishes, open it like this',
    k: 'If the browser stops the file, choose <b>Keep</b> in its download list.',
    z: 'Open your <b>Downloads</b> folder, right-click <b class="f"></b>, choose <b>Extract All</b>, then double-click the program inside.',
    t: 'Blocked? How to open it',
    s: 'Windows stops programs it does not know yet. This is not an error. Two clicks and you are in.',
    a: 'Open your <b>Downloads</b> folder and double-click <b class="f"></b>.',
    b: 'When the blue window appears, click <b>More info</b>.',
    c: 'Click <b>Run anyway</b> at the bottom.',
    w1: 'Windows protected your PC', w2: 'Microsoft Defender SmartScreen prevented an unrecognized app from starting.',
    more: 'More info', run: 'Run anyway', no: 'Don’t run', x: 'Got it',
    n: '<b>No blue window, or no Run anyway button?</b> Right-click the file, choose <b>Properties</b>, tick <b>Unblock</b> at the bottom, click OK and open it again. On a work or school PC, ask the person who manages it. Still stuck? Write to <a href="mailto:ranger7903@nate.com">ranger7903@nate.com</a>.<br>Only do this for files you downloaded from valuestools.kr.'
  }, KO = {
    h: '받았습니다. 이렇게 여세요', hb: '받는 중입니다. 다 받으면 이렇게 여세요',
    k: '브라우저가 파일을 막으면, 받은 목록에서 <b>계속</b>(엣지는 <b>유지</b>)을 누릅니다.',
    z: '<b>다운로드</b> 폴더에 있는 이 파일을 오른쪽 단추로 눌러 <b>압축 풀기</b>를 한 다음, 안에 있는 프로그램을 두 번 누릅니다 — <b class="f"></b>',
    t: '설치가 막혔나요? 여는 법',
    s: '윈도우는 처음 보는 프로그램을 한 번 막습니다. 고장이 아닙니다. 두 번만 누르면 열립니다.',
    a: '<b>다운로드</b> 폴더에 있는 이 파일을 두 번 누릅니다 — <b class="f"></b>',
    b: '파란 창이 뜨면 <b>추가 정보</b>를 누릅니다.',
    c: '아래에 새로 생긴 <b>실행</b>을 누릅니다.',
    w1: 'Windows의 PC 보호', w2: 'Microsoft Defender SmartScreen에서 인식할 수 없는 앱의 시작을 차단했습니다.',
    more: '추가 정보', run: '실행', no: '실행 안 함', x: '알겠습니다',
    n: '<b>그래도 안 열리면</b> 파일을 오른쪽 단추로 눌러 <b>속성</b> → 맨 아래 <b>차단 해제</b>에 표시 → <b>확인</b>을 누르고 다시 여세요. 회사·학교 컴퓨터는 관리하시는 분께 물어보셔야 할 수도 있어요. 계속 안 되면 <a href="mailto:ranger7903@nate.com">ranger7903@nate.com</a> 으로 알려 주세요.<br>valuestools.kr 에서 받은 파일에만 이렇게 하세요.'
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
    '#og button{font:inherit;font-weight:700;background:#0B7A6E;color:#fff;border:0;border-radius:10px;padding:12px 26px;cursor:pointer}' +
    '#og small a{color:#0B7A6E}#og-t{position:fixed;left:16px;bottom:18px;z-index:9997;font:inherit;font-size:15px;font-weight:700;line-height:1.4;background:#0063B1;color:#fff;border:0;border-radius:12px;padding:12px 16px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.2)}@media(max-width:620px){#og-t{bottom:76px}}';
  function lang() { return (document.documentElement.lang || 'ko').slice(0, 2) === 'en' ? EN : KO; }
  function style() { if (!document.getElementById('og-c')) { var s = document.createElement('style'); s.id = 'og-c'; s.textContent = css; document.head.appendChild(s); } }
  function tab(file) {
    style(); var t = document.getElementById('og-t');
    if (!t) { t = document.createElement('button'); t.id = 'og-t'; t.type = 'button'; document.body.appendChild(t); }
    t.textContent = lang().t; t.onclick = function () { show(file, false); };
  }
  function show(file, busy) {
    var T = lang(), zip = /\.zip$/i.test(file);
    var old = document.getElementById('og-b'); if (old) old.remove();
    style();
    var b = document.createElement('div'); b.id = 'og-b';
    b.innerHTML = '<div id="og" role="dialog" aria-modal="true" aria-labelledby="og-h"><h2 id="og-h">' + (busy ? T.hb : T.h) + '</h2><p>' + T.s + '</p>' +
      '<p class="st"><span class="n">1</span>' + T.k + '</p><p class="st"><span class="n">2</span>' + (zip ? T.z : T.a) + '</p><div class="g"><div><p class="st"><span class="n">3</span>' + T.b + '</p>' +
      '<div class="w" aria-hidden="true"><i>' + T.w1 + '</i>' + T.w2 + '<span class="m hit">' + T.more + '</span><div class="k"><span>' + T.no + '</span></div></div></div>' +
      '<div><p class="st"><span class="n">4</span>' + T.c + '</p><div class="w" aria-hidden="true"><i>' + T.w1 + '</i>' + T.w2 +
      '<div class="k"><span class="hit">' + T.run + '</span><span>' + T.no + '</span></div></div></div></div><small>' + T.n + '</small><button type="button">' + T.x + '</button></div>';
    b.querySelector('.f').textContent = file;
    function close() { b.remove(); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    b.addEventListener('click', function (e) { if (e.target === b) close(); });
    b.querySelector('button').onclick = close; document.addEventListener('keydown', esc);
    document.body.appendChild(b); b.querySelector('button').focus({ preventScroll: true }); tab(file);
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[download]') : null;
    var f = a && (a.getAttribute('download') || a.getAttribute('href') || '');
    if (!f || !/\.(exe|zip)$/i.test(f)) return;
    f = f.split('/').pop(); try { f = decodeURIComponent(f); } catch (x) {}
    /* 화면이 조각을 다 모아 저장하는 것(blob)은 이미 다 받은 것, 곧은 주소는 이제 받기 시작한 것 */
    var busy = !/^blob:/.test(a.href || '');
    try { sessionStorage.setItem('og-f', f); } catch (x) {}
    setTimeout(function () { show(f, busy); }, 400);
  }, true);
  /* 받은 뒤 다른 쪽으로 옮겨 가도 단추는 남는다 */
  try { var was = sessionStorage.getItem('og-f'); if (was) tab(was); } catch (x) {}
})();
