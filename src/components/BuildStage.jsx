import { memo } from 'react';

/*
  One building drawn at eight stages: 1 blueprint, 2 foundation, 3-5 frame with crane,
  6 glass, 7 fit-out, 8 finished. Each step of the career timeline shows the next stage.
  Isometric drawing on a 348 x 276 canvas; p() maps grid position + floor to the canvas.
*/
const B = '#1F62AE', I = '#22303f';
const S = 21, F = 15.8, cx = 158, by = 176;
const p = (x,y,z)=>[(cx+(x-y)*S*.88).toFixed(1),(by+(x+y)*S*.46-z*F).toFixed(1)];
const poly=(a,o)=>`<polygon points="${a.map(q=>q.join()).join(' ')}" ${o}/>`,ln=(a,b,o)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" ${o}/>`;
function box(x0,y0,x1,y1,z0,z1,L,R,T,st){return poly([p(x0,y1,z0),p(x1,y1,z0),p(x1,y1,z1),p(x0,y1,z1)],`fill="${L}" ${st}`)+poly([p(x1,y1,z0),p(x1,y0,z0),p(x1,y0,z1),p(x1,y1,z1)],`fill="${R}" ${st}`)+poly([p(x0,y0,z1),p(x1,y0,z1),p(x1,y1,z1),p(x0,y1,z1)],`fill="${T}" ${st}`)}
function ghost(x0,y0,x1,y1,h,o){return box(x0,y0,x1,y1,0,h,'none','none','none',`stroke="${B}" stroke-width="1.1" stroke-dasharray="5 4" opacity="${o}"`)}
function frame(x0,y0,x1,y1,a,b){let s='';const st=`stroke="${I}" stroke-width=".9"`;for(let f=a;f<b;f++){
 for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)s+=ln(p(x,y,f),p(x,y,f+1),`${st} opacity="${x===x1||y===y1?1:.35}"`);
 s+=box(x0,y0,x1,y1,f+.86,f+1,'#fff','#e8eff7','rgba(255,255,255,.75)',st)}return s}
function glass(x0,y0,x1,y1,a,b,fin){let s='';for(let f=a;f<b;f++){s+=box(x0,y0,x1,y1,f,f+1,fin?'#2f7fd0':'#cfe1f4',fin?'#1c5698':'#a9c8e8',fin?'#e9f1f9':'#f4f8fc',`stroke="${fin?'#eaf3fc':I}" stroke-width=".7"`);
 for(let x=x0;x<x1;x++)s+=w([p(x+.14,y1,f+.2),p(x+.86,y1,f+.2),p(x+.86,y1,f+.85),p(x+.14,y1,f+.85)],x*3+f*7);
 for(let y=y0;y<y1;y++)s+=w([p(x1,y+.86,f+.2),p(x1,y+.14,f+.2),p(x1,y+.14,f+.85),p(x1,y+.86,f+.85)],y*5+f*3+2)}
 function w(a,k){return poly(a,fin?`fill="${k%4===0?'#ffd873':k%3===0?'#bfe0fb':'#8fc4f2'}"`:'fill="#fff" opacity=".75"')}return s}
function tree(x,y,k,sk){const q=p(x,y,0);return `<g transform="translate(${q}) scale(${k})" ${sk?`fill="none" stroke="${I}"`:''}><path d="M0 0V-8" stroke="${sk?I:'#6b4a2f'}" stroke-width="2"/><circle cy="-14" r="8" ${sk?'':'fill="#1E8767"'}/><circle cx="-3" cy="-16" r="4" ${sk?'opacity="0"':'fill="#3fae88"'}/></g>`}
function crane(h){const a=p(-1.1,-.4,0),X=+a[0],Y=+a[1],T=Y-h;let s=`<g stroke="${B}" stroke-width="1.5" fill="none"><path d="M${X-4} ${Y}V${T}M${X+4} ${Y}V${T}M${X-38} ${T}H${X+128}M${X} ${T-20}L${X+124} ${T}M${X} ${T-20}L${X-36} ${T}M${X-4} ${T}L${X} ${T-20}L${X+4} ${T}M${X+92} ${T}V${T+26}"/><path stroke-width=".9" d="`;for(let y=Y;y>T+8;y-=9)s+=`M${X-4} ${y}L${X+4} ${y-9}`;for(let x=X+6;x<X+122;x+=9)s+=`M${x} ${T}l4.500 -${(20*(1-(x-X)/124)*.55).toFixed(1)}l4.500 ${(20*(1-(x-X)/124)*.55).toFixed(1)}`;return s+`"/><rect x="${X+82}" y="${T+26}" width="20" height="6" fill="${B}"/><rect x="${X-38}" y="${T}" width="14" height="10" fill="${B}"/></g>`}

