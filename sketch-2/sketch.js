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

// SKETCH 2: 40,000 REDS — every cell hue/light nudged by an irrational step so none repeat
const cols=200, rows=200, cw=W/cols, ch=H/rows;
put(`<rect width="${W}" height="${H}" fill="#0a0a0a"/>`);
const GOLD=0.6180339887;
let seed=0.1;
for (let j=0;j<rows;j++){
  for (let i=0;i<cols;i++){
    seed = (seed + GOLD) % 1;
    const h = 350 + seed*10;
    const l = 6 + ((i*rows+j)*GOLD % 1) * 30;
    put(`<rect x="${(i*cw).toFixed(1)}" y="${(j*ch).toFixed(1)}" width="${cw+0.5}" height="${ch+0.5}" fill="hsl(${h.toFixed(2)},70%,${l.toFixed(2)}%)"/>`);
  }
}
paint();
