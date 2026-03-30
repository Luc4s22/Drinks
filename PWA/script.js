function buscarDrink() {

let nome = document.getElementById("drink").value

document.getElementById("nome").innerText = "Buscando drink..."

fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${nome}`)
.then(res => res.json())
.then(dados => {

if (!dados.drinks) {
document.getElementById("nome").innerText = "Drink não encontrado"
return
}

let drink = dados.drinks[0]

if (navigator.vibrate) {
navigator.vibrate(200)
}
let img = document.getElementById("imagem")
img.src = drink.strDrinkThumb
img.style.display = "block"
document.getElementById("nome").innerText = drink.strDrink
document.getElementById("ingredientes").innerText =
"Ingrediente principal: " + drink.strIngredient1
document.getElementById("modo").innerText =
"Modo de preparo: " + drink.strInstructions

})

}

function falarDrink() {

const SpeechRecognition =
window.SpeechRecognition || window.webkitSpeechRecognition

if (!SpeechRecognition) {
alert("Microfone não suportado no navegador")
return
}

const recognition = new SpeechRecognition()

recognition.lang = "pt-BR"
recognition.start()

document.getElementById("nome").innerText = "Ouvindo..."

recognition.onresult = function(event) {

let texto = event.results[0][0].transcript
document.getElementById("drink").value = texto
buscarDrink()

}

}


window.addEventListener("load", () => {
if ("serviceWorker" in navigator) {
navigator.serviceWorker.register("./sw.js")
}
})

let deferredPrompt;
const botaoInstalar = document.getElementById("instalarApp");

window.addEventListener("beforeinstallprompt", (e) => {
e.preventDefault();
deferredPrompt = e;
botaoInstalar.style.display = "block";
});

botaoInstalar.addEventListener("click", async () => {
botaoInstalar.style.display = "none";
deferredPrompt.prompt();

const { outcome } = await deferredPrompt.userChoice;

if (outcome === "accepted") {
console.log("Usuário instalou o app");
} else {
console.log("Usuário cancelou a instalação");
}

deferredPrompt = null;
});