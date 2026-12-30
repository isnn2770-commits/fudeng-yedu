(() => {
  // 0–1 之间调节，替换素材时保持文件名即可。
  const volume = {'music-world': .19, 'ambient-home': .15, 'enter-market': .29,
    'map-location': .32, 'character-switch': .22};
  const toggle = document.querySelector('#sound');
  const cover = document.querySelector('#openTrailer');
  const home = document.querySelector('.prologue');
  const key = 'fudeng.sound', tracks = new Map(), failures = new Set();
  let on = false, lastCue = -Infinity, cue = null;
  try { on = localStorage.getItem(key) === 'on'; } catch {}
  function showState() { toggle.setAttribute('aria-pressed', String(on)); }
  function clip(id, loop=false) {
    if (failures.has(id)) return null;
    if (!tracks.has(id)) {
      const a = new Audio();
      a.loop = loop;
      a.volume = loop ? 0 : volume[id];
      a.onerror = () => {
        if (!failures.has(id)) console.warn('音频不可用：',a.src);
        failures.add(id);
      };
      a.src = 'assets/audio/' + id + '.mp3';
      tracks.set(id, a);
    }
    return tracks.get(id);
  }
  function play(a,id) {
    if (!a.paused || a.starting) return;
    a.starting = true;
    a.play().catch(err => {
      if (err.name === 'NotSupportedError') failures.add(id);
    }).finally(() => {a.starting = false});
  }
  function bed(id, audible, immediate=false) {
    const a = audible ? clip(id,true) : tracks.get(id);
    if (!a) return;
    if (audible) play(a,id);
    const target = audible ? volume[id] : 0;
    if (immediate) {
      cancelAnimationFrame(a.fade);
      a.target = a.volume = 0;
      a.pause();
      return;
    }
    if (a.target === target) return;
    a.target = target;
    cancelAnimationFrame(a.fade);
    const from = a.volume, start = performance.now();
    function ramp(t) {
      const k = Math.min(1, Math.max(0,(t-start)/(target ? 1050 : 600)));
      a.volume = from + (target-from)*k*k*(3-2*k);
      if (k < 1) a.fade = requestAnimationFrame(ramp);
      else if (!target) a.pause();
    }
    a.fade = requestAnimationFrame(ramp);
  }
  const allowed = () => on && !cover.hidden;
  const inHome = () => home.getBoundingClientRect().bottom > innerHeight*.16;
  let visible = inHome();
  function sync() {
    const enabled = allowed();
    visible = inHome();
    bed('music-world', enabled, !enabled);
    bed('ambient-home', enabled && visible, !enabled);
    if (!enabled) cue?.pause();
  }
  function effect(id, gain=1) {
    const now = performance.now();
    if (!allowed() || now-lastCue < 125) return;
    const a = clip(id);
    if (!a) return;
    lastCue = now;
    cue?.pause();
    cue = a;
    a.volume = volume[id]*gain;
    a.currentTime = 0;
    play(a,id);
  }
  toggle.onclick = () => {
    on = !on;
    try {localStorage.setItem(key,on?'on':'off')} catch {}
    showState();
    sync();
    if (on) effect('map-location',.55);
  };
  // 原生按钮的键盘激活也产生 click。只处理真实控件及可点击的弹窗背景。
  document.addEventListener('click',e=>{
    if (!on || e.target.closest('#sound,#openTrailer,#watchBili')) return;
    sync();
    const el=e.target.closest('button:enabled,a[href],.board-view,.location-backdrop,.modal-backdrop');
    if (!el && !e.target.matches('.cross-dialog,.cross-view')) return;
    if (el?.matches('.gate')) effect('enter-market');
    else if (el?.matches('.map-pin,#locationPrev,#locationNext')) effect('map-location');
    else if (el?.matches('.character-tab,[data-node],#openCharacterArchive,.ties-more')) effect('character-switch');
    else if (el?.matches('.signs button,#choices button,.board-view,#study')) effect('character-switch',.82);
    else effect('map-location',.64);
  },true);
  document.addEventListener('keydown',e=>{if(on&&!e.repeat&&!e.target.closest('#sound'))sync()});
  function position() { if (visible !== inHome()) sync(); }
  addEventListener('scroll',position,{passive:true});
  addEventListener('resize',position);
  cover.closest('.screening').addEventListener('playerchange', sync);
  showState();
  sync();

  const dust=document.querySelector('.dust');
  for(let i=0;i<12;i++){
    const dot=document.createElement('i'),size=1+(i*7%5)*.36;
    dot.style.cssText='left:'+(9+i*31%83)+'%;top:'+(24+i*23%47)+'%;width:'+size+'px;height:'+size+'px;animation-duration:'+(9+i*5%9)+'s;animation-delay:-'+(i*3.7%12)+'s';
    dust.append(dot);
  }
})();

