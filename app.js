const form = document.getElementById('profile-form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const role = String(data.get('role') || '').trim();
  const location = String(data.get('location') || '').trim();
  const level = String(data.get('experience') || '');
  document.getElementById('form-result').textContent =
    `Profile preview ready: ${role} · ${location} · ${level}. This demo does not save your details yet.`;
});
