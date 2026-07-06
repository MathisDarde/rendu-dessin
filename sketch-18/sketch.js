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

// SKETCH 18: RELUCTANT NEIGHBORS — particles repel over baked simulation steps
const N=44;
let pts=[]; for (let i=0;i<N;i++) pts.push({x:rnd(W*0.2,W*0.8), y:rnd(H*0.2,H*0.8)});
for (let step=0; step<40; step++){
  for (let i=0;i<N;i++){
    let fx=0, fy=0;
    for (let j=0;j<N;j++){
      if (i===j) continue;
      const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y;
      const d2=Math.max(dx*dx+dy*dy,400);
      fx += dx/d2*800; fy += dy/d2*800;
    }
    pts[i].x = Math.min(W-20,Math.max(20,pts[i].x+fx));
    pts[i].y = Math.min(H-20,Math.max(20,pts[i].y+fy));
  }
}
put(`<rect width="${W}" height="${H}" fill="#0a0a0a"/>`);
for (let i=0;i<N;i++){
  for (let j=i+1;j<N;j++){
    const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y;
    const dist=Math.hypot(dx,dy);
    if (dist<180) put(`<line x1="${pts[i].x.toFixed(1)}" y1="${pts[i].y.toFixed(1)}" x2="${pts[j].x.toFixed(1)}" y2="${pts[j].y.toFixed(1)}" stroke="${gray(20,(1-dist/180)*0.5)}" stroke-width="1"/>`);
  }
}
pts.forEach((p,i)=>put(`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="6" fill="${i%6===0?red(55,0.9):gray(65,0.8)}"/>`));
paint();
