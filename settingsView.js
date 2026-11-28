/* ==========================================================================
   ReBuild AI - Settings Page View Logic
   ========================================================================== */

window.SettingsView = {
  render() {
    this.setupKeyTester();
  },

  setupKeyTester() {
    const btnTest = document.getElementById('btnTestGeminiKey');
    const inputKey = document.getElementById('inputGeminiApiKey');
    const statusBadge = document.getElementById('keyStatusBadge');

    if (!btnTest || !inputKey) return;

    btnTest.addEventListener('click', async () => {
      const apiKey = inputKey.value.trim();
      if (!apiKey) {
        App.showToast('Please enter a Gemini API Key to test.', 'error');
        return;
      }

      btnTest.disabled = true;
      btnTest.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Testing API Key...';
      if (statusBadge) statusBadge.className = 'badge status-pending';

      const res = await API.testGeminiKey(apiKey);

      btnTest.disabled = false;
      btnTest.innerHTML = '<i class="fa-solid fa-vial"></i> Test & Save Key';

      if (res && res.success) {
        App.showToast(res.message, 'success');
        if (statusBadge) {
          statusBadge.className = 'badge status-resolved';
          statusBadge.innerHTML = '<i class="fa-solid fa-circle-check"></i> Connected & Active';
        }
      } else {
        App.showToast(res.message || 'API Key Validation Failed.', 'error');
        if (statusBadge) {
          statusBadge.className = 'badge status-pending';
          statusBadge.innerHTML = '<i class="fa-solid fa-circle-xmark"></i> Validation Error';
        }
      }
    });
  }
};
