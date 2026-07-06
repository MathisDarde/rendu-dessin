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

// SKETCH 9: PLOTS WITH NOTHING PLANTED — bordered empty plots, one hand-drawn X
put(`<rect width="${W}" height="${H}" fill="#0a0a0a"/>`);
const cols=8, rows=5, cw=W/cols, ch=H/rows;
const markI = irnd(0,cols), markJ = irnd(0,rows);
for (let j=0;j<rows;j++){
  for (let i=0;i<cols;i++){
    const x=i*cw+20, y=j*ch+20, w=cw-40, h=ch-40;
    put(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${gray(24,0.8)}" stroke-width="2"/>`);
    put(`<rect x="${x+8}" y="${y+8}" width="${w-16}" height="${h-16}" fill="none" stroke="${gray(16,0.5)}" stroke-width="1"/>`);
    if (i===markI && j===markJ){
      put(`<line x1="${x+20}" y1="${y+20}" x2="${x+w-20}" y2="${y+h-20}" stroke="${red(55,0.9)}" stroke-width="3"/>`);
      put(`<line x1="${x+w-20}" y1="${y+20}" x2="${x+20}" y2="${y+h-20}" stroke="${red(55,0.9)}" stroke-width="3"/>`);
    }
  }
}
paint();
