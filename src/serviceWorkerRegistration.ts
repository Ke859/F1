// Service Worker Registration for F1 Ultimate Widget PWA
// Supports offline functionality and API caching

export function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('Service Worker registrado:', registration);
          // Update available for offline use
          if ('periodicSync' in registration) {
            console.log('Periodic Sync disponible');
          }
        })
        .catch((error) => {
          console.log('Error al registrar Service Worker:', error);
        });
    });
  }
}

export function unregisterServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then((registrations) => {
      registrations.forEach((registration) => {
        registration.unregister();
      });
    });
  }
}