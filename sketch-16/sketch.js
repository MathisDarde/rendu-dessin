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

// SKETCH 16: ALL LINES BUT ONE — dense vertical field, one glowing curved line
put(`<rect width="${W}" height="${H}" fill="#0a0a0a"/>`);
const gap=6, special=irnd(0,Math.floor(W/gap));
const glowId=nextId('glow'); def(GLOW_DEF(glowId,5));
for (let i=0, x=0; x<W; x+=gap, i++){
  if (i===special){
    let d=`M${x},0 `;
    for (let y=0;y<=H;y+=40){
      d += `L${(x+Math.sin(y*0.02)*30).toFixed(1)},${y} `;
    }
    put(`<path d="${d}" fill="none" stroke="${red(55,0.9)}" stroke-width="3" filter="url(#${glowId})"/>`);
  } else {
    put(`<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${gray(irnd(12,20),0.6)}" stroke-width="1"/>`);
  }
}
paint();
