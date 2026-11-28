/* ==========================================================================
   ReBuild AI - Incident Details Page View Logic
   Full Multi-Dimensional AI Assessment & PDF Export
   ========================================================================== */

window.IncidentView = {
  async render(incidentId) {
    const container = document.getElementById('incidentDetailsContainer');
    if (!container) return;

    if (!incidentId) {
      container.innerHTML = `
        <div class="glass-card text-center" style="padding: 3rem;">
          <i class="fa-solid fa-file-circle-exclamation" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 1rem;"></i>
          <h3>No Incident Selected</h3>
          <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">Select an incident from the Authority Dashboard to view details.</p>
          <a href="#dashboard" class="btn btn-primary"><i class="fa-solid fa-table-cells"></i> Open Authority Dashboard</a>
        </div>
      `;
      return;
    }

    const res = await API.getIncidentById(incidentId);
    if (!res || !res.success || !res.incident) {
      container.innerHTML = `
        <div class="glass-card text-center" style="padding: 3rem;">
          <i class="fa-solid fa-triangle-exclamation" style="font-size: 3rem; color: #ef4444; margin-bottom: 1rem;"></i>
          <h3>Incident #${incidentId} Not Found</h3>
          <a href="#dashboard" class="btn btn-primary" style="margin-top: 1rem;">Return to Dashboard</a>
        </div>
      `;
      return;
    }

    const inc = res.incident;
    const ai = inc.aiAnalysis || {};
    const prio = (ai.priority || 'High').toLowerCase();

    let priorityBadgeHtml = '<span class="badge badge-high">🟠 High Priority</span>';
    if (prio === 'critical') priorityBadgeHtml = '<span class="badge badge-critical">🔴 Critical Priority</span>';
    else if (prio === 'medium') priorityBadgeHtml = '<span class="badge badge-medium">🟡 Medium Priority</span>';
    else if (prio === 'low') priorityBadgeHtml = '<span class="badge badge-low">🟢 Low Priority</span>';

    const timestampStr = inc.timestamp ? new Date(inc.timestamp).toLocaleString() : new Date().toLocaleString();
    const latStr = ai.latitude ? ai.latitude.toFixed(4) : '11.6054° N';
    const lngStr = ai.longitude ? ai.longitude.toFixed(4) : '76.0830° E';

    container.innerHTML = `
      <!-- Top Action Bar -->
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">
        <div>
          <a href="#dashboard" style="color: var(--text-secondary); text-decoration: none; font-size: 0.9rem;">
            <i class="fa-solid fa-arrow-left"></i> Back to Authority Dashboard
          </a>
          <h2 style="font-size: 2rem; font-weight: 700; margin-top: 0.35rem;">
            ${inc.id} - ${inc.disasterType}
          </h2>
          <p style="color: var(--text-secondary); font-size: 0.9rem;">
            <i class="fa-solid fa-location-dot" style="color: var(--accent-cyan);"></i> ${inc.location || `${inc.district}, ${inc.state}`} | Coordinates: ${latStr}, ${lngStr}
          </p>
        </div>

        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <button id="btnAssignModal" class="btn btn-secondary">
            <i class="fa-solid fa-user-gear"></i> Assign Team / Status
          </button>
          <button id="btnExportPDF" class="btn btn-primary">
            <i class="fa-solid fa-file-pdf"></i> Download AI Report (PDF)
          </button>
        </div>
      </div>

      <!-- Incident Main Layout Grid -->
      <div class="incident-details-grid">
        <!-- Left Side: Image & Detailed AI Breakdown -->
        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
          <div class="glass-card" style="padding: 0; overflow: hidden; position: relative;">
            <img src="${inc.imageUrl}" alt="${inc.disasterType}" style="width: 100%; max-height: 400px; object-fit: cover; display: block;" />
            <div style="position: absolute; top: 16px; left: 16px; display: flex; gap: 8px;">
              ${priorityBadgeHtml}
              <span class="badge status-${(inc.status || 'Pending').toLowerCase().replace(' ', '-')}">${inc.status}</span>
            </div>
          </div>

          <div class="glass-card">
            <h3 style="font-size: 1.2rem; margin-bottom: 1rem; color: var(--accent-cyan); display: flex; align-items: center; gap: 0.5rem;">
              <i class="fa-solid fa-robot"></i> Gemini AI Multimodal Assessment
            </h3>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.25rem;">
              <div>
                <strong style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;">Confidence Score</strong>
                <p style="font-size: 1.1rem; font-weight: 700; color: var(--text-primary);">${ai.confidence || 96}%</p>
              </div>
              <div>
                <strong style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;">Assigned Response Team</strong>
                <p style="font-size: 1.1rem; font-weight: 700; color: var(--accent-cyan);">${inc.assignedTeam || 'Unassigned'}</p>
              </div>
            </div>

            <div style="margin-bottom: 1rem;">
              <strong style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;">Infrastructure Damage</strong>
              <p style="font-size: 0.95rem; font-weight: 500; margin-top: 0.2rem;">${ai.affectedInfrastructure || 'N/A'}</p>
            </div>

            <div style="margin-bottom: 1rem;">
              <strong style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;">Human Risk & Evacuation Urgency</strong>
              <p style="font-size: 0.95rem; font-weight: 500; color: #fca5a5; margin-top: 0.2rem;">${ai.humanRisk || 'N/A'}</p>
            </div>

            <div style="margin-bottom: 1rem;">
              <strong style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;">Environmental & Ecosystem Hazard</strong>
              <p style="font-size: 0.95rem; font-weight: 500; color: #6ee7b7; margin-top: 0.2rem;">${ai.environmentalRisk || 'N/A'}</p>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div>
                <strong style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;">Est. Economic Loss</strong>
                <p style="font-size: 1.05rem; font-weight: 700; color: #f59e0b;">${ai.estimatedEconomicLoss || '₹45 Lakhs'}</p>
              </div>
              <div>
                <strong style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;">Est. Recovery Period</strong>
                <p style="font-size: 1.05rem; font-weight: 700; color: var(--accent-purple);">${ai.estimatedRecoveryTime || '2 Weeks'}</p>
              </div>
            </div>
          </div>

          <!-- AI Reasoning Card -->
          <div class="glass-card" style="border-left: 4px solid var(--accent-indigo); background: rgba(99, 102, 241, 0.08);">
            <h4 style="color: #a5b4fc; margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
              <i class="fa-solid fa-lightbulb"></i> Why did AI recommend this?
            </h4>
            <p style="font-size: 0.95rem; color: var(--text-primary); line-height: 1.6;">
              "${ai.reason || 'AI evaluated structural collapse risk and traffic flow disruption to match specialized response teams.'}"
            </p>
          </div>

          <!-- Innovative Recommended Assets Card -->
          <div class="glass-card" style="border-color: var(--border-glow);">
            <h3 style="font-size: 1.1rem; margin-bottom: 1rem; color: #fff; display: flex; align-items: center; gap: 0.5rem;">
              <i class="fa-solid fa-boxes-stacked" style="color: var(--accent-cyan);"></i> Dynamic Asset Dispatch Matrix
            </h3>

            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.75rem; text-align: center; margin-bottom: 1rem;">
              <div style="background: var(--bg-input); padding: 0.75rem; border-radius: var(--radius-md);">
                <span style="font-size: 0.7rem; color: var(--text-muted);">Personnel</span>
                <p style="font-weight: 700; font-size: 0.95rem; color: var(--accent-blue);">${ai.estimatedWorkers || 20}</p>
              </div>
              <div style="background: var(--bg-input); padding: 0.75rem; border-radius: var(--radius-md);">
                <span style="font-size: 0.7rem; color: var(--text-muted);">Est. Response</span>
                <p style="font-weight: 700; font-size: 0.95rem; color: #10b981;">${ai.estimatedResponseTime || '15m'}</p>
              </div>
              <div style="background: var(--bg-input); padding: 0.75rem; border-radius: var(--radius-md);">
                <span style="font-size: 0.7rem; color: var(--text-muted);">Severity</span>
                <p style="font-weight: 700; font-size: 0.95rem; color: #ef4444;">${ai.severity || 'High'}</p>
              </div>
            </div>

            <div style="font-size: 0.875rem; margin-bottom: 0.5rem;">
              <strong style="color: var(--text-muted);">Vehicles Required:</strong> ${ai.estimatedVehicles || '2 Response Vans'}
            </div>
            <div style="font-size: 0.875rem;">
              <strong style="color: var(--text-muted);">Machinery & Tools:</strong> ${ai.requiredEquipment || 'Safety Ropes, Pumps'}
            </div>
          </div>
        </div>

        <!-- Right Side: Timeline & Officer Notepad -->
        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
          <!-- Timeline Card -->
          <div class="glass-card">
            <h3 style="font-size: 1.15rem; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
              <i class="fa-solid fa-clock-rotate-left" style="color: var(--accent-cyan);"></i> Incident Lifecycle Timeline
            </h3>

            <ul class="timeline-list">
              ${(inc.timeline || []).map(t => `
                <li class="timeline-item completed">
                  <div class="timeline-dot"><i class="fa-solid fa-check"></i></div>
                  <strong style="font-size: 0.9rem;">${t.status}</strong>
                  <div style="font-size: 0.75rem; color: var(--text-muted);">${new Date(t.time).toLocaleString()} - by ${t.by}</div>
                </li>
              `).join('')}
            </ul>
          </div>

          <!-- Officer Notepad -->
          <div class="glass-card">
            <h3 style="font-size: 1.15rem; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
              <i class="fa-solid fa-note-sticky" style="color: var(--accent-blue);"></i> Officer Dispatch Log & Notes
            </h3>

            <div class="notes-list" id="notesListContainer">
              ${(inc.officerNotes || []).length ? (inc.officerNotes || []).map(n => `
                <div class="note-item">
                  <div class="note-meta">
                    <strong>${n.author}</strong>
                    <span>${new Date(n.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <p>${n.text}</p>
                </div>
              `).join('') : '<p style="color: var(--text-muted); font-size: 0.85rem;">No officer notes recorded yet.</p>'}
            </div>

            <div style="margin-top: 1.25rem;">
              <textarea id="inputNewOfficerNote" class="form-control" rows="2" placeholder="Add officer operational log entry..."></textarea>
              <button id="btnAddNoteSubmit" class="btn btn-secondary btn-sm" style="margin-top: 0.5rem; width: 100%;">
                <i class="fa-solid fa-plus"></i> Add Entry
              </button>
            </div>
          </div>

          <!-- Citizen Reporter Box -->
          <div class="glass-card">
            <h4 style="font-size: 0.95rem; margin-bottom: 0.5rem; color: var(--text-muted);">Citizen Report Metadata</h4>
            <p style="font-size: 0.9rem;"><strong>Reporter:</strong> ${inc.reporter?.name || 'Citizen'} (${inc.reporter?.role || 'User'})</p>
            <p style="font-size: 0.9rem;"><strong>Contact:</strong> ${inc.reporter?.phone || 'Not Provided'}</p>
            <p style="font-size: 0.9rem;"><strong>Timestamp:</strong> ${timestampStr}</p>
            <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.5rem;">"${inc.description}"</p>
          </div>
        </div>
      </div>
    `;

    // Event handlers
    const btnAssign = document.getElementById('btnAssignModal');
    if (btnAssign) {
      btnAssign.addEventListener('click', () => {
        if (window.DashboardView) window.DashboardView.openQuickStatusModal(inc.id);
      });
    }

    const btnPDF = document.getElementById('btnExportPDF');
    if (btnPDF) {
      btnPDF.addEventListener('click', () => {
        window.print();
      });
    }

    const btnAddNote = document.getElementById('btnAddNoteSubmit');
    if (btnAddNote) {
      btnAddNote.addEventListener('click', async () => {
        const noteInput = document.getElementById('inputNewOfficerNote');
        const text = noteInput.value;
        if (!text.trim()) return;

        const resUpdate = await API.updateIncident(inc.id, {
          note: text,
          updatedBy: App.state.currentUser.name
        });

        if (resUpdate && resUpdate.success) {
          App.showToast('Note added to officer log.', 'success');
          this.render(inc.id);
        }
      });
    }
  }
};
