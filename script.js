// A mesma lista de cinco imagens é usada nas páginas 1 e 3.
const imagens = [
    { arquivo: "biblioteca.webp", nome: "Biblioteca", descricao: "Estantes de livros em uma biblioteca" },
    { arquivo: "laboratorio.webp", nome: "Laboratório", descricao: "Microscópio e vidrarias em uma bancada de laboratório" },
    { arquivo: "informatica.webp", nome: "Informática", descricao: "Computadores organizados em uma sala de informática" },
    { arquivo: "quadra.webp", nome: "Quadra", descricao: "Quadra esportiva escolar com marcações coloridas" },
    { arquivo: "jardim.webp", nome: "Jardim", descricao: "Canteiros em um jardim escolar ilustrativo" }
];


const botoesPaginas = document.querySelectorAll("[data-pagina]");
const botoesCores = document.querySelectorAll(".menu-lateral button");
const paginas = document.querySelectorAll(".pagina");
const main = document.querySelector("main");
const janela = document.querySelector("#janela-carrossel");
const imagemAnterior = document.querySelector("#imagem-anterior");
const imagemCarrossel = document.querySelector("#imagem-carrossel");
const legendaCarrossel = document.querySelector("#legenda-carrossel");
const botaoPausar = document.querySelector("#pausar");
const imagemGaleria = document.querySelector("#imagem-galeria");
const legendaGaleria = document.querySelector("#legenda-galeria");
const surpresa = document.querySelector("#surpresa");


let paginaAtiva = document.querySelector("#pagina1");
let indiceCarrossel = 0;
let indiceGaleria = 0;
let intervalo;
let pausado = false;


function caminho(imagem) {
    return "imagens/" + imagem.arquivo;
}


function legenda(indice) {
    const imagem = imagens[indice];
    return (indice + 1) + " de " + imagens.length + " · " + imagem.nome;
}


function atualizarMenuDeCores() {
    botoesCores.forEach(function (botao) {
        const selecionado = botao.dataset.cor === paginaAtiva.dataset.cor;
        botao.setAttribute("aria-pressed", String(selecionado));
    });
}


function avancarCarrossel() {
    imagemAnterior.src = caminho(imagens[indiceCarrossel]);
    imagemAnterior.hidden = false;


    // Depois da última foto, o resto da divisão volta a zero.
    indiceCarrossel = (indiceCarrossel + 1) % imagens.length;
    imagemCarrossel.src = caminho(imagens[indiceCarrossel]);
    imagemCarrossel.alt = imagens[indiceCarrossel].descricao;
    legendaCarrossel.textContent = legenda(indiceCarrossel);


    // Reinicia as animações CSS de entrada e saída a cada troca.
    janela.classList.remove("animando");
    void janela.offsetWidth;
    janela.classList.add("animando");
}


function atualizarTemporizador() {
    clearInterval(intervalo);
    if (paginaAtiva.id === "pagina1" && !pausado) {
        intervalo = setInterval(avancarCarrossel, 3000);
    }
}


botoesPaginas.forEach(function (botao) {
    botao.addEventListener("click", function () {
        if (paginaAtiva.id === botao.dataset.pagina) {
            return;
        }


        paginaAtiva = document.getElementById(botao.dataset.pagina);
        paginas.forEach(function (pagina) {
            pagina.hidden = pagina !== paginaAtiva;
        });
        botoesPaginas.forEach(function (item) {
            item.removeAttribute("aria-current");
        });
        botao.setAttribute("aria-current", "page");


        atualizarMenuDeCores();
        atualizarTemporizador();
        window.scrollTo(0, 0);
        main.focus({ preventScroll: true });
    });
});


botoesCores.forEach(function (botao) {
    botao.addEventListener("click", function () {
        // Cada seção guarda a última cor escolhida em sua própria data-cor.
        paginaAtiva.dataset.cor = botao.dataset.cor;
        atualizarMenuDeCores();
    });
});


botaoPausar.addEventListener("click", function () {
    pausado = !pausado;
    botaoPausar.setAttribute("aria-pressed", String(pausado));
    botaoPausar.querySelector("i").className = pausado
        ? "fa-solid fa-play"
        : "fa-solid fa-pause";
    botaoPausar.lastChild.textContent = pausado
        ? " Retomar reprodução automática"
        : " Pausar reprodução automática";
    atualizarTemporizador();
});


document.querySelectorAll(".card").forEach(function (card) {
    card.addEventListener("click", function () {
        const virado = card.classList.toggle("virado");
        const frente = card.querySelector(".frente");
        const verso = card.querySelector(".verso");


        card.setAttribute("aria-pressed", String(virado));
        frente.setAttribute("aria-hidden", String(virado));
        verso.setAttribute("aria-hidden", String(!virado));
        const nome = frente.querySelector("strong").textContent;
        card.setAttribute("aria-label", virado
            ? nome + ". " + verso.textContent
            : "Virar cartão " + nome);
    });
});


document.querySelector("#trocar-imagem").addEventListener("click", function () {
    indiceGaleria = (indiceGaleria + 1) % imagens.length;
    const imagem = imagens[indiceGaleria];


    imagemGaleria.src = caminho(imagem);
    imagemGaleria.alt = imagem.descricao;
    legendaGaleria.textContent = legenda(indiceGaleria);
});


document.querySelector("#segredo").addEventListener("click", function () {
    surpresa.showModal();
});


atualizarMenuDeCores();
atualizarTemporizador();


// Reserva a altura real do rodapé, inclusive quando o texto quebra em telas estreitas.
const rodape = document.querySelector("footer");
const observadorRodape = new ResizeObserver(function () {
    const altura = rodape.offsetHeight;
    document.documentElement.style.setProperty("--rodape", altura + "px");
});
observadorRodape.observe(rodape);
