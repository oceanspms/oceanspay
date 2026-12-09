(()=>{
 'use strict';
 const form=document.querySelector('.bd-form[action="/api/send-form"]');
 if(!form)return;
 const status=form.querySelector('[data-form-status]');
 const result=new URLSearchParams(location.search).get('lead');
 if(!status||!result)return;
 status.hidden=false;status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 status.classList.add(result==='sent'?'is-success':'is-error');
 status.textContent=result==='sent'?'Thank you. Your request has been sent successfully. We’ll be in touch shortly.':'Sorry, your request could not be sent. Please try again or email info@ocean-across.com.';
 status.focus({preventScroll:true});
 history.replaceState({},'',location.pathname+(location.hash||'#demo-form'));
})();
