const reasons = [
    "Bo masz piękny uśmiech",
    "Bo pięknie wyglądasz",
    "Bo pięknie pachniesz",
    "Bo jesteś przy mnie",
    "Bo poprawiasz mi humor",
    "Bo jesteś wyjątkowa",
    "Bo jesteś moim spokojem",
    "Bo jesteś zabawna",
    "Bo jesteś cudowna",
    "Bo jesteś moją ulubiona osobą",
    "Bo nawet cisza z Tobą jest fajna",
    "Bo jesteś zabawna bez wysiłku",
    "Bo masz cudowny głos",
    "Bo chce mi się dla Ciebie starać",
    "Bo jesteś inteligentna",
    "Bo jesteś ciepła w środku",
    "Bo lubię Twój śmiech",
    "Bo myślę o Tobie częściej niż powinienem",
    "Bo jesteś dla mnie ważna",
    "Bo lubię Twoje wiadomości",
    "Bo moge z toba rozmawiać",
    "Bo jesteś piękna w każdym sensie",
    "Bo jesteś moją motywacją",
    "Bo chce mi się do Ciebie pisać nawet bez powodu",
"Bo czuję się przy Tobie swobodnie",
"Bo jesteś moją ulubioną częścią dnia",
"Bo zawsze poprawiasz mi nastrój",
"Bo masz w sobie coś, co przyciąga",
"Bo lubię Twoje reakcje",
"Bo jesteś inna niż wszystkie",
"Bo potrafisz mnie uspokoić",
"Bo dobrze się przy Tobie czuję",
"Bo jesteś naturalna i nie udajesz",
"Bo lubię z Tobą spędzać czas",
"Bo jesteś dla mnie ważniejsza niż myślisz",
"Bo masz fajne poczucie humoru",
"Bo nawet zwykłe rozmowy z Tobą są wyjątkowe",
"Bo jesteś moim spokojem po ciężkim dniu",
"Bo sprawiasz, że się uśmiecham bez powodu",
"Bo chce mi się dla Ciebie bardziej starać",
"Bo jesteś osobą, do której wracam myślami",
"Bo lubię Twoją obecność",
"Bo jesteś kimś, kogo się nie zapomina",
"Bo jesteś po prostu Ty"
];
    

const grid = document.getElementById("grid");

// zabezpieczenie tylko na brak HTML
if (!grid) {
    console.error("Brak elementu #grid w HTML");
}

let opened = JSON.parse(localStorage.getItem("openedCards")) || [];

reasons.forEach((reason, index) => {

    const card = document.createElement("div");
    card.className = "card";

    const inner = document.createElement("div");
    inner.className = "inner";

    const front = document.createElement("div");
    front.className = "front";
    front.textContent = "?";

    const back = document.createElement("div");
    back.className = "back";
    back.textContent = reason;

    inner.appendChild(front);
    inner.appendChild(back);
    card.appendChild(inner);

    if (opened.includes(index)) {
        card.classList.add("active");
    }

    card.addEventListener("click", () => {
        card.classList.toggle("active");

        if (card.classList.contains("active")) {
            if (!opened.includes(index)) opened.push(index);
        } else {
            opened = opened.filter(i => i !== index);
        }

        localStorage.setItem("openedCards", JSON.stringify(opened));
    });

    grid.appendChild(card);
});
