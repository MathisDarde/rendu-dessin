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

// SKETCH 8: SHADOWS FACING THE SUN — shadows cast toward the light instead of away
const bgId=nextId('bg');
def(`<linearGradient id="${bgId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="hsl(0,0%,6%)"/><stop offset="100%" stop-color="hsl(0,0%,2%)"/></linearGradient>`);
put(`<rect width="${W}" height="${H}" fill="url(#${bgId})"/>`);
const sunX=W*0.82, sunY=H*0.2;
put(`<circle cx="${sunX}" cy="${sunY}" r="70" fill="${red(60,0.9)}"/>`);
const shapes=[{x:W*0.3,y:H*0.7,w:120,h:180},{x:W*0.5,y:H*0.75,w:90,h:130},{x:W*0.65,y:H*0.68,w:150,h:160}];
shapes.forEach(s=>{
  put(`<rect x="${s.x-s.w/2}" y="${s.y-s.h}" width="${s.w}" height="${s.h}" fill="${gray(20,1)}"/>`);
  // shadow drawn toward the sun instead of away
  const dx = sunX - s.x, dy = sunY - (s.y-s.h/2);
  const len = Math.hypot(dx,dy); const nx=dx/len, ny=dy/len;
  const shadowLen = 220;
  put(`<polygon points="${s.x-s.w/2},${s.y} ${s.x+s.w/2},${s.y} ${s.x+s.w/2+nx*shadowLen},${s.y+ny*shadowLen} ${s.x-s.w/2+nx*shadowLen},${s.y+ny*shadowLen}" fill="${gray(8,0.65)}"/>`);
});
paint();
