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


// Search across the full sales catalogue and offer a direct brand/model enquiry.
(()=>{
  const search=document.getElementById('sales-search');
  if(!search) return;
  const clear=document.getElementById('sales-search-clear');
  const status=document.getElementById('sales-search-status');
  const panels=[...document.querySelectorAll('[data-sales-panel]')];
  const tabs=[...document.querySelectorAll('[data-sales-tab]')];
  panels.forEach(panel=>{
    const grid=panel.querySelector('.brand-model-grid');
    if(!grid) return;
    let empty=grid.parentElement.querySelector('.sales-empty');
    if(!empty){empty=document.createElement('div');empty.className='sales-empty';empty.textContent='No matching brands or series found. Try another search term or contact us for help.';grid.after(empty);}
    grid.querySelectorAll('.brand-model').forEach(card=>{
      const brand=card.querySelector('b')?.textContent.trim()||'Brand';
      const series=card.querySelector('span')?.textContent.trim()||'';
      card.dataset.searchText=(brand+' '+series).toLowerCase();
      const link=document.createElement('a');
      link.className='brand-enquire';link.target='_blank';link.rel='noopener';
      link.textContent='Enquire about '+brand+' ↗';
      link.href='https://wa.me/919080176192?text='+encodeURIComponent('Hello Credence, I would like to enquire about '+brand+' '+series+'. Please share availability and pricing.');
      card.append(link);
    });
  });
  function activate(panel){
    panels.forEach(p=>{const active=p===panel;p.hidden=!active;p.classList.toggle('active',active)});
    tabs.forEach(t=>{const active=t.dataset.salesTab===panel.dataset.salesPanel;t.classList.toggle('active',active);t.setAttribute('aria-selected',String(active))});
  }
  function runSearch(){
    const query=search.value.trim().toLowerCase();
    let total=0,firstMatch=null;
    panels.forEach(panel=>{
      const cards=[...panel.querySelectorAll('.brand-model')];
      let panelMatches=0;
      cards.forEach(card=>{const match=!query||card.dataset.searchText.includes(query);card.classList.toggle('no-match',!match);if(match){panelMatches++;total++;}});
      panel.querySelector('.sales-empty')?.classList.toggle('show',!!query&&panelMatches===0);
      if(query&&panelMatches>0&&!firstMatch) firstMatch=panel;
    });
    if(query&&firstMatch) activate(firstMatch);
    if(!query){const selected=tabs.find(t=>t.classList.contains('active'))?.dataset.salesTab||'laptops';const panel=panels.find(p=>p.dataset.salesPanel===selected)||panels[0];if(panel)activate(panel);}
    status.textContent=query?(total+' matching brand entr'+(total===1?'y':'ies')+' across the catalogue. Select a category tab to browse its results.'):'Choose a category or search across the catalogue.';
  }
  search.addEventListener('input',runSearch);
  clear?.addEventListener('click',()=>{search.value='';runSearch();search.focus()});
  tabs.forEach(tab=>tab.addEventListener('click',()=>{if(!search.value.trim())return;const activePanel=panels.find(p=>p.dataset.salesPanel===tab.dataset.salesTab);if(activePanel){panels.forEach(p=>{const active=p===activePanel;p.hidden=!active;p.classList.toggle('active',active)});}}));
})();


// Extended PC builder fields, summary and practical compatibility prompts.
(()=>{
  const form=document.getElementById('pc-build-form');
  const summary=document.getElementById('pc-build-summary');
  if(!form||!summary)return;
  const extra=[['motherboard','Motherboard'],['psu','Power supply'],['cooling','Cooling'],['case','Cabinet']];
  const fields=[['use','Primary use'],['cpu','Processor'],['gpu','Graphics'],['ram','Memory'],['storage','Storage'],['budget','Budget'],...extra];
  const value=name=>{const el=form.querySelector('[name="'+name+'"]');return el?el.value.trim():''};
  const warning=document.createElement('div');warning.className='compatibility-note';warning.setAttribute('aria-live','polite');
  const oldWarning=form.querySelector('.compatibility-note');if(!oldWarning)form.append(warning);
  function render(){
    summary.innerHTML='';fields.forEach(([name,label])=>{const el=form.querySelector('[name="'+name+'"]');if(!el)return;const row=document.createElement('div');row.className='summary-row';const left=document.createElement('span');left.textContent=label;const right=document.createElement('strong');right.textContent=value(name);row.append(left,right);summary.append(row);});
    const cpu=value('cpu'),board=value('motherboard');let notes=[];
    if(cpu.includes('Intel')&&board.includes('AMD'))notes.push('Your processor preference is Intel, but the motherboard preference is AMD-compatible. These platforms are not interchangeable.');
    if(cpu.includes('AMD')&&board.includes('Intel'))notes.push('Your processor preference is AMD, but the motherboard preference is Intel-compatible. These platforms are not interchangeable.');
    if(value('gpu').includes('high-performance')&&value('psu').includes('550W'))notes.push('A high-performance graphics card may need a higher-capacity PSU. Ask the technician to confirm the exact GPU and power supply pairing.');
    warning.innerHTML='<strong>Compatibility guidance</strong>'+(notes.length?notes.join(' '):'No obvious preference conflict detected. Exact CPU socket, motherboard chipset, RAM generation, GPU clearance, PSU connectors and case size still need a technician check.');
  }
  form.addEventListener('change',render);form.addEventListener('input',render);render();
  const send=document.getElementById('pc-build-send');
  if(send){send.addEventListener('click',()=>{const lines=['Hello Credence, I would like a quotation for a custom desktop PC.','',...fields.map(([n,l])=>l+': '+value(n)),'','Additional requirements: '+(value('notes')||'None specified'),'','Please verify compatibility, availability and final pricing.'];window.open('https://wa.me/919080176192?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener');});}
})();

