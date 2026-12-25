// js/app.js

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Tab Switching
  const tabs = document.querySelectorAll('.tool-tab');
  const panels = document.querySelectorAll('.tab-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active state from all
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      // Add active state to clicked tab and corresponding panel
      tab.classList.add('active');
      const targetId = tab.getAttribute('data-target');
      document.getElementById(targetId).classList.add('active');
    });
  });

  // 2. Initialize UI Modules (They will attach their own event listeners)
  // We use dynamic imports or assume they are loaded via script tags in HTML
  if (typeof initPlannerUI === 'function') {
    initPlannerUI();
  }
  if (typeof initEnvironmentUI === 'function') {
    initEnvironmentUI();
  }
  if (typeof initQualityUI === 'function') {
    initQualityUI();
  }
  if (typeof initHygieneUI === 'function') {
    initHygieneUI();
  }
  if (typeof initBatchUI === 'function') {
    initBatchUI();
  }
});
