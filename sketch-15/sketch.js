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

// SKETCH 15: GHOST SHAPES — near-invisible shapes, visible only where density overlaps
put(`<rect width="${W}" height="${H}" fill="#0a0a0a"/>`);
for (let i=0;i<260;i++){
  const x=rnd(0,W), y=rnd(0,H), size=rnd(20,90), rot=rnd(0,360);
  const alpha = rnd(0.015,0.05);
  const col = i%5===0 ? `hsla(355,70%,45%,${alpha})` : `hsla(0,0%,80%,${alpha})`;
  const kind = i%3;
  if (kind===0) put(`<circle cx="${x}" cy="${y}" r="${size/2}" fill="${col}"/>`);
  else if (kind===1) put(`<rect x="${x}" y="${y}" width="${size}" height="${size}" fill="${col}" transform="rotate(${rot} ${x} ${y})"/>`);
  else put(`<polygon points="${x},${y-size/2} ${x+size/2},${y+size/2} ${x-size/2},${y+size/2}" fill="${col}" transform="rotate(${rot} ${x} ${y})"/>`);
}
paint();
