(() => {
  // Links describe each person's role in the market. They don't imply a personal history.
  const ties = [
    ['wanderer','keeper','问价','无名客想寻一条归路。若向纸灯婆问价，他愿意交出哪一段记忆？'],
    ['keeper','dreamer','封忆','在纸灯婆的秤上，记忆可以抵价。在熬梦人的瓶中，它仍有迹可循。'],
    ['wanderer','scavenger','拾遗','若无名客连自己的名字也忘了，他手里那盏灯，会不会也落进拾荒鬼的背架？'],
    ['dreamer','scavenger','留与弃','熬梦人封存人们遗落的梦，拾荒鬼背走无人认领的旧物。一个收梦，一个拾遗。']
  ];
  const chart=document.querySelector('.ties-wrap');
  const dialog=document.querySelector('.cross-dialog');
  const view=dialog.querySelector('.cross-view');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let active='keeper',mark,origin;
  function choose(key){
    active=key;
    chart.querySelectorAll('[data-node]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.node===key)));
    chart.querySelectorAll('[data-pair]').forEach(line=>line.classList.toggle('lit',line.dataset.pair.split(' ').includes(key)));
    const info=people[key];
    const rel=ties.filter(([a,b])=>a===key||b===key);
    chart.querySelector('.ties-copy').innerHTML='<h4>'+info.name+'</h4>'+rel.map(([a,b,link,text])=>'<h5>与'+people[a===key?b:a].name+' · '+link+'</h5><p>'+text+'</p>').join('');
    chart.querySelector('.ties-more').textContent='查看'+info.name+'立绘　↘';
  }
  chart.querySelectorAll('[data-node]').forEach(btn=>btn.addEventListener('click',()=>choose(btn.dataset.node)));
  choose(active);
  function restore(){
    if(mark){mark.replaceWith(chart);mark=null}
    view.replaceChildren();
    document.documentElement.classList.remove('reading-cast');
    origin?.focus({preventScroll:true});
  }
  function close(){dialog.close();restore()}
  document.querySelectorAll('[data-expand=chart]').forEach(btn=>btn.addEventListener('click',()=>{
    origin=btn;
    dialog.dataset.view='chart';
    dialog.setAttribute('aria-label','角色关系图');
    mark=document.createElement('div');
    mark.style.height=chart.offsetHeight+'px';
    chart.replaceWith(mark);view.append(chart);
    document.documentElement.classList.add('reading-cast');
    dialog.showModal();view.scrollTop=view.scrollLeft=0;
  }));
  dialog.querySelector('.cross-close').addEventListener('click',close);
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
  dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}});
  dialog.addEventListener('click',e=>{if(e.target===dialog||e.target===view)close()});
  chart.querySelector('.ties-more').addEventListener('click',()=>{
    if(dialog.open)close();
    selectCharacter(active);
    const el=document.querySelector('#individual');
    el.focus({preventScroll:true});
    el.scrollIntoView({behavior:motion.matches?'instant':'smooth',block:'start'});
  });
})();