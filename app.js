const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

function initSite(){
  const menu=$('.menu-btn'), nav=$('.nav');
  if(menu&&nav) menu.addEventListener('click',()=>nav.classList.toggle('open'));

  const search=$('#lessonSearch');
  if(search) search.addEventListener('input',()=>{
    $$('[data-search]').forEach(row=>{
      row.hidden=!row.dataset.search.toLowerCase().includes(search.value.toLowerCase());
    });
  });

  $$('.answer').forEach(btn=>btn.addEventListener('click',()=>{
    const group=btn.closest('.quiz');
    $$('.answer',group).forEach(x=>x.classList.remove('correct','wrong'));
    const ok=btn.dataset.correct==='true';
    btn.classList.add(ok?'correct':'wrong');
    const feedback=$('.feedback',group);
    if(feedback) feedback.textContent=ok
      ? 'Верно! Вы прошли тест.'
      : 'Неверно. Попробуйте ещё раз.';
  }));

  /* ===== Форма обратной связи ===== */
  const form = $('#feedbackForm');
  if (form) {
    const status = $('#fbStatus');

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = $('#fbName').value.trim();
      const email = $('#fbEmail').value.trim();
      const message = $('#fbMessage').value.trim();

      if (!name || !email || !message) {
        status.textContent = 'Заполните имя, email и сообщение.';
        status.className = 'form-status error';
        return;
      }

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailOk) {
        status.textContent = 'Проверьте адрес электронной почты.';
        status.className = 'form-status error';
        return;
      }

      // Здесь можно отправить данные на сервер (fetch).
      // Пока — имитация успешной отправки.
      status.textContent = 'Спасибо! Ваше сообщение отправлено.';
      status.className = 'form-status success';
      form.reset();
    });
  }
}

document.addEventListener('DOMContentLoaded', initSite);