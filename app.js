function icon(name){return `<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#icon-${name}"></use></svg>`;}
const clips=[
{title:'After dark',category:'Cinematic',style:'Neon worlds & cinematic motion',duration:'0:09',src:'https://assets.mixkit.co/active_storage/video_items/99868/1717182750/99868-video-720.mp4',poster:'https://assets.mixkit.co/active_storage/video_items/99868/1717182750/99868-video-thumb-720-0.jpg',source:'https://mixkit.co/free-stock-video/futuristic-urban-biker-wearing-a-helmet-drives-trough-colorful-neon-99868/',prompt:'A futuristic rider moves through a neon-lit city. Electric blue and violet reflections, cinematic tracking shot, moody atmosphere.'},
{title:'Electric muse',category:'Lifestyle',style:'Fashion with a different energy',duration:'0:09',src:'https://assets.mixkit.co/videos/44556/44556-720.mp4',poster:'https://assets.mixkit.co/videos/44556/44556-thumb-720-0.jpg',source:'https://mixkit.co/free-stock-video/stylish-woman-leaning-in-a-camaro-44556/',prompt:'A bold fashion portrait beside a classic car. Neon light, confident expression, close-up framing, editorial film mood.'},
{title:'Northern dreams',category:'Nature',style:'A little closer to the extraordinary',duration:'0:12',src:'https://assets.mixkit.co/videos/4040/4040-720.mp4',poster:'https://assets.mixkit.co/videos/4040/4040-thumb-720-0.jpg',source:'https://mixkit.co/free-stock-video/aurora-borealis-at-dawn-4040/',prompt:'An endless landscape beneath a glowing aurora. Dreamlike skies, cool colors, a quiet cinematic atmosphere.'},
{title:'Infinite space',category:'Abstract',style:'An entire universe of possibility',duration:'0:30',src:'https://assets.mixkit.co/videos/1610/1610-720.mp4',poster:'https://assets.mixkit.co/videos/1610/1610-thumb-720-0.jpg',source:'https://mixkit.co/free-stock-video/stars-in-space-background-1610/',prompt:'Drift through a field of glowing stars. Deep midnight blue, expansive scale, slow meditative motion, a cosmic dream.'},
{title:'In full color',category:'Lifestyle',style:'Portraits with personality',duration:'0:13',src:'https://assets.mixkit.co/yhuzevqyu6bbwlu5ukr2xikjqwfp',poster:'https://assets.mixkit.co/wuzwnrduhu96v9ux97u6x88edi24',source:'https://mixkit.co/free-stock-video/beautiful-indian-model-posing-101456/',prompt:'An expressive fashion portrait in rich color. Beautiful natural movement, soft light, modern editorial composition.'}
];
const gallery=document.querySelector('#gallery');const videoDialog=document.querySelector('#video-dialog');const modalVideo=document.querySelector('#modal-video');let activeClip;
function render(filter='All'){gallery.querySelectorAll('video').forEach(v=>v.pause());gallery.replaceChildren();const shown=clips.filter(c=>filter==='All'||c.category===filter);shown.forEach((c,index)=>{const card=document.createElement('button');card.className='video-card';card.style.setProperty('--card-delay',`${index*60}ms`);if(filter==='All'&&c===clips[0])card.classList.add('wide');card.setAttribute('aria-label',`Watch ${c.title}, ${c.category} demo video`);card.innerHTML=`<div class="card-media"><video muted loop playsinline preload="none" poster="${c.poster}" src="${c.src}" aria-hidden="true"></video><div class="card-top"><span class="pill">${c.category}</span><span class="pill">${c.duration}</span></div><span class="card-play">${icon('play')}</span></div><div class="card-info"><h3>${c.title}</h3><span>DEMO FOOTAGE</span></div><p class="card-sub">${c.style}</p>`;const preview=card.querySelector('video');card.addEventListener('pointerenter',()=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&matchMedia('(hover: hover)').matches)preview.play().catch(()=>{});});card.addEventListener('pointerleave',()=>preview.pause());card.addEventListener('click',()=>{preview.pause();openClip(c);});gallery.append(card);});}
function openClip(c){activeClip=c;modalVideo.src=c.src;modalVideo.poster=c.poster;document.querySelector('#modal-title').textContent=c.title;document.querySelector('#modal-category').textContent=c.category+' / Demo stock footage';document.querySelector('#modal-desc').textContent='Inspiration prompt: '+c.prompt;document.querySelector('#modal-credit').innerHTML=`Sample footage from <a href="${c.source}" target="_blank" rel="noopener noreferrer">Mixkit</a>. This is visual inspiration, not a platform-generated result.`;document.querySelector('#copy-prompt').textContent='Copy inspiration prompt';videoDialog.showModal();syncSpotlight();modalVideo.play().catch(()=>{});}
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('selected',b===btn);b.setAttribute('aria-pressed',String(b===btn));});render(btn.dataset.filter);}));
document.querySelectorAll('dialog .close').forEach(btn=>btn.addEventListener('click',()=>btn.closest('dialog').close()));document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}}));videoDialog.addEventListener('close',()=>{modalVideo.pause();modalVideo.removeAttribute('src');modalVideo.load();syncSpotlight();});
document.querySelector('#copy-prompt').addEventListener('click',async()=>{const btn=document.querySelector('#copy-prompt');try{await navigator.clipboard.writeText(activeClip.prompt);btn.textContent='Prompt copied';}catch{btn.textContent='Select the prompt above to copy';}});
document.querySelector('#credits-list').innerHTML=clips.map(c=>`<a href="${c.source}" target="_blank" rel="noopener noreferrer">${c.title} · Mixkit</a>`).join('')+'<a href="https://mixkit.co/license/" target="_blank" rel="noopener noreferrer">Mixkit Stock Video Free License</a>';document.querySelector('#credits-open').addEventListener('click',()=>document.querySelector('#credits-dialog').showModal());
const hero=document.querySelector('#hero-video');
const heroStage=document.querySelector('#hero-stage');
const heroPlay=document.querySelector('#hero-play');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const spotlightClips=[clips[2],clips[0],clips[3]];
const spotlightHeadlines=['Reality is just<br>a starting point.','Give your story<br>a different energy.','Make room for<br>impossible worlds.'];
const spotlightButtons=[...document.querySelectorAll('[data-spotlight]')];
let spotlightIndex=0,userPaused=reducedMotion.matches,heroVisible=true,interactionHold=false,spotlightTimer,swapTimer;
function updateSpotlightButton(){heroPlay.innerHTML=icon(userPaused?'play':'pause');heroPlay.setAttribute('aria-label',userPaused?'Play hero animations':'Pause hero animations');}
function syncSpotlight(){
  clearTimeout(spotlightTimer);heroStage.classList.remove('is-rotating');
  const canPlay=!userPaused&&heroVisible&&!document.hidden&&!videoDialog.open&&!document.querySelector('#credits-dialog').open;
  heroStage.closest('.hero').classList.toggle('hero-motion-paused',!canPlay);
  if(canPlay){const requestedIndex=spotlightIndex;hero.play().catch(error=>{if(error.name==='AbortError'||requestedIndex!==spotlightIndex)return;userPaused=true;heroStage.closest('.hero').classList.add('hero-motion-paused');updateSpotlightButton();clearTimeout(spotlightTimer);heroStage.classList.remove('is-rotating');});}else hero.pause();
  if(canPlay&&!interactionHold&&!reducedMotion.matches){void heroStage.offsetWidth;heroStage.classList.add('is-rotating');spotlightTimer=setTimeout(()=>showSpotlight((spotlightIndex+1)%spotlightClips.length),10000);}
  updateSpotlightButton();
}
function showSpotlight(index,manual=false){
  spotlightIndex=index;const clip=spotlightClips[index];
  clearTimeout(swapTimer);heroStage.classList.remove('spotlight-enter');void heroStage.offsetWidth;
  hero.src=clip.src;hero.poster=clip.poster;hero.setAttribute('aria-label',clip.title+' — demo stock footage');
  document.querySelector('#spotlight-heading').innerHTML=spotlightHeadlines[index];
  document.querySelector('#spotlight-label').textContent=clip.category.toUpperCase()+' / '+String(index+1).padStart(2,'0');
  spotlightButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  if(!reducedMotion.matches){heroStage.classList.add('spotlight-enter');swapTimer=setTimeout(()=>heroStage.classList.remove('spotlight-enter'),700);}
  if(manual)document.querySelector('#spotlight-announcement').textContent=clip.title+' spotlight selected.';
  syncSpotlight();
}
heroPlay.addEventListener('click',()=>{userPaused=!userPaused;syncSpotlight();});
spotlightButtons.forEach(b=>b.addEventListener('click',()=>showSpotlight(Number(b.dataset.spotlight),true)));
heroStage.addEventListener('pointerenter',()=>{interactionHold=true;syncSpotlight();});
heroStage.addEventListener('pointerleave',()=>{interactionHold=heroStage.contains(document.activeElement);syncSpotlight();});
heroStage.addEventListener('focusin',()=>{interactionHold=true;syncSpotlight();});
heroStage.addEventListener('focusout',e=>{interactionHold=heroStage.contains(e.relatedTarget)||heroStage.matches(':hover');syncSpotlight();});
reducedMotion.addEventListener('change',()=>{if(reducedMotion.matches){userPaused=true;gallery.querySelectorAll('video').forEach(v=>v.pause());}syncSpotlight();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)gallery.querySelectorAll('video').forEach(v=>v.pause());syncSpotlight();});
document.querySelector('#credits-open').addEventListener('click',syncSpotlight);
document.querySelector('#credits-dialog').addEventListener('close',syncSpotlight);
if('IntersectionObserver' in window){
  const spotlightObserver=new IntersectionObserver(entries=>{heroVisible=entries[0].isIntersecting;syncSpotlight();},{threshold:.15});spotlightObserver.observe(heroStage);
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');revealObserver.unobserve(entry.target);}}),{threshold:.1});
  document.querySelectorAll('.section-heading,.possibilities-grid>div,.possibility-list article,.steps article,.closing').forEach((el,index)=>{el.classList.add('reveal');el.style.setProperty('--reveal-delay',`${Math.min(index%3,2)*90}ms`);revealObserver.observe(el);});
}
showSpotlight(0);render();
