'use strict';
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
window.matchMedia('(min-width:901px)').addEventListener('change',closeMenu);
const format=document.querySelector('#format');
const email=document.querySelector('#email-book');
function updateEmail(){
 const body='Здравствуйте, Людмила! Хотел(а) бы записаться на консультацию.'+(format.value?'\nФормат: '+format.value:'')+'\nПодскажите, пожалуйста, когда есть свободное время.';
 email.href='mailto:lyudasch@ya.ru?subject='+encodeURIComponent('Запись на консультацию')+'&body='+encodeURIComponent(body);
}
format.addEventListener('change',updateEmail);
document.querySelectorAll('[data-format]').forEach(a=>a.addEventListener('click',()=>{format.value=a.dataset.format;updateEmail()}));
updateEmail();
const gallery=document.querySelector('#cert-gallery');
const moveCert=direction=>gallery.scrollBy({left:direction*gallery.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
document.querySelector('#cert-prev').addEventListener('click',()=>moveCert(-1));
document.querySelector('#cert-next').addEventListener('click',()=>moveCert(1));
const dialog=document.querySelector('#gallery-dialog'), image=document.querySelector('#dialog-image'), caption=document.querySelector('#dialog-caption');
let items=[], current=0, opener;
function display(index){
 current=(index+items.length)%items.length;
 const item=items[current];image.src=item.getAttribute('href');image.alt=item.dataset.caption;caption.textContent=item.dataset.caption+' · '+(current+1)+' / '+items.length;
}
document.querySelectorAll('.gallery-item').forEach(a=>a.addEventListener('click',e=>{
 if(typeof dialog.showModal!=='function'||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 e.preventDefault();opener=a;items=[...document.querySelectorAll('[data-gallery="'+a.dataset.gallery+'"]')];display(items.indexOf(a));dialog.showModal();document.body.style.overflow='hidden';dialog.querySelector('.dialog-close').focus();
}));
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.querySelector('.dialog-prev').addEventListener('click',()=>display(current-1));
dialog.querySelector('.dialog-next').addEventListener('click',()=>display(current+1));
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
dialog.addEventListener('close',()=>{document.body.style.overflow='';opener?.focus();image.removeAttribute('src')});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();display(current+1)}else if(e.key==='ArrowLeft'){e.preventDefault();display(current-1)}});
