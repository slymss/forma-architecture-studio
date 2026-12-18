const projects=[
{slug:'stonewood-residence',name:'Stonewood Residence',category:'residences',hero:'28586227',gallery:['16959786','20773072'],alt:'Stone villa and pool at sunset',description:'A family residence conceived around stone, timber and a close connection to the garden. Generous openings bring the landscape into the living spaces, while the natural materials give the house a quiet sense of permanence.'},
{slug:'oak-apartment',name:'Oak Apartment',category:'interiors',hero:'8251559',gallery:['29252625','34339970'],alt:'Warm minimalist living room',description:'A calm apartment shaped by oak joinery, soft daylight and a restrained palette. Storage is integrated into the architecture so each room can remain open, useful and comfortable throughout the day.'},
{slug:'cedar-pavilion',name:'Cedar Pavilion',category:'public',hero:'31993929',gallery:['31416984','17325394'],alt:'Modern glass building',description:'A small public pavilion designed as a place to pause. Clear glazing and a simple structural rhythm keep the building open to its surroundings, with flexible space for exhibitions and community gatherings.'},
{slug:'coast-house',name:'Coast House',category:'residences',hero:'16959786',gallery:['28586227','37157537'],alt:'Stone house in a landscaped garden',description:'Set into a sloping site, this residence uses stone walls and shaded outdoor rooms to moderate the sun. The plan follows the terrain and opens the main living areas toward long views.'},
{slug:'atelier-no-4',name:'Atelier No. 4',category:'interiors',hero:'34339970',gallery:['8251559','29252625'],alt:'Minimal interior with natural materials',description:'An interior built around work, making and conversation. Warm timber surfaces, generous tables and carefully placed light create a setting that can change with the people who use it.'},
{slug:'gallery-court',name:'Gallery Court',category:'public',hero:'31416984',gallery:['17325394','31993929'],alt:'Contemporary art gallery interior',description:'A sequence of open rooms gives this gallery a flexible setting for art and public life. Daylight is filtered at the edges, allowing the exhibition spaces to feel connected to the city beyond.'}
];
const image=(id,prefix='')=>`${prefix}assets/images/${id}.jpg`;
function renderCatalog(){const catalog=document.querySelector('#catalog');if(!catalog)return;catalog.innerHTML=projects.map(p=>`<div class="project-card image-link" data-category="${p.category}"><a class="project-image-link" href="projects/${p.slug}.html" aria-label="Open ${p.name} project"><img src="${image(p.hero)}" alt="${p.alt}" loading="lazy"><span class="project-image-cue" aria-hidden="true"><svg class="arrow-out" viewBox="0 0 24 24"><path d="M4 12h16m0 0-7-7m7 7-7 7"/></svg><svg class="arrow-in" viewBox="0 0 24 24"><path d="M4 12h16m0 0-7-7m7 7-7 7"/></svg></span></a><a class="project-title" href="projects/${p.slug}.html">${p.name}</a></div>`).join('');document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});catalog.querySelectorAll('.project-card').forEach(card=>card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter)}))}
function renderProject(){const slug=document.body.dataset.project;if(!slug)return;const p=projects.find(item=>item.slug===slug),next=projects[(projects.indexOf(p)+1)%projects.length],root=document.querySelector('#project-page');if(!p||!root)return;root.innerHTML=`<header class="site-header shell"><a class="wordmark" href="../index.html">FORMA</a><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span class="menu-toggle-label">Menu</span><span class="menu-toggle-mark" aria-hidden="true"><span></span><span></span></span></button><nav id="site-nav" class="site-nav" aria-label="Main navigation"><a href="../projects.html">Projects</a><a href="../studio.html">Studio</a><a href="../contact.html">Contact</a></nav></header><main class="shell page-main project-main"><a class="back-link" href="../projects.html">All projects</a><h1 class="page-title">${p.name}</h1><button class="image-zoom" type="button" aria-label="View ${p.name} main photograph fullscreen"><img class="project-hero" src="${image(p.hero,'../')}" alt="${p.alt}"></button><section class="project-intro"><h2>The project</h2><p>${p.description}</p></section><div class="project-gallery">${p.gallery.map((id,i)=>`<button class="image-zoom" type="button" aria-label="View ${p.name} photograph ${i+2} fullscreen"><img src="${image(id,'../')}" alt="${p.name} architectural detail ${i+1}" loading="lazy"></button>`).join('')}</div><nav class="project-end" aria-label="Project navigation"><a class="project-end-link project-end-back" href="../projects.html"><span class="project-end-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 12H4m0 0 7-7m-7 7 7 7"/></svg></span><span class="project-end-label">All projects</span></a><a class="project-end-link project-end-next" href="${next.slug}.html"><span class="project-end-label"><small>Next project</small><strong>${next.name}</strong></span><span class="project-end-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 12h16m0 0-7-7m7 7-7 7"/></svg></span></a></nav></main><footer class="site-footer shell"><span>FORMA</span><span>Independent architecture &amp; interiors studio</span><a href="../contact.html">Contact</a></footer>`}
function setupMenu(){
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('#site-nav');
  if(!toggle||!nav)return;

  const mobile=window.matchMedia('(max-width:700px)');
  const label=toggle.querySelector('.menu-toggle-label');
  const scrim=document.createElement('div');
  scrim.className='menu-scrim';
  scrim.setAttribute('aria-hidden','true');
  nav.parentElement.insertAdjacentElement('afterend',scrim);

  nav.querySelectorAll('a').forEach(link=>{
    link.insertAdjacentHTML('beforeend','<span class="menu-link-cue" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 12h16m0 0-7-7m7 7-7 7"/></svg></span>');
  });

  function setOpen(requested){
    const open=mobile.matches&&requested;
    nav.classList.toggle('is-open',open);
    scrim.classList.toggle('is-open',open);
    toggle.setAttribute('aria-expanded',String(open));
    label.textContent=open?'Close':'Menu';
    nav.inert=mobile.matches&&!open;
    if(mobile.matches)nav.setAttribute('aria-hidden',String(!open));
    else nav.removeAttribute('aria-hidden');
  }

  toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
  scrim.addEventListener('click',()=>setOpen(false));
  nav.addEventListener('click',event=>{if(event.target.closest('a'))setOpen(false)});
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){
      setOpen(false);
      toggle.focus();
    }
  });
  mobile.addEventListener('change',()=>setOpen(false));
  setOpen(false);
}
function setupForm(){const form=document.querySelector('#contact-form');if(!form)return;form.addEventListener('submit',e=>{e.preventDefault();const status=document.querySelector('#form-status');if(!form.checkValidity()){form.reportValidity();status.textContent='Please complete all fields with a valid email address. No message was sent.';return}status.textContent='This is a demo site. Your message was not sent; please use the email address shown on this page.'})}
function setupLightbox(){
  if(!document.querySelector('.image-zoom'))return;
  const dialog=document.createElement('dialog');
  dialog.className='lightbox';
  dialog.innerHTML='<button class="lightbox-close" type="button" aria-label="Close fullscreen image">Close</button><button class="lightbox-arrow lightbox-prev" type="button" aria-label="Previous photograph"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m0 0 7-7m-7 7 7 7"/></svg></button><img alt=""><button class="lightbox-arrow lightbox-next" type="button" aria-label="Next photograph"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m0 0-7-7m7 7-7 7"/></svg></button><p></p><span class="lightbox-count" aria-live="polite"></span>';
  document.body.append(dialog);
  const fullImage=dialog.querySelector('img'),caption=dialog.querySelector('p'),count=dialog.querySelector('.lightbox-count');
  const prev=dialog.querySelector('.lightbox-prev'),next=dialog.querySelector('.lightbox-next');
  let trigger=null,slides=[],currentIndex=0,scrollPosition=0;
  function showImage(index){
    currentIndex=(index+slides.length)%slides.length;
    const source=slides[currentIndex].querySelector('img');
    fullImage.src=source.currentSrc||source.src;
    fullImage.alt=source.alt;
    caption.textContent=source.alt;
    count.textContent=slides.length>1?`${currentIndex+1} / ${slides.length}`:'';
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest('.image-zoom');
    if(!button)return;
    if(!button.querySelector('img'))return;
    trigger=button;
    slides=button.closest('.project-main')?[...document.querySelectorAll('.project-main .image-zoom')]:[button];
    prev.hidden=next.hidden=slides.length<2;
    showImage(slides.indexOf(button));
    scrollPosition=window.scrollY;
    document.body.style.setProperty('--lock-top',`-${scrollPosition}px`);
    document.body.classList.add('lightbox-locked');
    dialog.showModal();
    dialog.querySelector('.lightbox-close').focus();
  });
  prev.addEventListener('click',()=>showImage(currentIndex-1));
  next.addEventListener('click',()=>showImage(currentIndex+1));
  document.addEventListener('keydown',event=>{
    if(!dialog.open||slides.length<2)return;
    if(event.key==='ArrowLeft'){event.preventDefault();showImage(currentIndex-1)}
    if(event.key==='ArrowRight'){event.preventDefault();showImage(currentIndex+1)}
  });
  dialog.querySelector('.lightbox-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
  dialog.addEventListener('close',()=>{
    document.body.classList.remove('lightbox-locked');
    document.body.style.removeProperty('--lock-top');
    window.scrollTo(0,scrollPosition);
    fullImage.removeAttribute('src');
    trigger?.focus({preventScroll:true});
  });
}
function setupReveals(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
  const targets=document.querySelectorAll('.section-heading,.home-grid .project-card,.studio-teaser>*,.contact-teaser>*,.catalog .project-card,.page-title,.studio-layout>*,.split-section>*,.contact-layout>*,.project-intro>*,.project-gallery img,.project-end');
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}})
  },{threshold:.08,rootMargin:'0px 0px -24px 0px'});
  targets.forEach((element,index)=>{element.classList.add('reveal');element.style.setProperty('--reveal-delay',`${Math.min(index%3,2)*90}ms`);observer.observe(element)});
  document.documentElement.classList.add('has-reveal');
}
renderProject();renderCatalog();setupMenu();setupForm();setupReveals();setupLightbox();
