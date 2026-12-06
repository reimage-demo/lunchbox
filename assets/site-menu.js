// The public header supplies page-specific links and customer actions.
const settings = {
  "header": ".site-header",
  "brand": ".brand",
  "navigation": ".main-nav",
  "action": ".nav-cta",
  "breakpoint": 980,
  "profiles": [
  [
    "Instagram",
    "https://www.instagram.com/onelunchboxct/"
  ],
  [
    "TikTok",
    "https://www.tiktok.com/@onelunchboxct"
  ]
],
  "fallback": "<a class=\"brand\" href=\"index.html\"><img alt=\"Lunch Box\" height=\"732\" src=\"assets/logo-transparent.webp\" width=\"1000\"/></a><nav aria-label=\"Main navigation\" class=\"main-nav\" data-nav=\"\">\n<a data-page=\"home\" href=\"index.html\">Home</a>\n<a data-page=\"menu\" href=\"menu.html\">Menu</a>\n<a data-page=\"catering\" href=\"catering.html\">Catering</a>\n<a data-page=\"contact\" href=\"contact.html\">Contact</a>\n<a class=\"nav-cta\" href=\"menu.html\">Start Order</a>\n</nav>",
  "links": "\n<a data-page=\"home\" href=\"index.html\">Home</a>\n<a data-page=\"menu\" href=\"menu.html\">Menu</a>\n<a data-page=\"catering\" href=\"catering.html\">Catering</a>\n<a data-page=\"contact\" href=\"contact.html\">Contact</a>\n<a class=\"nav-cta\" href=\"menu.html\">Start Order</a>\n"
};
function setupNavigation() {
  let header = document.querySelector(settings.header);
  const fallback = !header;
  if (fallback) {
    header = document.createElement('header');
    header.className = 'mn-fallback';
    header.innerHTML = settings.fallback;
    document.body.prepend(header);
  }
  const brand = header.querySelector(settings.brand) || header.querySelector('a');
  const bar = brand.parentElement;
  let navigation = header.querySelector(settings.navigation);
  if (!navigation) {
    navigation = document.createElement('nav');
    navigation.className = 'mn-hidden';
    navigation.innerHTML = settings.links;
    header.append(navigation);
  }
  if (!navigation.querySelector(settings.action)) {
    const defaults = document.createElement('template');
    defaults.innerHTML = settings.links;
    const primaryAction = defaults.content.querySelector(settings.action);
    if (primaryAction) navigation.append(primaryAction);
  }
  const mobileSource = header.querySelector('.mobileMenu') || navigation;
  const trigger = header.querySelector('.menu-toggle,.menuBtn,button.menu') || document.createElement('button');
  if (!trigger.isConnected) bar.append(trigger);
  trigger.hidden = false;
  trigger.removeAttribute('onclick');
  trigger.type = 'button';
  trigger.classList.add('mn-trigger');
  trigger.setAttribute('aria-label','Open navigation');
  trigger.setAttribute('aria-controls','mobile-site-menu');
  trigger.setAttribute('aria-expanded','false');
  trigger.innerHTML = '<i></i><i></i><i></i>';
  header.classList.add('mn-header');
  bar.classList.add('mn-bar');
  brand.classList.add('mn-brand');
  navigation.classList.add('mn-desktop');
  mobileSource.classList.add('mn-source');
  const action = mobileSource.querySelector(settings.action) || document.querySelector(settings.action);
  if (action && header.contains(action)) action.classList.add('mn-header-action');
  const panel = document.createElement('dialog');
  panel.id = 'mobile-site-menu';
  panel.setAttribute('aria-label','Site navigation');
  panel.innerHTML = '<div class="mn-heading"><button class="mn-close" type="button" aria-label="Close navigation" autofocus></button></div><div class="mn-scroll"><nav class="mn-list" aria-label="Main navigation"></nav></div><div class="mn-credit">POWERED BY <a href="https://reimagebs.com" rel="noopener noreferrer" target="_blank">REIMAGE</a></div>';
  document.body.append(panel);
  const close = panel.querySelector('.mn-close');
  const scroll = panel.querySelector('.mn-scroll');
  const logo = brand.cloneNode(true);
  logo.classList.add('mn-logo');
  logo.removeAttribute('id');
  close.before(logo);
  const pairs = new Map();
  function copyAction(source, parent, className) {
    const link = source.cloneNode(false);
    link.removeAttribute('id');
    link.removeAttribute('style');
    link.removeAttribute('onclick');
    link.className = className;
    link.textContent = source.querySelector('.booking-full')?.textContent || source.textContent.trim();
    parent.append(link);
    pairs.set(link,source);
  }
  for (const link of mobileSource.querySelectorAll('a[href],button')) {
    if (link !== action) copyAction(link,panel.querySelector('.mn-list'),'mn-link');
  }
  if (action) copyAction(action,scroll,'mn-action');
  const icons = {
  "Instagram": "<svg aria-hidden=\"true\" fill=\"currentColor\" viewBox=\"0 0 448 512\" xmlns=\"http://www.w3.org/2000/svg\"><!--! Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2024 Fonticons, Inc. --><path d=\"M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z\"></path></svg>",
  "TikTok": "<svg aria-hidden=\"true\" fill=\"currentColor\" viewBox=\"0 0 24 24\"><path d=\"M15 3c.4 3 2.1 4.9 5 5.2v3.3c-1.9-.1-3.5-.7-5-1.8V16a5 5 0 1 1-5-5c.3 0 .7 0 1 .1v3.5a2 2 0 1 0 1.4 1.9V3h2.6z\"></path></svg>"
};
  function profiles() {
    const group = document.createElement('div');
    group.className = 'mn-profiles';
    for (const [name,url] of settings.profiles) {
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label',name);
      link.innerHTML = icons[name];
      group.append(link);
    }
    return group;
  }
  if (settings.profiles.length) {
    scroll.append(profiles());
    const mobile = profiles();
    mobile.classList.add('mn-mobile-profiles');
    trigger.before(mobile);
    if (!fallback) {
      const desktop = profiles();
      desktop.classList.add('mn-desktop-profiles');
      const desktopAction = navigation.querySelector(settings.action) || (header.contains(action) && action);
      if (desktopAction) {
        const controls = document.createElement('div');
        controls.className = 'mn-desktop-actions';
        desktopAction.before(controls);
        controls.append(desktop, desktopAction);
        const cart = header.querySelector('.header-cart');
        if (cart) {
          const marker = document.createComment('cart position');
          cart.before(marker);
          const wide = matchMedia('(min-width: 981px)');
          const positionCart = () => {
            if (wide.matches) controls.append(cart);
            else marker.after(cart);
          };
          positionCart();
          wide.addEventListener('change', positionCart);
        }
      } else bar.append(desktop);
    }
  }
  const root = document.documentElement;
  const media = matchMedia('(max-width: '+settings.breakpoint+'px)');
  const stops = [[667,60],[750,99],[812,140],[844,163],[932,230]];
  function layout() {
    if (!media.matches) return;
    const rect = trigger.getBoundingClientRect();
    const logoRect = brand.getBoundingClientRect();
    const height = header.getBoundingClientRect().height;
    root.style.setProperty('--mn-header-height',height+'px');
    for (const [key,value] of Object.entries({x:rect.left+rect.width/2,y:rect.top+rect.height/2,left:logoRect.left,top:logoRect.top,w:logoRect.width,h:logoRect.height})) panel.style.setProperty('--mn-'+key,value+'px');
    const picture = brand.querySelector('img');
    if (picture) {
      const box = picture.getBoundingClientRect();
      Object.assign(logo.querySelector('img').style,{width:box.width+'px',height:box.height+'px',objectFit:'contain',filter:getComputedStyle(picture).filter});
    }
    if (!panel.open) return;
    const viewport = panel.getBoundingClientRect().height;
    let top = 60;
    for(let i=1;i<stops.length;i++) {
      const [low,a] = stops[i-1], [high,b] = stops[i];
      top += (b-a)*Math.max(0,Math.min(1,(viewport-low)/(high-low)));
    }
    scroll.style.paddingTop = Math.max(0,top-scroll.getBoundingClientRect().top)+'px';
  }
  let position;
  function dismiss(restoreFocus=true) {
    if (!panel.open) return;
    panel.close();
    root.classList.remove('mn-locked');
    trigger.setAttribute('aria-expanded','false');
    window.scrollTo({left:position.x,top:position.y,behavior:'instant'});
    if (restoreFocus && media.matches) trigger.focus({preventScroll:true});
  }
  trigger.addEventListener('click',()=>{
    position = {x:window.scrollX,y:window.scrollY};
    layout();
    panel.showModal();
    root.classList.add('mn-locked');
    trigger.setAttribute('aria-expanded','true');
    layout();
    scroll.scrollTop = 0;
    close.focus({preventScroll:true});
  });
  close.addEventListener('click',()=>dismiss());
  panel.addEventListener('cancel',event=>{event.preventDefault();dismiss();});
  panel.addEventListener('click',event=>{
    const control = event.target.closest('a,button');
    if (!control || control===close || control.closest('.mn-credit')) return;
    dismiss();
    if (pairs.has(control) && !(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) {
      event.preventDefault();
      pairs.get(control).click();
    }
  });
  panel.addEventListener('keydown',event=>{
    if(event.key!=='Tab') return;
    const items = [...panel.querySelectorAll('button,a[href]')];
    const index = items.indexOf(document.activeElement);
    if ((event.shiftKey && index===0) || (!event.shiftKey && index===items.length-1)) {
      event.preventDefault();
      items[event.shiftKey ? items.length-1 : 0].focus();
    }
  });
  media.addEventListener('change',()=>{if (!media.matches) dismiss(false); else layout();});
  new ResizeObserver(layout).observe(header);
  new ResizeObserver(layout).observe(panel);
  window.addEventListener('resize',layout);
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',setupNavigation,{once:true});
else setupNavigation();
