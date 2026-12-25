const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),C=CONTENT;
const E=(x,y,rx,ry,f)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"/>`;
$$('[data-capy]').forEach(d=>{const p=d.dataset.capy,item=p.match(/[✉📜🎂]️?/u);
d.innerHTML=`<svg viewBox="0 0 160 170" role="img" aria-label="Blue capybara">${E(80,128,52,40,'#8fc4f2')}${E(56,163,17,7,'#6fa6da')}${E(104,163,17,7,'#6fa6da')}${E(45,37,11,13,'#6fa6da')}${E(115,37,11,13,'#6fa6da')}<rect x="34" y="34" width="92" height="84" rx="38" fill="#A8D8FF"/>${E(80,92,32,22,'#8fc4f2')}<g class="eye">${E(59,66,6,7,'#081426')}${E(61,63,2,2,'#fff')}</g><g class="eye">${E(101,66,6,7,'#081426')}${E(103,63,2,2,'#fff')}</g>${E(72,84,3,4,'#102849')}${E(88,84,3,4,'#102849')}<path d="M70 98q10 8 20 0" stroke="#102849" stroke-width="3" fill="none"/>${E(46,83,8,5,'#d7b6f0')}${E(114,83,8,5,'#d7b6f0')}<path d="M80 119l-22-9v18zM80 119l22-9v18z" fill="#1677FF"/>${p.includes('hat')?'<path d="M80 3L63 39h34z" fill="#1677FF"/><circle cx="80" cy="5" r="5" fill="#F5F7FA"/>':''}${p.includes('wave')?'<g class="paw">'+E(135,108,11,21,'#8fc4f2')+'</g>':''}${item?`<text x="80" y="153" font-size="34" text-anchor="middle">${item[0]}</text>`+E(55,142,11,9,'#6fa6da')+E(105,142,11,9,'#6fa6da'):''}</svg>`});
$$('.teddy').forEach(t=>t.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 100 120" aria-label="Blue teddy bear">${E(24,22,14,14,'#2b4f8a')}${E(76,22,14,14,'#2b4f8a')}${E(50,88,30,28,'#24457c')}${E(50,42,33,30,'#2b4f8a')}${E(50,53,15,11,'#A8D8FF')}${E(38,38,4,4,'#05070D')}${E(62,38,4,4,'#05070D')}${E(50,48,5,4,'#05070D')}<path d="M50 72l-20-9v18zM50 72l20-9v18z" fill="#39A9FF"/>${E(25,110,13,9,'#2b4f8a')}${E(75,110,13,9,'#2b4f8a')}</svg>`));
const rose='<svg viewBox="0 0 40 40" aria-label="Blue rose"><circle cx="20" cy="20" r="18" fill="#1255bd"/><path d="M6 20q14 22 28 0M10 14q10-14 21 0M14 21q6 10 13-1q-5-10-11-3q3 6 7 2" fill="none" stroke="#A8D8FF" stroke-width="2"/></svg>';
$$('.roses').forEach(r=>r.innerHTML=rose.repeat(3));
let muted=false,ac,vol=.5,timer,audio,playing=false;
function tone(f,len=.5,v=.12){if(muted)return;ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len)}
const chime=()=>[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f),i*110));
function burst(chars,n=24,x){for(let i=0;i<n;i++){const b=document.createElement('span');b.className='bit';b.textContent=chars[i%chars.length];b.style.cssText=`left:${x??Math.random()*92}vw;top:${10+Math.random()*25}vh;color:${i%2?'#39A9FF':'#C8D2E0'};--x:${Math.random()*80-40}px`;document.body.append(b);setTimeout(()=>b.remove(),2500)}}
let st;function say(t){const s=$('#say');s.textContent=t;s.classList.add('on');clearTimeout(st);st=setTimeout(()=>s.classList.remove('on'),3200)}
const pick=a=>a[Math.random()*a.length|0];
const lines=["psst... someone has something for you!","Keep scrolling!","You're almost there!","Happy Birthday, Stephanie!","Don't forget to smile!","18 na! Libre naman diyan? HAHA"];
let li=0;setInterval(()=>{if(!document.hidden)say(lines[li++%5])},22000);
$$('.capy').forEach(c=>c.onclick=()=>{say(pick(lines));c.classList.add('hop');tone(440,.2);setTimeout(()=>c.classList.remove('hop'),600)});
$$('.roses svg').forEach(r=>r.onclick=()=>{burst(['❀','✿'],12);tone(880,.3)});
$$('.teddy').forEach(t=>t.onclick=()=>{burst(['💙'],7,45);tone(660,.3)});
const wishes=["May your 18th be extra happy ✨","Wishing you good days and good sleep","Sana all your dreams come true","More reasons to smile!"];
for(let i=0;i<14;i++){const s=document.createElement('button');s.className='star';s.textContent='✦';s.setAttribute('aria-label','A little wish');s.style.cssText=`left:${i%2?Math.random()*3:88+Math.random()*3}%;top:${5+i*6}%;animation-delay:-${i}s`;s.onclick=()=>{say(pick(wishes));tone(988,.3)};$('#sky').append(s)}
let dodges=0;const d=$('#dodge');
function flee(){const a=$('#arena'),mx=(a.clientWidth-d.offsetWidth)/2,my=(a.clientHeight-d.offsetHeight)/2,sx=[-1,1,-.6,.8,0][dodges],sy=[-1,.8,1,-.7,0][dodges];d.style.transform=`translate(${sx*mx}px,${sy*my}px) rotate(${sx*9}deg)`;d.textContent=["Oops!","Too slow 😝","Almost!","Hala, ayan na","Fine... click me"][dodges++];tone(300+dodges*90,.2)}
d.onpointerenter=e=>{if(e.pointerType==='mouse'&&dodges<5)flee()};
d.onclick=()=>{if(dodges<5)return flee();$('#arena').hidden=true;$('#got').hidden=false;burst(['■','●','★'],36);chime()};
$$('[data-go]').forEach(b=>b.onclick=()=>{tone(587,.2);$('#'+b.dataset.go).scrollIntoView()});
$('#open').onclick=e=>{e.target.hidden=true;$('#env').classList.add('on');chime();setTimeout(()=>{const l=$('#letter');l.textContent=C.letter;l.hidden=false;burst(['✦','❀'],18);l.scrollIntoView({block:'start'})},1200)};
$('#unlock').onclick=e=>{e.target.hidden=true;$('#lock').textContent='🔓';$('#env2').classList.add('on');chime();const m=$('#mys'),w=C.mystery.split(' ');$('#secret').hidden=false;m.textContent='';let i=0;const t=setInterval(()=>{m.textContent+=w[i++]+' ';if(i>=w.length)clearInterval(t)},130)};
C.photos.forEach(p=>{const f=document.createElement('figure');f.innerHTML=p.src?'<img loading="lazy" alt="">':'<div class="ph">✿<br>Your photo</div>';if(p.src){const i=f.firstChild;i.src=p.src;i.alt=p.caption||'Memory'}const c=document.createElement('figcaption');c.textContent=p.caption;f.append(c);$('#gal').append(f)});
$('#fin').textContent=C.final;
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){$('#fin').classList.add('in');burst(['■','●','✦'],30);chime();o.disconnect()}}),{threshold:.35}).observe($('#s5'));
let moons=0;$('#moon').onclick=()=>{tone(700);if(++moons===3){say("Secret found: the moon says you're glowing today, Stephanie 🌙");burst(['💙','★'],40);moons=0}else say("...tap me "+(3-moons)+" more")};
$('#replay').addEventListener('click',()=>{dodges=0;d.style.transform='';d.textContent='CLICK ME IF YOU CAN';$('#arena').hidden=false;$('#got').hidden=true});
const tune=[262,330,392,494,440,392,330,294];let n=0;
$('#play').onclick=()=>{playing=!playing;$('#play').textContent=playing?'❚❚':'♪';if(C.music){audio=audio||Object.assign(new Audio(C.music),{loop:true});audio.volume=vol;audio.muted=muted;playing?audio.play():audio.pause()}else{clearInterval(timer);if(playing)timer=setInterval(()=>tone(tune[n++%8],1.6,vol*.18),600)}};
$('#vol').oninput=e=>{vol=+e.target.value;if(audio)audio.volume=vol};
$('#mute').onclick=()=>{muted=!muted;if(audio)audio.muted=muted;$('#mute').textContent=muted?'🔇':'🔊'};
onscroll=()=>$('#bar').style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%';
setTimeout(()=>{$('#load').style.opacity=0;setTimeout(()=>$('#load').remove(),600)},1600);
