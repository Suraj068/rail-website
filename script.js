const slides = [...document.querySelectorAll('.slide')];
const dots = [...document.querySelectorAll('.dot')];
let currentSlide = 0;
let timer;

function showSlide(index){
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((s,i)=>s.classList.toggle('active-slide', i === currentSlide));
  dots.forEach((d,i)=>d.classList.toggle('active-dot', i === currentSlide));
}
function startSlider(){ clearInterval(timer); timer=setInterval(()=>showSlide(currentSlide+1),6000); }
document.getElementById('nextSlide').addEventListener('click',()=>{showSlide(currentSlide+1);startSlider()});
document.getElementById('prevSlide').addEventListener('click',()=>{showSlide(currentSlide-1);startSlider()});
dots.forEach(d=>d.addEventListener('click',()=>{showSlide(Number(d.dataset.slide));startSlider()}));
startSlider();

const dateInput=document.getElementById('journeyDate');
const today=new Date();
today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
dateInput.value=today.toISOString().slice(0,10);
dateInput.min=dateInput.value;

document.getElementById('swapBtn').addEventListener('click',()=>{
  const from=document.getElementById('fromStation');
  const to=document.getElementById('toStation');
  [from.value,to.value]=[to.value,from.value];
});

const toast=document.getElementById('toast');
let toastTimer;
function notify(message){
  toast.textContent=message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove('show'),2800);
}

document.getElementById('searchBtn').addEventListener('click',()=>{
  const from=document.getElementById('fromStation').value.trim();
  const to=document.getElementById('toStation').value.trim();
  if(!from || !to){ notify('Please enter both From and To stations.'); return; }
  if(from.toLowerCase()===to.toLowerCase()){ notify('From and To stations should be different.'); return; }
  notify(`Searching trains from ${from} to ${to}…`);
  setTimeout(()=>{
    const old=document.querySelector('.results-panel');
    if(old) old.remove();
    const panel=document.createElement('div');
    panel.className='results-panel';
    panel.innerHTML=`
      <div class="result-item"><strong>Express 12601</strong><span>06:10 → 12:45 &nbsp; • &nbsp; Available</span></div>
      <div class="result-item"><strong>Superfast 16591</strong><span>09:30 → 16:20 &nbsp; • &nbsp; Available</span></div>
      <div class="result-item"><strong>Intercity 12075</strong><span>14:15 → 21:05 &nbsp; • &nbsp; WL 08</span></div>`;
    document.getElementById('bookingBody').appendChild(panel);
  },500);
});

const tabs=document.querySelectorAll('.booking-tab');
tabs.forEach(tab=>tab.addEventListener('click',()=>{
  tabs.forEach(t=>t.classList.remove('active'));
  tab.classList.add('active');
  const type=tab.dataset.tab;
  if(type==='book') notify('Book Ticket mode selected.');
  if(type==='pnr') notify('PNR Status UI selected — connect your backend here.');
  if(type==='vacancy') notify('Charts / Vacancy UI selected — connect your backend here.');
}));

document.querySelectorAll('[data-action]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const action=btn.dataset.action;
    if(action==='pnr') document.querySelector('[data-tab="pnr"]').click();
    else if(action==='tourism') document.getElementById('tourism').scrollIntoView({behavior:'smooth'});
    else notify(`${action.charAt(0).toUpperCase()+action.slice(1)} section selected.`);
  });
});

const modal=document.getElementById('loginModal');
document.getElementById('loginBtn').addEventListener('click',()=>modal.classList.add('show'));
document.getElementById('modalClose').addEventListener('click',()=>modal.classList.remove('show'));
modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('show')});
document.getElementById('demoLogin').addEventListener('click',()=>{
  modal.classList.remove('show');
  notify('Demo login submitted. Connect your authentication API here.');
});

document.getElementById('helpBtn').addEventListener('click',()=>notify('Support demo: support@example.com'));
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('mainNav').classList.toggle('open'));
document.querySelectorAll('#mainNav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('mainNav').classList.remove('open')));
