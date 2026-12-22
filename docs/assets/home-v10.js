/* 메인 v10(2026-12-22): OY-RALS처럼 '/' 키로 검색창에 바로 들어간다.
   글을 쓰는 중(입력칸·창)에는 가로채지 않고, 처음 열 때는 아무 데도 포커스하지 않는다(맨 위에서 열기 #187 유지). */
(function(){
  'use strict';
  function ready(fn){if(document.readyState!=='loading')fn();else document.addEventListener('DOMContentLoaded',fn)}
  ready(function(){
    var input=document.getElementById('keyword'),form=document.getElementById('searchForm');
    if(!input||!form)return;
    input.setAttribute('aria-keyshortcuts','/');
    if(!form.querySelector('.h10-kbd')){
      var k=document.createElement('kbd');k.className='h10-kbd';k.setAttribute('aria-hidden','true');k.title="'/' 키로 검색창 바로 가기";k.textContent='/';
      var btn=form.querySelector('button[type="submit"]');form.insertBefore(k,btn||null);
    }
    document.addEventListener('keydown',function(e){
      if(e.key!=='/'||e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;
      var t=e.target,tag=t&&t.tagName;
      if(t&&(t.isContentEditable||tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT'))return;
      if(document.querySelector('dialog[open]'))return;
      e.preventDefault();
      input.focus();input.select();
    });
  });
})();