function art(n){let s='',fin=n===8;
 s+=`<defs><linearGradient id="k${n}" x2="0" y2="1"><stop stop-color="#7fc0f5"/><stop offset="1" stop-color="#eaf6ff"/></linearGradient></defs>`;
 if(n>=7)s+=`<rect width="348" height="276" fill="url(#k${n})" opacity="${fin?1:.4}"/>`; else s+=`<rect width="348" height="276" fill="${n===1?'#1F62AE':'#f7fafd'}"/>`;
 let g='';for(let i=0;i<348;i+=14)g+=`M${i} 0V276`;for(let i=0;i<276;i+=14)g+=`M0 ${i}H348`;if(n<7)s+=`<path d="${g}" stroke="${n===1?'#fff':B}" stroke-width=".5" opacity="${n===1?.2:.13}"/>`;
 if(fin)s+=`<g fill="#fff" opacity=".9"><ellipse cx="270" cy="62" rx="34" ry="9"/><ellipse cx="288" cy="54" rx="20" ry="10"/><ellipse cx="60" cy="88" rx="28" ry="7"/></g><g fill="#a9cdeb">${[[8,120],[34,96],[62,132],[258,110],[286,84],[316,124]].map(([x,h])=>`<rect x="${x}" y="${236-h}" width="24" height="${h}" opacity=".6"/>`).join('')}</g>`;
 if(n===1){s+=`<g>${ghost(0,0,3,3,8,1)+ghost(3,0,5,3,4,1)}</g>`.replaceAll(B,'#fff');const a=p(0,3,0),b=p(5,3,0),c=p(5,0,0);
  s+=`<g stroke="#fff" stroke-width="1" fill="none"><path d="M${a[0]-26} ${a[1]}V${a[1]-8*F}M${a[0]-31} ${a[1]}h10M${a[0]-31} ${a[1]-8*F}h10M${a[0]} ${+a[1]+16}L${b[0]} ${+b[1]+16}M${b[0]} ${+b[1]+16}L${c[0]} ${+c[1]+16}"/><circle cx="300" cy="66" r="20"/><path d="M300 40V92M274 66H326M300 52l-5 14h10z"/></g><g fill="#fff" font-family="Inter" font-size="10" font-weight="600"><text x="${a[0]-60}" y="${a[1]-4*F}">GOAL</text><text x="296" y="36">N</text></g>`;return s}
 // ground
 s+=poly([p(-1.6,-1.2,0),p(6.4,-1.2,0),p(6.4,4.4,0),p(-1.6,4.4,0)],`fill="${fin?'#8fcf9c':n===7?'#d5ecd9':'#fff'}" stroke="${fin?'none':I}" stroke-width=".8" ${n<7?'opacity=".9"':''}`);
 if(fin)s+=poly([p(-1.6,3.5,0),p(6.4,3.5,0),p(6.4,4.4,0),p(-1.6,4.4,0)],'fill="#5f6d7c"')+ln(p(-1.6,3.95,0),p(6.4,3.95,0),'stroke="#fff" stroke-width="1.4" stroke-dasharray="8 7"');
 if(n>=3&&n<=7)s+=crane(n===3?96:134);
 if(n===2){s+=box(0,0,3,3,0,.35,'#cfe1f4','#a9c8e8','#fff',`stroke="${I}"`)+box(3,0,5,3,0,.35,'#cfe1f4','#a9c8e8','#fff',`stroke="${I}"`);for(let x=0;x<=5;x++)for(let y=0;y<=3;y++)s+=ln(p(x,y,.35),p(x,y,.95),`stroke="${B}" stroke-width="2"`);s+=ghost(0,0,3,3,8,.6)+ghost(3,0,5,3,4,.6);return s}
 const tw=[0,0,0,2,5,8,8,8,8][n],wg=[0,0,0,1,3,4,4,4,4][n],gt=[0,0,0,0,0,2,6,8,8][n],gw=[0,0,0,0,0,1,4,4,4][n];
 if(tw<8)s+=ghost(0,0,3,3,8,.45);
 if(gt)s+=glass(0,0,3,3,0,gt,n>=7);s+=frame(0,0,3,3,gt,tw);
 if(wg<4)s+=ghost(3,0,5,3,4,.45);
 if(gw)s+=glass(3,0,5,3,0,gw,n>=7);s+=frame(3,0,5,3,gw,wg);
 if(n>=7){s+=box(.7,.7,2.2,2.2,8,8.7,'#dbe8f5','#b5cde6','#fff','stroke="#7f9fc2" stroke-width=".6"');for(let i=0;i<4;i++){const q=p(3.4+(i%2)*.9,.7+(i>>1)*1.2,4);s+=`<ellipse cx="${q[0]}" cy="${q[1]}" rx="9" ry="5" fill="#3fae88"/>`}}
 if(fin){const q=p(1.5,1.5,8.7);s+=`<path d="M${q[0]} ${q[1]}v-30" stroke="${I}" stroke-width="1.6"/><path d="M${q[0]} ${q[1]-30}h22l-6 6 6 6h-22z" fill="#DE354C"/>`}
 if(n>=6)[[ -.9,3],[1.2,3.3],[5.9,2.4],[5.9,.4],[-1,1.2]].forEach(([x,y])=>s+=tree(x,y,n===6?.7:.95,n===6));
 if(fin)[[2.2,3.3,'#DE354C'],[2.7,3.35,'#F9B000'],[4.3,3.3,'#fff'],[4.7,3.3,'#22303f']].forEach(([x,y,c])=>{const q=p(x,y,0);s+=`<path d="M${q[0]} ${q[1]}v-6" stroke="${c}" stroke-width="3" stroke-linecap="round"/><circle cx="${q[0]}" cy="${q[1]-9.500}" r="1.900" fill="#e8b98f"/>`});
 return s}

const DRAWN = Array.from({ length: 8 }, (_, i) => art(i + 1));

export default memo(function BuildStage({ stage }) {
  return <svg className={stage === 1 ? 'bs-plan' : stage < 7 ? 'bs-draft' : undefined} viewBox="0 0 348 276" preserveAspectRatio="xMidYMid slice" aria-hidden="true" dangerouslySetInnerHTML={{ __html: DRAWN[stage - 1] }} />;
});
