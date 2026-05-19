// Mobile burger
const burger=document.querySelector('.burger');
const navLinks=document.querySelector('.nav-links');
if(burger){burger.addEventListener('click',()=>navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navLinks.classList.remove('open')));
}

// Active nav on scroll (single page)
const sections=document.querySelectorAll('section[id]');
const navAs=document.querySelectorAll('.nav-links a[href^="#"]');
window.addEventListener('scroll',()=>{
  let cur='';const y=window.scrollY+120;
  sections.forEach(s=>{if(y>=s.offsetTop)cur=s.id});
  navAs.forEach(a=>{a.classList.toggle('active',a.getAttribute('href')==='#'+cur)});
});

// Reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Typing animation for hero title
const typed=document.getElementById('typed');
if(typed){
  const words=['Jan Kubíček','SOC Analyst','Threat Intelligence','Cyber Security'];
  let wi=0,ci=0,del=false;
  function tick(){
    const w=words[wi];
    typed.textContent=w.substring(0,ci);
    if(!del && ci<w.length){ci++;setTimeout(tick,90);}
    else if(del && ci>0){ci--;setTimeout(tick,40);}
    else{del=!del;if(!del)wi=(wi+1)%words.length;setTimeout(tick,del?1800:300);}
  }
  setTimeout(tick,400);
}

// Cert filter
const filterBtns=document.querySelectorAll('.cert-filter button');
const certs=document.querySelectorAll('.cert');
filterBtns.forEach(b=>b.addEventListener('click',()=>{
  filterBtns.forEach(x=>x.classList.remove('active'));
  b.classList.add('active');
  const f=b.dataset.filter;
  certs.forEach(c=>{c.style.display=(f==='all'||c.dataset.vendor===f)?'':'none'});
}));

// Toast
function toast(msg){
  const t=document.createElement('div');
  t.className='toast';t.textContent=msg;
  document.body.appendChild(t);
  requestAnimationFrame(()=>t.classList.add('show'));
  setTimeout(()=>{t.classList.remove('show');setTimeout(()=>t.remove(),300)},3200);
}

// Form
const form=document.getElementById('contact-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();form.reset();toast('Zpráva odeslána. Děkuji! ✓')});}

// Year
const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
