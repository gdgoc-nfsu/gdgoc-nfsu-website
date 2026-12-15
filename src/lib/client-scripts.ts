/**
 * Small vanilla-JS enhancements. Kept framework-free so they also work in a plain static preview.
 * Everything degrades gracefully: without JS the page is fully readable (dark theme, no animations).
 */

export const THEME_STORAGE_KEY = "gdgoc-mode";

/** Runs in <head> before paint: sets the theme (no flash) and marks JS as available. */
export const themeInitScript = `(function(){
  var d=document.documentElement;d.classList.add('js');
  var m=null;try{m=localStorage.getItem('${THEME_STORAGE_KEY}')}catch(e){}
  d.setAttribute('data-mode', m==='light'?'light':'dark');
})();`;

/**
 * Theme toggle, scroll reveal, spotlight, tilt and navbar state.
 *
 * In the Next.js app this runs from <Effects /> inside useEffect, i.e. only AFTER React has
 * hydrated, so the classes and styles it adds never cause hydration mismatches.
 * Kept as a plain JS string so the same code can be inlined into a static HTML preview.
 */
export const effectsScript = `(function(){
  if(window.__gdgEffects)return;window.__gdgEffects=true;
  /* Mobile menu: close after tapping a link or button, tapping outside, or pressing Escape */
  document.addEventListener('click',function(e){
    var menus=document.querySelectorAll('details[data-mobile-menu][open]');
    for(var i=0;i<menus.length;i++){var m=menus[i];
      if(!m.contains(e.target)||(e.target.closest&&e.target.closest('nav a, nav button')))m.removeAttribute('open');}
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){var m=document.querySelector('details[data-mobile-menu][open]');if(m){m.removeAttribute('open');var s=m.querySelector('summary');if(s)s.focus();}}});

  var d=document.documentElement;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Theme toggle */
  document.querySelectorAll('[data-theme-toggle]').forEach(function(btn){
    btn.addEventListener('click',function(){
      var next=d.getAttribute('data-mode')==='light'?'dark':'light';
      d.classList.add('theme-transition');
      d.setAttribute('data-mode',next);
      try{localStorage.setItem('gdgoc-mode',next)}catch(e){}
      setTimeout(function(){d.classList.remove('theme-transition')},450);
    });
  });

  /* Scroll reveal with automatic stagger inside [data-stagger] groups */
  document.querySelectorAll('[data-stagger]').forEach(function(g){
    var step=parseInt(g.getAttribute('data-stagger')||'90',10);
    Array.prototype.forEach.call(g.querySelectorAll(':scope > [data-reveal]'),function(el,i){el.style.setProperty('--reveal-delay',(i*step)+'ms')});
  });
  var items=document.querySelectorAll('[data-reveal]');
  if(reduce||!('IntersectionObserver' in window)){items.forEach(function(el){el.classList.add('is-visible')})}
  else{
    var io=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:0.12});
    items.forEach(function(el){io.observe(el)});
  }

  /* Navbar shadow + progress-bar fallback */
  var header=document.querySelector('header');
  var bar=document.querySelector('.scroll-progress');
  var cssTimeline=window.CSS&&CSS.supports&&CSS.supports('animation-timeline: scroll()');
  function onScroll(){
    var y=window.scrollY;
    if(header)header.classList.toggle('is-scrolled',y>8);
    if(bar&&!cssTimeline){var h=d.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?y/h:0)+')'}
  }
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  if(reduce||!matchMedia('(hover: hover) and (pointer: fine)').matches)return;

  /* Soft page spotlight follows the pointer */
  var spot=document.querySelector('.page-bg-spotlight');
  if(spot){
    var sraf=0,sx=0,sy=0;
    addEventListener('pointermove',function(e){
      sx=e.clientX;sy=e.clientY;d.classList.add('spot-on');
      if(sraf)return;
      sraf=requestAnimationFrame(function(){sraf=0;spot.style.setProperty('--sx',sx+'px');spot.style.setProperty('--sy',sy+'px')});
    },{passive:true});
    d.addEventListener('pointerleave',function(){d.classList.remove('spot-on')});
  }


  /* Cursor spotlight */
  document.querySelectorAll('[data-spotlight]').forEach(function(el){
    el.addEventListener('pointermove',function(e){
      var r=el.getBoundingClientRect();
      el.style.setProperty('--mx',(e.clientX-r.left)+'px');
      el.style.setProperty('--my',(e.clientY-r.top)+'px');
    });
  });

  /* 3D tilt: card follows the cursor, lifts, and casts a shadow away from the light */
  document.querySelectorAll('[data-tilt]').forEach(function(el){
    var max=parseFloat(el.getAttribute('data-tilt')||'10');
    el.addEventListener('pointerenter',function(){el.classList.add('is-tilting')});
    el.addEventListener('pointermove',function(e){
      var r=el.getBoundingClientRect();
      var px=(e.clientX-r.left)/r.width-0.5, py=(e.clientY-r.top)/r.height-0.5;
      el.style.setProperty('--ry',(px*max*2).toFixed(2)+'deg');
      el.style.setProperty('--rx',(-py*max*2).toFixed(2)+'deg');
      el.style.setProperty('--shx',(-px*30).toFixed(1)+'px');
      el.style.setProperty('--shy',(16-py*30).toFixed(1)+'px');
    });
    el.addEventListener('pointerleave',function(){
      el.classList.remove('is-tilting');
      el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg');
    });
  });

})();`;
