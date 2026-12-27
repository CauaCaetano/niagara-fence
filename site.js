(()=>{const $=s=>document.querySelector(s);const d=$('#luz'),di=d.querySelector('img'),dp=d.querySelector('p');
document.querySelectorAll('a.abre').forEach(a=>a.addEventListener('click',e=>{if(!d.showModal)return;e.preventDefault();const i=a.querySelector('img');di.src=a.href;di.alt=i.alt;dp.textContent=i.alt;d.showModal()}));
d.addEventListener('click',e=>{if(e.target===d||e.target.tagName==='BUTTON')d.close()});
const r=[1,2,3].map(n=>$('#r'+n));if(!r[0])return;const g=$('#elev g');let resumo='';const op=n=>document.querySelector(`input[name=${n}]:checked`).value,gt=$('#r4'),CO={white:'#fff',tan:'#ddcfb4',clay:'#c2b39c'};
const desenha=()=>{const [L,D,H]=r.map(i=>+i.value),n=Math.max(2,Math.round(L/8)),st=n-1,p=D/st,x0=74,W=700,k=W/L,ky=2.35,top=74,sw=k*8,y=i=>top+i*p*ky,fh=H*ky,cor='#14283c',es=op('estilo'),ct=op('cor'),fl=CO[ct],ig=gt.checked?Math.floor(n/2):-1;let s='';
const ln=(a,b,c,e,w=1.4,x='')=>`<line x1="${a.toFixed(1)}" y1="${b.toFixed(1)}" x2="${c.toFixed(1)}" y2="${e.toFixed(1)}" stroke="${cor}" stroke-width="${w}" ${x}/>`,rc=(a,b,w,h,f='#fff',q=1.4)=>`<rect x="${a.toFixed(1)}" y="${b.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${f}" stroke="${cor}" stroke-width="${q}"/>`;
const gy=x=>top+fh+7+(x-x0)/W*D*ky;s+=ln(x0-20,gy(x0),x0+W+20,gy(x0+W),2);for(let x=x0-14;x<x0+W+14;x+=13)s+=ln(x,gy(x)+3,x-10,gy(x)+15,.8);
for(let i=0;i<n;i++){const x=x0+i*sw,t=y(i),pk=Math.max(5,Math.min(16,Math.round(sw/7)));const ini=t+17,fim=t+fh-14;s+=rc(x,t+8,sw,fh-12,fl);
const lat=es==='privacy with lattice'?Math.min(30,(fim-ini)*.28):0,mei=es==='semi-privacy'?ini+(fim-ini)*.24:0;
if(lat){const q=lat/2;for(let u=0;u<sw-.5;u+=q){const w=Math.min(q,sw-u);for(let v=0;v<2;v++)s+=ln(x+u,ini+v*q,x+u+w,ini+v*q+w,.7)+ln(x+u,ini+(v+1)*q,x+u+w,ini+(v+1)*q-w,.7)}s+=ln(x,ini+lat,x+sw,ini+lat)+ln(x,ini+lat+7,x+sw,ini+lat+7)}
const y0=ini+(lat?lat+7:0),vao=es==='semi-privacy';for(let j=0;j<pk;j++){const u=x+j*sw/pk;if(vao)s+=rc(u+sw/pk*.72,y0,sw/pk*.28,fim-y0,'#8d99a3',.4);else if(j)s+=ln(u,y0,u,fim,.6)}
if(mei)s+=rc(x,mei,sw,8,fl,1);s+=ln(x,ini,x+sw,ini)+ln(x,fim,x+sw,fim);
if(i===ig){s+=rc(x+7,t+8,sw-14,fh-12,'none',2.6)+ln(x+sw-9,t+10,x+9,t+8+fh/2,1.2,'stroke-dasharray="6 5"')+ln(x+sw-9,t+fh-6,x+9,t+8+fh/2,1.2,'stroke-dasharray="6 5"')+`<rect x="${x+10}" y="${t+fh*.4}" width="5" height="16" fill="${cor}"/>`}}
for(let i=0;i<=n;i++){const x=x0+i*sw,t=y(Math.max(0,i-1)),b=Math.max(gy(x),y(Math.min(i,st))+fh);s+=rc(x-5,t,10,b-t,fl)+rc(x-8,t-6,16,6,fl)}
s+=ln(x0,30,x0+W,30,1.2)+ln(x0,22,x0,38,1.2)+ln(x0+W,22,x0+W,38,1.2)+`<rect x="${x0+W/2-60}" y="10" width="120" height="38" fill="#fff"/><text x="${x0+W/2}" y="38" text-anchor="middle">${L} ft</text>`;
const xr=x0+W+34;s+=ln(xr,gy(x0),xr,gy(x0+W),1.2)+ln(xr-7,gy(x0),xr+7,gy(x0),1.2)+ln(xr-7,gy(x0+W),xr+7,gy(x0+W),1.2)+`<text x="${xr+10}" y="${(gy(x0)+gy(x0+W))/2+8}">${D} in</text>`;g.innerHTML=s;
$('#elev').setAttribute('viewBox',`0 0 900 ${Math.ceil(gy(x0+W)+24)}`);
const f=(Math.round(p*10)/10).toString();$('#o1').value=L+' ft';$('#o2').value=D+' in';$('#o3').value=H+' in';
$('#passo').textContent=D?`Equal step: ${f} in`:'Level fence, no steps';$('#conta').textContent=D?`${st} equal step${st>1?'s':''} over ${L} ft, ${D} in of drop`:`${n} sections over ${L} ft`;
const tp=`${ct} ${es}${ig>=0?', one walk gate':''}`;resumo=D?`${tp}, ${L} ft long, ${H} in high, ${D} in of drop in ${st} step${st>1?'s':''} of ${f} in`:`${tp}, ${L} ft long, ${H} in high, level ground`;$('#plano').textContent=resumo};
[...r,gt,...document.querySelectorAll('fieldset input')].forEach(i=>i.addEventListener('input',desenha));desenha();
const fm=$('form'),ret=$('.ret');fm.addEventListener('submit',e=>{e.preventDefault();const n=$('#q1'),m=$('#q3');const ruins=[n,m].filter(i=>{const x=!i.value.trim()||!i.checkValidity();i.setAttribute('aria-invalid',x);return x});
if(ruins.length){ret.textContent=ruins[0]===n?'Please add your name so we know who to call.':'Please check your email address so we can answer you.';ruins[0].focus();return}
const t=['Name: '+n.value.trim(),$('#q2').value&&'Phone: '+$('#q2').value,'Email: '+m.value,'Needs: '+$('#q4').value,$('#q5').value&&'Town: '+$('#q5').value,$('#q6').checked&&'Step plan: '+resumo,$('#q7').value&&'Ground: '+$('#q7').value].filter(Boolean).join('\n');
ret.textContent='This is a preview, so nothing was sent. On the live site this request arrives in your inbox like this:\n\n'+t;ret.focus()})})();
