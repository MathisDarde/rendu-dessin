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

// SKETCH 13: ONE-LINE THICKET — recursive thorny bushes, each one continuous path
put(`<rect width="${W}" height="${H}" fill="#0a0a0a"/>`);
function branch(x,y,len,angle,depth){
  if (depth<=0) return '';
  const x2=x+Math.cos(angle)*len, y2=y+Math.sin(angle)*len;
  let d = `M${x.toFixed(1)},${y.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)} `;
  d += branch(x2,y2,len*0.72,angle - rnd(0.25,0.55),depth-1);
  d += branch(x2,y2,len*0.72,angle + rnd(0.25,0.55),depth-1);
  return d;
}
const bushX=[W*0.15,W*0.4,W*0.65,W*0.88];
bushX.forEach((bx,idx)=>{
  const d = branch(bx,H*0.9,110,-Math.PI/2,7);
  const isRed = idx===1;
  put(`<path d="${d}" fill="none" stroke="${isRed?red(50,0.85):gray(28,0.7)}" stroke-width="1.3"/>`);
});
put(`<rect x="0" y="${H*0.9}" width="${W}" height="${H*0.1}" fill="${gray(4,1)}"/>`);
paint();
