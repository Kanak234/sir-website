// Mobile menu
function toggleMenu(){
  const nav = document.querySelector('.nav');
  if(!nav) return;
  nav.style.display = nav.style.display === 'flex' ? '' : 'flex';
  nav.style.flexDirection = 'column';
  nav.style.gap = '8px';
  nav.style.background = '#0b1220ee';
  nav.style.position = 'absolute';
  nav.style.top = '60px';
  nav.style.right = '4%';
  nav.style.padding = '12px';
  nav.style.border = '1px solid #ffffff22';
  nav.style.borderRadius = '12px';
}

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Reveal on scroll
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); }
  })
}, {threshold: .14});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Enquiry form demo: save to localStorage
document.getElementById('submitEnquiry').addEventListener('click', (ev)=>{
  ev.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const interest = document.getElementById('interest').value;
  if(!name || !email || !phone){ alert('Please fill all fields.'); return; }
  const record = {name, email, phone, interest, time: new Date().toISOString()};
  const list = JSON.parse(localStorage.getItem('rcc_enquiries')||'[]');
  list.push(record);
  localStorage.setItem('rcc_enquiries', JSON.stringify(list));
  alert('Thank you! We recorded your enquiry (demo).');
  document.getElementById('enquiry').close();
});
