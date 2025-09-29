document.addEventListener('DOMContentLoaded', () => {
    const popupCookie = document.getElementById('popup-cookie');
    const botaoAceitar = document.getElementById('botao-aceitar-cookies');

    const mostrarPopupCookie = () => {
        setTimeout(() => {
            popupCookie.classList.add('mostrar');
        }, 500);
    };

    const esconderPopupCookie = () => {
        popupCookie.classList.remove('mostrar');
        localStorage.setItem('consentimentoCookie', 'true');
    };

    botaoAceitar.addEventListener('click', esconderPopupCookie);

    if (!localStorage.getItem('consentimentoCookie')) {
        mostrarPopupCookie();
    }
});