/* Progressive enhancements. Steam, mail, raw files and form submission use real links or native controls. */
(() => {
  'use strict';
  const $ = (selector, scope=document) => scope.querySelector(selector);
  const $$ = (selector, scope=document) => [...scope.querySelectorAll(selector)];
  const root = document.documentElement;
  const header = $('.top');
  const games = $('.games');
  const menu = $('button.menu');
  const narrow = matchMedia('(max-width:980px)');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = matchMedia('(pointer:fine)');
  const saveData = navigator.connection?.saveData;
  let stopped = reduce.matches || !!saveData;
  try { stopped ||= sessionStorage.getItem('ogo-pause') === '1'; } catch {}
  function nav(open) {
    header.classList.toggle('expanded',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open ? 'Close menu' : 'Open menu');
    if (!open) games.open = false;
  }
  menu.addEventListener('click',() => nav(!header.classList.contains('expanded')));
  narrow.addEventListener('change',() => nav(false));
  document.addEventListener('click',event => {
    if (!games.contains(event.target)) games.open = false;
    if (!header.contains(event.target) || event.target.closest('a')) nav(false);
  });
  document.addEventListener('focusin',event => {
    if (!header.contains(event.target)) nav(false);
    else if (!games.contains(event.target)) games.open = false;
  });
  document.addEventListener('keydown',event => {
    if (event.key !== 'Escape') return;
    if (games.open) {
      games.open = false;
      $('summary',games).focus();
    } else if (header.classList.contains('expanded')) {
      nav(false);
      menu.focus();
    }
  });
  function scrollTopbar() { header.classList.toggle('scrolled',scrollY > 24); }
  scrollTopbar();
  addEventListener('scroll',scrollTopbar,{passive:true});
  const hero = $('.hero');
  const motion = $('.motion');
  let pausedByViewer = false;
  let playingFilm = false;
  const scenes = [];
  const refresh = () => scenes.forEach(update => update());
  function applyPreference() {
    root.classList.toggle('paused',stopped);
    motion?.setAttribute('aria-label', stopped ? 'Resume motion' : 'Pause motion');
    if (hero && stopped) { hero.style.setProperty('--x','0px'); hero.style.setProperty('--y','0px'); }
    refresh();
  }
  motion?.addEventListener('click',() => {
    stopped = !stopped;
    try { sessionStorage.setItem('ogo-pause', stopped ? '1' : '0'); } catch {}
    applyPreference();
  });
  reduce.addEventListener('change',event => {
    if (event.matches) { stopped = true; applyPreference(); }
  });
  document.addEventListener('visibilitychange',refresh);
  // Exact UTC bounds of the announced 2026 event. No network or annual assumption.
  const traveler = $('.expedition .traveler');
  if (traveler) {
    const basic = traveler.src;
    const eventImage = new URL('atlas-festive.webp',basic).href;
    const badge = $('.geoflag .genre');
    const notice = $('.season-notice');
    const starts = Date.parse('2026-12-15T00:00:00Z');
    const ends = Date.parse('2027-01-07T00:00:00Z');
    const offerStarts = Date.parse('2026-12-26T00:00:00Z');
    const offerEnds = Date.parse('2027-01-04T18:00:00Z');
    const purchase = $('.geoflag .buy');
    const pickLabel = $('[data-pick="1"] small');
    let timer;
    function season() {
      clearTimeout(timer);
      const now = Date.now();
      const live = starts<=now && now<ends;
      const image = live ? eventImage : basic;
      if (traveler.src !== image) traveler.src = image;
      traveler.classList.toggle('festive',live);
      $('.expedition .lids').classList.toggle('festive',live);
      badge.textContent = live ? 'Festive World through Jan 6' : 'Geography adventure';
      if (notice) notice.hidden = !live;
      const sale = offerStarts<=now && now<offerEnds;
      $$('.offer').forEach(a=>a.hidden = !sale);
      if (purchase) purchase.firstChild.textContent = sale ? 'Save 30% on Steam until Jan 4 ' : 'Buy GeoFlag on Steam ';
      if (pickLabel) {
        pickLabel.textContent = sale ? '30% off on Steam' : 'Available now';
        pickLabel.classList.toggle('sale',sale);
      }
      const boundary = [starts,offerStarts,offerEnds,ends].find(t=>t>now);
      if (boundary) timer = setTimeout(season,Math.min(2147483000,boundary-now+10));
    }
    season();
    document.addEventListener('visibilitychange',season);
    addEventListener('pageshow',season);
  }
  if (hero) {
    const slides = $$('.slide',hero);
    const picks = $$('.pick',hero);
    const dust = $('.motes',hero);
    let current = 0, elapsed = 0, visible = true, hold = false;
    let frame = 0, previousTime = null;
    const duration = 11500;
    // The still carries the first paint. Only request the silent 3D loop once the page settles.
    const workshop = $('.camera',hero);
    let greeting, settled = false, failed = false, slowStill = false;
    function syncWorkshop() {
      if (!workshop || !settled || failed) return;
      const network = navigator.connection;
      const constrained = saveData || slowStill || /^(slow-2g|2g|3g)$/.test(network?.effectiveType || '');
      const show = slides[current].dataset.game==='floatline' && visible &&
        !document.hidden && !stopped && !pausedByViewer && !reduce.matches && !constrained;
      if (!show) {
        greeting?.pause();
        return;
      }
      if (!greeting) {
        greeting = document.createElement('video');
        greeting.className = 'greeting';
        greeting.muted = greeting.defaultMuted = greeting.loop = greeting.playsInline = true;
        greeting.tabIndex = -1;
        greeting.disablePictureInPicture = true;
        greeting.setAttribute('aria-hidden','true');
        greeting.preload = 'none';
        const still = $('.lens img',workshop);
        const file = matchMedia('(max-width:700px)').matches ? 'workshop-mobile.mp4' : 'workshop.mp4';
        greeting.src = new URL(file,still.src).href;
        greeting.addEventListener('playing',() => workshop.classList.add('filmed'));
        greeting.addEventListener('error',fallback);
        $('.lens',workshop).after(greeting);
      }
      if (greeting.paused) greeting.play().catch(error => {
        if (error.name!=='AbortError') fallback();
      });
      function fallback() {
        failed = true;
        workshop.classList.remove('filmed');
        greeting.remove();
      }
    }
    if (workshop) {
      const afterLoad = () => setTimeout(() => {
        // Browsers can report a low default downlink even on a fast connection.
        const still = $('.lens img',workshop).currentSrc;
        const timing = performance.getEntriesByName(still).slice(-1)[0];
        slowStill = !!timing && timing.duration > 1150;
        settled = true;
        syncWorkshop();
      },750);
      if (document.readyState==='complete') afterLoad();
      else addEventListener('load',afterLoad,{once:true});
    }
    // Locate the pin on the original 2760 x 1584 artwork even after object-fit crops it.
    const pin = $('.inspector',hero);
    const bubble = $('.quack',hero);
    let timeout;
    function closePin() {
      if (!pin) return;
      if (!bubble.hidden) requestAnimationFrame(checkHold);
      bubble.hidden = true;
      pin.setAttribute('aria-expanded','false');
    }
    if (pin) {
      const picture = $('.lens img',hero);
      const camera = $('.camera',hero);
      const fit = () => {
        const w = camera.clientWidth, h = camera.clientHeight;
        const scale = Math.max(w/2760,h/1584);
        const [x,y] = getComputedStyle(picture).objectPosition.split(' ').map(v=>parseFloat(v)/100);
        const left = camera.offsetLeft + (w-scale*2760)*x + 2006*scale;
        const top = camera.offsetTop + (h-scale*1584)*y + 887*scale;
        pin.style.left = left+'px';
        pin.style.top = top+'px';
        bubble.style.left = Math.max(14, Math.min(left-197,hero.clientWidth-208))+'px';
        bubble.style.top = top-66+'px';
        pin.hidden = !w || !h || left<22 || left>hero.clientWidth-22 || top<header.offsetHeight+22 || top>hero.clientHeight-100;
      };
      pin.addEventListener('click',() => {
        clearTimeout(timeout);
        if (!bubble.hidden) { closePin(); return; }
        bubble.hidden = false;
        pin.setAttribute('aria-expanded','true');
        checkHold();
        timeout = setTimeout(closePin,4300);
      });
      document.addEventListener('keydown',e => { if (e.key==='Escape') closePin(); });
      fit();
      addEventListener('resize',fit,{passive:true});
      if ('ResizeObserver' in window) new ResizeObserver(fit).observe(camera);
      requestAnimationFrame(fit);
    }
    function paint() {
      hero.style.setProperty('--progress',String(stopped ? 1 : Math.max(.025,elapsed/duration)));
    }
    function select(index) {
      closePin();
      current = (index + slides.length) % slides.length;
      slides[current].classList.add('ready');
      if (greeting?.readyState && current===0) greeting.currentTime = 0;
      syncWorkshop();
      slides.forEach((slide,n) => {
        slide.classList.toggle('current', n===current);
        slide.inert = n!==current;
        slide.setAttribute('aria-hidden', String(n!==current));
        picks[n]?.setAttribute('aria-pressed',String(n===current));
      });
      if (picks.length) $('.count b',hero).textContent = '0'+(current+1);
      elapsed = 0;
      paint();
    }
    function advance(now) {
      if (previousTime !== null) elapsed += Math.min(100,now-previousTime);
      previousTime = now;
      if (elapsed >= duration * .5 && !slides[1].classList.contains('ready')) slides[1].classList.add('ready');
      if (elapsed >= duration) select(current+1);
      paint();
      frame = requestAnimationFrame(advance);
    }
    function clock() {
      const run = visible && !hold && !document.hidden && !pausedByViewer && !stopped && !playingFilm;
      hero.classList.toggle('idle',!run);
      syncWorkshop();
      cancelAnimationFrame(frame);
      previousTime = null;
      paint();
      if (run && slides.length > 1) frame = requestAnimationFrame(advance);
    }
    if (dust && !reduce.matches) {
      for (let i=0;i<22;i++) {
        const mote = document.createElement('i');
        mote.style.cssText = 'left:'+(20+Math.random()*70)+'%;top:'+(16+Math.random()*60)+'%;--w:'+(1+Math.random()*2)+'px;--d:'+(7+Math.random()*10)+'s;--t:-'+(Math.random()*14)+'s';
        dust.append(mote);
      }
    }
    picks.forEach((button,n) => button.addEventListener('click',() => select(n)));
    $('.next',hero)?.addEventListener('click',() => select(current+1));
    $('.prev',hero)?.addEventListener('click',() => select(current-1));
    hero.addEventListener('keydown',event => {
      if (!event.target.closest('.deck') || !picks.length) return;
      if (['ArrowLeft','ArrowRight'].includes(event.key)) {
        event.preventDefault();
        select(current+(event.key==='ArrowLeft'?-1:1));
        picks[current].focus({preventScroll:true});
      }
    });
    let start;
    hero.addEventListener('touchstart',event => {
      start = event.touches.length===1 && !event.target.closest('a,button') ? event.touches[0] : null;
    },{passive:true});
    hero.addEventListener('touchend',event => {
      if (!start || slides.length<2) return;
      const dx = event.changedTouches[0].clientX-start.clientX;
      const dy = event.changedTouches[0].clientY-start.clientY;
      if (Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*2) select(current+(dx<0 ? 1 : -1));
      start = null;
    },{passive:true});
    hero.addEventListener('pointermove',event => {
      if (!visible || stopped || !pointer.matches || reduce.matches || event.pointerType!=='mouse') return;
      const box = hero.getBoundingClientRect();
      hero.style.setProperty('--x',(event.clientX/box.width-.5)*16+'px');
      hero.style.setProperty('--y',((event.clientY-box.top)/box.height-.5)*12+'px');
    },{passive:true});
    function checkHold() {
      hold = !!hero.querySelector('.pitch:focus-within,.inspector:focus-visible,.pick:focus-visible,.inspector[aria-expanded=true]') ||
        (pointer.matches && !!hero.querySelector('.pitch a:hover,.pick:hover,.inspector:hover'));
      clock();
    }
    ['focusin','focusout','pointerover','pointerout'].forEach(type =>
      hero.addEventListener(type,() => requestAnimationFrame(checkHold)));
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.intersectionRatio>=.25; clock();
      },{threshold:[0,.25]}).observe(hero);
    }
    scenes.push(clock);
    select(0);
  }
  // Only the selected clip can play. The compact home sequence follows one sheet to town.
  $$('.reel').forEach(reel => {
    if (!('IntersectionObserver' in window)) return;
    const buttons = $$('.step',reel);
    const chapters = $$('.chapter',reel);
    const videos = chapters.map(chapter => $('video',chapter));
    const toggle = $('.toggle-clip',reel);
    const full = $('.fullscreen',reel);
    const bar = $('.timeline span',reel);
    let active = 0, visible = false, manualPause = false, explicitPlay = false;
    const download = document.createElement('a');
    download.className = 'more';
    download.textContent = 'Open MP4';
    download.hidden = true;
    toggle.after(download);
    let sequence = reel.classList.contains('compact') && !reduce.matches && !saveData;
    function sync() {
      const video = videos[active];
      reel.classList.toggle('is-playing',!video.paused);
      toggle.setAttribute('aria-label',video.paused ? 'Play clip' : 'Pause clip');
      const unavailable = !!video.error || !video.canPlayType('video/mp4');
      full.hidden = unavailable || (!video.requestFullscreen && !video.webkitEnterFullscreen);
      toggle.hidden = unavailable;
      download.href = video.src;
      download.hidden = !unavailable;
    }
    function update() {
      const fullscreenVideo = document.fullscreenElement;
      const onscreen = (fullscreenVideo ? reel.contains(fullscreenVideo) : visible) &&
        !document.hidden && !pausedByViewer;
      videos.forEach((v,n) => {
        if (!onscreen || n!==active || manualPause || v.error || (stopped && !explicitPlay)) {
          if (!v.paused) v.pause();
        } else if (v.paused) v.play().catch(sync);
      });
      sync();
    }
    function choose(n,byHand=false) {
      if (byHand) {
        sequence = false;
        manualPause = false;
        explicitPlay = false;
      }
      active = n;
      chapters.forEach((chapter,i) => {
        chapter.classList.toggle('current',i===n);
        buttons[i].setAttribute('aria-pressed',String(n===i));
        videos[i].loop = !sequence;
      });
      if (videos[active].readyState) videos[active].currentTime = 0;
      bar.classList.add('reset');
      bar.style.setProperty('--time','0');
      update();
    }
    function clickPlay() {
      const v=videos[active];
      manualPause = !v.paused;
      explicitPlay = !manualPause;
      if (v.paused) v.play().catch(error => { if (error.name!=='AbortError') v.controls = true; });
      else v.pause();
    }
    toggle.onclick = clickPlay;
    full.onclick = async () => {
      const v = videos[active];
      v.controls = true;
      try {
        if (v.requestFullscreen) await v.requestFullscreen();
        else v.webkitEnterFullscreen();
      } catch { v.controls = false; }
    };
    document.addEventListener('fullscreenchange',() => {
      if (!document.fullscreenElement) videos.forEach(v => { v.controls = false; });
      else if (!reel.contains(document.fullscreenElement)) update();
    });
    videos.forEach((v,n) => {
      v.controls = false;
      v.addEventListener('webkitendfullscreen',() => { v.controls = false; });
      v.addEventListener('click',() => { if (!v.controls) clickPlay(); });
      v.addEventListener('error',sync);
      v.addEventListener('play',sync);
      v.addEventListener('pause',sync);
      v.addEventListener('timeupdate',() => {
        if (n!==active || !v.duration) return;
        const ratio = v.currentTime/v.duration;
        bar.classList.toggle('reset',ratio<.05);
        bar.style.setProperty('--time',String(ratio));
      });
      v.addEventListener('ended',() => {
        if (!sequence || n!==active) return;
        if (document.fullscreenElement || v.webkitDisplayingFullscreen) return;
        choose((n+1)%videos.length);
      });
      buttons[n].addEventListener('click',() => choose(n,true));
    });
    motion?.addEventListener('click',() => { explicitPlay=false; update(); });
    choose(0);
    new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio>=.25;
      update();
    },{threshold:[0,.25]}).observe(reel);
    scenes.push(update);
  });
  $('video.welcome')?.addEventListener('play',event => {
    $$('video').forEach(v => { if (v!==event.target) v.pause(); });
  });
  // Three questions. No account, score storage or analytics.
  const challenge = $('.quiz');
  if (challenge) {
    // Four short sets. A replay deals different flags before the cycle begins again.
    const sets = [[
      ['is','Blue flag with a red cross outlined in white',['Norway','Iceland','Finland'],1,'Iceland. Norway swaps the red and blue.'],
      ['mn','Red, blue and red vertical stripes with a yellow emblem',['Mongolia','Romania','Kazakhstan'],0,'Mongolia. The golden symbol on the left is called the Soyombo.'],
      ['bt','A white dragon across yellow and orange triangles',['Nepal','Sri Lanka','Bhutan'],2,'Bhutan. Yes, that really is a dragon.']
    ],[
      ['jp','White field with a red disc in the middle',['Bangladesh','Palau','Japan'],2,'Japan. Save the yellow disc on blue for Palau.'],
      ['bb','A black trident on gold between two blue stripes',['Barbados','Bahamas','Jamaica'],0,'Barbados. A trident is hard to forget once you spot it.'],
      ['sc','Blue, yellow, red, white and green rays from the lower left corner',['Mauritius','Seychelles','Comoros'],1,'Seychelles. Five colors, all taking off from one corner.']
    ],[
      ['ca','A red maple leaf on white between red stripes',['Canada','Lebanon','Peru'],0,'Canada. You can almost taste the syrup.'],
      ['ke','A red shield and crossed spears over black, red and green stripes',['Uganda','Ghana','Kenya'],2,'Kenya. Did you catch both spears behind the shield?'],
      ['ki','A gold bird and rising sun above blue and white waves',['Fiji','Kiribati','Samoa'],1,'Kiribati. A whole sunrise in one rectangle.']
    ],[
      ['br','A blue globe inside a yellow diamond on green',['Gabon','Brazil','Guyana'],1,'Brazil. Zoom in and you’ll see stars inside the globe.'],
      ['jm','A gold diagonal cross separating green and black triangles',['Bahamas','Dominica','Jamaica'],2,'Jamaica. Green above and below, black on either side.'],
      ['za','A sideways green Y dividing red, blue, gold, white and black',['South Africa','Namibia','Zimbabwe'],0,'South Africa. Follow the green Y from left to right.']
    ]];
    let setIndex = 0;
    let rounds = sets[setIndex];
    const choices = $$('.answers button',challenge);
    const image = $('img',challenge);
    const status = $('.answer',challenge);
    const advance = $('.advance',challenge);
    const prompt = $('h3',challenge);
    let index=0, score=0, answered=false;
    function keepVisible(el) {
      const box = el.getBoundingClientRect();
      const top = header.offsetHeight+16;
      if (box.top<top || box.bottom>innerHeight-14) {
        el.scrollIntoView({block:'nearest',behavior:reduce.matches || stopped?'instant':'smooth'});
      }
    }
    choices.forEach((btn,n) => btn.addEventListener('click',() => {
      if (answered) return;
      answered = true;
      const answer = rounds[index][3];
      const right = n===answer;
      if (right) score++;
      choices[answer].classList.add('correct');
      if (!right) btn.classList.add('wrong');
      choices.forEach(b => b.disabled=true);
      const end = index===rounds.length-1;
      const result = (right?'Correct! ':'Good try! ')+rounds[index][4];
      status.textContent = end ? result+' You scored '+score+' out of 3.' : result;
      if (right && !reduce.matches && !stopped && image.animate) {
        image.animate([{transform:'translateY(0)'},{transform:'translateY(-8px) rotate(-2deg)',offset:.45},
          {transform:'translateY(0)'}],{duration:410,easing:'ease-in-out'});
      }
      $('.reward',challenge).hidden = !end;
      if (end) prompt.textContent = score===3?'Perfect score!':'That’s a wrap!';
      $('span',advance).textContent = end?'Three more flags':'Next flag';
      advance.hidden = false;
      advance.focus({preventScroll:true});
      keepVisible(end ? $('.reward',challenge) : advance);
    }));
    advance.addEventListener('click',() => {
      index = (index+1)%rounds.length;
      $('.reward',challenge).hidden=true;
      if (!index) {
        score = 0;
        setIndex = (setIndex+1)%sets.length;
        rounds = sets[setIndex];
      }
      answered = false;
      const [code,alt,names] = rounds[index];
      $('.score',challenge).textContent = '0'+(index+1)+' / 03';
      image.src = new URL(code+'.svg',image.src).href;
      image.alt = alt;
      image.parentElement.classList.remove('flip');
      requestAnimationFrame(() => requestAnimationFrame(() => image.parentElement.classList.add('flip')));
      prompt.textContent = 'Whose flag is this?';
      status.textContent = '';
      advance.hidden = true;
      choices.forEach((b,n) => {
        b.textContent = names[n]; b.disabled = false; b.className = '';
      });
      choices[0].focus({preventScroll:true});
      keepVisible(image.parentElement);
    });
  }
  $$('.gallery').forEach(gallery => {
    const rail = $('.rail',gallery);
    const back = $('.prev',gallery);
    const forward = $('.next',gallery);
    const update = () => {
      back.disabled = rail.scrollLeft<=2;
      forward.disabled = rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2;
    };
    [back,forward].forEach((btn,n) => btn.addEventListener('click',() => {
      const [a,b] = rail.children;
      const step = b.offsetLeft-a.offsetLeft;
      rail.scrollBy({left:step*(n?1:-1)*Math.max(1,Math.floor((rail.clientWidth+22)/step)),
        behavior:reduce.matches?'instant':'smooth'});
    }));
    rail.addEventListener('scroll',update,{passive:true});
    addEventListener('resize',update);
    requestAnimationFrame(update);
  });
  if (window.HTMLDialogElement?.prototype.showModal) {
    const dialog = document.createElement('dialog');
    dialog.className = 'viewer';
    dialog.setAttribute('aria-labelledby','viewer-title');
    dialog.innerHTML = '<div class="viewerbody"><div class="row"><h2 id="viewer-title" aria-live="polite"></h2><a class="dl" download aria-label="Download original">Download <svg class="icon" viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg></a><button type="button" class="round close" aria-label="Close viewer" autofocus><svg class="icon" viewBox="0 0 24 24"><path d="m5 5 14 14M5 19 19 5"/></svg></button></div><div class="visual"></div><div class="row bar"><p class="subtitle"></p><button class="round prev" aria-label="Previous screenshot">←</button><span class="viewer-count"></span><button class="round next" aria-label="Next screenshot">→</button></div></div>';
    document.body.append(dialog);
    const visual = $('.visual',dialog);
    let opener, items, index;
    function show(n) {
      index = (n+items.length)%items.length;
      const link = items[index];
      const image = new Image();
      image.src = link.href;
      image.alt = $('img',link).alt;
      $('.dl',dialog).href = link.href;
      $('h2',dialog).textContent = link.dataset.caption;
      $('.subtitle',dialog).textContent = image.alt;
      $('.viewer-count',dialog).textContent = (index+1)+' / '+items.length;
      visual.replaceChildren(image);
    }
    $('.prev',dialog).onclick = () => show(index-1);
    $('.next',dialog).onclick = () => show(index+1);
    $('.close',dialog).onclick = () => dialog.close();
    dialog.addEventListener('click',e => { if (e.target===dialog) dialog.close(); });
    dialog.addEventListener('keydown',e => {
      if (!items) return;
      if (['ArrowLeft','ArrowRight'].includes(e.key)) {
        e.preventDefault(); show(index+(e.key==='ArrowLeft'?-1:1));
      }
    });
    let startX=0;
    visual.addEventListener('touchstart',e => { startX=e.touches[0].clientX; },{passive:true});
    visual.addEventListener('touchend',e => {
      const dx = e.changedTouches[0].clientX-startX;
      if (items && Math.abs(dx)>60) show(index+(dx<0?1:-1));
    },{passive:true});
    dialog.addEventListener('close',() => {
      $('video',dialog)?.pause();
      visual.replaceChildren();
      opener?.focus({preventScroll:true});
      playingFilm = pausedByViewer = false;
      refresh();
    });
    $$('a[data-trailer],a.photo').forEach(link => link.addEventListener('click',event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button!==0) return;
      event.preventDefault();
      opener = link;
      pausedByViewer = true;
      refresh();
      items = null;
      const film = link.dataset.trailer;
      $('.bar',dialog).hidden = !!film;
      if (film) {
        const video = document.createElement('video');
        video.controls = video.playsInline = true;
        video.src = link.href;
        video.setAttribute('aria-label',film);
        $('.dl',dialog).href = link.href;
        $('h2',dialog).textContent = film+'  ·  '+link.dataset.runtime;
        visual.replaceChildren(video);
        dialog.showModal();
        playingFilm = true;
        video.play().catch(() => {});
      } else {
        items = $$('.photo',link.closest('.rail'));
        show(items.indexOf(link));
        dialog.showModal();
      }
    }));
  }
  const form = $('form#contact');
  form?.addEventListener('submit',async event => {
    event.preventDefault();
    const status = $('.status',form);
    const submit = $('button',form);
    if (submit.disabled) return;
    submit.disabled = true;
    status.textContent = 'Sending…';
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(),20000);
    try {
      const response = await fetch(form.action,{method:'POST',body:new FormData(form),
        headers:{Accept:'application/json'},signal:controller.signal});
      if (!response.ok) throw Error('Support form error');
      status.textContent = 'Thanks! Your message is on its way to Andrey.';
      form.reset();
    } catch {
      const game = form.elements.game.value;
      const email = (game==='other'?'info':game)+'@ogostudiogames.com';
      status.textContent = 'I couldn’t confirm delivery. Your message is still here. Try again or email ';
      const fallback = document.createElement('a');
      fallback.href = 'mailto:'+email;
      fallback.textContent = email;
      status.append(fallback,'.');
    } finally { clearTimeout(timer); submit.disabled = false; }
  });
  if ('IntersectionObserver' in window && !reduce.matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('approach');
        observer.unobserve(entry.target);
      }
    }),{threshold:.03});
    $$('.rise').forEach(el => {
      if (el.getBoundingClientRect().top>innerHeight) {
        el.classList.add('approach'); observer.observe(el);
      }
    });
  }
  root.classList.add('enhanced');
  applyPreference();
})();
