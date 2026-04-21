import '../styles/landing.css';

export function Landing() {
  const container = document.createElement('div');
  container.className = 'landing-page';
  container.innerHTML = `
    <h1>Welcome to Commander Online</h1>
    <p>The ultimate platform for playing Commander with friends.</p>
    <div class="actions">
      <a href="/CommanderOnline/login" class="button" data-link>Get Started</a>
    </div>
  `;
  return container;
}
