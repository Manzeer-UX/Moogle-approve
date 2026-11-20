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
document.getElementById("f").addEventListener("submit",function(e){e.preventDefault();document.getElementById("done").hidden=false});
  })();
}
