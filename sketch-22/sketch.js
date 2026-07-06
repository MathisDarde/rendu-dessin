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

// SKETCH 22: A WEATHER REPORT IN ONE SHAPE — deformed blob encodes temp/wind/humidity
const temp = rnd(0,1), wind = rnd(0,1), humidity = rnd(0,1);
put(`<rect width="${W}" height="${H}" fill="#0a0a0a"/>`);
const cx=W/2, cy=H/2, baseR=260, n=140;
let d='';
for (let i=0;i<=n;i++){
  const a=(i/n)*Math.PI*2;
  const bump = Math.sin(a*6+wind*10)*wind*40 + Math.cos(a*3)*humidity*25;
  const r = baseR + bump;
  const x=cx+Math.cos(a)*r, y=cy+Math.sin(a)*r;
  d += (i===0?'M':'L') + x.toFixed(1)+','+y.toFixed(1)+' ';
}
d += 'Z';
put(`<path d="${d}" fill="hsl(355,${(40+temp*40).toFixed(0)}%,${(15+temp*25).toFixed(0)}%)" stroke="${INK}" stroke-width="1" opacity="0.9"/>`);
put(`<text x="${cx}" y="${H-60}" text-anchor="middle" fill="${gray(45,0.7)}" font-family="Courier New,monospace" font-size="14">TEMP ${(temp*30).toFixed(1)}C · WIND ${(wind*60).toFixed(0)}KM/H · HUMIDITY ${(humidity*100).toFixed(0)}%</text>`);
paint();
