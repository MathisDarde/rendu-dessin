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

// SKETCH 24: NINETY LINES, ONE LIAR — straight lines, one is a jagged zigzag
put(`<rect width="${W}" height="${H}" fill="#0a0a0a"/>`);
const n=90, gap=H/n, liar=irnd(0,n);
for (let i=0;i<n;i++){
  const y=i*gap+gap/2;
  if (i===liar){
    let d=`M0,${y} `;
    for (let x=0;x<=W;x+=30) d += `L${x},${(y+((x/30)%2===0?18:-18)).toFixed(1)} `;
    put(`<path d="${d}" fill="none" stroke="${red(58,0.95)}" stroke-width="2.5"/>`);
  } else {
    put(`<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${gray(20,0.55)}" stroke-width="1"/>`);
  }
}
paint();
