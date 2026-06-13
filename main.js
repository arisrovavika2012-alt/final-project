const currentTime =
document.getElementById("currentTime");

function updateClock() {

    const now = new Date();

    currentTime.innerHTML =
        now.toLocaleDateString("ru-RU") +
        "<br>" +
        now.toLocaleTimeString("ru-RU");
}

setInterval(updateClock, 1000);

updateClock();

const saveButton =
document.getElementById("saveNameBtn");

const welcomeMessage =
document.getElementById("welcomeMessage");

saveButton.addEventListener("click", () => {

    const username =
    document.getElementById("username").value;

    if (username.trim() === "") {

        alert("Введите имя");

        return;
    }

    localStorage.setItem(
        "username",
        username
    );

    welcomeMessage.innerHTML =
        `Здравствуйте, ${username}!`;

});

const savedName =
localStorage.getItem("username");

if (savedName) {

    welcomeMessage.innerHTML =
    `С возвращением, ${savedName}!`;
}

const facts = [

"Планирование дня повышает продуктивность примерно на 25%.",

"Запись целей увеличивает вероятность их достижения.",

"Короткие перерывы помогают сохранять концентрацию дольше.",

"Большинство людей наиболее продуктивны утром.",

"Выполнение сложных задач в начале дня уменьшает стресс."
];

const randomFact =
facts[
Math.floor(
Math.random() * facts.length
)
];

document.getElementById(
"factText"
).innerHTML = randomFact;

const fadeElements =
document.querySelectorAll(".fade-in");

const observer =
new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");
        }

    });

});

fadeElements.forEach(element => {

    observer.observe(element);

});