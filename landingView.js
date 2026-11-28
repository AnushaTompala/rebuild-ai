/* ==========================================================================
   ReBuild AI - Landing Page View Logic
   Synchronized Live Metrics & Real-Time Dashboard Updates
   ========================================================================== */

window.LandingView = {
  async init() {
    await this.renderLiveMetrics();
  },

  async renderLiveMetrics() {
    const res = await API.getAnalytics();
    if (!res || !res.success) return;

    const elTotal = document.getElementById('homeStatTotal');
    const elHighPrio = document.getElementById('homeStatHighPriority');
    const elAccuracy = document.getElementById('homeStatAccuracy');
    const elResponseTime = document.getElementById('homeStatResponseTime');
    const elResources = document.getElementById('homeStatResources');
    const elTeams = document.getElementById('homeStatTeamsActive');

    if (elTotal) elTotal.innerText = res.total || 0;
    if (elHighPrio) elHighPrio.innerText = res.highPriorityCases || 0;
    if (elAccuracy) elAccuracy.innerText = `${res.avgAccuracy || 96}%`;
    if (elResponseTime) elResponseTime.innerText = `${res.avgResponseTimeMinutes || 18}m`;
    if (elResources) elResources.innerText = res.resourcesDeployed || 0;
    if (elTeams) elTeams.innerText = res.teamsActive || 0;
  }
};

document.addEventListener('DOMContentLoaded', () => {
  LandingView.init();
});
