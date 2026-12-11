const menu=document.querySelector('.menu');const nav=document.querySelector('.nav');if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));}document.getElementById('year').textContent=new Date().getFullYear();const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})},{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
// CCTV product image slider
document.querySelectorAll('.camera-carousel').forEach(gallery=>{
  const slides=[...gallery.querySelectorAll('.camera-slide')];
  const dots=[...gallery.querySelectorAll('.camera-dots button')];
  let current=0;
  const show=index=>{current=(index+slides.length)%slides.length;slides.forEach((slide,i)=>slide.classList.toggle('active',i===current));dots.forEach((dot,i)=>dot.classList.toggle('active',i===current));};
  gallery.querySelector('.camera-prev')?.addEventListener('click',()=>show(current-1));
  gallery.querySelector('.camera-next')?.addEventListener('click',()=>show(current+1));
  dots.forEach((dot,i)=>dot.addEventListener('click',()=>show(i)));
});

// Sales catalogue category tabs
document.querySelectorAll('[data-sales-tab]').forEach(tab=>{
  tab.addEventListener('click',()=>{
    const selected=tab.dataset.salesTab;
    document.querySelectorAll('[data-sales-tab]').forEach(button=>{const active=button===tab;button.classList.toggle('active',active);button.setAttribute('aria-selected',String(active));});
    document.querySelectorAll('[data-sales-panel]').forEach(panel=>{const active=panel.dataset.salesPanel===selected;panel.hidden=!active;panel.classList.toggle('active',active);});
  });
});
