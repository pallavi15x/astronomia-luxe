const FR=Array.from({length:101},(_,i)=>`assets/frames/f${String(i+1).padStart(3,"0")}.webp`);const N=FR.length,FW=1024,FH=576;
const $=id=>document.getElementById(id),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sm=t=>t*t*(3-2*t);
addEventListener('scroll',()=>$('hd').classList.toggle('on',scrollY>40),{passive:true});
$('fm').onsubmit=e=>{e.preventDefault();$('fm').style.display='none';$('ok').style.display='block'};
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add('in'),io.unobserve(e.target))),{rootMargin:'0px 0px -12% 0px'});
document.querySelectorAll('.rv').forEach(n=>io.observe(n));
const mi=$('mi'),mac=$('macro');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce){document.body.classList.add('red');$('stat').style.setProperty('--st','url('+FR[N-1]+')');document.querySelectorAll('.ov:not(#o1)').forEach(o=>$('stat').after(o))}
function par(){const r=mac.getBoundingClientRect(),t=cl((innerHeight-r.top)/(innerHeight+r.height));mi.style.transform='translateY('+((t-.5)*20)+'%)'}
if(!reduce){addEventListener('scroll',par,{passive:true});par()}
if(!reduce){
const cv=$('cv'),ctx=cv.getContext('2d',{alpha:false}),hero=$('hero'),bar=$('bar').firstChild,cue=$('cue');
const fr=Array(N).fill(null);let dirty=true,target=0,cur=0,W,H,dpr;
const order=[0,N-1];for(const s of [20,10,5,2,1])for(let i=0;i<N;i+=s)if(!order.includes(i))order.push(i);
let q=0;async function work(){while(q<order.length){const i=order[q++];try{const im=new Image();im.src=FR[i];await im.decode();try{fr[i]=await createImageBitmap(im)}catch(e){fr[i]=im}dirty=true}catch(e){}}}
for(let k=0;k<4;k++)work();
const ov=[[0,.2],[.2,.45],[.45,.75],[.75,1]].map((r,i)=>({el:$('o'+(i+1)),a:r[0],b:r[1]}));
function size(){dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;dirty=true}
function read(){const r=hero.getBoundingClientRect();target=cl(-r.top/(r.height-innerHeight))}
function ovs(p){const f=.045;ov.forEach(({el,a,b})=>{let o,y;if(a===0){o=p<.12?1:cl(1-(p-.12)/(b-.12));y=-14*p/b}else if(b===1){o=cl((p-a)/f);y=14*(1-o)}else{const i=cl((p-a)/f),u=cl((b-p)/f);o=Math.min(i,u);y=p<a+f?14*(1-i):p>b-f?-14*(1-u):0}el.style.opacity=o;el.style.transform='translateY('+y+'px)';el.style.pointerEvents=o>.3?'auto':'none'})}
function draw(){const idx=cur*(N-1);let lo=Math.floor(idx),hi=Math.ceil(idx);while(lo>0&&!fr[lo])lo--;while(hi<N-1&&!fr[hi])hi++;const A=fr[lo]||fr[hi],B=fr[hi]||fr[lo];ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#060606';ctx.fillRect(0,0,cv.width,cv.height);if(!A||!B)return;
const por=W/H<.9,rot=por?sm(cl((cur-.15)/.45)):0,s0=por?W*2.5/FW:Math.max(W/FW,H/FH),s1=por?H/FW:s0,s=s0+(s1-s0)*rot;
ctx.setTransform(dpr,0,0,dpr,0,0);ctx.translate(W/2,H/2);ctx.rotate(rot*Math.PI/2);ctx.scale(s,s);ctx.imageSmoothingQuality='high';ctx.drawImage(A,-FW/2,-FH/2,FW,FH);
if(B!==A){ctx.globalAlpha=cl((idx-lo)/Math.max(1,hi-lo));ctx.drawImage(B,-FW/2,-FH/2,FW,FH);ctx.globalAlpha=1}}
function tick(){const d=target-cur;if(Math.abs(d)>.0002){cur+=d*.14;dirty=true}if(dirty){dirty=false;draw();ovs(cur);bar.style.width=cur*100+'%';cue.style.opacity=cl(1-cur/.05)}requestAnimationFrame(tick)}
size();read();cur=target;addEventListener('resize',size);addEventListener('scroll',read,{passive:true});tick();
}