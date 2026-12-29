/* 제품 쪽: 손님 말에 맞는 쪽 하나만 보이기. 앞(영어) — <hr> — 뒤(한국어). 고른 말은 ?lang=ko|en 으로 바꾼다. */
(function(){
  var box=document.querySelector('.shell'); if(!box) return;
  var hr=null, kids=[].slice.call(box.children);
  for(var i=0;i<kids.length;i++) if(kids[i].tagName==='HR'){hr=i;break;}
  if(hr===null) return;
  var q=/[?&]lang=(ko|en)/.exec(location.search), r=document.referrer||'', lang;
  if(q) lang=q[1];
  else if(/\/(en|[^\/]*-en)\.html/.test(r)) lang='en';
  else lang=/^ko/i.test((navigator.languages&&navigator.languages[0])||navigator.language||'')?'ko':'en';
  var en=[], ko=[], brand=box.querySelector('a.brand');
  kids.forEach(function(k,n){ if(k===brand||k.tagName==='SCRIPT'||n===hr) return; (n<hr?en:ko).push(k); });
  var bar=document.createElement('p'), a=document.createElement('a'); bar.className='note'; bar.appendChild(a);
  bar.style.cssText='float:right;margin:0'; a.style.cssText='display:inline-block;padding:10px 0'; a.href='#';
  if(brand) brand.parentNode.insertBefore(bar,brand); else box.insertBefore(bar,box.firstChild);
  function show(l){
    lang=l; en.forEach(function(k){k.hidden=l==='ko';k.style.display=l==='ko'?'none':'';});
    ko.forEach(function(k){k.hidden=l!=='ko';k.style.display=l!=='ko'?'none':'';});
    kids[hr].style.display='none'; document.documentElement.lang=l;
    a.textContent=l==='ko'?'English':'한국어'; a.lang=l==='ko'?'en':'ko';
    if(brand){ brand.textContent=l==='ko'?'밸류스':'VALUES'; brand.setAttribute('href',l==='ko'?'index.html':'en.html'); }
    ko.concat(en).forEach(function(k){ [].forEach.call(k.tagName==='A'?[k]:k.querySelectorAll('a'),function(x){
      var h=x.getAttribute('href'); if(/^player(-phone)?\.html/.test(h||'')) x.setAttribute('href',h.split('?')[0]+'?lang='+l); }); });
  }
  a.addEventListener('click',function(e){ e.preventDefault(); show(lang==='ko'?'en':'ko');
    try{history.replaceState(null,'',location.pathname+'?lang='+lang+location.hash);}catch(_){} window.scrollTo(0,0); });
  show(lang);
})();
