(()=>{
  if(window.__oceansPayAssistant)return;window.__oceansPayAssistant=true;
  const script=document.currentScript;
  const base=new URL('../',script.src);
  const href=p=>new URL(p,base).href;
  const mark=href('assets/oceans-pay-mark.svg');
  const pages={home:'index.html',platform:'platform.html',ai:'ai-payroll.html',bureau:'payroll-bureau-software/',accountants:'payroll-software-for-accountants/',employers:'payroll-software-for-employers/',migration:'migration.html',client:'client-portal/',employee:'employee-portal/',compliance:'uk-compliance.html',hmrc:'hmrc-compliance/',security:'trust-security.html',connections:'connections.html',demo:'demos.html',contact:'contact.html'};
  const items={
    overview:{title:'OceansPay overview',keywords:'oceanspay overview what is product payroll software features platform control automation multi company',answer:'OceansPay is UK payroll software for payroll bureaus, accountancy practices and companies. It brings payroll processing, intelligent validation, automation and multi-company management into one connected platform, with human review and control throughout the pay cycle.',page:'platform',label:'Explore the platform'},
    platform:{title:'Platform capabilities',keywords:'platform process validate control automate report dashboard payroll workflow exceptions audit permissions',answer:'The platform is designed around the full pay cycle: process, validate, control, automate and report. Teams can work from one operational view, identify exceptions, control access and reduce repetitive administration without removing human oversight.',page:'platform',label:'Platform capabilities'},
    ai:{title:'AI Payroll',keywords:'ai artificial intelligence smart intelligent validation explain detect assist automation errors anomaly',answer:'OceansPay uses intelligent checks to detect, validate and explain items that may need attention. The website positions AI as decision support: payroll teams remain in control of review, approval and completion.',page:'ai',label:'AI Payroll'},
    bureau:{title:'For payroll bureaus',keywords:'bureau bureaux payroll bureau clients portfolio multiple client service provider outsourcing',answer:'For payroll bureaus, OceansPay is designed to manage a portfolio of client payrolls from one operational view, apply consistent controls, support team working and move client data through a structured migration process. The client portal adds document sharing and secure payroll chat.',page:'bureau',label:'For payroll bureaus'},
    accountants:{title:'For accountants',keywords:'accountant accountants accountancy practice bookkeeper bookkeeping clients portfolio',answer:'For accountants and accountancy practices, OceansPay is designed to keep client payroll work organised, make review points visible, support practice teams and provide individual client access through a controlled client portal.',page:'accountants',label:'For accountants'},
    employers:{title:'For employers and companies',keywords:'employer employers company companies in house payroll own staff business',answer:'For employers and companies, OceansPay is designed to keep each pay cycle connected, make changes visible before approval, provide appropriate team access and keep UK payroll requirements within the workflow.',page:'employers',label:'For employers'},
    client:{title:'Client portal',keywords:'client portal accountant bureau login documents files upload client access permissions secure chat messaging',answer:'Accountants and payroll bureaus can provide individual client logins, exchange payroll information and documents, and communicate through secure payroll chat. Your team controls the permissions and decides what each client can access.',page:'client',label:'Client portal'},
    employee:{title:'Employee portal',keywords:'employee portal payslip self service staff login documents employee chat employer messaging',answer:'The employee portal is designed to connect employee information with payroll, reduce avoidable administration and keep access appropriate to each person. It also supports secure messaging between employees and employers.',page:'employee',label:'Employee portal'},
    messaging:{title:'Secure messaging',keywords:'chat chats messaging message secure support communicate communication document share client employee employer bureau accountant',answer:'OceansPay includes secure payroll communication across the connected portals. Bureaus and accountants can chat with clients and exchange documents; clients or employers can communicate with their employees through the relevant portal, subject to assigned access rights.',page:'client',label:'Secure messaging'},
    migration:{title:'Payroll migration',keywords:'migration migrate switch move transfer import map validate reconcile history year to date ytd data',answer:'Migration follows a controlled sequence: import, map, validate, review and reconcile. The website covers company setup, employee records, pay elements, year-to-date values, tax and NI, pensions and payroll history, with separate operating realities for portfolio-scale bureaus and individual employers.',page:'migration',label:'Migration'},
    compliance:{title:'UK payroll compliance',keywords:'compliance paye national insurance ni rti fps eps statutory payments pension enrolment legislation records',answer:'Compliance is designed into the payroll workflow rather than added only at the end. Website coverage includes PAYE and National Insurance, RTI, statutory payments, workplace pensions, payroll records, legislative updates, role-based access, review and audit trails.',page:'compliance',label:'UK compliance'},
    hmrc:{title:'HMRC recognition status',keywords:'hmrc recognised recognition approved approval application status rti',answer:'The website states that OceansPay has applied for HMRC recognition and the application is in progress. This is not presented as completed recognition. The status page should be used for the current public position.',page:'hmrc',label:'HMRC status'},
    security:{title:'Trust and security',keywords:'security secure encryption cyber essentials iso 27001 testing availability audit access control privacy data protection hosting',answer:'The website describes role-based access, encryption, audit and traceability, data management and security monitoring as the trust architecture. HMRC recognition, Cyber Essentials, ISO/IEC 27001, independent testing and availability are shown with their current status; planned items are not presented as completed certifications.',page:'security',label:'Trust and security'},
    connections:{title:'Connections and integrations',keywords:'connections integration integrations api pension xero quickbooks sage bacs banking hr webhook nest smart pension roadmap',answer:'OceansPay is being designed around an open API core, with a roadmap spanning workplace pensions, accounting journals, payments and banking, HR and time tracking. Provider names on the page are integration targets unless explicitly stated otherwise, not confirmed partnerships.',page:'connections',label:'Connections'},
    demo:{title:'Book a demonstration',keywords:'demo demonstration book meeting show trial see product walkthrough',answer:'A demonstration can focus on the areas most relevant to your payroll operation, including processing, multi-company management, validation, automation, migration, compliance and control.',page:'contact',label:'Book a demo'},
    pricing:{title:'Pricing',keywords:'price prices pricing cost costs fee fees plan plans subscription quote trial free',answer:'Detailed pricing is not published on the website. OceansPay asks organisations to discuss their payroll operation and requirements so the team can provide the appropriate pricing information. No free-trial promise is currently stated.',page:'contact',label:'Contact for pricing'},
    support:{title:'Contact OceansPay',keywords:'contact support help email speak team enquiry question sales',answer:'You can contact the OceansPay team through the website contact page or by email at info@ocean-across.com. For product fit, pricing or implementation questions, the team can arrange a tailored discussion.',page:'contact',label:'Contact the team'}
  };
  const menus={
    main:{prompt:'What would you like to explore?',choices:[['Explore OceansPay','menu:product'],['Find the right solution','menu:audience'],['Portals & secure messaging','menu:portals'],['Compliance & security','menu:trust'],['Migration & integrations','menu:change'],['Demo & pricing','menu:commercial']]},
    product:{prompt:'Explore the OceansPay platform',choices:[['OceansPay overview','answer:overview'],['Platform capabilities','answer:platform'],['AI Payroll','answer:ai'],['Main menu','menu:main']]},
    audience:{prompt:'Who are you looking for?',choices:[['Payroll bureaus','answer:bureau'],['Accountants','answer:accountants'],['Employers & companies','answer:employers'],['Main menu','menu:main']]},
    portals:{prompt:'Choose a portal topic',choices:[['Client portal','answer:client'],['Employee portal','answer:employee'],['Secure messaging','answer:messaging'],['Main menu','menu:main']]},
    trust:{prompt:'Choose a compliance topic',choices:[['UK payroll compliance','answer:compliance'],['HMRC recognition status','answer:hmrc'],['Trust & security','answer:security'],['Main menu','menu:main']]},
    change:{prompt:'Choose a topic',choices:[['Payroll migration','answer:migration'],['Connections & integrations','answer:connections'],['Main menu','menu:main']]},
    commercial:{prompt:'How can I help?',choices:[['Book a demonstration','answer:demo'],['Pricing information','answer:pricing'],['Ask the team to contact me','lead:start'],['Contact the team','answer:support'],['Main menu','menu:main']]}
  };
  const root=document.createElement('div');root.className='opa-root';root.innerHTML=`<button class="opa-launcher" type="button" aria-label="Open OceansPay AI" aria-expanded="false"><span class="opa-launcher-mark"><img src="${mark}" alt=""></span><span class="opa-launcher-desktop"><span class="opa-launcher-name">Oceans<span>Pay</span> AI</span><span class="opa-launcher-hint">Ask me about payroll</span></span><span class="opa-launcher-mobile">Ask AI</span></button><section class="opa-panel" role="dialog" aria-label="OceansPay AI website assistant" aria-hidden="true"><header class="opa-header"><span class="opa-avatar"><img src="${mark}" alt=""></span><span class="opa-title"><strong>OceansPay AI</strong><span class="opa-status">Website help</span></span><button class="opa-header-button opa-menu" type="button">Menu</button><button class="opa-header-button opa-close" type="button" aria-label="Minimise assistant">×</button></header><div class="opa-messages" role="log" aria-live="polite" aria-relevant="additions"></div><form class="opa-input-wrap"><label class="opa-sr" for="opa-question">Ask about OceansPay</label><input id="opa-question" class="opa-input" autocomplete="off" maxlength="220" placeholder="Ask about OceansPay…"><button class="opa-send" type="submit">Send</button></form><div class="opa-scope">Answers use OceansPay website content only. <a href="${href(pages.contact)}">Contact the team</a> for anything else.</div></section>`;
  const sr=document.createElement('style');sr.textContent='.opa-sr{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important}';document.head.append(sr);document.body.append(root);
  const launcher=root.querySelector('.opa-launcher'),panel=root.querySelector('.opa-panel'),messages=root.querySelector('.opa-messages'),form=root.querySelector('form'),input=root.querySelector('.opa-input');
  let started=false,busy=false,lead=null,leadMailto='',opening=false;
  const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function scroll(){if(!opening)requestAnimationFrame(()=>{messages.scrollTop=messages.scrollHeight})}
  function bubble(html,user=false){const row=document.createElement('div');row.className='opa-message'+(user?' is-user':'');row.innerHTML=(user?'':`<span class="opa-message-avatar"><img src="${mark}" alt=""></span>`)+`<div class="opa-bubble">${html}</div>`;messages.append(row);scroll();return row}
  function actions(choices){const wrap=document.createElement('div');wrap.className='opa-actions';choices.forEach(([label,action],i)=>{const b=document.createElement('button');b.type='button';b.className='opa-action'+(i===0?' is-primary':'');b.textContent=label;b.dataset.action=action;wrap.append(b)});messages.append(wrap);scroll()}
  function typing(){const row=bubble('<span class="opa-typing" aria-label="OceansPay assistant is responding"><i></i><i></i><i></i></span>');return()=>row.remove()}
  function showMenu(name='main',intro=true){const m=menus[name]||menus.main;if(intro)bubble(`<p>${m.prompt}</p>`);actions(m.choices)}
  function answer(id){const x=items[id];if(!x)return;const stop=typing();busy=true;setTimeout(()=>{stop();bubble(`<p>${x.answer}</p><span class="opa-source">Website source: <a href="${href(pages[x.page])}">${x.label}</a></span>`);bubble('<p>Would you like help with anything else?</p>');actions([['Main menu','menu:main'],['Book a demo','answer:demo'],['Ask another question','focus']]);busy=false},260)}
  function startLead(){lead={step:'name',data:{}};bubble('<p>I can help pass your question to the OceansPay team. Please do not include payroll records, bank details or employee information.</p><p>What is your name?</p>');input.placeholder='Enter your name';input.focus()}
  function validContact(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)||/^[+()\d\s-]{7,20}$/.test(v)}
  async function finishLead(){
    const payload={...lead.data,source:location.href,createdAt:new Date().toISOString()};
    const endpoint=window.OCEANSPAY_LEAD_ENDPOINT;
    if(endpoint){
      const stop=typing();busy=true;
      try{const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});if(!res.ok)throw new Error('Lead request failed');stop();bubble('<p>Thank you. Your request has been sent to the OceansPay team. Someone can follow up using the contact details you provided.</p>');}
      catch(e){stop();prepareLeadEmail(payload,true)}finally{busy=false;lead=null;input.placeholder='Ask about OceansPay…'}
      return;
    }
    prepareLeadEmail(payload,false);lead=null;input.placeholder='Ask about OceansPay…';
  }
  function prepareLeadEmail(payload,failed){
    const body=`Name: ${payload.name}\nContact: ${payload.contact}\nQuestion or requirement: ${payload.message}\nWebsite page: ${payload.source}`;
    leadMailto=`mailto:info@ocean-across.com?subject=${encodeURIComponent('OceansPay website enquiry')}&body=${encodeURIComponent(body)}`;
    bubble(`<p>${failed?'I could not send the request automatically.':'Thank you. I have prepared your request.'}</p><p><strong>Your details will be sent when you send the email.</strong> Select “Email OceansPay” to open the prepared message, or use the contact page.</p>`);
    actions([['Email OceansPay','email-lead'],['Open contact page','contact-page'],['Main menu','menu:main']]);
  }
  function handleLead(value){
    if(lead.step==='name'){
      if(value.length<2){bubble('<p>Please enter your name so the team knows who to contact.</p>');return}
      lead.data.name=value;lead.step='contact';bubble(`<p>Thank you, ${esc(value)}. Please enter an email address or phone number.</p>`);input.placeholder='Email address or phone number';input.focus();return;
    }
    if(lead.step==='contact'){
      if(!validContact(value)){bubble('<p>Please enter a valid email address or phone number.</p>');return}
      lead.data.contact=value;lead.step='message';bubble('<p>Briefly tell the team what you would like help with.</p>');input.placeholder='Your question or requirement';input.focus();return;
    }
    if(lead.step==='message'){
      if(value.length<5){bubble('<p>Please add a short question or requirement for the team.</p>');return}
      lead.data.message=value;finishLead();
    }
  }
  function norm(s){return s.toLowerCase().replace(/[^a-z0-9£]+/g,' ').trim()}
  function find(q){const n=norm(q);if(/\b(what is oceanspay|tell me about oceanspay)\b/.test(n))return'overview';if(/\b(cost|fee|fees|how much)\b/.test(n))return'pricing';if(/\b(hmrc|recognition|recognised|recognized)\b/.test(n))return'hmrc';if(/\b(demo|demonstration|walkthrough)\b/.test(n))return'demo';if(/\b(contact|email|phone|telephone)\b/.test(n))return'support';const ignored=new Set(['oceanspay','payroll','software','team','help','about','tell','please','support']);const words=new Set(n.split(' ').filter(w=>w.length>2&&!ignored.has(w)));let best=null,score=0;for(const [id,x] of Object.entries(items)){const hay=norm(`${x.title} ${x.keywords}`);let points=0;for(const w of words)if(hay.includes(w))points+=w.length>7?2:1;if(n.includes(norm(x.title)))points+=5;if(points>score){score=points;best=id}}return score>=2?best:null}
  function ask(q){bubble(`<p>${esc(q)}</p>`,true);const id=find(q);if(id)answer(id);else{const stop=typing();busy=true;setTimeout(()=>{stop();bubble('<p><strong>I don’t have that answer.</strong></p><p>I only use information published on the OceansPay website, so I will not guess or invent a response. I can connect you with the OceansPay team for help.</p>');actions([['Ask the team to contact me','lead:start'],['Main menu','menu:main'],['Open contact page','contact-page'],['Try another question','focus']]);busy=false},220)}}
  function open(){
    root.classList.add('is-open');
    launcher.setAttribute('aria-expanded','true');
    panel.setAttribute('aria-hidden','false');
    if(!started){
      started=true;
      opening=true;
      bubble('<p><strong>Welcome to OceansPay.</strong></p><p>Choose a topic below or type a question about OceansPay.</p>');
      showMenu('main',false);
      messages.lastElementChild.classList.add('opa-welcome-actions');
      messages.scrollTop=0;
      opening=false;
    }
    root.querySelector('.opa-menu').focus({preventScroll:true});
  }
  function close(){root.classList.remove('is-open');launcher.setAttribute('aria-expanded','false');panel.setAttribute('aria-hidden','true');launcher.focus()}
  launcher.addEventListener('click',open);root.querySelector('.opa-close').addEventListener('click',close);root.querySelector('.opa-menu').addEventListener('click',()=>showMenu('main'));
  messages.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b||busy)return;const a=b.dataset.action;if(a==='focus'){input.focus();return}if(a==='email-lead'){location.href=leadMailto;return}if(a==='contact-page'){location.href=href(pages.contact);return}const [kind,id]=a.split(':');if(kind==='menu'){lead=null;input.placeholder='Ask about OceansPay…';showMenu(id)}if(kind==='answer')answer(id);if(kind==='lead')startLead()});
  form.addEventListener('submit',e=>{e.preventDefault();if(busy)return;const q=input.value.trim();if(!q)return;input.value='';bubble(`<p>${esc(q)}</p>`,true);if(lead){handleLead(q);return}const id=find(q);if(id)answer(id);else{const stop=typing();busy=true;setTimeout(()=>{stop();bubble('<p><strong>I don’t have that answer.</strong></p><p>I only use information published on the OceansPay website, so I will not guess or invent a response. I can connect you with the OceansPay team for help.</p>');actions([['Ask the team to contact me','lead:start'],['Main menu','menu:main'],['Open contact page','contact-page'],['Try another question','focus']]);busy=false},220)}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('is-open'))close()});
})();
