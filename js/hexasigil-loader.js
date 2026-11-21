// The static logo and professional content remain usable while the 3D module loads.
const host = document.getElementById('viewer');
if (host) {
    let requested = false;
    const load = () => {
        if (requested) return;
        requested = true;
        import('./hexasigil-preview.js').catch(() => {
            document.getElementById('status').textContent = 'Vista 3D no disponible. Se muestra el logo estático.';
        });
    };
    const schedule = () => 'requestIdleCallback' in window
        ? requestIdleCallback(load, { timeout: 1500 }) : setTimeout(load, 300);
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            if (entries.some(entry => entry.isIntersecting)) {
                observer.disconnect();
                schedule();
            }
        }, { rootMargin: '100px' });
        observer.observe(host);
    } else schedule();
}
