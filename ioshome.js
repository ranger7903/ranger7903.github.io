/* 아이폰·아이패드에서만: 홈 화면에 추가하라는 안내. 사파리는 한동안 안 연 홈페이지의 저장 자료를 지울 수 있는데, 홈 화면에 추가한 것은 그 규칙에서 빠진다. */
(function () {
  var ua = navigator.userAgent || '';
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  if (!ios) return;
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); } catch (e) {}
  if (navigator.standalone === true || matchMedia('(display-mode: standalone)').matches) return;
  var KEY = 'values_ioshome_closed';
  try { if (Date.now() - Number(localStorage.getItem(KEY) || 0) < 14 * 864e5) return; } catch (e) {}
  var inapp = /KAKAOTALK|NAVER|FBAN|FBAV|Instagram|Line\//i.test(ua);
  var save = /(rentproof|memocard|drawer|cosme)/.test(location.pathname);
  var box = document.createElement('aside');
  box.id = 'ioshome';
  box.style.cssText = 'position:relative;box-sizing:border-box;max-width:640px;margin:10px auto;padding:14px 48px 14px 16px;width:calc(100% - 24px);background:#E8F4F1;border:1px solid #9CCFC4;border-radius:14px;color:#14312B;font:14.5px/1.5 -apple-system,"Apple SD Gothic Neo",sans-serif;text-align:left;word-break:keep-all';
  function ko() {
    try { if (typeof lang === 'string') return lang === 'ko'; } catch (e) {}
    return document.documentElement.lang === 'ko';
  }
  var last = null;
  function draw() {
    var k = ko(); if (k === last) return; last = k;
    box.innerHTML = k
      ? '<b>📌 아이폰에서는 홈 화면에 추가해서 쓰세요</b><br>한동안 안 열면 아이폰이 여기 저장한 것을 지울 수 있어요. 홈 화면에 추가해 거기서 열면 안전해요.<br>' +
        (inapp ? '먼저 이 주소를 <b>사파리</b>에서 열어 주세요. 그다음 ' : '') +
        '<b>공유 단추</b>(네모에서 화살표가 위로 나온 그림. 안 보이면 ··· 안에 있어요) → <b>홈 화면에 추가</b>' +
        '<br><small>여기 이미 저장한 것은 홈 화면 쪽으로 저절로 옮겨지지 않아요.' + (save ? ' 있으면 먼저 파일로 저장해 두세요.' : '') + '</small>'
      : '<b>📌 On iPhone, add this to your Home Screen</b><br>Otherwise iPhone may delete what you saved here if you don’t open it for a while.<br>' +
        (inapp ? 'First open this page in <b>Safari</b>. Then tap ' : 'Tap ') +
        '<b>Share</b> (it may be inside ···) → <b>Add to Home Screen</b>' +
        '<br><small>Saved items don’t move over by themselves.' + (save ? ' Save them to a file first.' : '') + '</small>';
    var x = document.createElement('button');
    x.type = 'button'; x.textContent = '✕';
    x.setAttribute('aria-label', k ? '안내 닫기' : 'Close');
    x.style.cssText = 'position:absolute;top:4px;right:4px;width:44px;height:44px;min-width:0;margin:0;padding:0;border:0;background:none;color:#14312B;font-size:18px;line-height:44px;box-shadow:none';
    x.onclick = function () { try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {} box.remove(); };
    box.appendChild(x);
  }
  draw();
  document.body.insertBefore(box, document.body.firstChild);
  document.addEventListener('click', function () { setTimeout(draw, 60); });
})();
