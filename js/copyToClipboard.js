export function copyEmail(){
    const buttons = document.querySelectorAll('.contact-email-btn');
    if (!buttons.length){
        return;
    }

    buttons.forEach((button) => {
        let hidetimer = null;
        let cleartimer = null;

        button.addEventListener('click', () => {
            const email = button.dataset.copy || button.textContent.trim();
            const status = button.parentElement?.querySelector('.copy-status');

            const setStatus = (message) => {
                if (!status) {
                    return;
                }

                clearTimeout(hidetimer);
                clearTimeout(cleartimer);

                status.textContent = message;
                status.classList.remove('is-visible');
                void status.offsetWidth; 
                status.classList.add('is-visible');

                hidetimer = setTimeout(() => {
                    status.classList.remove('is-visible');
                    cleartimer = setTimeout(() => {
                        status.textContent = '';
                    }, 300);
                }, 2500);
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

function copyFallback(text) {
    const input = document.createElement('input');
    input.value = text;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.left = '-9999px';
    document.body.appendChild(input);

    try{
        input.select();
        input.setSelectionRange(0, text.length);
        return document.execCommand('copy');
    }catch{
        return false;
    }finally{
        input.remove();
    }
}