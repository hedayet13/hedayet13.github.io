(function(){
  const root=document.documentElement;
  const themeButton=document.getElementById('themeToggle');
  const updateThemeLabel=()=>{if(themeButton)themeButton.setAttribute('aria-label',root.dataset.theme==='dark'?'Switch to light theme':'Switch to dark theme');};
  updateThemeLabel();
  themeButton?.addEventListener('click',()=>{const next=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=next;try{localStorage.setItem('theme',next);}catch(e){}updateThemeLabel();});
  const menuButton=document.getElementById('menuToggle');
  const nav=document.getElementById('mobileNav');
  menuButton?.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');nav.hidden=!open;});
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.hidden=true;menuButton?.setAttribute('aria-expanded','false');}));
  const filterButtons=document.querySelectorAll('[data-filter]');
  const cards=document.querySelectorAll('#projectGrid .project-card');
  const empty=document.getElementById('projectEmpty');
  filterButtons.forEach(button=>button.addEventListener('click',()=>{
    const filter=button.dataset.filter;
    filterButtons.forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
    let count=0;cards.forEach(card=>{const show=filter==='all'||card.dataset.category.toLowerCase().includes(filter.toLowerCase());card.hidden=!show;if(show)count++;});
    if(empty)empty.hidden=count!==0;
  }));
})();
