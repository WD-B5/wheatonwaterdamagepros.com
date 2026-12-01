(function(){
  var hd=document.getElementById('top');if(!hd)return;
  var b=hd.querySelector('.burger');if(!b)return;
  function set(o){hd.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');document.documentElement.style.overflow=o?'hidden':'';}
  b.addEventListener('click',function(){set(!hd.classList.contains('open'));});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
  window.addEventListener('resize',function(){if(window.innerWidth>900)set(false);});
})();
