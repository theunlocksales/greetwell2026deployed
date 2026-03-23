/* Greetwell Group — v3 JavaScript */
document.addEventListener('DOMContentLoaded',()=>{

  /* === HEADER SCROLL === */
  const hdr=document.querySelector('.header');
  window.addEventListener('scroll',()=>{
    hdr&&(window.scrollY>50?hdr.classList.add('scrolled'):hdr.classList.remove('scrolled'));
  },{passive:true});

  /* === MOBILE NAV === */
  const ham=document.querySelector('.hamburger'),mob=document.querySelector('.mobile-nav');
  if(ham&&mob){
    ham.addEventListener('click',()=>{
      ham.classList.toggle('active');mob.classList.toggle('active');
      document.body.style.overflow=mob.classList.contains('active')?'hidden':'';
    });
    mob.querySelectorAll('.mob-toggle').forEach(btn=>{
      btn.addEventListener('click',()=>{
        const sub=btn.nextElementSibling;
        if(!sub)return;
        const open=sub.style.display==='block';
        mob.querySelectorAll('.sub-links').forEach(s=>s.style.display='none');
        sub.style.display=open?'none':'block';
      });
    });
    mob.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
      ham.classList.remove('active');mob.classList.remove('active');
      document.body.style.overflow='';
    }));
  }

  /* === SCROLL REVEAL (BULLETPROOF) === */
  const revealEls=document.querySelectorAll('.reveal');
  // JS adds hidden class; if JS fails, everything stays visible
  revealEls.forEach(el=>el.classList.add('rv-hidden'));

  const revealObs=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add('rv-show');revealObs.unobserve(e.target)}
    });
  },{rootMargin:'0px 0px -30px 0px',threshold:0.01});

  revealEls.forEach(el=>revealObs.observe(el));

  // Safety: force-reveal anything above fold after 1.5s
  setTimeout(()=>{
    document.querySelectorAll('.rv-hidden:not(.rv-show)').forEach(el=>{
      if(el.getBoundingClientRect().top<window.innerHeight+100)el.classList.add('rv-show');
    });
  },1500);

  /* === ANIMATED COUNTERS === */
  const counters=document.querySelectorAll('[data-count]');
  const cObs=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!e.isIntersecting)return;
      const el=e.target,target=parseInt(el.dataset.count),
        suf=el.dataset.suffix||'',pre=el.dataset.prefix||'';
      let cur=0;const inc=Math.max(1,Math.ceil(target/50));
      const t=setInterval(()=>{
        cur+=inc;if(cur>=target){cur=target;clearInterval(t)}
        el.textContent=pre+cur.toLocaleString()+suf;
      },30);
      cObs.unobserve(el);
    });
  },{threshold:.3});
  counters.forEach(c=>cObs.observe(c));

  /* === HERO SLIDER === */
  const slides=document.querySelectorAll('.hero-slide'),dots=document.querySelectorAll('.dot');
  let cur=0,interval;
  function go(n){
    slides.forEach(s=>s.classList.remove('active'));
    dots.forEach(d=>d.classList.remove('active'));
    cur=(n+slides.length)%slides.length;
    if(slides[cur])slides[cur].classList.add('active');
    if(dots[cur])dots[cur].classList.add('active');
  }
  function startSlider(){if(slides.length>1)interval=setInterval(()=>go(cur+1),5500)}
  dots.forEach((d,i)=>d.addEventListener('click',()=>{clearInterval(interval);go(i);startSlider()}));
  if(slides.length){go(0);startSlider()}

  /* === FAQ ACCORDION === */
  document.querySelectorAll('.faq-q').forEach(q=>{
    q.addEventListener('click',()=>{
      const item=q.parentElement,ans=item.querySelector('.faq-a'),inner=ans.querySelector('.faq-a-inner');
      const active=item.classList.contains('active');
      document.querySelectorAll('.faq-item.active').forEach(a=>{a.classList.remove('active');a.querySelector('.faq-a').style.maxHeight='0'});
      if(!active){item.classList.add('active');ans.style.maxHeight=inner.scrollHeight+'px'}
    });
  });

  /* === PRODUCT THUMB GALLERY === */
  const thumbs=document.querySelectorAll('.pd-thumb'),mainImg=document.querySelector('.pd-main-img img');
  if(thumbs.length&&mainImg){
    thumbs.forEach(th=>th.addEventListener('click',()=>{
      thumbs.forEach(t=>t.classList.remove('active'));th.classList.add('active');
      mainImg.src=th.querySelector('img').src.replace('w=200','w=800');
    }));
  }

  /* === FORM SUBMIT === */
  document.querySelectorAll('.form-wrap form').forEach(form=>{
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const btn=form.querySelector('button[type="submit"]'),orig=btn.textContent;
      btn.textContent='Sending...';btn.disabled=true;
      setTimeout(()=>{
        btn.textContent='Sent Successfully ✓';btn.style.background='#16a34a';btn.style.borderColor='#16a34a';
        setTimeout(()=>{form.reset();btn.textContent=orig;btn.style.background='';btn.style.borderColor='';btn.disabled=false},2500);
      },1200);
    });
  });
});
