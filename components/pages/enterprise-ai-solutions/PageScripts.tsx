// @ts-nocheck
"use client";
/* Behaviour ported verbatim from the original page scripts. Runs once after mount. */
import { useEffect } from "react";

let ran = false;

export default function PageScripts() {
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
document.querySelectorAll(".lc").forEach(function(lc){var ts=lc.querySelectorAll(".lc-t"),ps=lc.querySelectorAll(".lc-p");
ts.forEach(function(t){t.addEventListener("click",function(){var i=t.dataset.i;ts.forEach(function(x){x.classList.toggle("on",x.dataset.i===i);x.setAttribute("aria-selected",x.dataset.i===i)});ps.forEach(function(p){p.classList.toggle("on",p.dataset.i===i)})})})});
var fm=document.getElementById("f");if(fm)fm.addEventListener("submit",function(ev){ev.preventDefault();document.getElementById("done").hidden=false});
  })();
}
