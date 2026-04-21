import { Navbar } from '../components/Navbar';
import '../styles/dashboard.css';

export function Dashboard() {
  const container = document.createElement('div');
  container.className = 'dashboard-page';
  
  const navbar = Navbar();
  container.appendChild(navbar);

  const content = document.createElement('div');
  content.className = 'dashboard-content';
  content.style.marginTop = '80px'; // Account for fixed navbar
  content.innerHTML = `
    <h2>Dashboard</h2>
    <p>Welcome to your commander hub.</p>
    <div class="stats">
      <div class="stat-card">
        <h3>Active Games</h3>
        <p>0</p>
      </div>
      <div class="stat-card">
        <h3>Your Decks</h3>
        <p>0</p>
      </div>
    </div>
  `;
  container.appendChild(content);

  return container;
}
