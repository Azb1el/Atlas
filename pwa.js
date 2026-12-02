(() => {
  const installButton = document.getElementById('pwa-install-btn');
  let deferredPrompt = null;
  const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const showInstallButton = () => { if (installButton && !isStandalone()) installButton.classList.remove('hidden'); };
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch((err) => console.warn('PWA worker:', err)));
  }
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault(); deferredPrompt = event; showInstallButton();
  });
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    if (installButton) installButton.classList.add('hidden');
    if (typeof showToast === 'function') showToast('Atlas установлен на устройство');
  });
  if (installButton) {
    installButton.addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
      } else if (/iphone|ipad|ipod/i.test(navigator.userAgent)) {
        alert('Чтобы установить Atlas на iPhone или iPad: откройте меню «Поделиться» в Safari и выберите «На экран Домой».');
      } else {
        alert('Откройте Atlas через HTTPS или localhost в поддерживаемом браузере. В меню браузера выберите «Установить приложение».');
      }
    });
    if (!isStandalone()) showInstallButton();
  }
  // In-app editor tab navigation for narrow screens.
  document.querySelectorAll('[data-mobile-editor-tab]').forEach((button) => {
    button.addEventListener('click', () => {
      const workspace = document.getElementById('editor-workspace');
      if (workspace) workspace.dataset.mobileTab = button.dataset.mobileEditorTab;
      document.querySelectorAll('[data-mobile-editor-tab]').forEach((b) => {
        const active = b === button;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    });
  });
  // Improve safe-area handling and remember PWA launch state.
  document.documentElement.classList.toggle('is-standalone', isStandalone());
})();
