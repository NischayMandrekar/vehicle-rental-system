document.addEventListener('DOMContentLoaded', async () => {
  const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const publicPages = new Set(['index.html', 'vehicle-details.html', 'login.html', 'signup.html']);
  const auth = await apiRequest('api/auth/me.php');
  const isLoggedIn = auth.ok && textOf(auth.xml, 'is_logged_in') === 'true';
  if (!publicPages.has(currentPage) && !isLoggedIn) {
    window.location.replace(`login.html?next=${encodeURIComponent(currentPage)}`);
    return;
  }
  document.querySelectorAll('.nav-logout').forEach((link) => {
    link.addEventListener('click', async (event) => {
      event.preventDefault();
      await apiRequest('api/auth/logout.php', { method: 'POST' });
      window.location.href = 'login.html';
    });
  });
});
