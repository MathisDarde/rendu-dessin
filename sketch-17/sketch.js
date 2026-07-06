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

// SKETCH 17: THE UNEVEN VIGNETTE — off-center vignette with red bleed on one edge
const bgId=nextId('bg');
def(`<radialGradient id="${bgId}" cx="30%" cy="35%" r="80%"><stop offset="0%" stop-color="hsl(0,0%,14%)"/><stop offset="60%" stop-color="hsl(0,0%,4%)"/><stop offset="100%" stop-color="hsl(0,0%,1%)"/></radialGradient>`);
put(`<rect width="${W}" height="${H}" fill="url(#${bgId})"/>`);
const bleedId=nextId('bleed');
def(`<linearGradient id="${bleedId}" x1="1" y1="0" x2="0" y2="0"><stop offset="0%" stop-color="hsl(355,80%,35%)" stop-opacity="0.6"/><stop offset="100%" stop-color="hsl(355,80%,35%)" stop-opacity="0"/></linearGradient>`);
put(`<rect width="${W}" height="${H}" fill="url(#${bleedId})"/>`);
paint();
