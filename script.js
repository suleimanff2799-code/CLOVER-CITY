const scenes=[...document.querySelectorAll('.scene')];
function show(id){scenes.forEach(s=>{s.classList.toggle('active',s.id===id)});}
document.getElementById('enterBtn').addEventListener('click',()=>show('lock'));
let code='';const dots=[...document.querySelectorAll('#codeDots b')];const hint=document.getElementById('codeHint');
function refresh(){dots.forEach((d,i)=>d.classList.toggle('filled',i<code.length));}
function key(k){if(k==='back'){code=code.slice(0,-1);hint.textContent='A four-digit secret';refresh();return;}if(code.length>=4)return;code+=k;refresh();if(code.length===4){if(code==='2799'){hint.textContent='Just for you ♡';setTimeout(()=>show('garden'),450);}else{hint.textContent='Not quite. Try again, lovely.';setTimeout(()=>{code='';refresh();},850);}}}
document.querySelectorAll('[data-key]').forEach(b=>b.addEventListener('click',()=>key(b.dataset.key)));
document.addEventListener('keydown',e=>{if(!document.getElementById('lock').classList.contains('active'))return;if(/^\d$/.test(e.key))key(e.key);if(e.key==='Backspace')key('back');});
document.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.next)));
const audio=document.getElementById('song'),playBtn=document.getElementById('playBtn'),mainPlay=document.getElementById('mainPlay'),seek=document.getElementById('seek'),timeLabel=document.getElementById('timeLabel'),playState=document.getElementById('playState'),cassette=document.getElementById('cassette');
function fmt(s){if(!Number.isFinite(s))return '0:00';return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')}
function togglePlay(){if(audio.paused){audio.play().then(()=>{playState.textContent='NOW PLAYING · ODEAL';mainPlay.textContent='Ⅱ';playBtn.textContent='Ⅱ';cassette.classList.add('playing')}).catch(()=>{playState.textContent='TAP PLAY TO START'});}else{audio.pause();playState.textContent='PAUSED';mainPlay.textContent='▶';playBtn.textContent='▶';cassette.classList.remove('playing')}}
playBtn.addEventListener('click',togglePlay);mainPlay.addEventListener('click',togglePlay);
document.getElementById('backSong').addEventListener('click',()=>{audio.currentTime=0;if(audio.paused)togglePlay()});
audio.addEventListener('timeupdate',()=>{if(audio.duration){seek.value=audio.currentTime/audio.duration*100;timeLabel.textContent=fmt(audio.currentTime)+' / '+fmt(audio.duration)}});
seek.addEventListener('input',()=>{if(audio.duration)audio.currentTime=seek.value/100*audio.duration});
document.getElementById('volume').addEventListener('input',e=>audio.volume=Number(e.target.value));audio.volume=.75;
audio.addEventListener('ended',()=>{playState.textContent='A SONG, JUST FOR YOU';mainPlay.textContent='▶';playBtn.textContent='▶';cassette.classList.remove('playing')});
document.getElementById('replayBtn').addEventListener('click',()=>{audio.pause();audio.currentTime=0;code='';refresh();hint.textContent='A four-digit secret';show('intro')});

// Small keepsake overlays, inspired by the reference video's bouquet and photo pop-outs.
function openOverlay(id){document.getElementById(id).classList.add('open');document.getElementById(id).setAttribute('aria-hidden','false')}
function closeOverlay(id){document.getElementById(id).classList.remove('open');document.getElementById(id).setAttribute('aria-hidden','true')}
document.getElementById('bouquetBtn')?.addEventListener('click',()=>openOverlay('bouquetOverlay'));
document.getElementById('galleryBtn')?.addEventListener('click',()=>openOverlay('galleryOverlay'));
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>closeOverlay(b.dataset.close)));
document.querySelectorAll('.gift-overlay').forEach(o=>o.addEventListener('click',e=>{if(e.target===o)closeOverlay(o.id)}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.gift-overlay.open').forEach(o=>closeOverlay(o.id))});

// The floral PIN page mirrors the second floral lock screen in the supplied reference.
let gardenCode='';const gardenDots=[...document.querySelectorAll('#gardenDots b')];const gardenHint=document.getElementById('gardenHint');const gardenNext=document.getElementById('gardenNext');
function gardenRefresh(){gardenDots.forEach((d,i)=>d.classList.toggle('filled',i<gardenCode.length))}
function gardenKey(k){if(k==='back'){gardenCode=gardenCode.slice(0,-1);gardenHint.textContent='A little secret, one more time.';gardenRefresh();return}if(gardenCode.length>=4)return;gardenCode+=k;gardenRefresh();if(gardenCode.length===4){if(gardenCode==='2799'){gardenHint.textContent='A little garden, just for you ♡';gardenNext.disabled=false}else{gardenHint.textContent='Not quite, try again.';setTimeout(()=>{gardenCode='';gardenRefresh();gardenHint.textContent='A little secret, one more time.'},800)}}}
document.querySelectorAll('[data-garden-key]').forEach(b=>b.addEventListener('click',()=>gardenKey(b.dataset.gardenKey)));
