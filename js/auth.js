document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  if (loginForm) {
    loginForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const res = await apiRequest('api/auth/login.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: serializeForm(new FormData(loginForm))
      });
      document.getElementById('loginSuccess').textContent = res.message;
      if (res.ok) {
        const next = new URLSearchParams(window.location.search).get('next') || 'index.html';
        window.location.href = next;
      }
    });
  }

  if (signupForm) {
    signupForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const password = document.getElementById('signupPassword').value;
      const confirmPassword = document.getElementById('signupConfirmPassword').value;
      if (password !== confirmPassword) {
        document.getElementById('signupConfirmPasswordError').textContent = 'Passwords do not match.';
        return;
      }
      const res = await apiRequest('api/auth/signup.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: serializeForm(new FormData(signupForm))
      });
      document.getElementById('signupSuccess').textContent = res.message;
      if (res.ok) window.location.href = 'index.html';
    });
  }
});
