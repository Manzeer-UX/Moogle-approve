// @ts-nocheck
"use client";
/* Behaviour ported verbatim from the original page scripts. Runs once after mount. */
import { useEffect } from "react";
import * as THREE from "three";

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
// Delivery-stage tabs are now the React <Lifecycle /> component.
document.getElementById("f").addEventListener("submit",e=>{e.preventDefault();document.getElementById("done").hidden=false});
  })();

  // ---- script block
  (function () {
(function(){
 var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
 /* picker auto-highlight */
 var pk=[].slice.call(document.querySelectorAll(".picker .pk")),pi=0,hold=false;
 function step(){pk.forEach(function(e,i){e.classList.toggle("on",i===pi)});pi=(pi+1)%pk.length}
 if(pk.length&&!reduce){setTimeout(function(){step();setInterval(function(){if(!hold)step()},2400)},1500)}
 var pkr=document.querySelector(".picker");
 if(pkr){pkr.addEventListener("mouseenter",function(){hold=true;pk.forEach(function(e){e.classList.remove("on")})});pkr.addEventListener("mouseleave",function(){hold=false})}
 /* 3D intelligence globe */
 var cv=document.getElementById("h-3d");if(!cv||!THREE)return;
 var hero=cv.parentNode,renderer;
 try{renderer=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true})}catch(err){return}
 renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.setClearColor(0xffffff,0);
 var scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,1,.1,100);cam.position.set(0,0,9);
 var G=new THREE.Group(),SP=new THREE.Group();scene.add(G);G.add(SP);
 var R=1.6,A=new THREE.Color("#e8613c"),B=new THREE.Color("#f2a93b"),C2=new THREE.Color("#c94a2a");
 function tex(stops,sz){var c=document.createElement("canvas");c.width=c.height=sz;var x=c.getContext("2d"),g=x.createRadialGradient(sz/2,sz/2,0,sz/2,sz/2,sz/2);stops.forEach(function(s){g.addColorStop(s[0],s[1])});x.fillStyle=g;x.fillRect(0,0,sz,sz);var t=new THREE.CanvasTexture(c);return t}
 var dot=tex([[0,"rgba(255,255,255,1)"],[.45,"rgba(255,255,255,1)"],[.6,"rgba(255,255,255,.35)"],[1,"rgba(255,255,255,0)"]],64);
 /* fibonacci sphere nodes */
 var N=760,pos=new Float32Array(N*3),col=new Float32Array(N*3),V=[];
 for(var i=0;i<N;i++){var y=1-(i/(N-1))*2,r=Math.sqrt(1-y*y),th=i*2.399963;var v=new THREE.Vector3(Math.cos(th)*r*R,y*R,Math.sin(th)*r*R);V.push(v);pos.set([v.x,v.y,v.z],i*3);
  var c=A.clone().lerp(B,(y+1)/2);if(Math.random()<.12)c=C2.clone();col.set([c.r,c.g,c.b],i*3)}
 var pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.BufferAttribute(pos,3));pg.setAttribute("color",new THREE.BufferAttribute(col,3));
 SP.add(new THREE.Points(pg,new THREE.PointsMaterial({size:.06,map:dot,vertexColors:true,transparent:true,depthWrite:false,alphaTest:.02})));
 /* mesh network: link nearest neighbours */
 var lp=[];for(var i=0;i<N;i++){var best=[[9,0],[9,0]];for(var j=0;j<N;j++){if(i===j)continue;var d=V[i].distanceToSquared(V[j]);if(d<best[1][0]){best[1]=[d,j];best.sort(function(a,b){return a[0]-b[0]})}}
  best.forEach(function(b){if(b[1]>i)lp.push(V[i].x,V[i].y,V[i].z,V[b[1]].x,V[b[1]].y,V[b[1]].z)})}
 var lg=new THREE.BufferGeometry();lg.setAttribute("position",new THREE.Float32BufferAttribute(lp,3));
 SP.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0xe8613c,transparent:true,opacity:.22,depthWrite:false})));
 /* data arcs with travelling pulses */
 var arcs=[],pulseGeo=new THREE.SphereGeometry(.035,12,12);
 for(var k=0;k<12;k++){var a=V[(Math.random()*N)|0],b;do{b=V[(Math.random()*N)|0]}while(a.angleTo(b)<.7||a.angleTo(b)>2.2);
  var mid=a.clone().add(b).normalize().multiplyScalar(R*(1.3+Math.random()*.25));var cu=new THREE.QuadraticBezierCurve3(a,mid,b);
  var ag=new THREE.BufferGeometry().setFromPoints(cu.getPoints(60));SP.add(new THREE.Line(ag,new THREE.LineBasicMaterial({color:k%2?0xf2a93b:0xe8613c,transparent:true,opacity:.42,depthWrite:false})));
  var p=new THREE.Mesh(pulseGeo,new THREE.MeshBasicMaterial({color:k%2?0xf2a93b:0xe8613c}));SP.add(p);
  var gl=new THREE.Sprite(new THREE.SpriteMaterial({map:dot,color:0xf2a93b,transparent:true,opacity:.55,depthWrite:false}));gl.scale.set(.22,.22,1);SP.add(gl);
  arcs.push({c:cu,p:p,g:gl,t:Math.random(),s:.0025+Math.random()*.003})}
 /* orbit rings + satellites */
 var rings=[];[[1.42,.006,1.15,.35,.38],[1.68,.004,1.35,-.5,.22],[1.95,.003,.95,.9,.14]].forEach(function(o,i){
  var rg=new THREE.Group();rg.rotation.set(o[2],o[3],0);
  rg.add(new THREE.Mesh(new THREE.TorusGeometry(R*o[0],o[1],8,220),new THREE.MeshBasicMaterial({color:i?0xf2a93b:0xe8613c,transparent:true,opacity:o[4],depthWrite:false})));
  var sat=new THREE.Mesh(new THREE.SphereGeometry(.05-.01*i,16,16),new THREE.MeshBasicMaterial({color:0xe8613c}));sat.position.x=R*o[0];var sg=new THREE.Group();sg.add(sat);rg.add(sg);G.add(rg);rings.push({g:rg,s:sg,v:(.004-.001*i)*(i%2?-1:1)})});
 /* soft core glow */
 var glow=new THREE.Sprite(new THREE.SpriteMaterial({map:tex([[0,"rgba(242,169,59,.55)"],[.35,"rgba(239,125,58,.22)"],[1,"rgba(232,97,60,0)"]],256),transparent:true,depthWrite:false}));
 glow.scale.set(R*4.2,R*4.2,1);glow.position.z=-R*.6;G.add(glow);
 scene.fog=new THREE.Fog(0xffffff,8.2,11.2);
 var W=1,H=1,mx=0,my=0,tx=0,ty=0,run=true,raf,sy=0,base={x:0,y:0};
 function size(){var r=hero.getBoundingClientRect();W=r.width;H=r.height;renderer.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();
  var wpp=2*9*Math.tan(17.5*Math.PI/180)/H,pr=pkr?pkr.getBoundingClientRect():null,mob=W<900;
  if(pr&&!mob){var cx=pr.left-r.left+pr.width*.7,cy=pr.top-r.top+pr.height*.36;base.x=(cx-W/2)*wpp;base.y=-(cy-H/2)*wpp;G.scale.setScalar(pr.height*.7*wpp/R)}
  else{base.x=(W*.82-W/2)*wpp;base.y=-(H*.12-H/2)*wpp;G.scale.setScalar(Math.min(W,520)*.42*wpp/R)}
  G.position.set(base.x,base.y,0);if(!run)renderer.render(scene,cam)}
 function frame(){
  tx+=(mx-tx)*.05;ty+=(my-ty)*.05;
  SP.rotation.y+=.0016;G.rotation.x=.18+ty*.25;G.rotation.y=tx*.35;G.rotation.z=-.12;
  G.position.y=base.y+sy*.0012;
  arcs.forEach(function(a){a.t=(a.t+a.s)%1;var q=a.c.getPoint(a.t);a.p.position.copy(q);a.g.position.copy(q);a.g.material.opacity=.6*Math.sin(Math.PI*a.t)});
  rings.forEach(function(o){o.s.rotation.z+=o.v*3;o.g.rotation.z+=o.v*.3});
  renderer.render(scene,cam);if(run)raf=requestAnimationFrame(frame)}
 size();addEventListener("resize",function(){clearTimeout(cv._r);cv._r=setTimeout(size,150)});
 addEventListener("scroll",function(){sy=Math.min(scrollY,900)},{passive:true});
 hero.addEventListener("mousemove",function(e){var r=hero.getBoundingClientRect();mx=(e.clientX-r.left)/r.width*2-1;my=(e.clientY-r.top)/r.height*2-1});
 hero.addEventListener("mouseleave",function(){mx=my=0});
 cv.classList.add("on");
 if(reduce){run=false;frame();return}
 if("IntersectionObserver" in window)new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!run){run=true;frame()}else if(!v){run=false;cancelAnimationFrame(raf)}}).observe(hero);
 frame();
})();
  })();

  // ---- script block
  (function () {
(function(){var s=document.getElementById("operating-model");if(!s)return;if(!("IntersectionObserver" in window)){s.classList.add("on");return}
new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){s.classList.add("on");o.disconnect()}})},{threshold:.25}).observe(s)})();
  })();
}
