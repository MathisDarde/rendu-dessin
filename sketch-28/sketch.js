let W = 1920, H = 1080;
let BODY = '', DEFS = '', DEFI = 0;
function rnd(a,b){ if(b===undefined){b=a;a=0;} return a+Math.random()*(b-a); }
function irnd(a,b){ return Math.floor(rnd(a,b)); }
function put(s){ BODY += s; }
function def(s){ DEFS += s; }
function nextId(p){ return (p||'g') + (DEFI++); }
function red(l,a){ if(a===undefined)a=1; return `hsla(${irnd(350,360)},${irnd(65,90)}%,${l}%,${a})`; }
function gray(l,a){ if(a===undefined)a=1; return `hsla(0,0%,${l}%,${a})`; }
function GLOW_DEF(id,dev){ return `<filter id="${id}"><feGaussianBlur stdDeviation="${dev}"/></filter>`; }
const INK = '#f3ede4';
function paint(){
  document.querySelectorAll('svg,canvas').forEach(n=>n.remove());
  const NS='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(NS,'svg');
  svg.setAttribute('width',W); svg.setAttribute('height',H);
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  svg.style.position='fixed'; svg.style.inset='0'; svg.style.background='#0a0a0a';
  const defs=document.createElementNS(NS,'defs'); defs.innerHTML=DEFS; svg.appendChild(defs);
  const g=document.createElementNS(NS,'g'); g.innerHTML=BODY; svg.appendChild(g);
  document.getElementById('canvas-container').appendChild(svg);
  window.onkeydown=(e)=>{
    if(e.key==='e'||e.key==='E'){
      const blob=new Blob([svg.outerHTML],{type:'image/svg+xml'});
      const url=URL.createObjectURL(blob);
      const a=document.createElement('a'); a.href=url; a.download='sketch.svg'; a.click();
    }
  };
}

// SKETCH 28: TWO TEXTURES, ONE SEAM — left woven crosshatch, right cracked-earth
put(`<rect width="${W}" height="${H}" fill="#0a0a0a"/>`);
// left half: crosshatch weave
const step=18;
for (let y=0;y<H;y+=step){
  put(`<line x1="0" y1="${y}" x2="${W/2}" y2="${y+step*0.6}" stroke="${gray(irnd(16,26),0.5)}" stroke-width="1.4"/>`);
}
for (let x=0;x<W/2;x+=step){
  put(`<line x1="${x}" y1="0" x2="${x+step*0.6}" y2="${H}" stroke="${red(irnd(25,40),0.35)}" stroke-width="1"/>`);
}
// right half: cracked earth via jittered voronoi-ish cell borders
put(`<rect x="${W/2}" y="0" width="${W/2}" height="${H}" fill="${gray(10,1)}"/>`);
const cells=26;
for (let i=0;i<cells;i++){
  const cx=W/2+rnd(0,W/2), cy=rnd(0,H);
  let d=`M${cx},${cy} `;
  for (let k=0;k<3;k++) d += `L${(cx+rnd(-90,90)).toFixed(1)},${(cy+rnd(-90,90)).toFixed(1)} `;
  put(`<path d="${d}" fill="none" stroke="${gray(irnd(20,32),0.6)}" stroke-width="1.5"/>`);
}
put(`<line x1="${W/2}" y1="0" x2="${W/2}" y2="${H}" stroke="${red(45,0.5)}" stroke-width="2"/>`);
paint();