// Side-by-side customer-entered product comparison; does not invent specifications.
(()=>{
 const button=document.getElementById('compare-show'),result=document.getElementById('compare-result'),wa=document.getElementById('compare-whatsapp');if(!button||!result)return;
 const rows=[['cpu','Processor / chipset'],['ram','RAM / memory'],['storage','Storage'],['feature','Display / key feature'],['price','Price']];
 const get=(side,key)=>document.getElementById('compare-'+side+'-'+key)?.value.trim()||'—';
 button.addEventListener('click',()=>{const a=get('a','name'),b=get('b','name');if(a==='—'||b==='—'){result.textContent='Enter both product names to compare them.';return;}let html='<table class="compare-table"><thead><tr><th>Specification</th><th>'+escapeHtml(a)+'</th><th>'+escapeHtml(b)+'</th></tr></thead><tbody>';rows.forEach(([key,label])=>{html+='<tr><th>'+label+'</th><td>'+escapeHtml(get('a',key))+'</td><td>'+escapeHtml(get('b',key))+'</td></tr>';});html+='</tbody></table><p class="form-caption">Comparison uses only the details entered above. Verify specifications with the manufacturer or supplier before purchasing.</p>';result.innerHTML=html;});
 wa?.addEventListener('click',()=>{const text=['Hello Credence, please help me compare these products.','Product A: '+get('a','name'),'Product B: '+get('b','name'),...rows.map(([key,label])=>label+' — A: '+get('a',key)+' | B: '+get('b',key))].join('\n');window.open('https://wa.me/919080176192?text='+encodeURIComponent(text),'_blank','noopener');});
 function escapeHtml(v){return v.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
})();

// Keep date picker from offering past dates.
(()=>{const date=document.querySelector('input[name="preferred-date"]');if(date){const now=new Date(),local=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);date.min=local;}})();


// Device problem selector: prepares a WhatsApp enquiry without claiming a diagnosis.
(()=>{
 const device=document.getElementById('problem-device'),problem=document.getElementById('problem-type'),button=document.getElementById('problem-enquire'),feedback=document.getElementById('problem-feedback');
 button?.addEventListener('click',()=>{
  if(!device.value||!problem.value){feedback.textContent='Please choose both a device and an issue first.';return;}
  const message=`Hello Credence, I need help with my ${device.value}. Issue: ${problem.value}. Please advise on the next steps.`;
  window.open('https://wa.me/919080176192?text='+encodeURIComponent(message),'_blank','noopener');
  feedback.textContent='Your enquiry has been prepared in WhatsApp. Please review and send it.';
 });
})();

// Request reference: generated in the browser and included with the Netlify form submission.
(()=>{
 const form=document.querySelector('form[name="service-booking"]');
 const refField=document.getElementById('service-reference-field');
 const refOutput=document.getElementById('booking-reference');
 if(!form||!refField)return;
 const generate=()=>{
  if(refField.value)return refField.value;
  const d=new Date(),date=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('');
  const id='CLS-'+date+'-'+Math.floor(1000+Math.random()*9000);
  refField.value=id;
  if(refOutput)refOutput.textContent='Your request reference: '+id+' — please keep this ID and quote it when contacting Credence.';
  return id;
 };
 form.addEventListener('submit',generate);
 form.addEventListener('change',()=>{if(refField.value&&refOutput)refOutput.textContent='Your request reference: '+refField.value+' — please keep this ID and quote it when contacting Credence.';});
})();

// Tracking panel prepares a WhatsApp follow-up; it does not query a live repair database.
(()=>{
 const input=document.getElementById('tracking-id'),button=document.getElementById('tracking-check'),note=document.getElementById('tracking-note');
 button?.addEventListener('click',()=>{
  const id=input?.value.trim();
  if(!id){note.textContent='Enter the reference ID from your service request first.';return;}
  const message='Hello Credence, could you please share an update for my service request? Reference ID: '+id;
  window.open('https://wa.me/919080176192?text='+encodeURIComponent(message),'_blank','noopener');
  note.textContent='Your update request is ready in WhatsApp. Please send it to the Credence team.';
 });
})();
