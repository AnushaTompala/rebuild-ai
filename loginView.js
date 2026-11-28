/* ==========================================================================
   ReBuild AI - Login & Role Switcher View Logic
   ========================================================================== */

window.LoginView = {
  init() {
    this.setupQuickLoginButtons();
    this.setupFormSubmit();
  },

  setupQuickLoginButtons() {
    const btnOfficer = document.getElementById('btnDemoLoginOfficer');
    const btnCitizen = document.getElementById('btnDemoLoginCitizen');

    if (btnOfficer) {
      btnOfficer.addEventListener('click', () => {
        App.state.currentRole = 'Disaster Officer';
        App.state.currentUser = { name: 'Officer V. Sharma', role: 'District Officer' };
        this.updateNavbarUserBadge();
        App.showToast('Logged in as Disaster Management Officer V. Sharma', 'success');
        App.navigateTo('dashboard');
      });
    }

    if (btnCitizen) {
      btnCitizen.addEventListener('click', () => {
        App.state.currentRole = 'Citizen';
        App.state.currentUser = { name: 'Rajesh Kumar', role: 'Citizen Reporter' };
        this.updateNavbarUserBadge();
        App.showToast('Logged in as Citizen Rajesh Kumar', 'success');
        App.navigateTo('report');
      });
    }
  },

  setupFormSubmit() {
    const form = document.getElementById('formLoginPortal');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const role = document.getElementById('loginRoleSelect').value;
        const email = document.getElementById('loginEmailInput').value;

        App.state.currentRole = role;
        App.state.currentUser = { name: email.split('@')[0] || 'User', role };
        this.updateNavbarUserBadge();

        App.showToast(`Authenticated as ${role}`, 'success');
        if (role === 'Citizen') {
          App.navigateTo('report');
        } else {
          App.navigateTo('dashboard');
        }
      });
    }
  },

  updateNavbarUserBadge() {
    const badge = document.getElementById('navUserBadge');
    if (badge) {
      badge.innerHTML = `<i class="fa-solid fa-user-shield"></i> <span>${App.state.currentRole}</span>`;
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  LoginView.init();
});
