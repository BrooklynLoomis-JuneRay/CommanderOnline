import '../styles/login.css';

export function Login() {
  const container = document.createElement('div');
  container.className = 'login-page';
  container.innerHTML = `
    <h2>Login</h2>
    <form id="login-form">
      <div class="form-group">
        <label for="username">Username</label>
        <input type="text" id="username" name="username" required>
      </div>
      <div class="form-group">
        <label for="password">Password</label>
        <input type="password" id="password" name="password" required>
      </div>
      <button type="submit">Login</button>
    </form>
    <p>Don't have an account? <a href="/CommanderOnline/signup" data-link>Sign up</a></p>
  `;

  const form = container.querySelector('#login-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    // Simple mock login
    window.history.pushState({}, '', '/CommanderOnline/dashboard');
    window.dispatchEvent(new Event('popstate'));
  });

  return container;
}
