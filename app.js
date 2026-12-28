(() => {
 // October 2014 is the career start month; display completed years, not months.
 const today = new Date();
 const experienceYears = Math.max(0, today.getFullYear() - 2014 - (today.getMonth() < 9 ? 1 : 0));
 document.querySelectorAll('[data-experience-years]').forEach(el => { el.textContent = String(experienceYears); });
 const menu=document.querySelector('.menu-toggle'), nav=document.querySelector('#navigation');
 function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}
 menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
 const form=document.querySelector('#contact-form'), status=document.querySelector('#form-status'), copy=document.querySelector('#copy-message');
 let composed='';
 form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const f=new FormData(form);const subject=String(f.get('topic'));const body='Hi Vivek,\n\n'+String(f.get('message')).trim()+'\n\nRegards,\n'+String(f.get('name')).trim()+'\n'+String(f.get('email')).trim();composed='To: shahvivek2211@gmail.com\nSubject: '+subject+'\n\n'+body;status.textContent='Your email draft is ready. If your email app did not open, copy the message and send it manually.';copy.hidden=false;window.location.href='mailto:shahvivek2211@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)});
 copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(composed);status.textContent='Message copied. Paste it into your preferred email app.'}catch{status.textContent='Copy is unavailable in this browser. Please use the direct email link or select the message in your form.'}});
 // Add published content to content.js. Empty lists intentionally render no sample cards.
 const content=window.portfolioContent||{};
 for(const [key,id] of [['caseStudies','case-studies'],['experiments','experiments'],['articles','articles']]){
 const items=content[key]||[],container=document.getElementById(id);if(!items.length)continue;
 for(const item of items){const article=document.createElement('article');const label=document.createElement('span');label.className='tag';label.textContent=item.category;const h=document.createElement('h3');h.textContent=item.title;const p=document.createElement('p');p.textContent=item.summary;const a=document.createElement('a');a.href=item.href;a.textContent='Read more';article.append(label,h,p,a);container.append(article)}container.hidden=false;
 }
})();
