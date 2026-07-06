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

// SKETCH 26: WHISPER NETWORK — each cell blends toward two random neighbors over frames
const cols=90, rows=50;
let grid=[];
for (let j=0;j<rows;j++){ grid.push([]); for (let i=0;i<cols;i++) grid[j].push({h:rnd(345,360), l:rnd(4,55)}); }
function at(i,j){ i=(i+cols)%cols; j=(j+rows)%rows; return grid[j][i]; }
for (let f=0; f<45; f++){
  let next=[];
  for (let j=0;j<rows;j++){ next.push([]); for (let i=0;i<cols;i++){
    const a=at(i+irnd(-1,2), j+irnd(-1,2));
    const b=at(i+irnd(-1,2), j+irnd(-1,2));
    const cur=at(i,j);
    next[j].push({h:(cur.h+a.h+b.h)/3, l:(cur.l+a.l+b.l)/3});
  }}
  grid=next;
}
const cw=W/cols, ch=H/rows;
for (let j=0;j<rows;j++) for (let i=0;i<cols;i++){
  const c=grid[j][i];
  put(`<rect x="${(i*cw).toFixed(1)}" y="${(j*ch).toFixed(1)}" width="${(cw+0.5).toFixed(1)}" height="${(ch+0.5).toFixed(1)}" fill="hsl(${c.h.toFixed(1)},60%,${c.l.toFixed(1)}%)"/>`);
}
paint();
