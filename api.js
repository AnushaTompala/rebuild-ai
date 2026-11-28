/* ==========================================================================
   ReBuild AI - Backend API Client
   ========================================================================== */

const API = {
  baseUrl: window.location.origin,

  async analyzeReport(formData, customKey = null) {
    try {
      const headers = {};
      if (customKey) {
        headers['x-gemini-key'] = customKey;
      }

      let body;
      if (formData instanceof FormData) {
        body = formData;
      } else {
        body = JSON.stringify(formData);
        headers['Content-Type'] = 'application/json';
      }

      const res = await fetch(`${this.baseUrl}/api/analyze`, {
        method: 'POST',
        headers,
        body
      });

      return await res.json();
    } catch (err) {
      console.error('API Error analyzeReport:', err);
      return { success: false, error: 'Network error communicating with AI server.' };
    }
  },

  async getIncidents() {
    try {
      const res = await fetch(`${this.baseUrl}/api/incidents`);
      return await res.json();
    } catch (err) {
      console.error('API Error getIncidents:', err);
      return { success: false, incidents: [] };
    }
  },

  async getIncidentById(id) {
    try {
      const res = await fetch(`${this.baseUrl}/api/incidents/${id}`);
      return await res.json();
    } catch (err) {
      console.error('API Error getIncidentById:', err);
      return { success: false, incident: null };
    }
  },

  async createIncident(payload) {
    try {
      const res = await fetch(`${this.baseUrl}/api/incidents`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      return await res.json();
    } catch (err) {
      console.error('API Error createIncident:', err);
      return { success: false, error: 'Network error saving incident.' };
    }
  },

  async updateIncident(id, updates) {
    try {
      const res = await fetch(`${this.baseUrl}/api/incidents/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      return await res.json();
    } catch (err) {
      console.error('API Error updateIncident:', err);
      return { success: false, error: 'Failed to update incident.' };
    }
  },

  async getAnalytics() {
    try {
      const res = await fetch(`${this.baseUrl}/api/analytics`);
      return await res.json();
    } catch (err) {
      console.error('API Error getAnalytics:', err);
      return { success: false };
    }
  },

  async testGeminiKey(apiKey) {
    try {
      const res = await fetch(`${this.baseUrl}/api/settings/test-key`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey })
      });
      return await res.json();
    } catch (err) {
      return { success: false, message: 'Network error validating API key.' };
    }
  }
};
