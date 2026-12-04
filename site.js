const grid=document.querySelector('#plan-grid');
const demoPlans=window.PRUTHALI_PLANS||[];
const formatINR=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
grid.innerHTML=demoPlans.map((p,i)=>`<article class="plan-card ${p.accent}">${p.badge?`<span class="plan-tag">${p.badge}</span>`:''}<h3>${p.name}</h3><p class="plan-subtitle">${p.subtitle}</p><div class="plan-price">${p.amountLabel} <small>${p.periodLabel}</small></div><ul><li>निवेश अवधि: ${p.months} महीने</li><li>निवेश प्रकार: ${p.investmentType==='monthly'?'मासिक योगदान':'एक बार निवेश'}</li><li>योजना आधारित भुगतान लक्ष्य: ${p.goalPercent}% तक</li></ul><button class="calculate" data-plan="${i}">योजना विवरण <span>↗</span></button></article>`).join('');
document.querySelector('#year').textContent=new Date().getFullYear();
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const dialog=document.querySelector('#login-dialog');
document.querySelectorAll('.login-trigger').forEach(b=>b.addEventListener('click',()=>dialog.showModal()));
document.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
document.querySelector('.demo-login').addEventListener('click',()=>{document.querySelector('.demo-dashboard').hidden=false});
document.querySelectorAll('.faq-list details').forEach(d=>d.addEventListener('toggle',()=>{d.querySelector('summary span').textContent=d.open?'−':'+'}));

const calcDialog=document.querySelector('#calculator-dialog');
const calcForm=document.querySelector('#calculator-form');
const amountInput=document.querySelector('#investment-amount');
let selectedPlan=demoPlans[0];
document.querySelectorAll('.calculate').forEach(button=>button.addEventListener('click',()=>{
 selectedPlan=demoPlans[Number(button.dataset.plan)];
 document.querySelector('#calculator-title').textContent=selectedPlan.name;
 document.querySelector('#amount-label').textContent=selectedPlan.investmentType==='monthly'?'तुमची मासिक गुंतवणूक (₹)':'तुमची एकूण गुंतवणूक (₹)';
 amountInput.min=String(selectedPlan.minimumAmount); amountInput.step=selectedPlan.investmentType==='monthly'?'500':'1000'; amountInput.value=String(selectedPlan.calculatorDefaultAmount);
 document.querySelector('#amount-unit').textContent=selectedPlan.investmentType==='monthly'?'प्रति महिना':'एकूण रक्कम';
 document.querySelector('#calculation-result').hidden=true;
 calcDialog.showModal();
}));
document.querySelector('.close-calculator').addEventListener('click',()=>calcDialog.close());
calcForm.addEventListener('submit',event=>{
 event.preventDefault();
 const amount=Number(amountInput.value);
 if(!Number.isFinite(amount)||amount<selectedPlan.minimumAmount){amountInput.setCustomValidity(`किमान गुंतवणूक ₹${selectedPlan.minimumAmount.toLocaleString('en-IN')} असावी.`);amountInput.reportValidity();return}
 amountInput.setCustomValidity('');
 const principal=selectedPlan.investmentType==='monthly'?amount*selectedPlan.months:amount;
 const target=principal*selectedPlan.goalPercent/100;
 document.querySelector('#result-principal').textContent=formatINR(principal);
 document.querySelector('#result-goal').textContent=`${selectedPlan.goalPercent}% पर्यंत · ${formatINR(target)}`;
 document.querySelector('#result-total').textContent=`${formatINR(principal+target)} पर्यंत`;
 document.querySelector('#result-assumption').textContent=`ही फक्त नमुना गणना आहे. ${selectedPlan.goalPercent}% लक्ष्य गुंतवणुकीच्या रकमेवर अतिरिक्त लागू केले आहे असे गृहीत धरले आहे.`;
 document.querySelector('#calculation-result').hidden=false;
});
