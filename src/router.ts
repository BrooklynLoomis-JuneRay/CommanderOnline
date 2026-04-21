import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';

const BASE_PATH = '/CommanderOnline';

const routes: Record<string, () => HTMLElement> = {
  [`${BASE_PATH}/`]: Landing,
  [`${BASE_PATH}/login`]: Login,
  [`${BASE_PATH}/dashboard`]: Dashboard,
  [`${BASE_PATH}/decks`]: Dashboard,
  [`${BASE_PATH}/create-game`]: Dashboard,
  [`${BASE_PATH}/find-game`]: Dashboard
};

export function initRouter() {
  const app = document.getElementById('app');

  const navigate = () => {
    let path = window.location.pathname;
    
    // Ensure path ends with slash if it's just the base path
    if (path === BASE_PATH) {
      path = `${BASE_PATH}/`;
      window.history.replaceState({}, '', path);
    }

    const render = routes[path] || Landing;
    
    if (app) {
      app.innerHTML = '';
      app.appendChild(render());
    }
  };

  // Handle navigation links
  window.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    if (target.matches('[data-link]')) {
      e.preventDefault();
      const href = (target as HTMLAnchorElement).getAttribute('href');
      if (href) {
        window.history.pushState({}, '', href);
        navigate();
      }
    }
  });

  // Handle back/forward
  window.addEventListener('popstate', navigate);

  // Initial load
  navigate();
}
