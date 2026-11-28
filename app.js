/* ==========================================================================
   ReBuild AI - Master Application Controller & Router
   ========================================================================== */

const App = {
  state: {
    currentRole: 'Disaster Officer', // 'Citizen' | 'Disaster Officer' | 'NGO Lead'
    currentUser: { name: 'Officer V. Sharma', role: 'District Officer' },
    activeIncidentId: null,
    lastAnalysisResult: null,
    incidents: [],
    theme: 'dark'
  },

  init() {
    this.setupRouter();
    this.setupThemeToggle();
    this.setupGlobalEvents();
    this.loadInitialIncidents();
  },

  async loadInitialIncidents() {
    const res = await API.getIncidents();
    if (res && res.incidents) {
      this.state.incidents = res.incidents;
    }
  },

  // Hash-based single-page application router
  setupRouter() {
    const handleRoute = () => {
      let hash = window.location.hash.replace('#', '') || 'landing';
      
      // Separate view name and params if any (e.g. #incident-details?id=INC-2026-0981)
      const [viewName, queryString] = hash.split('?');

      if (queryString) {
        const urlParams = new URLSearchParams(queryString);
        if (urlParams.has('id')) {
          this.state.activeIncidentId = urlParams.get('id');
        }
      }

      this.navigateTo(viewName, false);
    };

    window.addEventListener('hashchange', handleRoute);
    handleRoute();
  },

  navigateTo(viewName, updateHash = true) {
    const targetView = document.getElementById(`view-${viewName}`);
    if (!targetView) {
      viewName = 'landing';
    }

    // Hide all views & deactivate nav links
    document.querySelectorAll('.page-view').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active'));

    // Show active view
    const activeViewEl = document.getElementById(`view-${viewName}`);
    if (activeViewEl) {
      activeViewEl.classList.add('active');
    }

    // Highlight nav link
    const navLinkEl = document.querySelector(`.nav-link[href="#${viewName}"]`);
    if (navLinkEl) {
      navLinkEl.classList.add('active');
    }

    if (updateHash) {
      window.location.hash = viewName;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    // View initialization lifecycle callbacks
    this.onViewLoaded(viewName);
  },

  onViewLoaded(viewName) {
    switch (viewName) {
      case 'dashboard':
        if (window.DashboardView) window.DashboardView.render();
        break;
      case 'incident-details':
        if (window.IncidentView) window.IncidentView.render(this.state.activeIncidentId);
        break;
      case 'analytics':
        if (window.AnalyticsView) window.AnalyticsView.render();
        break;
      case 'analysis':
        if (window.AnalysisView) window.AnalysisView.render(this.state.lastAnalysisResult);
        break;
      case 'settings':
        if (window.SettingsView) window.SettingsView.render();
        break;
      default:
        break;
    }
  },

  setupThemeToggle() {
    const themeBtn = document.getElementById('btnThemeToggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        this.state.theme = this.state.theme === 'dark' ? 'light' : 'dark';
        if (this.state.theme === 'light') {
          document.body.classList.add('light-mode');
          themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
        } else {
          document.body.classList.remove('light-mode');
          themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        }
      });
    }
  },

  setupGlobalEvents() {
    // SOS Emergency Button listener
    const sosBtn = document.getElementById('btnSOSAlert');
    if (sosBtn) {
      sosBtn.addEventListener('click', () => {
        const modal = document.getElementById('modalSOS');
        if (modal) modal.classList.add('active');
      });
    }

    const closeSos = document.getElementById('btnCloseSOS');
    if (closeSos) {
      closeSos.addEventListener('click', () => {
        const modal = document.getElementById('modalSOS');
        if (modal) modal.classList.remove('active');
      });
    }
  },

  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let iconClass = 'fa-circle-info';
    if (type === 'success') iconClass = 'fa-circle-check';
    if (type === 'error') iconClass = 'fa-triangle-exclamation';

    toast.innerHTML = `<i class="fa-solid ${iconClass}"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
