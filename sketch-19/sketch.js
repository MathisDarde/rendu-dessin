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

// SKETCH 19: DEAD-END STREETS — random-walk map, every path stops at a cul-de-sac
put(`<rect width="${W}" height="${H}" fill="#0a0a0a"/>`);
function walk(x,y){
  let d=`M${x.toFixed(1)},${y.toFixed(1)} `;
  const steps = irnd(6,14);
  let dir = irnd(0,4);
  for (let i=0;i<steps;i++){
    dir = (dir + (Math.random()<0.7?0:(Math.random()<0.5?1:-1)) + 4) % 4;
    const len = irnd(40,110);
    if (dir===0) y-=len; else if (dir===1) x+=len; else if (dir===2) y+=len; else x-=len;
    x = Math.max(20,Math.min(W-20,x)); y = Math.max(20,Math.min(H-20,y));
    d += `L${x.toFixed(1)},${y.toFixed(1)} `;
  }
  return {d,x,y};
}
for (let i=0;i<16;i++){
  const {d,x,y} = walk(rnd(W*0.1,W*0.9), rnd(H*0.1,H*0.9));
  put(`<path d="${d}" fill="none" stroke="${gray(24,0.65)}" stroke-width="3"/>`);
  put(`<circle cx="${x}" cy="${y}" r="7" fill="${red(55,0.9)}"/>`);
  put(`<circle cx="${x}" cy="${y}" r="12" fill="none" stroke="${red(55,0.4)}" stroke-width="1.5"/>`);
}
paint();
