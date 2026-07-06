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

// SKETCH 6: THE STILL DOT — one glowing dot at a deliberately wrong offset on an infinite grid
put(`<rect width="${W}" height="${H}" fill="#0a0a0a"/>`);
const step=64;
for (let x=0;x<=W;x+=step) put(`<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${gray(14,0.5)}" stroke-width="1"/>`);
for (let y=0;y<=H;y+=step) put(`<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${gray(14,0.5)}" stroke-width="1"/>`);
const glowId=nextId('glow'); def(GLOW_DEF(glowId,14));
const dotX = W*0.5 + step*0.5, dotY = H*0.5 - step*0.5; // deliberately off-grid
put(`<circle cx="${dotX}" cy="${dotY}" r="26" fill="${red(55,0.55)}" filter="url(#${glowId})"/>`);
put(`<circle cx="${dotX}" cy="${dotY}" r="7" fill="${red(65,1)}"/>`);
paint();
