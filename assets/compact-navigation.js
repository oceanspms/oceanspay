(() => {
  'use strict';
  const header=document.querySelector('.compact-header');
  if(!header)return;
  const toggles=[...header.querySelectorAll('.compact-toggle')];
  const panels=[...header.querySelectorAll('.compact-mega')];
  const drawer=header.querySelector('.compact-mobile-panel');
  const trigger=header.querySelector('.compact-mobile-trigger');
  const closeButton=header.querySelector('.compact-mobile-close');
  const accordions=[...header.querySelectorAll('.compact-accordion-toggle')];
  const normalise=url=>new URL(url,location.href).pathname.replace(/\/index\.html$/,'/').replace(/\.html$/,'').replace(/\/$/,'');
  const here=normalise(location.href);
  header.querySelectorAll('a[href]').forEach(a=>{if(!a.hash&&(normalise(a.href)===here||(a.classList.contains('compact-blog')&&here.startsWith(normalise(a.href)+'/'))))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  toggles.forEach(button=>{
    const panel=document.getElementById(button.getAttribute('aria-controls'));
    const active=[...panel.querySelectorAll('a')].some(a=>!a.hash&&normalise(a.href)===here);
    button.classList.toggle('is-current',active);
    document.getElementById('compact-mobile-toggle-'+button.id.replace('compact-toggle-','')).classList.toggle('is-current',active);
  });
  let closeTimer,hoverOpened=false;
  const canHover=matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1181px)');
  const cancelClose=()=>clearTimeout(closeTimer);
  function closeMenus(){cancelClose();toggles.forEach(b=>b.setAttribute('aria-expanded','false'));panels.forEach(p=>p.hidden=true);delete header.dataset.openMenu;hoverOpened=false;}
  function showMenu(button,hover=false){closeMenus();button.setAttribute('aria-expanded','true');document.getElementById(button.getAttribute('aria-controls')).hidden=false;header.dataset.openMenu=button.id;hoverOpened=hover;}
  function scheduleClose(){cancelClose();closeTimer=setTimeout(()=>{if(!panels.some(p=>!p.hidden&&p.contains(document.activeElement)))closeMenus();},220);}
  toggles.forEach(button=>{
    button.addEventListener('pointerenter',event=>{if(canHover.matches&&event.pointerType!=='touch')showMenu(button,true);});
    button.addEventListener('pointerleave',()=>{if(canHover.matches)scheduleClose();});
    button.addEventListener('click',()=>{if(button.getAttribute('aria-expanded')==='true'&&!hoverOpened)closeMenus();else showMenu(button);});
    button.addEventListener('keydown',event=>{
      if(event.key==='ArrowDown'||event.key==='ArrowUp'){
        event.preventDefault();showMenu(button);
        const panel=document.getElementById(button.getAttribute('aria-controls'));
        const links=[...panel.querySelectorAll('a')];(event.key==='ArrowUp'?links.at(-1):links[0])?.focus();
      }
    });
  });
  panels.forEach(panel=>{
    panel.addEventListener('pointerenter',cancelClose);
    panel.addEventListener('pointerleave',()=>{if(canHover.matches)scheduleClose();});
  });
  header.querySelector('.compact-home').addEventListener('pointerenter',closeMenus);
  header.querySelector('.compact-header-actions').addEventListener('pointerenter',closeMenus);
  header.addEventListener('pointerleave',()=>{if(canHover.matches)scheduleClose();});
  document.addEventListener('pointerdown',event=>{if(!header.contains(event.target))closeMenus();});
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!drawer.open){const active=toggles.find(b=>b.getAttribute('aria-expanded')==='true');closeMenus();active?.focus();}
  });
  document.addEventListener('focusin',event=>{if(!header.contains(event.target))closeMenus();});
  function closeDrawer(){if(drawer.open)drawer.close();}
  trigger.addEventListener('click',()=>{
    closeMenus();drawer.showModal();trigger.setAttribute('aria-expanded','true');
    document.body.classList.add('compact-drawer-open');closeButton.focus();
  });
  closeButton.addEventListener('click',closeDrawer);
  drawer.addEventListener('keydown',event=>{
    if(event.key!=='Tab')return;
    const focusable=[...drawer.querySelectorAll('a[href],button:not([disabled])')].filter(el=>el.getClientRects().length);
    const first=focusable[0],last=focusable.at(-1);
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  });
  drawer.addEventListener('close',()=>{trigger.setAttribute('aria-expanded','false');document.body.classList.remove('compact-drawer-open');trigger.focus();});
  drawer.addEventListener('click',event=>{const r=drawer.getBoundingClientRect();if(event.target===drawer&&(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom))closeDrawer();});
  drawer.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeDrawer));
  accordions.forEach(button=>button.addEventListener('click',()=>{
    const wasOpen=button.getAttribute('aria-expanded')==='true';
    accordions.forEach(b=>{b.setAttribute('aria-expanded','false');document.getElementById(b.getAttribute('aria-controls')).hidden=true;});
    if(!wasOpen){button.setAttribute('aria-expanded','true');document.getElementById(button.getAttribute('aria-controls')).hidden=false;}
  }));
  const desktop=matchMedia('(min-width: 1181px)');
  desktop.addEventListener('change',()=>{closeMenus();if(desktop.matches)closeDrawer();});
  header.dataset.navigationReady='true';
})();
