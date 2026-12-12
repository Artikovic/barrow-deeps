const $=q=>document.querySelector(q),icons={lock:'M5 10h14v11H5Z M8 10V7a4 4 0 018 0v3 M12 14v3',
play:'M6 4l14 8-14 8Z',shield:'M12 2l9 4v6q-1 6-9 10-8-4-9-10V6Z',heal:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',sword:'M4 20l5-5 M5 12l7 7 M8 14L18 3h3v4L10 17',
bolt:'M14 2L4 14h7l-1 8 10-12h-7Z',magic:'M10 3L8 10l-6 2 6 2 2 7 2-7 6-2-6-2Z M19 2v6 M16 5h6',ext:'M6 18L18 6 M8 6h10v10',people:'M2 21v-3a7 5 0 0114 0v3 M13 7a4 4 0 11-8 0 4 4 0 018 0 M17 4q6 3 0 6 M18 14q4 1 4 6'};
const ic=(k,c='currentColor')=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="'+c+'" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>';
let role=0,nav=$('nav'),roles=['Танк','Хил','ДД'],sym=['shield','heal','sword'],colors=['#88b8ff','#7adca2','#f38a79'];
const badge=i=>ic(sym[i],colors[i]);
const time=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
const showVideoLinks=false;
const vid=(id,t,label)=>'<a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v='+id+'&t='+t+'s">'+ic('play')+label+' · '+time(t)+'</a>';
nav.innerHTML=bosses.map(([id,n,d])=>`<button><img alt="" src="${id}-s.webp"><span>${n}</span>${d==='locked'?'<span class="lock" aria-label="Бой пока недоступен">'+ic('lock')+'</span>':''}</button>`).join('');
[...nav.children].forEach((b,i)=>b.onclick=()=>location.hash=bosses[i][0]);
function spell([id,name,desc,pair]){
 const links=([x,title])=>`<a target="_blank" rel="noopener" href="https://www.wowhead.com/forever/spell=${x}"><img alt="" src="${x}.jpg">${title}${ic('ext')}</a>`;
 if(id===1293537)return `<section class="important phase"><small>Ключевая механика</small><h3>${links([id,name])}</h3><p>${desc}</p></section>`;
 if(pair)return `<section class="important"><small>Ключевая механика</small><div class="combo">${links([id,name])}<b>+</b>${links(pair)}</div><p>${desc}</p></section>`;
 return `<div class="spell">${links([id,name])}<p>${desc}</p></div>`;
}
function totemGuide(spells){
 const order = ['Огонь','Воздух','Вода','Земля'];
 return `<section class="important phase">
 <small>Ключевая механика</small>
 <h3><img src="ability_shaman_totemrelocation.jpg" alt="">Totemic Resurgence</h3>
 <p><strong>На 30% здоровья босс призывает все четыре тотема одновременно.</strong> Сохраните кулдауны для этой волны. Затем тотемы снова будут появляться парами.</p>
 </section>
 <section class="priority"><h3>Приоритет убийства тотемов</h3>
 <ol>${order.map((label,i)=>`<li><img src="${spells[i][0]}.jpg" alt=""><span>${i+1}. ${label}</span></li>`).join('')}</ol>
 </section>`;
}
function spiderGuide(){
 return `<section class="important phase">
 <small>Ключевая механика</small>
 <h3><img src="spell_shadow_unholyfrenzy.jpg" alt="">Одновременное убийство</h3>
 <p><strong>Убейте Khalith и Arrax одновременно.</strong> Если один из пауков погибнет раньше, второй впадёт в исступление. Когда у одного босса останется мало здоровья, прекратите бить его и переключитесь на второго. Выровняйте их здоровье и добейте обоих по команде.</p>
 </section>`;
}
function render(){
let i=Math.max(0,bosses.findIndex(b=>b[0]===location.hash.slice(1))),[id,n,d,t,a,b,q,r,sp]=bosses[i];
document.title=n+' • Barrow Deeps';
[...nav.children].forEach((e,j)=>{e.classList.toggle('active',j===i);e.setAttribute('aria-pressed',j===i)});
if(nav.scrollWidth>nav.clientWidth)nav.scrollLeft=nav.children[i].offsetLeft-nav.offsetLeft-30;
const locked=d==='locked';
const heroStart=`<section class="hero${locked?' locked':''}"><img class="model" alt="" src="${id}.webp"><div class="eyebrow">Босс 0${i+1} &nbsp; / &nbsp; ${String(bosses.length).padStart(2,'0')}</div><h1>${n}</h1>`;
if(locked){
 $('#view').innerHTML=heroStart+`<div class="status">${ic('lock')}${id==='ravus-and-darlissa'?'Боссы ещё недоступны':'Босс ещё недоступен'}</div></section>
 <article class="preview"><h2>${ic('magic')}Способности</h2>
 <p class="notice">Предварительные данные из описаний заклинаний. Механики и тактика ещё не проверены в бою.</p>
 <div class="previewList">${sp.map(spell).join('')}</div></article>`;
 return;
}
$('#view').innerHTML=heroStart+`<div class="meta"><span style="color:${d==='Низкая'?'#86e0b2':d==='Средняя'?'#ffcd7d':'#ffa28f'}">● ${d} сложность</span><span>${badge(0)}${t} танк${t===2?'а':''}</span><span>${badge(1)}2 хила</span><span>${badge(2)}${8-t} ДД</span></div>${showVideoLinks?`<div class="actions">${vid('LjxVAh5jylc',a,'Кратко')}${vid('h7NFumzqjhs',b,'Подробно')}</div>`:''}</section>
<div class="grid"><div><article class="quick"><div class="row"><h2>${ic('bolt')}Кратко</h2></div>${q.map((s,k)=>'<div class="point"><b>'+(k+1)+'</b><span>'+s+'</span></div>').join('')}</article>
<article><h2>${ic('people')}Тактика по ролям</h2><div class="roles">${roles.map((x,j)=>'<button>'+badge(j)+x+'</button>').join('')}</div><p id="role"></p></article></div>
<article><h2>${ic('magic')}Способности</h2>${id==='elder-tangleclaw'?totemGuide(sp):id==='khalith-the-dreadspinner'?spiderGuide():''}${sp.map(spell).join('')}</article></div>`;

function set(j){role=j;$('#role').textContent=r[j];[...$('.roles').children].forEach((el,k)=>{el.classList.toggle('on',j===k);el.setAttribute('aria-pressed',j===k);el.onclick=()=>set(k)})}set(role)
}
window.onhashchange=render;render()
