const calculateBtn =
document.getElementById(
"calculateBtn"
);

calculateBtn.addEventListener(
"click",
calculateProductivity
);

function calculateProductivity(){

const study =
Number(
document.getElementById(
"studyHours"
).value
);

const work =
Number(
document.getElementById(
"workHours"
).value
);

const rest =
Number(
document.getElementById(
"restHours"
).value
);

const fun =
Number(
document.getElementById(
"funHours"
).value
);

const productiveHours =
study + work;

const totalHours =
productiveHours + rest + fun;

if(totalHours === 0){

alert(
"Введите данные!"
);

return;

}

const percent =
Math.round(
(productiveHours / totalHours)
* 100
);

let recommendation = "";

if(percent >= 70){

recommendation =
'"Отличный баланс времени!"';

}
else if(percent >= 40){

recommendation =
'"Есть куда расти!"';

}
else{

recommendation =
'"Стоит пересмотреть распределение времени!"';

}

document.getElementById(
"result"
).innerHTML =

`
Продуктивность:
"${percent}%"
<br><br>
${recommendation}
`;

const progressBar =
document.getElementById(
"progressBar"
);

progressBar.style.width =
percent + "%";

progressBar.innerHTML =
percent + "%";

localStorage.setItem(
"productivity",
percent
);

}