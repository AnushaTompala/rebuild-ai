/* ==========================================================================
   ReBuild AI - Analytics Dashboard View Logic
   ========================================================================== */

window.AnalyticsView = {
  async render() {
    const res = await API.getAnalytics();
    if (!res || !res.success) return;

    // Render numbers
    const elTotal = document.getElementById('analyticsTotalIncidents');
    const elAvgTime = document.getElementById('analyticsAvgResponseTime');
    const elTeams = document.getElementById('analyticsTeamsActive');
    const elResources = document.getElementById('analyticsResourcesDeployed');

    if (elTotal) elTotal.innerText = res.total || 0;
    if (elAvgTime) elAvgTime.innerText = `${res.avgResponseTimeMinutes || 18} mins`;
    if (elTeams) elTeams.innerText = res.teamsActive || 14;
    if (elResources) elResources.innerText = res.resourcesDeployed || 145;

    // Render Chart.js graphs
    if (window.AnalyticsCharts) {
      window.AnalyticsCharts.init(res);
    }

    this.renderDistrictTable(res.districtCounts || {});
  },

  renderDistrictTable(districtCounts) {
    const container = document.getElementById('analyticsDistrictTable');
    if (!container) return;

    const districts = Object.keys(districtCounts);
    if (!districts.length) {
      container.innerHTML = '<tr><td colspan="3" class="text-center">No district data recorded.</td></tr>';
      return;
    }

    container.innerHTML = districts.map(dist => {
      const count = districtCounts[dist];
      let riskBadge = '<span class="badge badge-medium">🟡 Medium</span>';
      if (count > 3) riskBadge = '<span class="badge badge-critical">🔴 Critical Hotspot</span>';
      else if (count > 1) riskBadge = '<span class="badge badge-high">🟠 High Risk</span>';

      return `
        <tr>
          <td><strong>${dist}</strong></td>
          <td>${count} Incidents</td>
          <td>${riskBadge}</td>
        </tr>
      `;
    }).join('');
  }
};
