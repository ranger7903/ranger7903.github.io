/* 밸류스 받는 길 — 한국어 쪽에서는 한글 이름, 영어 쪽에서는 영어 이름으로 설치파일이 받아지게 한다.
   큰 파일(direct)은 이름 붙여 주는 길(WAY)로 받고, 그 길이 안 되면 원래 주소로 바로 받는다.
   새 제품을 내면 N 에 한 줄(제품: [한글, 영어])만 더 넣는다. */
var VDL = (function(){
  var WAY = 'https://valuestools-dl.ranger7903.workers.dev', ok = false;
  var N = {
    merge:['밸류스 자료취합기','VALUES Data Merger'], formfill:['밸류스 서식채우기','VALUES Form Filler'], compare:['밸류스 명단대조기','VALUES List Compare'],
    settle:['밸류스 정산 대조기','VALUES Settlement Checker'], money:['밸류스 돈 맞추개','VALUES Money Matcher'], quick:['밸류스 빠른입력기','VALUES Quick Typer'],
    keeper:['밸류스 폴더지킴이','VALUES Folder Keeper'], garden:['밸류스 책상 위 정원','VALUES Desk Garden'], handwrite:['밸류스 마음 서랍','VALUES Heart Drawer'],
    pdfkit:['밸류스 PDF 반짇고리','VALUES PDF Mending Kit'], crayon:['밸류스 캡처 색연필','VALUES Capture Crayons'], register:['밸류스 계산대','VALUES Counter'],
    reservation:['밸류스 예약수첩','VALUES Booking Notebook'], button:['밸류스 단추','VALUES Button'], garifile:['밸류스 가려서 보내기 파일판','VALUES Send Safely (Files)'],
    translator:['밸류스 통역책상','VALUES Interpreter Desk'], pdfgrab:['밸류스 표 뽑개','VALUES Table Grabber'], moahwp:['밸류스 한글 모아담기','VALUES Korean Form Gatherer'],
    gongmun:['밸류스 공문 검사개','VALUES Official Letter Checker'], bisu:['밸류스 자동화 비서','VALUES Automation Assistant'], hoeuirok:['밸류스 회의록 만들개','VALUES Minutes Maker'],
    shorts:['밸류스 쇼츠공장','VALUES Shorts Factory'], proofbox:['밸류스 작업 증거 상자','VALUES Proof Box'], songfactory:['밸류스 노래 공장','VALUES Song Factory'],
    stampcut:['밸류스 도장 오리개','VALUES Stamp Cutter'], scanlike:['밸류스 스캔한 것처럼','VALUES Scan Like'], transcribe:['밸류스 회의록(번역)','VALUES Scribe'],
    doccompare:['밸류스 문서 견주기','VALUES Doc Compare'], docbundle:['밸류스 서류 묶음','VALUES Doc Bundle'], idcard:['밸류스 사원증 만들기','VALUES ID Card Maker'],
    imposer:['밸류스 쪽 앉히기','VALUES Imposer'], cctv:['밸류스 CCTV','VALUES CCTV'], translate:['밸류스 번역기','VALUES Translator'],
    player:['밸류스 플레이어','VALUES Player'], player_phone:['밸류스 플레이어 안드로이드','VALUES Player for Android'], translate_phone:['밸류스 번역기 안드로이드','VALUES Translator for Android'], player_phone_any:['밸류스 플레이어 안드로이드 (아무 전화기나)','VALUES Player for Android (any phone)'],
    subtitle:['밸류스 자막 뽑개','VALUES Subtitle Grabber'], encoder:['밸류스 인코더','VALUES Encoder'], eraser:['밸류스 자막 지우기','VALUES Subtitle Eraser'],
    voiceclean:['밸류스 목소리 다듬기','VALUES Voice Cleaner'],    videotrim:['밸류스 영상 다듬기','VALUES Video Trimmer'], voice:['밸류스 말로 쓰기','VALUES Voice Typing'],    tablegrabber:['밸류스 표 뽑개','VALUES Table Grabber'],    undobox:['밸류스 되돌리기 상자','VALUES Undo Box'], paperbox:['밸류스 서류 보관함','VALUES Paper Box'], photoenhance:['밸류스 사진 화질','VALUES Photo Enhancer'],    consign:['밸류스 위탁 장부','VALUES Consignment'],    messages:['밸류스 문자 인쇄','VALUES Message Print'],    pdfaccess:['밸류스 PDF 접근성','VALUES PDF Access'],    flooring:['밸류스 바닥재 수량','VALUES Flooring'],    maker:['밸류스 공방 장부','VALUES Maker'],    mailarchive:['밸류스 메일 보관함','VALUES Mail Archive'],    waiverdesk:['밸류스 동의서 받기','VALUES Waiver Desk'],    photoalbum:['밸류스 사진 앨범','VALUES Photo Album'], embroidery:['밸류스 자수 도안','VALUES Embroidery Maker'], quilt:['밸류스 퀼트 도안','VALUES Quilt Design'], nutrition:['밸류스 영양 성분표','VALUES Nutrition Label'], takeoff:['밸류스 도면 수량','VALUES Takeoff'], garage:['밸류스 정비소','VALUES Garage'], homeinspect:['밸류스 집 점검 보고서','VALUES Home Inspection'], lesson:['밸류스 레슨 수첩','VALUES Lesson Book'],    label:['밸류스 라벨','VALUES Label'], photocull:['밸류스 사진 고르기','VALUES Photo Cull'], puzzlebook:['밸류스 퍼즐 책','VALUES Puzzle Book'], editor:['밸류스 영상 편집기','VALUES Video Editor']
  };
  function lang(){ return /^ko/i.test(document.documentElement.lang||'') ? 'ko' : 'en'; }
  function name(slug, f, l){
    l = l || lang(); var w = N[slug], s = (f && f.saveAs) || '';
    if(!w) return s || slug;
    var ext = (/\.(exe|zip|apk)$/i.exec(s) || ['.exe'])[0].toLowerCase();
    var v = (/v?(\d+\.\d+(?:\.\d+)*)/.exec(String((f && f.version) || '').replace(/^\d{4}-\d\d-\d\d/,'')) || [])[1];
    return w[l==='ko'?0:1] + (ext==='.exe' ? (l==='ko'?' 설치':' Setup') : '') + (v ? ' ('+v+')' : '') + ext;
  }
  function url(slug, f, l){
    var m = f && /\/releases\/download\/([\w.-]+)\/([\w.-]+)$/.exec(f.direct || '');
    return (ok && m) ? WAY+'/f/'+m[1]+'/'+m[2]+'?n='+encodeURIComponent(name(slug, f, l)) : (f && f.direct);
  }
  function go(slug, f, l){
    var a = document.createElement('a'); a.href = url(slug, f, l); a.setAttribute('download', name(slug, f, l));
    document.body.appendChild(a); a.click(); setTimeout(function(){ a.remove(); }, 1000);
  }
  var ready = !WAY ? Promise.resolve() : fetch(WAY+'/health', {cache:'no-store'}).then(function(r){ return r.text(); }).then(function(t){ ok = (t==='ok'); }).catch(function(){});
  ready = Promise.race([ready, new Promise(function(r){ setTimeout(r, 2500); })]);
  /* 받을 단추(a[data-dl])의 주소를 이름 붙이는 길로 바꿔 준다 — 안 되면 원래 주소 그대로 */
  function wire(a, slug, f, l){ function set(){ a.href = url(slug, f, l); a.setAttribute('download', name(slug, f, l)); } set(); ready.then(set); }
  /* 쪽 안에 원래 주소로 적어 둔 내려받기 고리도, 누르는 순간 보고 있는 말의 이름으로 바꿔 준다 */
  document.addEventListener('click', function(e){
    var x = e.target.closest && e.target.closest('a[href*="/releases/download/"]'); if(!x || !ok || x.href.indexOf(WAY)===0) return;
    var file = x.href.split('/').pop().split('?')[0], k = /Translator-Android/.test(file) ? 'translate_phone' : /Android/.test(file) ? (/any-phone/.test(file) ? 'player_phone_any' : 'player_phone') : ''; if(!k) return;
    x.href = url(k, { direct:x.href, saveAs:file, version:(/\d+\.\d+\.\d+/.exec(file)||[''])[0] });
  }, true);
  return { name:name, url:url, go:go, ready:ready, wire:wire, has:function(f){ return !!(f && (f.direct || (f.parts && f.parts.length))); } };
})();
