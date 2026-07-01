document.addEventListener('DOMContentLoaded', () => {
  // Переключение активной вкладки в меню
  const navLinks = document.querySelectorAll('.main-nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Простая валидация и имитация отправки формы
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.btn-submit');
    const originalText = btn.textContent;

    btn.textContent = 'отправляется...';
    btn.disabled = true;

    setTimeout(() => {
      alert('Спасибо! Ваше сообщение отправлено.');
      form.reset();
      btn.textContent = originalText;
      btn.disabled = false;
    }, 1500);
  });
});
