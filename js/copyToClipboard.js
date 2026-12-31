export function copyEmail(){
    const buttons = document.querySelectorAll('.content-email-btn');
    if (!buttons.length){
        return;
    }

    const timers = new WeakMap();

    buttons.forEach((button) => {
        let timer = null;

        button.addEventListener('click', () => {
            const email = button.dataset.copy || button.textContent.trim();
            const status = button.parentElement?.querySelector('.copy-status');

            const setStatus = (message) => {
                if (!status) {
                    return;
                }

                status.textContent = message;
                clearTimeout(timer);
                timer = setTimeout(() => {
                    status.textContent = '';
                }, 1500);
            };

            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(email).then(
                    () => setStatus('Copied to clipboard'),
                    () => setStatus(copyFallback(email) ? 'Copied to clipboard' : 'Could not copy')
                );
            } else {
                setStatus(copyFallback(email) ? 'Copied to clipboard' : 'Could not copy');
            }
        });
    });
}
