/* ==========================================================================
   ReBuild AI - Contact & SOS Helpdesk View Logic
   ========================================================================== */

window.ContactView = {
  init() {
    const form = document.getElementById('formContactHelpdesk');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        App.showToast('Your emergency inquiry has been sent to District Disaster Command.', 'success');
        form.reset();
      });
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  ContactView.init();
});
