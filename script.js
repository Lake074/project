/*jslint browser */

const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
const form = document.getElementById("form");
const note = document.getElementById("status");
const reviews = document.querySelectorAll("blockquote");
let current = 0;

function showReview(step) {
    current = (current + step + reviews.length) % reviews.length;
    reviews.forEach(function (review, index) {
        review.hidden = index !== current;
    });
    document.getElementById("count").textContent = (
        (current + 1) + " / " + reviews.length
    );
}

async function send(event) {
    event.preventDefault();
    note.textContent = "Отправка…";
    try {
        const response = await fetch(form.action, {
            body: new FormData(form),
            headers: {Accept: "application/json"},
            method: "POST"
        });
        if (!response.ok) {
            note.textContent = "Ошибка, отправьте форму ещё раз.";
            return;
        }
        form.reset();
        note.textContent = "Заявка отправлена!";
    } catch (ignore) {
        note.textContent = "Ошибка, отправьте форму ещё раз.";
    }
}

burger.addEventListener("click", function () {
    const open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
});
document.getElementById("prev").addEventListener("click", function () {
    showReview(-1);
});
document.getElementById("next").addEventListener("click", function () {
    showReview(1);
});
form.addEventListener("submit", send);
