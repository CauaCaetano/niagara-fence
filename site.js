(()=>{const $=s=>document.querySelector(s);const d=$('#luz'),di=d.querySelector('img'),dp=d.querySelector('p');
document.querySelectorAll('a.abre').forEach(a=>a.addEventListener('click',e=>{if(!d.showModal)return;e.preventDefault();const i=a.querySelector('img');di.src=a.href;di.alt=i.alt;dp.textContent=i.alt;d.showModal()}));
d.addEventListener('click',e=>{if(e.target===d||e.target.tagName==='BUTTON')d.close()});
const r=[1,2,3].map(n=>$('#r'+n));if(!r[0])return;const g=$('#elev g');let resumo='';
const desenha=()=>{const [L,D,H]=r.map(i=>+i.value),n=Math.max(2,Math.round(L/8)),st=n-1,p=D/st,x0=74,W=700,k=W/L,ky=2.35,top=74,sw=k*8,y=i=>top+i*p*ky,fh=H*ky,cor='#14283c';let s='';
const ln=(a,b,c,e,w=1.4,x='')=>`<line x1="${a.toFixed(1)}" y1="${b.toFixed(1)}" x2="${c.toFixed(1)}" y2="${e.toFixed(1)}" stroke="${cor}" stroke-width="${w}" ${x}/>`,rc=(a,b,w,h,f='#fff',q=1.4)=>`<rect x="${a.toFixed(1)}" y="${b.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${f}" stroke="${cor}" stroke-width="${q}"/>`;
const gy=x=>top+fh+7+(x-x0)/W*D*ky;s+=ln(x0-20,gy(x0),x0+W+20,gy(x0+W),2);for(let x=x0-14;x<x0+W+14;x+=13)s+=ln(x,gy(x)+3,x-10,gy(x)+15,.8);
for(let i=0;i<n;i++){const x=x0+i*sw,t=y(i),pk=Math.max(5,Math.min(16,Math.round(sw/7)));s+=rc(x,t+8,sw,fh-12);s+=ln(x,t+17,x+sw,t+17)+ln(x,t+fh-14,x+sw,t+fh-14);for(let j=1;j<pk;j++)s+=ln(x+j*sw/pk,t+17,x+j*sw/pk,t+fh-14,.6)}
for(let i=0;i<=n;i++){const x=x0+i*sw,t=y(Math.max(0,i-1)),b=Math.max(gy(x),y(Math.min(i,st))+fh);s+=rc(x-5,t,10,b-t)+rc(x-8,t-6,16,6)}
s+=ln(x0,30,x0+W,30,1.2)+ln(x0,22,x0,38,1.2)+ln(x0+W,22,x0+W,38,1.2)+`<rect x="${x0+W/2-60}" y="10" width="120" height="38" fill="#fff"/><text x="${x0+W/2}" y="38" text-anchor="middle">${L} ft</text>`;
const xr=x0+W+34;s+=ln(xr,gy(x0),xr,gy(x0+W),1.2)+ln(xr-7,gy(x0),xr+7,gy(x0),1.2)+ln(xr-7,gy(x0+W),xr+7,gy(x0+W),1.2)+`<text x="${xr+10}" y="${(gy(x0)+gy(x0+W))/2+8}">${D} in</text>`;g.innerHTML=s;
$('#elev').setAttribute('viewBox',`0 0 900 ${Math.ceil(gy(x0+W)+24)}`);
const f=(Math.round(p*10)/10).toString();$('#o1').value=L+' ft';$('#o2').value=D+' in';$('#o3').value=H+' in';
$('#passo').textContent=D?`Equal step: ${f} in`:'Level fence, no steps';$('#conta').textContent=D?`${st} equal step${st>1?'s':''} over ${L} ft, ${D} in of drop`:`${n} sections over ${L} ft`;
resumo=D?`${L} ft long, ${H} in high, ${D} in of drop in ${st} step${st>1?'s':''} of ${f} in`:`${L} ft long, ${H} in high, level ground`;$('#plano').textContent=resumo};
r.forEach(i=>i.addEventListener('input',desenha));desenha();
const fm=$('form'),ret=$('.ret');fm.addEventListener('submit',e=>{e.preventDefault();const n=$('#q1'),m=$('#q3');const ruins=[n,m].filter(i=>{const x=!i.value.trim()||!i.checkValidity();i.setAttribute('aria-invalid',x);return x});
if(ruins.length){ret.textContent=ruins[0]===n?'Please add your name so we know who to call.':'Please check your email address so we can answer you.';ruins[0].focus();return}
const t=['Name: '+n.value.trim(),$('#q2').value&&'Phone: '+$('#q2').value,'Email: '+m.value,'Needs: '+$('#q4').value,$('#q5').value&&'Town: '+$('#q5').value,$('#q6').checked&&'Step plan: '+resumo,$('#q7').value&&'Ground: '+$('#q7').value].filter(Boolean).join('\n');
ret.textContent='This is a preview, so nothing was sent. On the live site this request arrives in your inbox like this:\n\n'+t;ret.focus()})})();
