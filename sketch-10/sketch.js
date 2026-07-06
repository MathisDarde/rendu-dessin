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

// SKETCH 10: THE FOLD LINE — spiral (top) unravels to dust (bottom)
put(`<rect width="${W}" height="${H}" fill="#0a0a0a"/>`);
const n=420, cx=W/2, cy=H*0.28;
for (let i=0;i<n;i++){
  const t=i/n;
  const fold = t; // 0 = tight spiral, 1 = scattered
  const spiralA = t*Math.PI*18;
  const spiralR = t*420;
  const sx = cx+Math.cos(spiralA)*spiralR, sy=cy+Math.sin(spiralA)*spiralR*0.4 + t*H*0.65;
  const scatterX = rnd(0,W), scatterY = H*0.35 + rnd(0,H*0.6);
  const x = sx*(1-fold) + scatterX*fold;
  const y = sy*(1-fold) + scatterY*fold;
  const col = i%4===0 ? red(irnd(35,60),0.8) : gray(irnd(20,40),0.6);
  put(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(2+fold*2).toFixed(1)}" fill="${col}"/>`);
}
paint();
