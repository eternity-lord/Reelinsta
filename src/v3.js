const [one,two,three,four,five,six]=document.querySelectorAll('section');
const [A,B,C,D,E,F,G]=[0,...[5,8,13,19,23,28].map(i=>Math.round(beats[i]*30)/30)];
const tl=gsap.timeline({paused:true});
const ease=k=>p=>{const a=motion[k],x=p*(a.length-1),i=Math.floor(x);return a[i]+((a[i+1]??a[i])-a[i])*(x-i)};
const $=(el,q)=>el.querySelector(q);
document.body.style='width:1080px;transform-origin:0 0;transform:scale(1);overflow:hidden';
for(const [i,s] of [...document.querySelectorAll('section')].entries()){
 s.style.cssText='position:absolute;inset:0;width:1080px;overflow:hidden';
 if(i%2===0)s.style.background='white';
 if(i)tl.set(s,{display:'none'},0).set(s,{display:'flex'},[A,B,C,D,E,F][i]);
}
function pop(el,t){tl.from(el,{duration:22/30,scale:.74,y:76,opacity:0,ease:ease('rise')},t)}
function media(scene,h){const box=$(scene,'figure');box.style=`width:1024px;height:${h}px;background:#15151b`;const img=new Image();img.style='width:100%;height:100%;border-radius:40px;object-fit:cover';box.prepend(img);return img}
const err=media(one,560),build=media(four,614),tracks=media(five,670);
const hook=$(one,'article');hook.style='font-size:106px;direction:rtl;unicode-bidi:isolate';
hook.innerHTML='<span>خروجی</span> <span dir=ltr>PluralEyes</span><br><span>توی</span> <span dir=ltr>Edius</span> <b>باز</b> <b>نمیشه؟</b>';
[...hook.children].filter(x=>x.tagName!='BR').forEach((el,i)=>{el.style.display='inline-block';if(i)tl.from(el,{opacity:0,y:28,duration:.17,ease:'power3.out'},[0,beats[0],.441,beats[1],1.08,beats[2]][i])});
function float(el,t,d){el.style.boxShadow='0 38px 70px #0004,0 0 44px #ff5a1f18';tl.fromTo(el,{transformPerspective:1800,rotationX:5,rotationY:-5,y:16},{rotationX:-3,rotationY:4,y:-18,ease:'sine.inOut',duration:d},t)}
float(err.parentNode,0,B);float(build.parentNode,D,E-D);float(tracks.parentNode,E,F-E);
const glitch=err.cloneNode();glitch.src='../out/frames/ERROR79.jpg';glitch.style.cssText=err.style.cssText+';position:absolute;inset:0;mix-blend-mode:screen;filter:sepia(1) saturate(18) hue-rotate(320deg);clip-path:polygon(0 23%,100% 23%,100% 41%,0 41%,0 60%,100% 60%,100% 74%,0 74%)';err.after(glitch);
tl.fromTo(glitch,{x:22,opacity:.68,immediateRender:false},{x:-10,opacity:0,duration:.09,repeat:2},beats[0]);tl.set(glitch,{opacity:0},0).set(glitch,{opacity:.68},beats[0]);
tl.to(err,{x:9,repeat:5,yoyo:true,duration:.045,ease:'power1.inOut'},beats[0]);
tl.to(err,{scale:1.036,duration:1.45,ease:'power2.out'},.4);
const pill=$(two,'div');pill.style='background:#202024;border:3px solid #444;border-radius:144px;padding:48px;font-size:78px;width:866px;height:212px';
tl.from(pill,{scale:.82,y:55,duration:.32,ease:'power3.out'},B);
const mark=new DOMParser().parseFromString(logo,'image/svg+xml').documentElement;
$(three,'img').replaceWith(mark);mark.style='position:static;width:540px;height:540px;filter:none';
for(const circle of mark.querySelectorAll('circle[r="55"],circle[r="110"]')){const n=circle.getTotalLength();circle.style.strokeDasharray=n;tl.from(circle,{strokeDashoffset:n,duration:.64,ease:ease('pointer')},C)}
for(const part of mark.querySelectorAll(':scope > path,:scope > g[clip-path],:scope > g[fill="#FFC21A"]'))tl.from(part,{transformOrigin:'50% 50%',scale:0,opacity:0,duration:22/30,ease:ease('rise')},C+.31);
const title=$(three,'div');tl.from(title,{y:54,opacity:0,duration:.22},C);
const open=new Image();three.append(open);open.style='position:absolute;width:858px;top:480px;border-radius:42px';
const swap=beats[11];tl.to([mark,title],{opacity:0,y:-66,duration:.21},swap-.21);tl.set(open,{display:'none'},0).set(open,{display:'block'},swap);float(open,swap,D-swap);tl.from(open,{scale:.83,duration:.36,ease:'power3.out'},swap);
four.firstChild.remove();$(four,'br').remove();const caption=document.createElement('div');caption.innerHTML='فایل رو میندازم،<br>';caption.append($(four,'b'));four.prepend(caption);tl.from(caption,{y:55,duration:.3},D);build.style.filter='contrast(1.24) brightness(1.13)';build.style.border='3px solid #50505c';
const click=Math.round(beats[17]*30)/30;
function cursor(el,t){tl.from(el,{x:180,y:360,opacity:0,duration:.5,ease:ease('pointer')},t-.5).to(el,{scale:.77,repeat:1,yoyo:true,duration:.1,ease:'power2.out'},t)}
const mouse=$(four,'svg');mouse.style='right:250px;bottom:148px';cursor(mouse,click);
const ring=document.createElement('div');build.after(ring);ring.style='position:absolute;left:600px;top:242px;width:146px;height:146px;border-radius:100%;box-shadow:0 0 36px #ff5a1f;border:8px solid #fff';
tl.fromTo(ring,{scale:0,opacity:1},{scale:4,opacity:0,duration:.6,ease:ease('halo')},click);
const flash=document.createElement('aside');four.append(flash);flash.style='position:absolute;inset:0;background:white;opacity:0';tl.to(flash,{opacity:.6,duration:.06,repeat:1,yoyo:true},click);
const box=build.parentNode;tl.to(box,{scale:1.10,x:-46,duration:.14,repeat:1,yoyo:true,ease:'power3.out'},click);
function add(parent,css,html=''){const x=document.createElement('div');x.style.cssText='position:absolute;'+css;x.innerHTML=html;parent.append(x);return x}
for(let i=0;i<34;i++){
 const angle=i*2.4,r=120+(i*97)%300;
 const p=add(box,`top:302px;left:678px;width:${18+i%6*5}px;height:9px;border-radius:6px;background:#ff8533;box-shadow:0 0 16px #ff5a1f;opacity:0;transform:rotate(${angle}rad)`);
 tl.fromTo(p,{opacity:1},{x:r*Math.cos(angle),y:r*Math.sin(angle)+56,opacity:0,duration:.55+i%7*.04,ease:'power2.out',immediateRender:false},click);
}
const badge=add(four,'top:1334px;direction:ltr;font:900 46px l;color:white;background:#24242a;border:3px solid #ff5a1f;border-radius:24px;padding:14px 36px;box-shadow:0 0 32px #ff5a1f44','XML');
tl.from(badge,{scale:.3,opacity:0,duration:.24},D).to(badge,{rotationY:90,duration:.15},click-.15).to(badge,{rotationY:0,duration:.15},click);
const result=badge.cloneNode();five.append(result);result.style.background='#101217';result.innerHTML='▶ &nbsp; Edius';tl.to(result,{opacity:0,duration:.25},E+.65);
pop($(five,'i'),beats[20]);tl.from($(five,'div'),{y:50,duration:.4},E);tl.to(tracks,{scale:1.035,duration:1.7},E);
$(six,'img').width=390;pop($(six,'img'),F);pop($(six,'strong'),F+.3);cursor($(six,'svg'),beats[25]);
function triangle(cut){const tri=add(document.body,'top:0;left:0;width:1080px;height:1920px;background:#ff5a1f;clip-path:polygon(42% 44%,57% 50%,42% 56%);transform:scale(0)');tl.to(tri,{scale:60,duration:.24,ease:'power3.in'},cut-.24).to(tri,{scale:0,duration:.25,ease:'power3.out'},cut)}
triangle(C);triangle(G-.28);tl.set([two,three,four,five,six],{display:'none'},G-.28);
window.seek=async t=>{
 const loop=t>=G-.28;tl.seek(loop&&t>G-.035?0:t,false);await document.fonts.ready;
 if(loop){hook.querySelectorAll('span,b').forEach((el,i)=>el.style.opacity=i?0:1);gsap.set(err,{scale:1});gsap.set(err.parentNode,{rotationX:5,rotationY:-5,y:16})}
 if(t>=B&&t<C){const text='XML پلورال‌ایز توی Edius\nساپورت نمیشه'.slice(0,Math.floor((t-B)*81));pill.innerHTML=text.replace('XML','<span dir=ltr>XML</span>').replace('Edius','<span dir=ltr>Edius</span>').replace('\n','<br>')+`<b style="opacity:${Math.floor(t*5)%2}">|</b>`;return}
 if(t>=F&&!loop)return;
 badge.innerHTML=t<click?'XML':'▶ &nbsp; Edius';
 const [img,name,n]=t<B||loop?[err,'ERROR',79]:t<D?[open,'OPEN',Math.min(92,25+Math.max(0,t-swap)*52)]:t<E?[build,'CONVERT',t<click?Math.min(99,(t-D)*55,89+10*(t-D)/(click-D)):99+Math.min(14,(t-click)*19)]:[tracks,'SUCCESS',Math.min(73,(t-E)*32)];
 const src=`../out/frames/${name}${Math.round(n)}.jpg`;if(img.getAttribute('src')!==src){img.src=src;await img.decode()}
};
