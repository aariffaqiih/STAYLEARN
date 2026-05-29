document.addEventListener('DOMContentLoaded', function () {
  const toggleBtn = document.getElementById('toggle-password-btn');
  if (!toggleBtn) return;

  const passwordInput = document.getElementById('password');
  const iconEyeOff = document.getElementById('icon-eye-off');
  const iconEye = document.getElementById('icon-eye');

  toggleBtn.addEventListener('click', function () {
    if (passwordInput.type === 'password') {
      passwordInput.type = 'text';
      iconEyeOff.style.display = 'none';
      iconEye.style.display = 'block';
    } else {
      passwordInput.type = 'password';
      iconEyeOff.style.display = 'block';
      iconEye.style.display = 'none';
    }
  });
});