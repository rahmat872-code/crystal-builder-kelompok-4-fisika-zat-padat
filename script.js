/* ============================================================
   CRYSTAL BUILDER – script.js (situs utama)
   Navigasi, Home, Learn Crystal, Builder 2D, Compare 3D, Kuis.
   Explorer 3D ada di explorer.js. Factory 3D dipakai bersama.
   ============================================================ */
(function () {
"use strict";

/* GANTI dengan nama anggota PERSIS seperti aslinya */
const MEMBERS = [
  "Aurriel Magita – 2305798","Desti Septiani – 2308848","Gita Puspita – 2307430",
  "Mahsya Aulita P S – 2305194","Rahmat Nurhidayat – 2304472","Rina Agustin – 2309982"
];

/* ---------- NAVIGASI ---------- */
function showPage(p) {
  document.querySelectorAll(".page").forEach(s => s.classList.toggle("on", s.id === p));
  document.querySelectorAll("nav button").forEach(b => b.classList.toggle("on", b.dataset.p === p));
  window.scrollTo({ top: 0, behavior: "smooth" });
  window.dispatchEvent(new Event("resize"));
}
document.querySelectorAll("[data-p]").forEach(b =>
  b.addEventListener("click", () => showPage(b.dataset.p))
);

/* ---------- MEMBERS ---------- */
(function renderMembers() {
  const html = MEMBERS.map(n => `<li>${n}</li>`).join("");
  ["membersList", "membersList2"].forEach(id => {
    const el = document.getElementById(id); if (el) el.innerHTML = html;
  });
})();

/* ---------- HOME HERO SVG ---------- */
(function drawHero() {
  const svg = document.getElementById("heroSvg"); if (!svg) return;
  let s = "";
  const cx = 250, cy = 180, R = 90;
  const A = [cx - R*.55, cy + R*.35], B = [cx + R*.55, cy + R*.35];
  const Cc = [cx + R*.55, cy - R*.35], D = [cx - R*.55, cy - R*.35];
  const off = [0, -R*.55];
  const A2 = [A[0]+off[0], A[1]+off[1]], B2 = [B[0]+off[0], B[1]+off[1]];
  const C2 = [Cc[0]+off[0], Cc[1]+off[1]], D2 = [D[0]+off[0], D[1]+off[1]];
  [[A,B],[B,Cc],[Cc,D],[D,A],[A2,B2],[B2,C2],[C2,D2],[D2,A2],[A,A2],[B,B2],[Cc,C2],[D,D2]]
    .forEach(([p,q]) => s += `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="#22d3ee" stroke-width="1.5" opacity=".55"/>`);
  [A,B,Cc,D,A2,B2,C2,D2].forEach(p => s += `<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#22d3ee"/>`);
  s += `<circle cx="${cx}" cy="${cy - R*.2}" r="10" fill="#fb923c"/>`;
  svg.innerHTML = s;
})();

/* ---------- LEARN CRYSTAL diagrams ---------- */
(function drawMateri() {
  const dot = (x,y,r,fill,stroke) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke||"#fff"}" stroke-width="1.5"/>`;
  let s1=""; for(let i=1;i<=4;i++)for(let j=1;j<=3;j++) s1+=dot(35+i*40,30+j*45,4,"#071226","#fff");
  document.getElementById("m1").innerHTML = s1;
  document.getElementById("m2").innerHTML = dot(90,70,12,"#22d3ee") + dot(140,110,12,"#fb923c");
  let s3=""; for(let i=0;i<=3;i++)for(let j=0;j<=2;j++){const x=40+i*45,y=35+j*50;s3+=dot(x,y,3,"#fff","none")+dot(x+10,y+6,7,"#22d3ee","none")+dot(x+20,y+14,7,"#fb923c","none");}
  document.getElementById("m3").innerHTML = s3;
  let s4=""; for(let i=0;i<=3;i++)for(let j=0;j<=2;j++){const x=40+i*45,y=35+j*50;s4+=dot(x+10,y+6,7,"#22d3ee","none")+dot(x+20,y+14,7,"#fb923c","none");}
  document.getElementById("m4").innerHTML = s4;
})();

/* ============================================================
   BUILDER 2D (dipertahankan)
   ============================================================ */
const SVGNS = "http://www.w3.org/2000/svg";
const ELEMENTS = ["H","C","O","N","S","P","Cl","Na","Mg","Al","Si","Fe","Cu","Ni","Zn","Ge","Ag","Au","W"];
let basis = [{ u:0.25, v:0.25, el:"Si" }];
let extraBasis = [];

function svgEl(tag, attrs) {
  const e = document.createElementNS(SVGNS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  return e;
}
function latticeVectors() {
  const type = document.getElementById("ltype").value;
  const a = +document.getElementById("a").value;
  const b = +document.getElementById("b").value;
  const ang = +document.getElementById("ang").value * Math.PI/180;
  const scale = 42;
  let va = [a*scale, 0], vb = [b*scale*Math.cos(ang), -b*scale*Math.sin(ang)];
  if (type === "rect") { va=[a*scale,0]; vb=[0,-b*scale]; }
  if (type === "hex") { const A=Math.PI/3; va=[a*scale,0]; vb=[b*scale*Math.cos(A),-b*scale*Math.sin(A)]; }
  return { va, vb };
}
function drawSim() {
  const svg = document.getElementById("simSvg"); if (!svg) return;
  while (svg.firstChild) svg.removeChild(svg.firstChild);
  const nx = +document.getElementById("nx").value;
  const ny = +document.getElementById("ny").value;
  const showLat = document.getElementById("cLat").checked;
  const showBas = document.getElementById("cBas").checked;
  const showCell = document.getElementById("cCell").checked;
  const { va, vb } = latticeVectors();
  const ox=120, oy=420, P=(i,j)=>[ox+i*va[0]+j*vb[0], oy+i*va[1]+j*vb[1]];
  if (showCell) {
    const p0=P(0,0),p1=P(1,0),p2=P(1,1),p3=P(0,1);
    svg.appendChild(svgEl("polygon",{points:`${p0[0]},${p0[1]} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]}`,class:"cell"}));
  }
  let atomCount=0;
  for (let i=0;i<=nx;i++) for (let j=0;j<=ny;j++) {
    const [x,y]=P(i,j);
    if (showLat) svg.appendChild(svgEl("circle",{cx:x,cy:y,r:4,class:"lp"}));
    if (showBas) basis.forEach((b,idx)=>{
      const bx=x+b.u*va[0]+b.v*vb[0], by=y+b.u*va[1]+b.v*vb[1];
      svg.appendChild(svgEl("circle",{cx:bx,cy:by,r:9,fill:idx%2===0?"#22d3ee":"#fb923c"}));
      atomCount++;
    });
  }
  const o=P(0,0), aEnd=P(1,0), bEnd=P(0,1);
  svg.appendChild(svgEl("line",{x1:o[0],y1:o[1],x2:aEnd[0],y2:aEnd[1],stroke:"#facc15","stroke-width":2}));
  svg.appendChild(svgEl("line",{x1:o[0],y1:o[1],x2:bEnd[0],y2:bEnd[1],stroke:"#facc15","stroke-width":2}));
  const ta=svgEl("text",{x:aEnd[0]+6,y:aEnd[1]+6,class:"vt"}); ta.textContent="a";
  const tb=svgEl("text",{x:bEnd[0]-6,y:bEnd[1]-6,class:"vt"}); tb.textContent="b";
  svg.appendChild(ta); svg.appendChild(tb);
  const nLat=(nx+1)*(ny+1);
  document.getElementById("info").innerHTML = `<h3>Informasi Struktur</h3>
    <p>Jenis kisi: <b>${document.getElementById("ltype").selectedOptions[0].text}</b></p>
    <p>a = ${(+document.getElementById("a").value).toFixed(1)} Å · b = ${(+document.getElementById("b").value).toFixed(1)} Å · θ = ${document.getElementById("ang").value}°</p>
    <p>Titik kisi: <b>${nLat}</b> · Atom basis per titik: <b>${basis.length}</b> · Total atom (gambar): <b>${showBas?atomCount:0}</b></p>
    <p class="small">Total atom = jumlah yang digambar pada kisi terbatas, bukan atom efektif per unit cell konvensional.</p>`;
}
function syncOutputs() {
  document.querySelectorAll("#ctl input[type=range]").forEach(r => {
    const o = r.parentElement.querySelector("output"); if (o) o.textContent = r.value;
  });
}
function updateBasisFromInputs() {
  const mol=document.getElementById("mol").value;
  const moleculeShapes = {
    h2o:[["O",0,0],["H",.13,.10],["H",-.13,.10]],
    co2:[["C",0,0],["O",.18,0],["O",-.18,0]],
    nh3:[["N",0,0],["H",0,.15],["H",.14,-.08],["H",-.14,-.08]],
    ch4:[["C",0,0],["H",.14,0],["H",-.14,0],["H",0,.14],["H",0,-.14]],
    o2:[["O",-.10,0],["O",.10,0]], n2:[["N",-.10,0],["N",.10,0]],
    hcl:[["H",-.10,0],["Cl",.10,0]],
    so2:[["S",0,0],["O",.15,.08],["O",-.15,.08]],
    ch3oh:[["C",-.04,0],["O",.10,.08],["H",-.16,.08],["H",-.12,-.12],["H",-.02,-.16],["H",.20,.08]],
    c2h4:[["C",-.08,0],["C",.08,0],["H",-.18,.12],["H",-.18,-.12],["H",.18,.12],["H",.18,-.12]]
  };
  if (mol && moleculeShapes[mol]) {
    const u=+document.getElementById("mu").value, v=+document.getElementById("mv").value;
    basis=moleculeShapes[mol].map(([el,du,dv])=>({
      u:Math.max(0,Math.min(1,u+du)),v:Math.max(0,Math.min(1,v+dv)),el
    }));
  } else {
    const u1=+document.getElementById("u1").value, v1=+document.getElementById("v1").value;
    const e1=document.getElementById("e1").value||"Si";
    basis=[{u:u1,v:v1,el:e1}];
    if(document.getElementById("btype").value==="2")
      basis.push({u:+document.getElementById("u2").value,v:+document.getElementById("v2").value,el:document.getElementById("e2").value||"O"});
    basis=basis.concat(extraBasis.map(atom=>({...atom})));
  }
  syncBasisMode();
  renderExtraRows();
}
function syncBasisMode() {
  const molecular=!!document.getElementById("mol").value;
  const atomControls=document.getElementById("atomBasisControls");
  const moleculePosition=document.getElementById("moleculePosition");
  const hint=document.getElementById("basisModeHint");
  if(atomControls) atomControls.hidden=molecular;
  if(moleculePosition) moleculePosition.hidden=!molecular;
  if(hint) hint.textContent=molecular
    ? "Mode molekul aktif: pilihan unsur dan jumlah atom individual disembunyikan karena komposisi molekul ditentukan oleh rumus kimianya."
    : "Mode atom aktif: pilih satu atom, dua atom, atau tambahkan atom untuk membentuk basis.";
}
function renderExtraRows() {
  const wrap=document.getElementById("gx"); if(!wrap)return;
  wrap.innerHTML="";
  const start=basis.length-extraBasis.length;
  for(let i=start;i<basis.length;i++){
    const row=document.createElement("div");row.className="xrow";
    row.innerHTML=`<span class="dot c2"></span>Atom tambahan ${i-start+1}:
      u <input type="number" min="0" max="1" step="0.01" value="${basis[i].u.toFixed(2)}" data-i="${i}" data-k="u" style="width:56px">
      v <input type="number" min="0" max="1" step="0.01" value="${basis[i].v.toFixed(2)}" data-i="${i}" data-k="v" style="width:56px">
      <select data-i="${i}" data-k="el">${ELEMENTS.map(e=>`<option ${e===basis[i].el?"selected":""}>${e}</option>`).join("")}</select>
      <button type="button" class="btn ghost" data-del="${i}">✕</button>`;
    wrap.appendChild(row);
  }
  wrap.querySelectorAll("input,select").forEach(inp=>inp.addEventListener("input",()=>{
    const i=+inp.dataset.i,k=inp.dataset.k;
    basis[i][k]=k==="el"?inp.value:Math.max(0,Math.min(1,+inp.value));
    extraBasis[i-start]={...basis[i]};drawSim();
  }));
  wrap.querySelectorAll("[data-del]").forEach(btn=>btn.addEventListener("click",()=>{
    extraBasis.splice(+btn.dataset.del-start,1);updateBasisFromInputs();drawSim();
  }));
}
(function initBuilder() {
  ["e1","e2"].forEach(id=>{const sel=document.getElementById(id); if(sel) sel.innerHTML=ELEMENTS.map(e=>`<option>${e}</option>`).join("");});
  document.getElementById("e1").value="Si";
  document.getElementById("e2").value="O";
  ["ltype","a","b","ang","nx","ny","cLat","cBas","cCell"].forEach(id=>{
    const e=document.getElementById(id); if(e) e.addEventListener("input",()=>{syncOutputs();drawSim();});
  });
  ["u1","v1","u2","v2","mu","mv"].forEach(id=>{
    const e=document.getElementById(id); if(e) e.addEventListener("input",()=>{syncOutputs();updateBasisFromInputs();drawSim();});
  });
  ["e1","e2"].forEach(id=>document.getElementById(id).addEventListener("change",()=>{updateBasisFromInputs();drawSim();}));
  const bt=document.getElementById("btype");
  bt.addEventListener("change",()=>{ document.getElementById("g2").style.display = bt.value==="2"?"block":"none"; updateBasisFromInputs(); drawSim(); });
  document.getElementById("addAt").addEventListener("click",()=>{
    if(document.getElementById("mol").value) return;
    extraBasis.push({u:0.5,v:0.5,el:"O"}); updateBasisFromInputs(); drawSim();
  });
  document.getElementById("mol").addEventListener("change",()=>{
    extraBasis=[];
    updateBasisFromInputs(); drawSim();
  });
  document.getElementById("gen").addEventListener("click",()=>{
    document.getElementById("cLat").checked=true;
    document.getElementById("cBas").checked=true;
    document.getElementById("cCell").checked=true;
    drawSim();
  });
  document.getElementById("reset").addEventListener("click",()=>{
    // Kembalikan seluruh Builder ke kondisi awal agar pengguna dapat mengulang dari Lattice.
    const defaults={ltype:"sq",a:"3",b:"2",ang:"75",nx:"4",ny:"4",btype:"1",
      u1:"0.25",v1:"0.25",u2:"0.75",v2:"0.75",mu:"0.25",mv:"0.25",e1:"Si",e2:"O",mol:""};
    Object.entries(defaults).forEach(([id,value])=>{const el=document.getElementById(id);if(el)el.value=value;});
    extraBasis=[];
    document.getElementById("g2").style.display="none";
    document.getElementById("cLat").checked=true;
    document.getElementById("cBas").checked=false;
    document.getElementById("cCell").checked=false;
    basis=[{u:.25,v:.25,el:"Si"}];
    updateBasisFromInputs();syncOutputs();drawSim();
  });
  document.querySelectorAll("#ctl [data-st]").forEach(btn=>{
    btn.addEventListener("click",()=>{
      const st=btn.dataset.st;
      document.getElementById("cLat").checked = st==="1"||st==="3";
      document.getElementById("cBas").checked = st==="2"||st==="3";
      document.getElementById("cCell").checked = st==="3";
      drawSim();
    });
  });
  document.getElementById("g2").style.display="none";
  updateBasisFromInputs(); syncOutputs(); drawSim();
})();
/* ============================================================
   VISUALISASI KRISTAL 3D BERBASIS CANVAS
   Tanpa Three.js, CDN, atau folder library eksternal.
   ============================================================ */
const CRYSTAL_POINTS = {
 sc:[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],
 bcc:[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1],[.5,.5,.5]],
 fcc:[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1],[.5,.5,0],[.5,.5,1],[.5,0,.5],[.5,1,.5],[0,.5,.5],[1,.5,.5]],
 diamond:[[0,0,0],[0,.5,.5],[.5,0,.5],[.5,.5,0],[.25,.25,.25],[.25,.75,.75],[.75,.25,.75],[.75,.75,.25]]
};
const CELL_EDGES=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]];
const CELL_CORNERS=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]];

