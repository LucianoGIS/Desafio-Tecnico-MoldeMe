document.addEventListener('DOMContentLoaded', () => {
    const cookiePopup = document.getElementById('cookie-popup');
    const acceptButton = document.getElementById('accept-cookies-btn');

    // Mostrar o popup
    const showCookiePopup = () => {
        // Adiciona a classe 'show' após um pequeno atraso para a animação funcionar
        setTimeout(() => {
            cookiePopup.classList.add('show');
        }, 500); // Meio segundo de delay
    };

    // Esconder o popup e salvar o consentimento
    const hideCookiePopup = () => {
        cookiePopup.classList.remove('show');
        // Salva a informação no localStorage para não mostrar novamente
        localStorage.setItem('cookieConsent', 'true');
    };

    // Adiciona o evento de clique ao botão de aceitar
    acceptButton.addEventListener('click', hideCookiePopup);

    // Verifica se o consentimento já foi dado
    if (!localStorage.getItem('cookieConsent')) {
        showCookiePopup();
    }
});