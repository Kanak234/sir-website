
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Demo enquiry form: store to localStorage and show a toast-like alert
const form = document.getElementById('enquiryForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const list = JSON.parse(localStorage.getItem('enquiries') || '[]');
    list.push({ ...data, time: new Date().toISOString() });
    localStorage.setItem('enquiries', JSON.stringify(list));
    form.reset();
    alert('Thanks! Your enquiry has been saved locally on this device.');
  });
}
