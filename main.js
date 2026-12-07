// ---------- loader: wait for the cover layers ----------
const layerImgs=[...document.querySelectorAll('.cover-img')],bar=document.querySelector('#loader .bar i');
let loaded=0;const ready=()=>document.body.classList.add('ready');
layerImgs.forEach(i=>{const ok=()=>{bar.style.width=(++loaded/layerImgs.length*100)+'%';if(loaded===layerImgs.length)setTimeout(ready,250)};
  if(i.complete)ok();else{i.addEventListener('load',ok);i.addEventListener('error',ok)}});
setTimeout(ready,6000);

// ---------- nav turns solid after the cover ----------
const nav=document.getElementById('nav');
addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>80),{passive:true});

// ---------- reveals ----------
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=(i%3)*90+'ms';io.observe(el)});

// ---------- cast rail: drag to scroll ----------
const rail=document.getElementById('rail');let down=false,sx=0,sl=0;
rail.addEventListener('pointerdown',e=>{down=true;sx=e.clientX;sl=rail.scrollLeft;rail.classList.add('drag')});
addEventListener('pointerup',()=>{down=false;rail.classList.remove('drag')});
addEventListener('pointermove',e=>{if(down)rail.scrollLeft=sl-(e.clientX-sx)});

// ---------- lightbox ----------
const lb=document.getElementById('lightbox'),lbImg=lb.querySelector('img');
document.querySelectorAll('.p img').forEach(img=>img.onclick=()=>{lbImg.src=img.src;lbImg.alt=img.alt;lb.classList.add('on')});
lb.onclick=e=>{if(e.target!==lbImg)lb.classList.remove('on')};
addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});

// gameplay video: go back to the first frame when it ends, so it never sits on the faded-out last frame
const gpv=document.querySelector('#gameplay video');if(gpv)gpv.addEventListener('ended',()=>{gpv.currentTime=0;gpv.load()});
