/* ==========================================================================
   ReBuild AI - Authority Dashboard View Logic
   Dynamic Dashboard Updates & Smart Metrics
   ========================================================================== */

window.DashboardView = {
  currentFilter: 'All',
  searchQuery: '',

  async render() {
    await App.loadInitialIncidents();
    await this.renderKPIs();
    this.renderIncidents();
    this.setupListeners();
  },

  async renderKPIs() {
    const res = await API.getAnalytics();
    if (!res || !res.success) return;

    const elTotal = document.getElementById('kpiTotal');
    const elCritical = document.getElementById('kpiCritical');
    const elAccuracy = document.getElementById('kpiAiAccuracy');
    const elActive = document.getElementById('kpiActiveTeams');
    const elResources = document.getElementById('kpiResourcesDeployed');

    if (elTotal) elTotal.innerText = res.total || 0;
    if (elCritical) elCritical.innerText = res.highPriorityCases || 0;
    if (elAccuracy) elAccuracy.innerText = `${res.avgAccuracy || 96}%`;
    if (elActive) elActive.innerText = res.teamsActive || 0;
    if (elResources) elResources.innerText = res.resourcesDeployed || 0;
  },

  renderIncidents() {
    const container = document.getElementById('dashboardIncidentsContainer');
    if (!container) return;

    let incidents = App.state.incidents || [];

    // Filter by priority / status
    if (this.currentFilter !== 'All') {
      incidents = incidents.filter(i => {
        const prio = (i.aiAnalysis?.priority || '').toLowerCase();
        const stat = (i.status || '').toLowerCase();
        const filt = this.currentFilter.toLowerCase();
        return prio === filt || stat === filt;
      });
    }

    // Filter by search query
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      incidents = incidents.filter(i => 
        (i.id || '').toLowerCase().includes(q) ||
        (i.disasterType || '').toLowerCase().includes(q) ||
        (i.district || '').toLowerCase().includes(q) ||
        (i.description || '').toLowerCase().includes(q)
      );
    }

    if (!incidents.length) {
      container.innerHTML = `
        <div class="glass-card text-center" style="grid-column: 1 / -1; padding: 3rem;">
          <i class="fa-solid fa-folder-open" style="font-size: 2.5rem; color: var(--text-muted); margin-bottom: 1rem;"></i>
          <h4>No matching disaster reports found</h4>
          <p style="color: var(--text-secondary); font-size: 0.9rem;">Try adjusting your filter parameters or search term.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = incidents.map(inc => {
      const ai = inc.aiAnalysis || {};
      const prio = (ai.priority || 'High').toLowerCase();
      const statusClass = (inc.status || 'Pending').toLowerCase().replace(' ', '-');

      let priorityBadgeHtml = '<span class="badge badge-high">🟠 High</span>';
      if (prio === 'critical') priorityBadgeHtml = '<span class="badge badge-critical">🔴 Critical</span>';
      else if (prio === 'medium') priorityBadgeHtml = '<span class="badge badge-medium">🟡 Medium</span>';
      else if (prio === 'low') priorityBadgeHtml = '<span class="badge badge-low">🟢 Low</span>';

      return `
        <div class="glass-card incident-card">
          <div style="position: relative;">
            <img src="${inc.imageUrl}" alt="${inc.disasterType}" class="incident-card-img" />
            <div style="position: absolute; top: 10px; left: 10px; display: flex; gap: 6px;">
              ${priorityBadgeHtml}
              <span class="badge badge-status status-${statusClass}">${inc.status}</span>
            </div>
            <div style="position: absolute; bottom: 10px; right: 10px;">
              <span class="badge" style="background: rgba(0,0,0,0.75); color: #fff;"><i class="fa-solid fa-clock"></i> ${ai.estimatedResponseTime || '15m'}</span>
            </div>
          </div>

          <div class="incident-card-body">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.4rem;">
              <span style="font-size: 0.75rem; color: var(--accent-cyan); font-weight: 600;">${inc.id}</span>
              <span style="font-size: 0.75rem; color: var(--text-muted);">${new Date(inc.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>

            <h3 class="incident-card-title">${inc.disasterType} in ${inc.district}</h3>
            <p class="incident-card-desc">${inc.description}</p>

            <div style="font-size: 0.8rem; background: var(--bg-input); padding: 0.5rem 0.75rem; border-radius: var(--radius-sm); margin-bottom: 1rem;">
              <strong style="color: var(--accent-cyan);"><i class="fa-solid fa-shield-halved"></i> Recommended:</strong> ${ai.recommendedTeam || 'SDRF Rescue'}
            </div>

            <div class="incident-card-footer">
              <button class="btn btn-secondary btn-sm btn-view-incident" data-id="${inc.id}">
                <i class="fa-solid fa-eye"></i> View Details
              </button>
              
              <div class="dropdown">
                <button class="btn btn-primary btn-sm btn-quick-status" data-id="${inc.id}">
                  Status <i class="fa-solid fa-chevron-down"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Attach card event handlers
    container.querySelectorAll('.btn-view-incident').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        App.state.activeIncidentId = id;
        window.location.hash = `incident-details?id=${id}`;
      });
    });

    container.querySelectorAll('.btn-quick-status').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        this.openQuickStatusModal(id);
      });
    });
  },

  setupListeners() {
    // Filter Pills
    document.querySelectorAll('.filter-pill').forEach(pill => {
      pill.addEventListener('click', (e) => {
        document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
        e.target.classList.add('active');
        this.currentFilter = e.target.getAttribute('data-filter') || 'All';
        this.renderIncidents();
      });
    });

    // Search Input
    const searchInput = document.getElementById('dashboardSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
        this.renderIncidents();
      });
    }
  },

  openQuickStatusModal(incidentId) {
    const inc = App.state.incidents.find(i => i.id === incidentId);
    if (!inc) return;

    const modal = document.getElementById('modalAssignTeam');
    if (!modal) return;

    document.getElementById('modalIncidentIdText').innerText = inc.id;
    document.getElementById('selectAssignTeam').value = inc.assignedTeam || 'NDRF Battalion 4';
    document.getElementById('selectUpdateStatus').value = inc.status || 'Pending';

    modal.classList.add('active');

    const btnSave = document.getElementById('btnSaveAssignment');
    const btnClose = document.getElementById('btnCloseAssignModal');

    const closeModal = () => modal.classList.remove('active');
    if (btnClose) btnClose.onclick = closeModal;

    if (btnSave) {
      btnSave.onclick = async () => {
        const newTeam = document.getElementById('selectAssignTeam').value;
        const newStatus = document.getElementById('selectUpdateStatus').value;
        const noteText = document.getElementById('inputOfficerNoteModal').value;

        const res = await API.updateIncident(incidentId, {
          assignedTeam: newTeam,
          status: newStatus,
          note: noteText,
          updatedBy: App.state.currentUser.name
        });

        if (res && res.success) {
          App.showToast(`Updated ${incidentId} status to ${newStatus}`, 'success');
          closeModal();
          this.render();
        } else {
          App.showToast('Failed to update incident.', 'error');
        }
      };
    }
  }
};
