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

// SKETCH 0: RADIAL SPIRE (BASE)
const cx=W/2, cy=H/2, sides=6;
const bgId=nextId('bg');
def(`<radialGradient id="${bgId}" cx="50%" cy="45%" r="75%"><stop offset="0%" stop-color="hsl(0,0%,9%)"/><stop offset="100%" stop-color="hsl(0,0%,2%)"/></radialGradient>`);
put(`<rect width="${W}" height="${H}" fill="url(#${bgId})"/>`);
let r=40, rot=0;
for (let i=0;i<16;i++){
  const isRed = i%3===0;
  const pts=[];
  for (let s=0;s<sides;s++){
    const a = rot + (s/sides)*Math.PI*2;
    pts.push(`${(cx+Math.cos(a)*r).toFixed(1)},${(cy+Math.sin(a)*r).toFixed(1)}`);
  }
  const col = isRed ? red(irnd(35,60),0.9) : gray(irnd(18,42),0.55);
  put(`<polygon points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="${isRed?2.6:1}"/>`);
  r *= 1.155; rot += 0.19;
}
for (let s=0;s<sides;s++){
  const a=(s/sides)*Math.PI*2;
  put(`<line x1="${cx}" y1="${cy}" x2="${cx+Math.cos(a)*r}" y2="${cy+Math.sin(a)*r}" stroke="hsla(0,0%,25%,0.35)" stroke-width="1"/>`);
}
paint();
