(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(){let e=document.createElement(`div`);return e.className=`landing-page`,e.innerHTML=`
    <h1>Welcome to Commander Online</h1>
    <p>The ultimate platform for playing Commander with friends.</p>
    <div class="actions">
      <a href="/CommanderOnline/login" class="button" data-link>Get Started</a>
    </div>
  `,e}function t(){let e=document.createElement(`div`);return e.className=`login-page`,e.innerHTML=`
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
  `,e.querySelector(`#login-form`)?.addEventListener(`submit`,e=>{e.preventDefault(),window.history.pushState({},``,`/CommanderOnline/dashboard`),window.dispatchEvent(new Event(`popstate`))}),e}function n(){let e=document.createElement(`nav`);return e.className=`navbar`,e.innerHTML=`
    <div class="nav-brand">Commander Online</div>
    <ul class="nav-links">
      <li><a href="/CommanderOnline/decks" data-link>Decks</a></li>
      <li><a href="/CommanderOnline/create-game" data-link>Create Game</a></li>
      <li><a href="/CommanderOnline/find-game" data-link>Find Game</a></li>
    </ul>
  `,e}function r(){let e=document.createElement(`div`);e.className=`dashboard-page`;let t=n();e.appendChild(t);let r=document.createElement(`div`);return r.className=`dashboard-content`,r.style.marginTop=`80px`,r.innerHTML=`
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
  `,e.appendChild(r),e}var i=`/CommanderOnline`,a={[`${i}/`]:e,[`${i}/login`]:t,[`${i}/dashboard`]:r,[`${i}/decks`]:r,[`${i}/create-game`]:r,[`${i}/find-game`]:r};function o(){let t=document.getElementById(`app`),n=()=>{let n=window.location.pathname;n===i&&(n=`${i}/`,window.history.replaceState({},``,n));let r=a[n]||e;t&&(t.innerHTML=``,t.appendChild(r()))};window.addEventListener(`click`,e=>{let t=e.target;if(t.matches(`[data-link]`)){e.preventDefault();let r=t.getAttribute(`href`);r&&(window.history.pushState({},``,r),n())}}),window.addEventListener(`popstate`,n),n()}document.addEventListener(`DOMContentLoaded`,()=>{o()});