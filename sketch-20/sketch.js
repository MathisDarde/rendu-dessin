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

// SKETCH 20: TILES THAT FLINCH — jitter grows near a fixed pressure point
put(`<rect width="${W}" height="${H}" fill="#0a0a0a"/>`);
const cols=22, rows=13, cw=W/cols, ch=H/rows;
const px=W*0.5, py=H*0.5;
for (let j=0;j<rows;j++){
  for (let i=0;i<cols;i++){
    const cx=i*cw+cw/2, cy=j*ch+ch/2;
    const dist=Math.hypot(cx-px,cy-py);
    const maxDist=Math.hypot(W/2,H/2);
    const push = (1-dist/maxDist);
    const dx=(cx-px)/(dist||1), dy=(cy-py)/(dist||1);
    const jx=cx+dx*push*40, jy=cy+dy*push*40;
    const size=cw*0.5;
    const col = (i+j)%9===0 ? red(irnd(35,55),0.85) : gray(irnd(16,30),0.65);
    put(`<rect x="${(jx-size/2).toFixed(1)}" y="${(jy-size/2).toFixed(1)}" width="${size.toFixed(1)}" height="${size.toFixed(1)}" fill="${col}"/>`);
  }
}
paint();
