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

// SKETCH 31: OBJECTS ERASED, SHADOWS KEPT — cast shadows only, no objects
put(`<rect width="${W}" height="${H}" fill="#0a0a0a"/>`);
// sphere shadow
put(`<ellipse cx="${W*0.18}" cy="${H*0.82}" rx="150" ry="40" fill="${gray(6,0.85)}"/>`);
// cube shadow
put(`<polygon points="${W*0.38-90},${H*0.85} ${W*0.38+90},${H*0.85} ${W*0.38+130},${H*0.9} ${W*0.38-50},${H*0.9}" fill="${gray(6,0.85)}"/>`);
// chair shadow (two overlapping soft ellipses)
put(`<ellipse cx="${W*0.62}" cy="${H*0.84}" rx="70" ry="22" fill="${gray(6,0.7)}"/>`);
put(`<ellipse cx="${W*0.62+40}" cy="${H*0.9}" rx="90" ry="16" fill="${gray(6,0.6)}"/>`);
// bird-in-flight shadow, small and sharp, off in the sky area (unusually high)
put(`<path d="M${W*0.82-40},${H*0.3} Q${W*0.82},${H*0.24} ${W*0.82+40},${H*0.3}" fill="none" stroke="${gray(10,0.6)}" stroke-width="4"/>`);
put(`<text x="${W/2}" y="${H-40}" text-anchor="middle" fill="${red(45,0.5)}" font-family="Courier New,monospace" font-size="14">NO OBJECTS WERE DRAWN. ONLY THEIR SHADOWS.</text>`);
paint();
