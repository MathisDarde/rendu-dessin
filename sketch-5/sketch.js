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

// SKETCH 5: SPELL "MORE" — small circles positioned to form the word
put(`<rect width="${W}" height="${H}" fill="#0a0a0a"/>`);
// crude bitmap font: 5x7 grid per letter, 1 = dot
const FONT = {
  M:['10001','11011','10101','10101','10001','10001','10001'],
  O:['01110','10001','10001','10001','10001','10001','01110'],
  R:['11110','10001','10001','11110','10100','10010','10001'],
  E:['11111','10000','11110','10000','10000','10000','11111']
};
const word='MORE';
const cell=14, letterGap=cell*2, startX=W/2 - (word.length*5*cell + (word.length-1)*letterGap)/2, startY=H/2-3.5*cell;
let count=0;
word.split('').forEach((ch,li)=>{
  const grid = FONT[ch];
  grid.forEach((row,ry)=>{
    row.split('').forEach((bit,rx)=>{
      if (bit==='1'){
        const x = startX + li*(5*cell+letterGap) + rx*cell + cell/2;
        const y = startY + ry*cell + cell/2;
        put(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(cell*0.42).toFixed(1)}" fill="${red(irnd(45,65),0.9)}"/>`);
        count++;
      }
    });
  });
});
put(`<text x="${W/2}" y="${H-60}" text-anchor="middle" fill="${gray(35,0.6)}" font-family="Courier New,monospace" font-size="16">${count} CIRCLES SPELLING "MORE"</text>`);
paint();
