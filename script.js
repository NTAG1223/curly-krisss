const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');

menuToggle.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  menuToggle.setAttribute('aria-label', isExpanded ? 'Открыть меню' : 'Закрыть меню');
  mainNav.classList.toggle('is-open', !isExpanded);
});

mainNav.addEventListener('click', (event) => {
  if (event.target.closest('a, .booking-trigger')) {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Открыть меню');
    mainNav.classList.remove('is-open');
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();

const bookingDialog = document.querySelector('.booking-dialog');
const bookingForm = document.querySelector('.booking-form');
const dateInput = bookingForm.elements.date;
const today = new Date();
const localToday = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, '0'),
  String(today.getDate()).padStart(2, '0'),
].join('-');

dateInput.min = localToday;

document.querySelectorAll('.booking-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => bookingDialog.showModal());
});

bookingDialog.querySelector('.dialog-close').addEventListener('click', () => {
  bookingDialog.close();
});

bookingDialog.addEventListener('click', (event) => {
  if (event.target === bookingDialog) {
    bookingDialog.close();
  }
});

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(bookingForm);
  const [year, month, day] = formData.get('date').split('-');
  const message = [
    'Здравствуйте! Хочу записаться в Curly Krisss.',
    `Услуга: ${formData.get('service')}`,
    `Дата: ${day}.${month}.${year}`,
    `Время: ${formData.get('time')}`,
    formData.get('name') && `Имя: ${formData.get('name')}`,
    formData.get('note') && `Комментарий: ${formData.get('note')}`,
  ].filter(Boolean).join('\n');
  const whatsappUrl = `https://wa.me/77055218956?text=${encodeURIComponent(message)}`;
  window.location.href = whatsappUrl;
});
