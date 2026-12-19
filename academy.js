// Training Academy: plan buttons pre-select a program, and the enrollment form submits to Netlify Forms.
(function () {
  const form = document.getElementById('enroll-form');
  const programSelect = document.getElementById('program');
  const result = document.getElementById('enroll-result');
  if (!form) return;

  document.querySelectorAll('[data-plan]').forEach((button) => {
    button.addEventListener('click', () => {
      programSelect.value = button.dataset.plan;
      document.getElementById('enroll').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => form.querySelector('input[name="name"]').focus({ preventScroll: true }), 500);
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    result.className = 'ac-result';
    result.textContent = 'Sending your enrollment request…';
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!response.ok) throw new Error('Request failed with status ' + response.status);
      const name = String(new FormData(form).get('name') || '').trim().split(' ')[0];
      form.reset();
      result.className = 'ac-result ok';
      result.textContent = `Thank you${name ? ', ' + name : ''}! Your enrollment request has been received. Our admissions team will contact you shortly to confirm your batch.`;
    } catch (error) {
      result.className = 'ac-result err';
      result.textContent = 'Sorry, your request could not be sent. Please check your connection and try again.';
    } finally {
      button.disabled = false;
    }
  });
})();