class CrystalCanvas {
 constructor(canvas,kind,options={}){
  this.canvas=canvas;this.ctx=canvas.getContext('2d');this.kind=kind;this.options=options;
  this.yaw=-.68;this.pitch=.48;this.zoom=1;this.drag=null;this.selected=-1;this.visible=true;
  this.showCell=true;this.showAtoms=true;this.atomScale=1;
  this.points=options.points||CRYSTAL_POINTS[kind]||CRYSTAL_POINTS.sc;
  this.color=options.color||({sc:'#22d3ee',bcc:'#fb923c',fcc:'#4ade80',diamond:'#a5b4fc'}[kind]||'#22d3ee');
  this.ro=new ResizeObserver(()=>this.draw());this.ro.observe(canvas.parentElement);this.bind();this.draw();
 }
 bind(){
  const c=this.canvas;
  c.addEventListener('pointerdown',e=>{this.drag={x:e.clientX,y:e.clientY,moved:false};c.setPointerCapture(e.pointerId);});
  c.addEventListener('pointermove',e=>{if(!this.drag)return;const dx=e.clientX-this.drag.x,dy=e.clientY-this.drag.y;
   if(Math.abs(dx)+Math.abs(dy)>2)this.drag.moved=true;this.yaw+=dx*.009;this.pitch=Math.max(-1.2,Math.min(1.2,this.pitch+dy*.008));this.drag.x=e.clientX;this.drag.y=e.clientY;this.draw();});
  c.addEventListener('pointerup',e=>{if(this.drag&&!this.drag.moved)this.pick(e);this.drag=null;});
  c.addEventListener('wheel',e=>{e.preventDefault();this.zoom=Math.max(.65,Math.min(2.2,this.zoom*(e.deltaY<0?1.08:.92)));this.draw();},{passive:false});
  c.addEventListener('dblclick',()=>this.reset());
 }
 project(p,w,h){
  const [x,y,z]=p.map(v=>v-.5),cy=Math.cos(this.yaw),sy=Math.sin(this.yaw),cp=Math.cos(this.pitch),sp=Math.sin(this.pitch);
  const X=x*cy-z*sy,Z=x*sy+z*cy,Y=y*cp-Z*sp,D=y*sp+Z*cp,scale=Math.min(w,h)*.64*this.zoom;
  return {x:w/2+X*scale,y:h/2-Y*scale,z:D};
 }
 draw(){
  const c=this.canvas,ctx=this.ctx,r=c.getBoundingClientRect(),w=Math.max(1,r.width),h=Math.max(1,r.height),dpr=Math.min(devicePixelRatio||1,2);
  if(c.width!==Math.round(w*dpr)||c.height!==Math.round(h*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);}
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);if(!this.visible)return;
  const edges=CELL_CORNERS.map(p=>this.project(p,w,h));
  if(this.showCell){ctx.lineWidth=Math.max(1.5,w*.0038);ctx.strokeStyle='#e7bd24';ctx.globalAlpha=.95;
   CELL_EDGES.forEach(([a,b])=>{ctx.beginPath();ctx.moveTo(edges[a].x,edges[a].y);ctx.lineTo(edges[b].x,edges[b].y);ctx.stroke();});ctx.globalAlpha=1;}
  if(this.showAtoms){
   const atoms=this.points.map((p,i)=>({...this.project(p,w,h),i,p})).sort((a,b)=>a.z-b.z),rad=Math.max(5,Math.min(12,w*.023))*this.atomScale;
   atoms.forEach(a=>{const rr=rad*(a.i===this.selected?1.24:1),g=ctx.createRadialGradient(a.x-rr*.35,a.y-rr*.4,rr*.06,a.x,a.y,rr);
    g.addColorStop(0,'#fff');g.addColorStop(.24,this.color);g.addColorStop(1,'#173451');
    ctx.beginPath();ctx.arc(a.x,a.y,rr,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();ctx.lineWidth=1.3;ctx.strokeStyle='rgba(230,245,255,.8)';ctx.stroke();
    if(a.i===this.selected){ctx.beginPath();ctx.arc(a.x,a.y,rr+4,0,Math.PI*2);ctx.strokeStyle='#facc15';ctx.lineWidth=2;ctx.stroke();}
   });
  }
 }
 pick(e){
  const r=this.canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let best=-1,dmin=22;
  this.points.forEach((p,i)=>{const q=this.project(p,r.width,r.height),d=Math.hypot(q.x-x,q.y-y);if(d<dmin){dmin=d;best=i;}});
  if(best>=0){this.selected=best;this.draw();this.options.onPick?.(best,this.points[best]);}
 }
 reset(){this.yaw=-.68;this.pitch=.48;this.zoom=1;this.selected=-1;this.draw();}
 destroy(){this.ro.disconnect();}
}
let cmpReady=false,cmpViewers={};
function initCompare(){
 if(cmpReady){Object.values(cmpViewers).forEach(v=>v.draw());return;}
 cmpReady=true;
 [['sc','cmpSC'],['bcc','cmpBCC'],['fcc','cmpFCC']].forEach(([k,id])=>{
  const host=document.getElementById(id),canvas=document.createElement('canvas');host.innerHTML='';host.appendChild(canvas);
  cmpViewers[k]=new CrystalCanvas(canvas,k);
 });
 document.querySelectorAll('#cmpgrid [data-c]').forEach(chk=>chk.addEventListener('change',()=>{const v=cmpViewers[chk.dataset.c];if(v)v.visible=chk.checked;v?.draw();}));
 window.__cmpViews=cmpViewers;
}
document.querySelectorAll('[data-p="compare"]').forEach(b=>b.addEventListener('click',()=>setTimeout(initCompare,60)));

