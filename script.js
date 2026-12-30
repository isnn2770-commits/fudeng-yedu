const navLinks=[...document.querySelectorAll('.topbar nav a')];
const sections=navLinks.map(a=>document.querySelector(a.hash==='#top'?'.prologue':a.hash)).filter(Boolean);
const navObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+(entry.target.id||'top')));}}),{rootMargin:'-35% 0px -55% 0px'});sections.forEach(s=>navObserver.observe(s));
const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObserver.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
const parallaxEls=[...document.querySelectorAll('[data-parallax]')];let ticking=false;function parallax(){const vh=innerHeight;parallaxEls.forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom>0&&r.top<vh){const shift=(r.top-vh/2)*-.035;const img=el.querySelector('img');if(img)img.style.transform=`scale(1.06) translateY(${shift}px)`}});ticking=false}addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(parallax);ticking=true}},{passive:true});parallax();

// Character archive: left-side seal tabs switch the featured portrait and its story.
const people={
 keeper:{no:'001',name:'纸灯婆',role:'掌灯者 · 诡市秩序的见证人',img:'assets/characters/keeper-portrait.png',desc:'纸灯婆常年守在诡市深处，静静等待前来交易的人。她以记忆、执念与遗憾作为交换之物，维持着诡市的秩序。她看似温和，却始终冷漠疏离。',tags:['掌灯','诡市','灯火见证'],caption:'掌灯者 · 诡市秩序的见证人'},
 scavenger:{no:'002',name:'拾荒鬼',role:'遗骸拾者 · 被遗弃之物的收集者',img:'assets/characters/scavenger-portrait.png',desc:'游荡于诡市边缘的神秘异类，专门收集那些被人遗弃、失去价值的旧物与残骸。它将散落的物件一一拾起，背负在身后的收集架上，带往无人知晓的去处。对它而言，世间万物终有被遗弃的一天，而它便是那些事物最后的归处。',tags:['拾遗','残骸','荒原引路'],caption:'遗骸拾者 · 诡市边缘的收集者'},
 wanderer:{no:'003',name:'无名客',role:'误入者 · 诡市中的来客',img:'assets/characters/wanderer-portrait.png',desc:'原本只是一个普通的旅人，却意外踏入了诡市。在这座充满欲望与执念的异境中，他不断寻找离开的路，也逐渐见证那些被遗忘的故事。',tags:['来客','迷途','寻路'],caption:'误入者 · 尚未完成的旅程'},
 dreamer:{no:'004',name:'熬梦人',role:'梦境收集者 · 梦与记忆的熬炼者',img:'assets/characters/dreamer-portrait.png',desc:'游走于诡市深处的神秘人，负责收集、提炼与封存人们遗落的梦境和记忆。每一场梦都有它的来处，而被封存的记忆，也未必意味着真正遗忘。',tags:['熬梦','封存','记忆'],caption:'梦境收集者 · 熬炼遗落的梦'},
};
let currentCharacter='keeper';
function selectCharacter(key){const p=people[key];if(!p)return;currentCharacter=key;document.querySelectorAll('.people-backdrop [data-owner]').forEach(layer=>layer.classList.toggle('visible-scene',layer.dataset.owner===key));document.querySelectorAll('.character-tab').forEach(b=>{const active=b.dataset.character===key;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active))});const portrait=document.getElementById('characterPortrait');portrait.classList.add('changing');setTimeout(()=>{portrait.src=p.img;portrait.alt=p.name+'角色立绘';portrait.classList.remove('changing')},160);document.getElementById('characterEyebrow').textContent=`CHARACTER FILE / ${p.no}`;document.getElementById('characterName').textContent=p.name;document.getElementById('characterRole').textContent=p.role;document.getElementById('characterDescription').textContent=p.desc;document.getElementById('portraitCaption').textContent=p.caption;document.getElementById('characterNumber').textContent=p.no.slice(1);document.getElementById('characterTags').innerHTML=p.tags.map(t=>`<span>${t}</span>`).join('')}
document.querySelectorAll('.character-tab').forEach(b=>b.addEventListener('click',()=>selectCharacter(b.dataset.character)));
const archiveModal=document.getElementById('personModal');
function openArchive(){const p=people[currentCharacter];document.getElementById('modalNo').textContent=`CHARACTER FILE / ${p.no}`;document.getElementById('modalName').textContent=p.name;document.getElementById('modalRole').textContent=p.role;const board={keeper:'lantern-keeper',scavenger:'scavenger',wanderer:'nameless',dreamer:'dream-weaver'}[currentCharacter];document.getElementById('modalImage').src='assets/characters/'+board+'-board.webp';setBoardZoom(false);showRecord(p);document.getElementById('modalImage').alt=p.name;archiveModal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
document.getElementById('openCharacterArchive').addEventListener('click',openArchive);
function closeArchive(){if(!byId("detailView").hidden){byId("returnDetail").click();return}if(!sheet.hidden){sheet.hidden=true;return}archiveModal.setAttribute('aria-hidden','true');document.body.style.overflow=''}document.querySelector('.modal-close').addEventListener('click',closeArchive);document.querySelector('.modal-backdrop').addEventListener('click',closeArchive);

// Clickable local map files: each marker opens a zoomed region of the world map plus its scene image.
const locations={
 market:{no:'LOCATION FILE / 001',name:'诡市',subtitle:'灯火交错的交易之心',desc:'旧街在夜色中显形，摊棚与巷道层层相接。每一盏灯下都可能发生一场交易，来客以记忆、执念或遗憾换取心中所求。',img:'assets/scenes/market.webp',pos:'15% 35%',zoom:'245%'},
 tree:{no:'LOCATION FILE / 002',name:'挂魂槐',subtitle:'寄存执念的古树',desc:'古槐盘踞在诡市边缘，枝条间悬挂着无人认领的旧物与残念。有人将放不下的记忆寄存在这里，也有人在枝影深处寻找早已失去的名字。',img:'assets/scenes/tree.webp',pos:'54% 35%',zoom:'260%'},
 well:{no:'LOCATION FILE / 003',name:'无底井',subtitle:'回声无法抵达的深处',desc:'井口沉默，水面之下似乎藏着无法言说的回声。投下去的东西未必会消失，只是再也无人知道它最终去了哪里。',img:'assets/scenes/well.webp',pos:'48% 78%',zoom:'300%'},
 wasteland:{no:'LOCATION FILE / 004',name:'无念荒原',subtitle:'被遗弃之物的最终归处',desc:'当一个人的执念与记忆被交易、侵蚀殆尽，最后只剩下灯笼骨架。拾荒鬼将这些残骸带离诡市，送往无念荒原。这里没有归途，只有被遗忘之物沉默的堆积。',img:'assets/scenes/无念荒原1.png',pos:'83% 57%',zoom:'270%'}
};
const locationModal=document.getElementById('locationModal');
const locationOrder=Object.keys(locations);
let currentLocationKey='market';
function openLocation(key){
 const p=locations[key];if(!p)return;currentLocationKey=key;
 document.getElementById('locationNo').textContent=p.no;
 document.getElementById('locationName').textContent=p.name;
 document.getElementById('locationSubtitle').textContent=p.subtitle;
 document.getElementById('locationDescription').textContent=p.desc;
 const scene=document.getElementById('locationSceneImage');scene.src=p.img;scene.alt=p.name+'完整场景';
 const crop=document.getElementById('locationMapCrop');crop.style.backgroundPosition=p.pos;crop.style.backgroundSize=p.zoom;
 const index=locationOrder.indexOf(key);
 document.getElementById('locationCount').textContent=`${String(index+1).padStart(2,'0')} / ${String(locationOrder.length).padStart(2,'0')}`;
 document.getElementById('locationPrev').disabled=index===0;
 document.getElementById('locationNext').disabled=index===locationOrder.length-1;
 locationModal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
}
function stepLocation(direction){const index=locationOrder.indexOf(currentLocationKey);const next=index+direction;if(next>=0&&next<locationOrder.length)openLocation(locationOrder[next]);}
document.getElementById('locationPrev').addEventListener('click',()=>stepLocation(-1));
document.getElementById('locationNext').addEventListener('click',()=>stepLocation(1));
document.querySelectorAll('[data-location]').forEach(b=>b.addEventListener('click',()=>openLocation(b.dataset.location)));
function closeLocation(){locationModal.setAttribute('aria-hidden','true');document.body.style.overflow=''}document.querySelector('.location-close').addEventListener('click',closeLocation);document.querySelector('.location-backdrop').addEventListener('click',closeLocation);

// 播放器仅在点击封面后加载，关闭时移除，停止站外音视频。
const screening = document.querySelector('.screening')
const stage = document.querySelector('#trailerStage')
const cover = document.querySelector('#openTrailer')
const exitPlayer = document.querySelector('#closeTrailer')
const bvid = screening.dataset.bvid
document.querySelector('#watchBili').href = 'https://www.bilibili.com/video/' + bvid + '/'

function setPlayerOpen(open) {
  cover.hidden = open
  exitPlayer.hidden = !open
  screening.dispatchEvent(new Event('playerchange'))
}

cover.addEventListener('click', () => {
  if (cover.hidden) return
  setPlayerOpen(true)
  const frame = document.createElement('iframe')
  frame.title = '浮灯夜渡 · B 站先导预告'
  frame.allow = 'autoplay; fullscreen; picture-in-picture'
  frame.allowFullscreen = true
  frame.src = 'https://player.bilibili.com/player.html?bvid=' + bvid + '&autoplay=1&danmaku=0'
  stage.append(frame)
  exitPlayer.focus({preventScroll:true})
})

function closeTrailer() {
  if (!cover.hidden) return
  stage.querySelector('iframe')?.remove()
  setPlayerOpen(false)
}
exitPlayer.addEventListener('click', () => {
  closeTrailer()
  cover.focus({preventScroll:true})
})
document.querySelectorAll('a[href^="#"]').forEach(link => {
  if (link.hash !== '#exchange') link.addEventListener('click', closeTrailer)
})
window.addEventListener('hashchange', () => {
  if (location.hash !== '#exchange') closeTrailer()
})

// World-specific cursor: a floating lantern only, no arrow pointer. Subtle trail and click ripple.
const cursor=document.querySelector('.lantern-cursor'),trail=document.querySelector('.cursor-trail'),ripple=document.querySelector('.click-ripple');
const finePointer=matchMedia('(hover: hover) and (pointer: fine)').matches;
if(finePointer){document.body.classList.add('lantern-cursor-enabled');let mx=innerWidth/2,my=innerHeight/2,tx=mx,ty=my,raf=0,lastTrail=0;addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cursor.classList.add('is-visible');if(performance.now()-lastTrail>42){const dot=document.createElement('i');dot.style.left=mx+'px';dot.style.top=my+'px';trail.appendChild(dot);setTimeout(()=>dot.remove(),650);lastTrail=performance.now()}if(!raf)raf=requestAnimationFrame(moveCursor)},{passive:true});function moveCursor(){tx+=(mx-tx)*.34;ty+=(my-ty)*.34;cursor.style.transform=`translate3d(${tx-18}px,${ty-25}px,0)`;raf=0;if(Math.abs(mx-tx)+Math.abs(my-ty)>.4)raf=requestAnimationFrame(moveCursor)}addEventListener('mouseleave',()=>cursor.classList.remove('is-visible'));addEventListener('mouseenter',()=>cursor.classList.add('is-visible'));document.querySelectorAll('a,button,.map-pin').forEach(el=>{el.addEventListener('mouseenter',()=>cursor.classList.add('is-hover'));el.addEventListener('mouseleave',()=>cursor.classList.remove('is-hover'))});addEventListener('mousedown',e=>{ripple.style.left=e.clientX+'px';ripple.style.top=e.clientY+'px';ripple.classList.remove('burst');void ripple.offsetWidth;ripple.classList.add('burst')})}
addEventListener('keydown',e=>{if(e.key==='Escape'){closeArchive();closeLocation();closeTrailer()}});

