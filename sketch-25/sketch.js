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

// SKETCH 25: THE INWARD TIDE — wave stripes fold toward a vertical seam
put(`<rect width="${W}" height="${H}" fill="#0a0a0a"/>`);
const seamX=W/2, rows=60, rh=H/rows;
for (let j=0;j<rows;j++){
  const y=j*rh;
  let d=`M0,${y.toFixed(1)} `;
  for (let x=0;x<=W;x+=20){
    const distFromSeam = Math.abs(x-seamX)/(W/2);
    const fold = Math.pow(1-distFromSeam,2)*30;
    d += `L${x},${(y+Math.sin(x*0.01+j)*4 - fold).toFixed(1)} `;
  }
  const col = j%8===0 ? red(irnd(35,55),0.8) : gray(irnd(14,26),0.6);
  put(`<path d="${d}" fill="none" stroke="${col}" stroke-width="1.4"/>`);
}
put(`<line x1="${seamX}" y1="0" x2="${seamX}" y2="${H}" stroke="${red(50,0.25)}" stroke-width="1" stroke-dasharray="4 8"/>`);
paint();
