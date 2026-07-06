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

// SKETCH 11: THE MIRROR TEAR — mirrored halves with one deliberate glitch tear
put(`<rect width="${W}" height="${H}" fill="#0a0a0a"/>`);
const tearY = H*rnd(0.35,0.65);
function shapesHalf(offsetSign){
  let s='';
  for (let i=0;i<60;i++){
    const y = rnd(0,H);
    const tornRow = Math.abs(y-tearY) < 40;
    const x = W/2 + offsetSign*rnd(20,W/2-20) + (tornRow? offsetSign*rnd(10,60):0);
    const r = rnd(6,22);
    const col = i%6===0 ? red(irnd(35,60),0.75) : gray(irnd(18,34),0.6);
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${col}"/>`;
  }
  return s;
}
put(shapesHalf(-1));
put(shapesHalf(1));
put(`<line x1="0" y1="${tearY}" x2="${W}" y2="${tearY}" stroke="${red(55,0.5)}" stroke-width="2" stroke-dasharray="14 10"/>`);
put(`<line x1="${W/2}" y1="0" x2="${W/2}" y2="${H}" stroke="${gray(20,0.4)}" stroke-width="1"/>`);
paint();
