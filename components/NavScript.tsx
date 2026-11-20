// @ts-nocheck
"use client";
/* Behaviour ported verbatim from the original page scripts. Runs once after mount. */
import { useEffect } from "react";

let ran = false;

export default function NavScript() {
  useEffect(() => {
    if (ran) return;
    ran = true;
    run();
  }, []);
  return null;
}

function run() {
  // ---- script block
  (function () {
(function(){
 var nav=document.getElementById("sx-nav"),prog=document.getElementById("sx-prog");
 function onScroll(){var y=window.scrollY||0;nav.classList.toggle("sx-scrolled",y>8);var h=document.documentElement.scrollHeight-innerHeight;prog.style.transform="scaleX("+(h>0?Math.min(1,y/h):0)+")"}
 addEventListener("scroll",onScroll,{passive:true});onScroll();
 var btns=[].slice.call(document.querySelectorAll("[data-mega]")),t;
 function closeAll(ex){btns.forEach(function(b){if(b!==ex){b.setAttribute("aria-expanded","false");document.getElementById(b.dataset.mega).classList.remove("sx-open")}})}
 btns.forEach(function(b){var m=document.getElementById(b.dataset.mega);
  function open(){clearTimeout(t);closeAll(b);b.setAttribute("aria-expanded","true");m.classList.add("sx-open")}
  function later(){t=setTimeout(function(){b.setAttribute("aria-expanded","false");m.classList.remove("sx-open")},160)}
  b.addEventListener("click",function(){b.getAttribute("aria-expanded")==="true"?later():open()});
  b.addEventListener("mouseenter",open);b.addEventListener("mouseleave",later);m.addEventListener("mouseenter",function(){clearTimeout(t)});m.addEventListener("mouseleave",later)});
 document.addEventListener("keydown",function(e){if(e.key==="Escape")closeAll()});
 document.addEventListener("click",function(e){if(!nav.contains(e.target))closeAll()});
 var dr=document.getElementById("sx-drawer");
 document.getElementById("sx-open").addEventListener("click",function(){dr.classList.add("sx-open")});
 document.getElementById("sx-close").addEventListener("click",function(){dr.classList.remove("sx-open")});
 dr.addEventListener("click",function(e){if(e.target.tagName==="A")dr.classList.remove("sx-open")});
 if(matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window))return;
 var els=[].slice.call(document.querySelectorAll("main section .in > *, main section .in > div > *"))
   .filter(function(el){return !el.closest(".hero,.sx-hero,.omx-g,.lc")&&el.getBoundingClientRect().top>innerHeight*0.92&&el.offsetHeight<1400});
 var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("sx-in");io.unobserve(en.target)}})},{rootMargin:"0px 0px -8% 0px"});
 els.forEach(function(el){var sib=[].indexOf.call(el.parentNode.children,el);el.style.transitionDelay=Math.min(sib,5)*60+"ms";el.classList.add("sx-rv");io.observe(el)});
})();
  })();
}
