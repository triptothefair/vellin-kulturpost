'use strict';
const $=s=>document.querySelector(s);
const gallery=$('.gallery');
if(gallery){
 const items=Array.from(gallery.querySelectorAll('figure'));
 let n=0;
 gallery.querySelectorAll('button').forEach((btn,j)=>btn.onclick=()=>{
  items[n].hidden=true;
  n=(n+(j?1:-1)+items.length)%items.length;
  items[n].hidden=false;
  gallery.querySelector('output').textContent=[n+1,items.length].map(x=>String(x).padStart(2,'0')).join(' / ');
 });
}
const dialog=$('dialog');
document.querySelectorAll('.zoom').forEach(link=>{
 link.onclick=e=>{
  if(!dialog.showModal||e.metaKey||e.ctrlKey)return;
  e.preventDefault();
  const img=link.querySelector('img'),full=dialog.querySelector('img');
  full.src=img.src;full.alt=img.alt;
  dialog.querySelector('figcaption').replaceChildren(...link.nextElementSibling.cloneNode(true).childNodes);
  dialog.showModal();
 };
});
dialog.querySelector('button').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
document.querySelectorAll('figure .zoom img').forEach(img=>{
 function fallback(){const link=img.parentElement;link.href=link.nextElementSibling.querySelector('a').href;link.onclick=null;link.textContent='前往馆藏或图片来源 ↗'}
 if(img.complete&&!img.naturalWidth)fallback();else img.addEventListener('error',fallback);
});
const search=$('#search'),filter=$('#filter');
if(search){
 const list=[...document.querySelectorAll('#list li')];
 const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[\s.·,/-]/g,'');
 const cache=list.map(el=>norm(el.innerText+' '+el.dataset.terms));
 function update(){
  const words=search.value.trim().split(/\s+/).map(norm);
  let count=0;
  list.forEach((el,n)=>{
   el.hidden=!!((filter.value&&!el.dataset.tags.split(' ').includes(filter.value))||!words.every(q=>cache[n].includes(q)));
   if(!el.hidden)count++;
  });
  $('#count').textContent=count?'共 '+count+' 期':'没有匹配的刊物';
  $('#reset').hidden=!filter.value&&!search.value;
 }
 search.oninput=filter.onchange=update;
 $('#reset').onclick=()=>{filter.value=search.value='';update();search.focus()};
 window.addEventListener('pageshow',update);
}
const stories=[...document.querySelectorAll('.stories details')];
function sync(){
 if(stories.length)$('#expand').textContent=stories.every(d=>d.open)?'全部收起 −':'全部展开 ＋';
}
if(stories.length){
 $('#expand').onclick=()=>{const open=!stories.every(d=>d.open);stories.forEach(d=>d.open=open);sync()};
 stories.forEach(d=>{
  d.addEventListener('toggle',sync);
  d.querySelector('.fold').onclick=()=>{d.open=false;d.querySelector('summary').focus({preventScroll:true});d.scrollIntoView()};
 });
}
function reveal(){
 const el=document.getElementById(location.hash.slice(1));
 if(el?.tagName==='DETAILS'){el.open=true;el.querySelector('summary').focus({preventScroll:true});el.scrollIntoView()}
 if(el===search&&search)search.focus();
}
window.addEventListener('hashchange',reveal);
document.querySelectorAll('.toc a').forEach(a=>a.onclick=()=>{if(location.hash===a.hash)reveal()});
reveal();
