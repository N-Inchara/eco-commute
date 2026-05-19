document.addEventListener("DOMContentLoaded", () => {
  const navbarHTML = `
    <nav>
      <a href="index.html" class="logo">🌿 EcoCommute</a>
      <ul class="nav-links">
        <li><a href="index.html">Home</a></li>
        <li><a href="profile.html">Profile</a></li>
        <li><a href="commute.html">Commute</a></li>
        <li><a href="map.html">Map</a></li>
        <li><a href="carpool.html">Carpool</a></li>
        <li><a href="rewards.html">Rewards</a></li>
        <li><a href="history.html">History</a></li>
        <li><a href="dashboard.html">Dashboard</a></li>
        <li><a href="#" id="logoutBtn">Logout</a></li>
      </ul>
    </nav>
  `;
  document.body.insertAdjacentHTML('afterbegin', navbarHTML);

  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('empId');
      window.location.href = 'index.html';
    });
  }
});
