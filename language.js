const strings = [...document.querySelectorAll('[data-hi]')].map(el=>{
 const key=el.matches('img')?'alt':'textContent';
 return {el,key,en:el[key],hi:el.dataset.hi};
});
const buttons=document.querySelectorAll('.lang button');
for(const button of buttons) button.onclick=()=>{
 const lang=button.lang;
 const current=[...document.querySelectorAll('section,article,footer')].filter(el=>el.getBoundingClientRect().top<=innerHeight*.4).pop();
 const y=current?.getBoundingClientRect().top;
 document.documentElement.lang=lang;
 document.title=lang==='hi'?'सर्च माय मेट · उत्तराखंड विवाह':'Search My Mate · Uttarakhand Matrimony';
 for(const item of strings)item.el[item.key]=item[lang];
 for(const b of buttons)b.setAttribute('aria-pressed',b===button);
 if(current && scrollY>0)scrollBy({top:current.getBoundingClientRect().top-y,behavior:'instant'});
};
