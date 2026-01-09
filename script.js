const Tema = document.getElementById("Tema");
const imagem = document.querySelector(".astros");
const banner = document.querySelector(".banner");

const itens = document.querySelectorAll(".item-indica");
const esquerda = document.getElementById("esquerda1");
const direita = document.getElementById("direita1");

const indicaCards = document.querySelectorAll(".item-indica");
const indicaTextos = document.querySelectorAll(".lumys");
const indicaH3s = document.querySelectorAll(".indica-h3");
const indicaPs = document.querySelectorAll(".indica-p");
const setas = document.querySelectorAll(".seta");

const itemComentario = document.querySelectorAll(".item-comentario");
const esquerda2 = document.getElementById("esquerda2");
const direita2 = document.getElementById("direita2");

const cardsComentario = document.querySelectorAll(".item-comentario");

const titulo = document.querySelector(".titulo");
const tituloNegrito = document.querySelector(".titulo-negrito");
const subtitulo = document.querySelector(".subtitulo");

const formulario = document.querySelector(".log-in");
const entradaEmail = document.getElementById("email");
const entradaSenha = document.getElementById("password");

const bntTopo=document.getElementById("voltarTopo");


const brilho=document.getElementById("brilhoMouse");

brilho.addEventListener("mouseover",()=>{
     brilho.style.textShadow = "0 0 20px rgba(255, 255, 255, 0.9)";
});
brilho.addEventListener("mouseout",()=>{
  brilho.style.textShadow = "none";
  brilho.style.color = "";
});
bntTopo.addEventListener("click",()=>{
window.scrollTo({top:0,behavior:"smooth"});
});
let contadorClick = 0;
formulario.addEventListener("submit", ()=>{
   
    const emailValor = entradaEmail.value;
    const senhaValor = entradaSenha.value;
    contadorClick = contadorClick + 1;
    if (emailValor === "" || senhaValor === "") {
        alert("Por favor, preencha todos os campos!");
    } else {
        alert("Login bem-sucedido!");
        console.log("Email:", emailValor);
        console.log("Senha:", senhaValor);
    }
    console.log(`Foram efetuados ${contadorClick} tentativas de login`);

});

let indiceAtual = 0;
let indiceComentario = 0;

const mostrarItem = (index) => {
    itens.forEach(item => item.classList.remove("ativo"));
    itens[index].classList.add("ativo");
};

const mostrarComentario = (index) => {
    itemComentario.forEach(coment => coment.classList.remove("ativo"));
    itemComentario[index].classList.add("ativo");
};

direita.addEventListener("click", () => {
    indiceAtual = (indiceAtual + 1) % itens.length;
    mostrarItem(indiceAtual);
});

esquerda.addEventListener("click", () => {
    indiceAtual = (indiceAtual - 1 + itens.length) % itens.length;
    mostrarItem(indiceAtual);
});

direita2.addEventListener("click", () => {
    indiceComentario = (indiceComentario + 1) % itemComentario.length;
    mostrarComentario(indiceComentario);
});

esquerda2.addEventListener("click", () => {
    indiceComentario = (indiceComentario - 1 + itemComentario.length) % itemComentario.length;
    mostrarComentario(indiceComentario);
});

const bannerDia = "linear-gradient(135deg, #ede0ff, #cdbae7, #c2a9e6be, #ad98db, #7e5a96, #5a2d74, #462764, #6b2b8b)";
const bannerNoite = "linear-gradient(135deg, #5416b5, #0c0516, #0f083b, #7f3aa1)";

Tema.addEventListener("click", () => {
    const modoDiaAtivo = document.body.classList.contains("modo-dia");

    if (!modoDiaAtivo) {
        document.body.classList.add("modo-dia");
        imagem.src = "imgs/lua.png";
        banner.style.background = bannerDia;
        indicaCards.forEach(card => card.style.background = "#e9e8e88a");
        indicaTextos.forEach(texto => texto.style.color = "#bb59ff");
        indicaPs.forEach(p => p.style.color = "#0e0216");
        indicaH3s.forEach(h3 => h3.style.color = "#8e5caf");
        setas.forEach(seta => {
            seta.style.background = "#e6e6e6b3";
            seta.style.color = "#9692a1aa";
            seta.style.borderColor = "#e3e1edb3";
        });
        titulo.style.color = "#8e5caf";
        tituloNegrito.style.color = "#8e5caf";
        subtitulo.style.color = "#8e5caf";
        cardsComentario.forEach(card => {
            card.style.background = "#8f6bd363";
            card.style.color = "#ffffff";
        });
    } else {
        document.body.classList.remove("modo-dia");
        imagem.src = "imgs/sol.png";
        banner.style.background = bannerNoite;
        indicaCards.forEach(card => card.style.background = "transparent");
        indicaTextos.forEach(texto => texto.style.color = "#ffffff");
        indicaPs.forEach(p => p.style.color = "#ffffff");
        indicaH3s.forEach(h3 => h3.style.color = "#8e5caf");
        setas.forEach(seta => {
            seta.style.background = "rgba(255,255,255,0.1)";
            seta.style.color = "#ffffff";
            seta.style.borderColor = "rgba(255,255,255,0.4)";
        });
        titulo.style.color = "#ffffff";
        tituloNegrito.style.color = "#ffffff";
        subtitulo.style.color = "#ffffff";
        cardsComentario.forEach(card => {
            card.style.background = "linear-gradient(135deg, #e9dff33f, #f9f1fc83)";
            card.style.color = "#ffffff";
        });
    }



});
