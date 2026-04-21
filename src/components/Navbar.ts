export function Navbar() {
  const nav = document.createElement('nav');
  nav.className = 'navbar';
  nav.innerHTML = `
    <div class="nav-brand">Commander Online</div>
    <ul class="nav-links">
      <li><a href="/CommanderOnline/decks" data-link>Decks</a></li>
      <li><a href="/CommanderOnline/create-game" data-link>Create Game</a></li>
      <li><a href="/CommanderOnline/find-game" data-link>Find Game</a></li>
    </ul>
  `;
  return nav;
}
