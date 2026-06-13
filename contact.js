const nameInput =
document.getElementById("name");

const emailInput =
document.getElementById("email");

const messageInput =
document.getElementById("message");

const sendBtn =
document.getElementById("sendBtn");

const status =
document.getElementById("status");

const emailPattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(){

const name =
nameInput.value.trim();

const email =
emailInput.value.trim();

const message =
messageInput.value.trim();

if(name && email && message){

sendBtn.disabled = false;

}
else{

sendBtn.disabled = true;

}

}

sendBtn.addEventListener("click",()=>{

const name =
nameInput.value.trim();

const email =
emailInput.value.trim();

const message =
messageInput.value.trim();

if(!emailPattern.test(email)){

status.innerHTML =
"❌ Некорректный email";

status.className =
"error";

return;

}

localStorage.setItem(
"userName",
name
);

localStorage.setItem(
"userEmail",
email
);

status.innerHTML =
"✅ Сообщение отправлено!";

status.className =
"success";

nameInput.value = "";
emailInput.value = "";
messageInput.value = "";

sendBtn.disabled = true;

});

const cards =
document.querySelectorAll(".card");

const observer =
new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

cards.forEach(card=>{

observer.observe(card);

});