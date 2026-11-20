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
const P={gear:"M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
mega:"M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1zM17 9a4 4 0 0 1 0 6",
head:"M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H5a1 1 0 0 1-1-1zM20 14h-3v5h2a1 1 0 0 0 1-1z",
coin:"M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6",
box:"M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10",
ppl:"M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6",
shield:"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
flask:"M9 3h6M10 3v6L4 19a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7 15h10",
chat:"M4 5h16v11H8l-4 4z",bulb:"M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z",
chart:"M5 20V11M12 20V5M19 20v-6",list:"M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01",map:"M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"};
const ic=(k)=>`<svg class="ico" viewBox="0 0 24 24"><path d="${P[k]}"/></svg>`;
const QUAD=(i,e)=>i>=60?(e<50?["qw","Quick win","var(--green)"]:["sb","Strategic bet","var(--violet)"]):(e<50?["ee","Easy extra","var(--blue)"]:["nn","Not now","var(--ink-3)"]);

/* road stops */
const OWNT=["Pulse-Ai", "PRISM AI", "REX", "VIRA", "IAN", "ThinkDocs", "Alluvium", "Autonomo AI", "Agent-Pipeline", "STAGE"];const S=[["Day 1", "Understand", "Agree the priority AI use case and the sources it needs.", "Agreed use case and source list", ["Pulse-Ai", "Miro"]], ["Week 1", "Profile", "Scan systems, documents and emails for quality, gaps and sensitive data.", "Source and quality map", ["ThinkDocs", "Microsoft Purview", "Great Expectations"]], ["Week 2", "Score", "Score your data against six readiness gates and plan the fix.", "Readiness scorecard and plan", ["Unity Catalog", "Power BI"]], ["Weeks 3\u20138", "Build the layers", "Raw \u2192 cleaned \u2192 curated, with documents turned into structured, searchable data.", "Production data pipelines", ["Databricks", "Snowflake", "Microsoft Fabric", "dbt", "Alluvium"]], ["Weeks 9\u201310", "Serve AI", "Search, features and governed APIs your AI and agents use every day.", "Data your AI can trust", ["Autonomo AI", "Vector search", "PRISM AI"]]];
document.getElementById("stops").innerHTML=S.map((s,i)=>`<div class="stop${i===4?" last":""}"><span class="when">${String(i+1).padStart(2,"0")} \u00b7 ${s[0]}</span><h3>${s[1]}</h3><p>${s[2]}</p>${s[4]?`<div class="stt"><span>Tools we use</span>${s[4].map(t=>`<i${OWNT.some(o=>t.indexOf(o)===0)?' class="own"':""}>${t}</i>`).join("")}</div>`:""}<div class="out"><span>You get</span>${s[3]}</div></div>`).join("");
const road=document.querySelector(".road"),rp=road.querySelector(".rd"),L=rp.getTotalLength();
const pts=[];for(let k=0;k<=400;k++)pts.push(rp.getPointAtLength(L*k/400));
[124,372,620,868,1116].forEach((x,i)=>{const pt=pts.reduce((a,b)=>Math.abs(b.x-x)<Math.abs(a.x-x)?b:a);const c=document.createElementNS("http://www.w3.org/2000/svg","circle");c.setAttribute("cx",pt.x);c.setAttribute("cy",pt.y);c.setAttribute("r",9);c.setAttribute("class","o");c.setAttribute("stroke",["#e8613c","#ec7340","#f2a93b","#c98a3a","#2e7d5b"][i]);road.appendChild(c)});

/* handover kit */
document.querySelectorAll("#klist .ki").forEach(b=>b.addEventListener("click",()=>{
 document.querySelectorAll("#klist .ki").forEach(x=>x.setAttribute("aria-selected",x===b));
 document.querySelectorAll(".kview .kp").forEach(p=>p.hidden=p.dataset.k!==b.dataset.k)}));

document.getElementById("f").addEventListener("submit",e=>{e.preventDefault();document.getElementById("done").hidden=false});
  })();
}