const MATERIALS={
 Fe:{name:'Besi',structure:'bcc',structureName:'Body-Centered Cubic (BCC)',phase:'α-Fe (ferit), kondisi ruang',desc:'Besi pada kondisi ruang umumnya berada pada fase α-ferit dengan struktur BCC.',cell:'2 atom efektif per sel konvensional',color:'#38bdf8',photo:'0% 0%'},
 Al:{name:'Aluminium',structure:'fcc',structureName:'Face-Centered Cubic (FCC)',phase:'fase padat umum',desc:'Aluminium memiliki struktur kristal FCC dengan atom pada sudut dan pusat setiap bidang kubus.',cell:'4 atom efektif per sel konvensional',color:'#cbd5e1',photo:'50% 0%'},
 Cu:{name:'Tembaga',structure:'fcc',structureName:'Face-Centered Cubic (FCC)',phase:'fase padat umum',desc:'Tembaga memiliki struktur FCC dengan bilangan koordinasi 12.',cell:'4 atom efektif per sel konvensional',color:'#fb923c',photo:'100% 0%'},
 W:{name:'Tungsten',structure:'bcc',structureName:'Body-Centered Cubic (BCC)',phase:'fase padat umum',desc:'Tungsten memiliki struktur BCC dan dikenal memiliki titik leleh yang sangat tinggi.',cell:'2 atom efektif per sel konvensional',color:'#94a3b8',photo:'0% 100%'},
 Si:{name:'Silikon',structure:'diamond',structureName:'Diamond cubic',phase:'struktur diamond cubic',desc:'Silikon memiliki struktur diamond cubic: kisi Bravais FCC dengan basis dua atom.',cell:'8 atom dalam sel konvensional',color:'#a5b4fc',photo:'50% 100%'},
 Ge:{name:'Germanium',structure:'diamond',structureName:'Diamond cubic',phase:'struktur diamond cubic',desc:'Germanium memiliki struktur diamond cubic, sama seperti silikon pada kondisi biasa.',cell:'8 atom dalam sel konvensional',color:'#e2e8f0',photo:'100% 100%'}
};
let selectedMaterial='Fe',explorerViewer=null,zoomTimer=null,explorerStage='material';
function renderCatalog(){
 const cat=document.getElementById('xcat');if(!cat)return;
 cat.innerHTML=Object.entries(MATERIALS).map(([s,m])=>`<button type="button" class="material-card ${s===selectedMaterial?'active':''}" data-material="${s}">
 <span class="material-chip" style="background-position:${m.photo}"></span><span><b>${m.name}</b><small>${s} · ${m.structureName}</small></span></button>`).join('');
 cat.querySelectorAll('[data-material]').forEach(b=>b.addEventListener('click',()=>{selectedMaterial=b.dataset.material;renderCatalog();showMaterial();}));
}
function materialInfo(){
 const m=MATERIALS[selectedMaterial];document.getElementById('xinfo').innerHTML=`<h3>${m.name} (${selectedMaterial})</h3><p>${m.desc}</p>
 <p><b>Struktur:</b> ${m.structureName}</p><p><b>Fase/kondisi:</b> ${m.phase}</p><p><b>Isi sel:</b> ${m.cell}</p>
 <p class="small">Visual sampel merupakan ilustrasi. Model atom adalah struktur ideal satu kristal; material nyata dapat memiliki banyak butir kristal.</p>`;
}
function showMaterial(){
 clearTimeout(zoomTimer);explorerStage='material';document.getElementById('xmaterial').classList.remove('zooming','hidden');
 document.getElementById('xcanvas').classList.remove('revealed');document.getElementById('xphoto').style.backgroundPosition=MATERIALS[selectedMaterial].photo;
 document.getElementById('xmatSymbol').textContent=selectedMaterial;document.getElementById('xmatName').textContent=MATERIALS[selectedMaterial].name;
 document.getElementById('xmatCaption').textContent='Sampel material · ilustrasi visual makroskopis';
 document.getElementById('xstageLabel').textContent='Tahap 1 — Material makroskopis';
 document.getElementById('xcap').textContent='Pilih material lain atau tekan “Zoom to Atomic Structure”.';
 if(explorerViewer){explorerViewer.destroy();explorerViewer=null;}materialInfo();
}
function revealCrystal(){
 explorerStage='crystal';document.getElementById('xmaterial').classList.add('hidden');const canvas=document.getElementById('xcanvas');canvas.classList.add('revealed');
 if(explorerViewer)explorerViewer.destroy();const m=MATERIALS[selectedMaterial];
 explorerViewer=new CrystalCanvas(canvas,m.structure,{points:CRYSTAL_POINTS[m.structure],color:m.color,onPick:(i,p)=>document.getElementById('xsel').textContent=`Atom terpilih ${i+1}, koordinat fraksional (${p.map(v=>v.toFixed(2)).join(', ')}).`});
 explorerViewer.showCell=document.getElementById('xcell').checked;explorerViewer.showAtoms=document.getElementById('xatm').checked;explorerViewer.atomScale=document.getElementById('xtouch').checked?1.45:1;explorerViewer.draw();
 document.getElementById('xstageLabel').textContent=`Tahap 2 — Struktur atom ${m.structureName}`;
 document.getElementById('xcap').textContent='Seret untuk memutar · scroll untuk zoom · klik atom untuk memilih.';
 document.getElementById('xsel').textContent='Klik atom untuk melihat koordinat atom yang dipilih.';materialInfo();
}
function startZoom(){
 if(explorerStage==='crystal'){revealCrystal();return;}
 document.getElementById('xmaterial').classList.add('zooming');document.getElementById('xstageLabel').textContent='Memperbesar tampilan menuju susunan atom…';
 document.getElementById('xcap').textContent='Animasi konseptual dari sampel material menuju model kristal ideal.';
 clearTimeout(zoomTimer);zoomTimer=setTimeout(revealCrystal,1150);
}
function initExplorer(){
 renderCatalog();showMaterial();
 document.getElementById('xgo').onclick=startZoom;document.getElementById('xre').onclick=()=>{showMaterial();startZoom();};
 document.getElementById('xsk').onclick=()=>{clearTimeout(zoomTimer);revealCrystal();};
 document.getElementById('xreset').onclick=()=>{if(explorerStage==='crystal'&&explorerViewer)explorerViewer.reset();else showMaterial();};
 document.getElementById('xcell').addEventListener('change',e=>{if(explorerViewer){explorerViewer.showCell=e.target.checked;explorerViewer.draw();}});
 document.getElementById('xatm').addEventListener('change',e=>{if(explorerViewer){explorerViewer.showAtoms=e.target.checked;explorerViewer.draw();}});
 document.getElementById('xtouch').addEventListener('change',e=>{if(explorerViewer){explorerViewer.atomScale=e.target.checked?1.45:1;explorerViewer.draw();}});
}
initExplorer();

