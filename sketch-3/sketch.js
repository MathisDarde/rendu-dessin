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

// SKETCH 3: THE WOBBLE CIRCLE — outline built from skewed brick "pixels"
put(`<rect width="${W}" height="${H}" fill="#0a0a0a"/>`);
const cx=W/2, cy=H/2, R=380, skew=7, n=260;
for (let i=0;i<n;i++){
  const a = (i/n)*Math.PI*2;
  const x = cx + Math.cos(a)*R, y = cy + Math.sin(a)*R;
  const size = 10;
  const pts = `${x+skew},${y} ${x+size+skew},${y} ${x+size},${y+size} ${x},${y+size}`;
  put(`<polygon points="${pts}" fill="${red(irnd(30,55),0.85)}" />`);
}
for (let ring=1;ring<=4;ring++){
  put(`<circle cx="${cx}" cy="${cy}" r="${R-ring*26}" fill="none" stroke="${gray(20,0.25/ring)}" stroke-width="1"/>`);
}
paint();
