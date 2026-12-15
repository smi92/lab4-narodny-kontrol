if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(() => console.log('Service Worker зарегистрирован'))
            .catch(err => console.error('Ошибка SW:', err));
    });
}

let deferredPrompt;
const installBtn = document.createElement('button');
installBtn.textContent = 'Установить приложение';
installBtn.style.cssText = 'position:fixed;bottom:75px;left:50%;transform:translateX(-50%);padding:10px 18px;background:#1c5d99;color:#fff;border:none;border-radius:6px;z-index:100;font-size:13px;box-shadow:0 2px 8px rgba(0,0,0,0.3);';
installBtn.style.display = 'none';
document.body.appendChild(installBtn);

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.style.display = 'block';
});

installBtn.addEventListener('click', async () => {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
        installBtn.style.display = 'none';
    }
});