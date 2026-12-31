const statusText = document.getElementById('status');
document.getElementById('micBtn').addEventListener('click', () => {
  statusText.textContent = 'Голосовое управление подключим на этапе 3';
});
document.getElementById('modelsBtn').addEventListener('click', () => document.getElementById('modelsDialog').showModal());
document.getElementById('settingsBtn').addEventListener('click', () => document.getElementById('settingsDialog').showModal());
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => document.getElementById(button.dataset.close).close()));