/* ============================================================
   CRYSTAL MISSION (KUIS)
   ============================================================ */
const QUESTIONS = [
  { q:"Struktur kristal terbentuk dari ...", opts:["kisi saja","basis saja","kisi + basis","molekul saja"], a:2, exp:"Struktur kristal = lattice + basis." },
  { q:"Jumlah atom efektif per unit sel konvensional BCC adalah ...", opts:["1","2","4","8"], a:1, exp:"BCC: 8×1/8 + 1 = 2." },
  { q:"Bilangan koordinasi FCC adalah ...", opts:["6","8","12","4"], a:2, exp:"FCC: CN = 12." },
  { q:"Struktur dengan APF ≈ 0,74 adalah ...", opts:["SC","BCC","FCC","Diamond"], a:2, exp:"FCC: APF = π√2/6 ≈ 0,74." },
  { q:"Silikon dan germanium memiliki struktur ...", opts:["SC","BCC","FCC","Diamond cubic"], a:3, exp:"Si/Ge: diamond cubic = FCC + basis 2 atom." },
  { q:"Pada SC, atom bersinggungan sepanjang ...", opts:["sisi kubus (2r = a)","diagonal muka (4r = a√2)","diagonal ruang (4r = a√3)","tidak bersinggungan"], a:0, exp:"SC: 2r = a." },
  { q:"Jumlah atom efektif per unit sel konvensional FCC adalah ...", opts:["1","2","4","6"], a:2, exp:"FCC: 8×1/8 + 6×1/2 = 4." },
  { q:"Pernyataan yang benar tentang titik kisi adalah ...", opts:["selalu berupa atom","titik matematis","selalu berupa molekul","hanya ada di permukaan"], a:1, exp:"Titik kisi = titik matematis." }
];
let qIndex=0, qScore=0, qAnswered=false;
function renderQuiz() {
  const box = document.getElementById("quiz"); if (!box) return;
  if (qIndex >= QUESTIONS.length) {
    const pct = Math.round(qScore / QUESTIONS.length * 100);
    box.innerHTML = `<h3>Selesai!</h3><p>Skor: <b>${qScore} / ${QUESTIONS.length}</b> (${pct}%)</p>
      <p>${pct>=80?"Luar biasa! 🎉":pct>=50?"Bagus, terus belajar! 💪":"Jangan menyerah, coba lagi! 📚"}</p>
      <button class="btn" id="qRestart">↻ Ulangi Kuis</button>`;
    document.getElementById("qRestart").onclick = () => { qIndex=0; qScore=0; qAnswered=false; renderQuiz(); };
    return;
  }
  const item = QUESTIONS[qIndex];
  const pct = Math.round(qIndex / QUESTIONS.length * 100);
  box.innerHTML = `<div class="small">Soal ${qIndex+1} dari ${QUESTIONS.length} · Skor: ${qScore}</div>
    <div style="height:8px;background:var(--bg);border-radius:4px;margin:6px 0 12px;overflow:hidden">
      <div style="height:100%;width:${pct}%;background:var(--cyan);transition:width .3s"></div></div>
    <h3>${item.q}</h3>
    <div id="qOpts">${item.opts.map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join("")}</div>
    <div id="qExp" class="small" style="margin-top:8px"></div>`;
  qAnswered = false;
  box.querySelectorAll(".opt").forEach(btn=>{
    btn.onclick = () => {
      if (qAnswered) return; qAnswered = true;
      const chosen = +btn.dataset.i, correct = chosen === item.a;
      box.querySelectorAll(".opt").forEach((b,i)=>{
        b.disabled = true;
        if (i === item.a) b.classList.add("ok");
        else if (i === chosen) b.classList.add("no");
      });
      if (correct) qScore++;
      document.getElementById("qExp").innerHTML = `<b>${correct?"✔ Benar!":"✘ Salah."}</b> ${item.exp}`;
      const next = document.createElement("button");
      next.className = "btn";
      next.textContent = qIndex+1 < QUESTIONS.length ? "Soal Berikutnya ▶" : "Lihat Hasil ▶";
      next.style.marginTop = "10px";
      next.onclick = () => { qIndex++; renderQuiz(); };
      box.appendChild(next);
    };
  });
}
renderQuiz();

})();