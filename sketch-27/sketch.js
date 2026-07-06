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

// SKETCH 27: THE PAUSE BUTTON — motion-blur trails baked statically, no real motion
put(`<rect width="${W}" height="${H}" fill="#0a0a0a"/>`);
const cols=16, rows=9, cw=W/cols, ch=H/rows;
for (let j=0;j<rows;j++){
  for (let i=0;i<cols;i++){
    const cx=i*cw+cw/2, cy=j*ch+ch/2;
    const seedAngle = (i*13+j*7)%360;
    const trails=6;
    for (let t=0;t<trails;t++){
      const a = (seedAngle + t*4) * Math.PI/180;
      const r = cw*0.28 - t*2;
      const alpha = 0.5 - t*0.07;
      const col = (i+j)%5===0 ? `hsla(355,75%,50%,${alpha})` : `hsla(0,0%,60%,${alpha*0.7})`;
      put(`<rect x="${(cx-r/2+Math.cos(a)*t*3).toFixed(1)}" y="${(cy-r/2+Math.sin(a)*t*3).toFixed(1)}" width="${r.toFixed(1)}" height="${r.toFixed(1)}" fill="${col}" transform="rotate(${seedAngle} ${cx} ${cy})"/>`);
    }
  }
}
paint();
