/* ==========================================================================
   ReBuild AI - Analytics & Chart.js Visualizations
   ========================================================================== */

const AnalyticsCharts = {
  severityChart: null,
  disasterTypeChart: null,
  trendChart: null,

  init(data) {
    if (!window.Chart) {
      console.warn('Chart.js library not loaded yet.');
      return;
    }

    this.renderSeverityChart(data.priorityCounts);
    this.renderDisasterTypeChart(data.disasterTypeCounts);
    this.renderTrendChart();
  },

  renderSeverityChart(priorityCounts = { Critical: 3, High: 4, Medium: 2, Low: 1 }) {
    const ctx = document.getElementById('chartSeverity');
    if (!ctx) return;

    if (this.severityChart) {
      this.severityChart.destroy();
    }

    this.severityChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Critical', 'High', 'Medium', 'Low'],
        datasets: [{
          data: [
            priorityCounts.Critical || 0,
            priorityCounts.High || 0,
            priorityCounts.Medium || 0,
            priorityCounts.Low || 0
          ],
          backgroundColor: ['#ef4444', '#f97316', '#eab308', '#10b981'],
          borderWidth: 0,
          hoverOffset: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: '#94a3b8', font: { family: 'Poppins', size: 12 } }
          }
        },
        cutout: '70%'
      }
    });
  },

  renderDisasterTypeChart(disasterTypeCounts = {}) {
    const ctx = document.getElementById('chartDisasterType');
    if (!ctx) return;

    if (this.disasterTypeChart) {
      this.disasterTypeChart.destroy();
    }

    const labels = Object.keys(disasterTypeCounts).length ? Object.keys(disasterTypeCounts) : ['Flood', 'Landslide', 'Cyclone', 'Bridge Collapse', 'Hospital Damage', 'Electric Pole'];
    const dataValues = Object.keys(disasterTypeCounts).length ? Object.values(disasterTypeCounts) : [14, 8, 11, 5, 4, 9];

    this.disasterTypeChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'Incidents Count',
          data: dataValues,
          backgroundColor: 'rgba(56, 189, 248, 0.7)',
          borderColor: '#38bdf8',
          borderWidth: 1,
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: { ticks: { color: '#94a3b8' }, grid: { display: false } },
          y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255, 255, 255, 0.05)' } }
        }
      }
    });
  },

  renderTrendChart() {
    const ctx = document.getElementById('chartTrend');
    if (!ctx) return;

    if (this.trendChart) {
      this.trendChart.destroy();
    }

    this.trendChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', 'Now'],
        datasets: [
          {
            label: 'Incidents Reported',
            data: [4, 7, 18, 26, 15, 9, 12],
            borderColor: '#ef4444',
            backgroundColor: 'rgba(239, 68, 68, 0.15)',
            fill: true,
            tension: 0.4
          },
          {
            label: 'Teams Dispatched & Resolved',
            data: [2, 5, 14, 22, 18, 11, 10],
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.15)',
            fill: true,
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: { color: '#94a3b8', font: { family: 'Poppins' } }
          }
        },
        scales: {
          x: { ticks: { color: '#94a3b8' }, grid: { display: false } },
          y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255, 255, 255, 0.05)' } }
        }
      }
    });
  }
};
