const burger = document.querySelector('.header__burger');
const nav = document.querySelector('.header__navigation');
const body = document.body;

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    nav.classList.toggle('active');
    body.classList.toggle('lock');
});


// ------------------------------


const cookiePopup = document.getElementById("cookiePopup");
const acceptBtn = document.getElementById("acceptCookies");
const rejectBtn = document.getElementById("rejectCookies");

window.addEventListener("load", () => {
    if (!localStorage.getItem("cookiesAccepted")) {
        setTimeout(() => {
            cookiePopup.classList.add("show");
        }, 1000);
    }
});

acceptBtn.addEventListener("click", () => {
    localStorage.setItem("cookiesAccepted", "true");
    cookiePopup.classList.remove("show");
});

rejectBtn.addEventListener("click", () => {
    localStorage.setItem("cookiesAccepted", "false");
    cookiePopup.classList.remove("show");
});


// ----------------------------


const popup = document.getElementById("countryPopup");
const yesBtn = document.getElementById("countryYes");
const noBtn = document.getElementById("countryNo");

// показать попап при первой загрузке (если не выбран ранее)
window.addEventListener("load", () => {
    if (!localStorage.getItem("countryConfirmed")) {
        setTimeout(() => {
            popup.classList.add("show");
        }, 0);
    }
});

yesBtn.addEventListener("click", () => {
    localStorage.setItem("countryConfirmed", "yes");
    popup.classList.remove("show");
});

noBtn.addEventListener("click", () => {
    localStorage.setItem("countryConfirmed", "no");
    window.location.href = "https://google.com"; // можно заменить на редирект
});