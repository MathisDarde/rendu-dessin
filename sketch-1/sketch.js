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

// SKETCH 1: ONE RED THREAD
const cols=24, rows=14, cw=W/cols, ch=H/rows;
put(`<rect width="${W}" height="${H}" fill="#0a0a0a"/>`);
const gi = irnd(0,cols), gj = irnd(0,rows);
const glowId=nextId('glow'); def(GLOW_DEF(glowId,6));
for (let j=0;j<rows;j++){
  for (let i=0;i<cols;i++){
    const isChosen = i===gi && j===gj;
    const pad = cw*0.14;
    const x=i*cw+pad, y=j*ch+pad, w=cw-pad*2, h=ch-pad*2;
    if (isChosen){
      put(`<rect x="${x-6}" y="${y-6}" width="${w+12}" height="${h+12}" fill="none" stroke="${red(55,0.9)}" stroke-width="3" filter="url(#${glowId})"/>`);
      put(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${red(60,1)}" stroke-width="2.5"/>`);
    } else {
      put(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${gray(irnd(20,32),0.7)}" stroke-width="1"/>`);
    }
  }
}
paint();
