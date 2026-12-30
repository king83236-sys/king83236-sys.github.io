(function(){
 const legacy=document.querySelector('.partnership-nav-mobile'), oldActions=document.querySelector('.nav-mobile-actions');
 const source=document.querySelector('.nav-links')||document.querySelector('.law-firm-nav');
 if(!source||!window.HTMLDialogElement||!HTMLDialogElement.prototype.showModal)return;
 const mount=legacy?.parentElement||oldActions?.parentElement||source.parentElement;
 if(!mount||mount.querySelector('.firm-mobile-actions'))return;
 const header=mount.closest('nav')||mount.closest('header')||mount;
 const actions=document.createElement('div');actions.className='firm-mobile-actions';
 actions.innerHTML='<a class="firm-mobile-service" href="/services.html">法律服務</a><button type="button" class="firm-mobile-toggle" aria-label="開啟網站選單" aria-expanded="false" aria-controls="firm-mobile-menu"><span class="firm-mobile-bars" aria-hidden="true"><i></i><i></i><i></i></span></button>';
 mount.append(actions);mount.classList.add('firm-mobile-ready');
 const dialog=document.createElement('dialog');dialog.id='firm-mobile-menu';dialog.className='firm-mobile-menu';dialog.setAttribute('aria-label','網站選單');
 const close=document.createElement('button');close.type='button';close.className='firm-menu-close';close.textContent='關閉 ×';dialog.append(close);
 const items=[...source.querySelectorAll('a')], used=new Set();
 function key(a){const u=new URL(a.href,location.href);return u.pathname.replace(/\/index\.html$/,'/')+u.hash;}
 function copy(a,label){const c=a.cloneNode(true);c.removeAttribute('id');c.className='firm-menu-link';c.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));if(label)c.textContent=label;used.add(key(a));return c;}
 function find(path){return items.find(a=>key(a)===path)}
 function primary(path,label){const a=find(path);if(a)dialog.append(copy(a,label));else{const c=document.createElement('a');c.href=path;c.className='firm-menu-link';c.textContent=label;dialog.append(c);used.add(path)}}
 primary('/services.html','法律協助與收費');primary('/#articles','法律文章');primary('/about.html','關於律師');
 const toolLinks=items.filter(a=>a.closest('.nav-tools-menu,.tools-menu-list')||/tool\.tengyulaw\.tw|\/calculator\/|\/child-support-calculator\/|\/parent-support-assessment\//.test(a.href));
 if(toolLinks.length){const details=document.createElement('details'),summary=document.createElement('summary'),list=document.createElement('div');summary.textContent='免費法律工具';list.className='firm-tools-list';for(const a of toolLinks)if(!used.has(key(a)))list.append(copy(a));details.append(summary,list);dialog.append(details)}
 primary('/partnership.html','合作邀請');
 const socials=document.createElement('div');socials.className='firm-menu-social';
 for(const a of items){if(used.has(key(a)))continue;if(a.closest('.nav-social,.firm-social-group')||a.matches('.nav-social-link,.firm-social-link')){const c=a.cloneNode(true);c.className='';c.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));socials.append(c);used.add(key(a));}else if(a.textContent.trim())dialog.append(copy(a));}
 if(socials.children.length)dialog.append(socials);document.body.append(dialog);
 const toggle=actions.querySelector('button');toggle.addEventListener('click',()=>{dialog.style.setProperty('--firm-menu-top',Math.max(0,Math.round(header.getBoundingClientRect().bottom))+'px');dialog.showModal();toggle.setAttribute('aria-expanded','true');close.focus();});
 close.addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{toggle.setAttribute('aria-expanded','false');if(toggle.offsetWidth)toggle.focus({preventScroll:true})});
 dialog.addEventListener('click',e=>{if(e.target.closest('a'))dialog.close();else if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 matchMedia('(min-width:1001px)').addEventListener('change',e=>{if(e.matches&&dialog.open)dialog.close()});
})();
