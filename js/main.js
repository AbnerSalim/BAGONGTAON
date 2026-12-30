(() => {
  const screens=[...document.querySelectorAll(".screen")];
  function show(id){screens.forEach(s=>s.classList.toggle("active",s.id===id));window.scrollTo({top:0,behavior:"smooth"});if(id==="finale"&&window.launchLoveFireworks)window.launchLoveFireworks();}
  document.getElementById("openSurprise").addEventListener("click",()=>{show("letter");document.getElementById("envelope").classList.add("open");});
  document.getElementById("toMemories").addEventListener("click",()=>{if(window.stopLetterNarration)window.stopLetterNarration();show("memories");});
  document.getElementById("toFinale").addEventListener("click",()=>show("finale"));
  document.getElementById("replay").addEventListener("click",()=>{if(window.stopLetterNarration)window.stopLetterNarration();document.getElementById("envelope").classList.remove("open");show("welcome");});
  const music=document.getElementById("backgroundMusic"),toggle=document.getElementById("musicToggle"),label=document.getElementById("musicLabel"),status=document.getElementById("musicStatus"),volume=document.getElementById("musicVolume");
  music.volume=Number(volume.value);
  function sync(){const playing=!music.paused&&!music.error;toggle.classList.toggle("playing",playing);toggle.setAttribute("aria-pressed",String(playing));label.textContent=playing?"Pause lofi music":"Play lofi music";}
  music.addEventListener("playing",()=>{sync();status.textContent="Lofi music is playing.";});
  music.addEventListener("pause",sync);
  music.addEventListener("error",()=>{sync();status.textContent="Couldn't load assets/music/lofi.mp3. Add a royalty-free lofi MP3 with that exact name.";});
  music.addEventListener("ended",sync);
  volume.addEventListener("input",()=>{music.volume=Number(volume.value);});
  toggle.addEventListener("click",async()=>{if(music.error){status.textContent="Couldn't load assets/music/lofi.mp3. Add a royalty-free lofi MP3 with that exact name.";return;}try{if(music.paused){status.textContent="Starting lofi music...";await music.play();}else music.pause();}catch(e){sync();status.textContent="Music playback failed. Check assets/music/lofi.mp3 and your browser audio settings.";}});
  music.addEventListener("loadstart",()=>{status.textContent="Loading lofi instrumental...";});
  music.addEventListener("loadedmetadata",()=>{if(music.paused)status.textContent="Lofi instrumental ready.";});
  music.load();
})();
