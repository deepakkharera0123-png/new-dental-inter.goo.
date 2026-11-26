const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.filter.active')?.classList.remove('active');
  button.classList.add('active');
  const category = button.dataset.filter;
  document.querySelectorAll('.cards article').forEach(card => {
    card.hidden = category !== 'all' && card.dataset.category !== category;
  });
}));
document.querySelectorAll('.faq-list details').forEach(detail => detail.addEventListener('toggle', () => {
  if (!detail.open) return;
  document.querySelectorAll('.faq-list details').forEach(other => { if (other !== detail) other.open = false; });
}));
document.querySelector('#appointmentForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  document.querySelector('#formMessage').textContent = 'Thank you — the demo form has validated locally. Connect a secure enquiry service or practice-management system before using this for a real clinic.';
  form.reset();
});
