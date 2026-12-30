(() => {
  const photos=[
    {file:"assets/images/photo1.jpg",caption:"A little moment, a lovely memory."},
    {file:"assets/images/photo2.jpg",caption:"One of the many moments I want to remember."},
    {file:"assets/images/photo3.jpg",caption:"Every memory is sweeter with you."},
    {file:"assets/images/photo4.jpg",caption:"More little adventures, please."},
    {file:"assets/images/photo5.jpg",caption:"And many more memories still waiting for us."}
  ];
  let current=0,timer;
  const galleryImg=document.getElementById("galleryPhoto"),letterImg=document.getElementById("letterPhoto");
  function update(){const item=photos[current];[galleryImg,letterImg].forEach(img=>{img.style.opacity=0;setTimeout(()=>{img.src=item.file;img.style.display="block";img.style.opacity=1;},180);});document.getElementById("galleryCaption").textContent=item.caption;document.getElementById("photoCaption").textContent=item.caption;document.getElementById("photoCount").textContent=String(current+1).padStart(2,"0")+" / 05";document.getElementById("galleryIndex").textContent=String(current+1).padStart(2,"0")+" — 05";document.getElementById("galleryProgress").style.width=((current+1)/photos.length*100)+"%";}
  function go(step){current=(current+step+photos.length)%photos.length;update();resetTimer();}
  function resetTimer(){clearInterval(timer);timer=setInterval(()=>go(1),5000);}
  document.getElementById("previousPhoto").addEventListener("click",()=>go(-1));
  document.getElementById("nextPhoto").addEventListener("click",()=>go(1));
  update();resetTimer();
  document.addEventListener("visibilitychange",()=>{if(document.hidden)clearInterval(timer);else resetTimer();});
})();