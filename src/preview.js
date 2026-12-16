const [one,two,three,four,five,six]=document.querySelectorAll('section');
const [A,B,C,D,E,F,G]=[0,...[8,12,19,25,32,37].map(i=>Math.round(beats[i]*30)/30)];
const tl=gsap.timeline({paused:true});
const ease=k=>p=>{const a=motion[k],x=p*(a.length-1),i=Math.floor(x);return a[i]+((a[i+1]??a[i])-a[i])*(x-i)};
const $=(el,q)=>el.querySelector(q);
document.body.style='width:1080px;transform-origin:0 0;transform:scale(.5);overflow:hidden';
for(const [i,s] of [...document.querySelectorAll('section')].entries()){
 s.style.cssText='position:absolute;inset:0;width:1080px;overflow:hidden';
 if(i%2===0)s.style.background='white';
 if(i)tl.from(s,{visibility:'hidden',duration:.001},[A,B,C,D,E,F][i]-.001);
}
function pop(el,t){tl.from(el,{duration:22/30,scale:.74,y:76,opacity:0,ease:ease('rise')},t)}
function media(scene,h){const box=$(scene,'figure');box.style=`width:1024px;height:${h}px;background:#15151b`;const img=new Image();img.style='width:100%;height:100%;border-radius:40px;object-fit:cover';box.prepend(img);return img}
const err=media(one,560),build=media(four,614),tracks=media(five,670);
pop($(one,'b'),.1);tl.from(err,{scale:.88,duration:.5,ease:ease('pointer')},0);
tl.to(err,{scale:1.04,duration:.6,ease:ease('halo')},2.62);tl.from($(one,'i'),{scale:.55,duration:22/30,ease:ease('rise')},0);
tl.to(err,{x:6,repeat:5,yoyo:true,duration:.05,ease:'power1.inOut'},2.63);
const pill=$(two,'div');pop($(two,'b'),B);pop(pill,B+.27);pill.style='width:866px;height:213px;background:#202024;border:3px solid #444;border-radius:144px;padding:48px;font-size:78px';
const wipe=document.createElement('aside');two.append(wipe);wipe.style='position:absolute;inset:0;background:white';tl.from(wipe,{y:1920,duration:7/30,ease:ease('wipe')},C-7/30);
const mark=new DOMParser().parseFromString(logo,'image/svg+xml').documentElement;
$(three,'img').replaceWith(mark);mark.style='position:static;width:540px;height:540px;filter:none';
for(const circle of mark.querySelectorAll('circle[r="55"],circle[r="110"]')){const n=circle.getTotalLength();circle.style.strokeDasharray=n;tl.from(circle,{strokeDashoffset:n,duration:.64,ease:ease('pointer')},C)}
for(const part of mark.querySelectorAll(':scope > path,:scope > g[clip-path],:scope > g[fill="#FFC21A"]'))tl.from(part,{transformOrigin:'50% 50%',scale:0,opacity:0,duration:22/30,ease:ease('rise')},beats[13]);
const title=$(three,'div');pop(title,beats[13]);
const open=new Image();three.append(open);open.style='position:absolute;width:880px;top:470px;border-radius:40px;box-shadow:0 32px 96px #0004';
const swap=Math.round(beats[15]*30)/30;
tl.to([mark,title],{opacity:0,y:-110,duration:.25,ease:'power2.in'},swap-.25);
tl.from(open,{scale:.74,y:76,duration:22/30,ease:ease('rise')},swap);
tl.set(open,{visibility:'hidden'},0).set(open,{visibility:'visible'},swap);
four.firstChild.remove();$(four,'br').remove();const caption=document.createElement('div');caption.innerHTML='فایل رو میندازم،<br>';caption.append($(four,'b'));four.prepend(caption);pop(caption,D);build.style.filter='contrast(1.24) brightness(1.13)';build.style.border='3px solid #50505c';
const click=Math.round(beats[24]*30)/30;
function cursor(el,t){tl.from(el,{x:180,y:360,opacity:0,duration:.5,ease:ease('pointer')},t-.5).to(el,{scale:.77,repeat:1,yoyo:true,duration:.1,ease:'power2.out'},t)}
const mouse=$(four,'svg');mouse.style='right:250px;bottom:148px';cursor(mouse,click);
const ring=document.createElement('div');build.after(ring);ring.style='position:absolute;left:600px;top:242px;width:146px;height:146px;border-radius:100%;box-shadow:0 0 36px #ff5a1f;border:8px solid #fff';
tl.fromTo(ring,{scale:0,opacity:1},{scale:4,opacity:0,duration:.6,ease:ease('halo')},click);
const flash=document.createElement('aside');four.append(flash);flash.style='position:absolute;inset:0;background:white;opacity:0';tl.to(flash,{opacity:.6,duration:.06,repeat:1,yoyo:true},click);
pop($(five,'figure'),E);pop($(five,'i'),beats[27]);pop($(five,'div'),E+.36);tl.to(tracks,{scale:1.05,duration:2,ease:'power2.inOut'},17.2);
$(six,'img').width=390;pop($(six,'img'),F);pop($(six,'strong'),beats[33]);cursor($(six,'svg'),beats[35]);
window.seek=async t=>{
 tl.seek(t,false);await document.fonts.ready;
 if(t>=B&&t<C){const text='XML پلورال‌ایز توی Edius\nساپورت نمیشه'.slice(0,Math.max(0,Math.floor((t-B-.27)*24)));pill.innerHTML=text.replace('XML','<span dir=ltr>XML</span>').replace('Edius','<span dir=ltr>Edius</span>').replace('\n','<br>')+`<b style="opacity:${Math.floor(t*5)%2}">|</b>`;return}
 if(t>=F)return;
 const [img,name,n]=t<B?[err,'ERROR',79]:t<D?[open,'OPEN',Math.min(92,14+Math.max(0,t-9.61)*30)]:t<E?[build,'CONVERT',Math.min(113,(t-D)*30)]:[tracks,'SUCCESS',Math.min(73,(t-E)*30)];
 img.src=`../out/frames/${name}${Math.round(n)}.jpg`;await img.decode();
};
