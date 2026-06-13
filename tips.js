const quoteButton =
document.getElementById(
"loadQuote"
);

const quoteBox =
document.getElementById(
"quoteBox"
);

quoteButton.addEventListener(
"click",
loadQuote
);

function loadQuote(){

fetch(
"https://api.quotable.io/random"
)

.then(response =>
response.json()
)

.then(data => {

quoteBox.innerHTML =

`
"${data.content}"

<br><br>

— ${data.author}
`;

})

.catch(() => {

quoteBox.innerHTML =

"Не удалось загрузить цитату.";

});

}

const cards =
document.querySelectorAll(
".method-card"
);

const observer =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add(
"show"
);

}

});

},

{
threshold:0.3
}

);

cards.forEach(card=>{

observer.observe(card);

});