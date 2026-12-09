(function(){
  'use strict';
  var header=document.querySelector('.site-header');
  if(!header)return;
  function syncHeight(){document.documentElement.style.setProperty('--navigation-offset',Math.ceil(header.getBoundingClientRect().height)+'px');}
  function syncScroll(){header.classList.toggle('has-scrolled',window.scrollY>8);}
  syncHeight();syncScroll();
  if(window.ResizeObserver){new ResizeObserver(syncHeight).observe(header);}
  window.addEventListener('resize',syncHeight,{passive:true});
  window.addEventListener('scroll',syncScroll,{passive:true});
  window.addEventListener('load',syncHeight,{once:true});
}());