const signs = document.querySelectorAll('.signs button');
signs.forEach(sign => sign.addEventListener('click', () => {
  signs.forEach(item => {
    item.setAttribute('aria-pressed', String(item === sign));
    document.getElementById(item.getAttribute('aria-controls')).hidden = item !== sign;
  });
}));


const zoomButton=document.querySelector('#boardZoom'), boardView=document.querySelector('.board-view');
function setBoardZoom(on){
 zoomButton.setAttribute('aria-pressed',String(on));
 zoomButton.textContent=on?'还原图稿 －':'放大图稿 ＋';
 boardView.classList.toggle('zoomed',on);
 boardView.scrollTo(0,0);
}
zoomButton.onclick=()=>setBoardZoom(!boardView.classList.contains('zoomed'));
boardView.onclick=zoomButton.onclick;
const studies={
 keeper:[1269,561,
 ['三视图',405,13,506,274,'层叠长裙向后铺开，披肩的白羽与垂落的金饰勾出肩颈轮廓。'],
 ['凤凰冠',369,409,161,90,'双翼从发髻向上展开，细密的流苏沿两鬓垂下。'],
 ['古铜纸灯',805,392,146,89,'灯骨用古铜收边，灯纸透出微光，照见来客手中的交换之物。'],
 ['衣纹',588,450,178,100,'浅青纱衣覆在白色裙褶上，金线沿着衣襟向下延伸。']],
 scavenger:[1275,564,
 ['正背面',930,278,326,281,'正面以长喙面具遮住面容，背面露出层层捆扎的木架。'],
 ['收集架',419,322,215,168,'绳索将木条扎成背架，用来运送诡市里无人认领的残骸。'],
 ['枯枝杖',728,321,80,216,'枯枝分叉处缀着一抹红布，行走时随杖摇动。'],
 ['剪影',1008,12,246,175,'高出肩头的背架与弯曲的长杖，让人隔着雾也能辨认出拾荒鬼。']],
 wanderer:[1269,569,
 ['正背面',16,121,492,446,'围巾从颈侧绕到背后，交叉的背带把层叠的旧衣束紧。'],
 ['宽檐斗笠',552,336,250,145,'低垂的帽檐遮住眼睛，檐下系着长短不一的流苏。'],
 ['圆提灯',837,336,238,137,'这是无名客踏入诡市时携带的灯。圆形灯骨围住微光，为他指路。'],
 ['初稿',557,22,311,196,'从线稿到着色，斗笠、围巾和手里的提灯始终是辨认旅人的线索。']],
 dreamer:[1274,570,
 ['三视图',440,333,512,235,'厚重的斗篷自肩头垂下，背面的兜帽遮住了熬梦人的来路。'],
 ['引梦杖',409,110,68,214,'悬在杖头的灯笼引来游离的梦境，细链随脚步轻轻摆动。'],
 ['封梦器皿',705,105,95,125,'提炼过的梦与记忆被分装进小瓶，贴身收藏。'],
 ['干草药',806,152,203,149,'腰间的干草药用来过滤记忆中的毒气，也用以驱散怨灵。']]
};
const byId=id=>document.getElementById(id);
const sheet=byId('sheet'),study=byId('study'),choices=byId('choices');
let selectedStudy;
function showRecord(p){
 archiveModal.dataset.who=currentCharacter;
 byId('detailView').hidden=true;
 byId('cameo').style.backgroundImage='url("'+p.img+'")';

 sheet.hidden=true;
 byId('figureArt').src=p.img;
 byId('figureArt').parentElement.style.setProperty('--portrait','url("'+p.img+'")');
 byId('bio').textContent=p.desc;
 const [w,h,...entries]=studies[currentCharacter];
 choices.replaceChildren();
 entries.forEach(([label,x,y,a,b,caption],i)=>{
  const btn=document.createElement('button');btn.textContent=label;
  btn.innerHTML='<span style="aspect-ratio:'+a+'/'+b+';width:min(100%,calc(var(--height) * '+a/b+'))"><img alt="'+label+'" src="'+byId('modalImage').src+'" style="width:'+100*w/a+'%;left:'+-100*x/a+'%;top:'+-100*y/b+'%"></span>';btn.onclick=()=>{selectedStudy=btn;study.replaceChildren(btn.firstElementChild.cloneNode(true));
   byId('note').textContent=caption;
  };
  btn.insertAdjacentHTML('beforeend','<b>0'+(i+1)+'　'+label+'　＋</b>');
  btn.title=caption;
  const prepare=btn.onclick;btn.onclick=()=>{prepare();study.click()};choices.append(btn);
 });
 archiveModal.querySelector('.modal-panel').scrollTop=0;
}
byId('original').onclick=()=>{sheet.hidden=false;setBoardZoom(false);byId('backStudy').focus()};
byId('backStudy').onclick=()=>{sheet.hidden=true;byId('original').focus()};

study.onclick=()=>{
 const detail=byId('detailView');
 detail.hidden=false;
 detail.querySelector('h3').textContent=byId('modalName').textContent+' · '+selectedStudy.firstElementChild.firstElementChild.alt;
 detail.querySelector('p').textContent=byId('note').textContent;
 byId('magnified').replaceChildren(study.firstElementChild.cloneNode(true));
 byId('returnDetail').focus();
};
byId('returnDetail').onclick=()=>{byId('detailView').hidden=true;selectedStudy.focus()};

