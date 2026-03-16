let Vida_do_jogador = 10.0
let Vida_do_inimigo = 10.0

let musicaIntro = document.querySelector("#musicaintro")
let musicaLuta = document.querySelector("#musicafundo")

musicaIntro.volume = 0.2
musicaLuta.volume = 0.2

let primeiroGolpe = true
function jabzinho() { 
    if (primeiroGolpe) {
    musicaIntro.pause()
    musicaLuta.play()
    primeiroGolpe = false
    }
    alert("Você usou o jab, causando 1 de dano ao inimigo!");
    mudarimagemjab()
    console.log("Vida do jogador: " + Vida_do_inimigo);
    if (primeiroGolpe) {
    musicaIntro.pause();
    musicaLuta.play();
    primeiroGolpe = false;
    }
    let chance = Math.floor(Math.random() * 3);
        if (chance === 0) {
    alert("O inimigo se esquivou, causando 0.5 de dano a você!");
    Vida_do_jogador -= 1
    pegoemcheioinimigo()
    contragolpe()
    }
        else if (chance === 1) {
    alert("O inimigo defendeu!");
    Vida_do_inimigo -= 0.5
    }

        else {
    alert("o inimigo levou dano!");
    Vida_do_inimigo -= 1
    pegoemcheio()
    }
    mudarstatus('#Vidadoinimigo', `Vida do inimigo: ${Vida_do_inimigo}`)
    mudarstatus('#vida', `Vida do jogador: ${Vida_do_jogador}`)
    return Vida_do_inimigo
    
}

function direto() {
    if (primeiroGolpe) {
    musicaIntro.pause()
    musicaLuta.play()
    primeiroGolpe = false
    }
    alert("Você usou o direto, causando 2 de dano ao inimigo!");
    console.log("Vida do jogador: " + Vida_do_inimigo);
    mudarimagemdireto()
    let chance = Math.floor(Math.random() * 3);
        if (chance === 0) {
    alert("O inimigo se esquivou, causando 3 de dano a você!");
    Vida_do_jogador -= 3
    contragolpe()
    pegoemcheioinimigo()
    }

        else if (chance === 1) {
    alert("O inimigo defendeu!");
    Vida_do_inimigo -= 1
    }

        else {
    alert("o inimigo levou dano!");
    Vida_do_inimigo -= 2
    pegoemcheio()
    }
    verificarvida()
    mudarstatus('#Vidadoinimigo', `Vida do inimigo: ${Vida_do_inimigo}`)
    mudarstatus('#vida', `Vida do jogador: ${Vida_do_jogador}`)
    return Vida_do_inimigo
}


function verificarvida(){ 
    if (Vida_do_inimigo <= 0) {
    alert("Você Ganhou! O inimigo foi derrotado.");
    Vida_do_inimigo = 10
    Vida_do_jogador = 10}
    if (Vida_do_jogador <= 0) {
    alert("Você Perdeu! O inimigo foi mais forte.");
    Vida_do_inimigo = 10
    Vida_do_jogador = 10}
    

}




function pegoemcheioinimigo() {
    let critico = Math.floor(Math.random() * 5);

if(critico === 1){
   alert("CRÍTICO!")
    Vida_do_jogador -= 3
}
}

function pegoemcheio() {
    let critico = Math.floor(Math.random() * 5);

if(critico === 1){
   alert("CRÍTICO!")
   Vida_do_inimigo -= 3
}
}
function contragolpe() {
    let imagem = document.querySelector('#boxeador');
    imagem.src = 'imagens/contragolpe.jpg';
}

function Mudartexto(tag, texto) {
    let campo  = document.querySelector(tag);
    campo.innerHTML = texto;
}

function mudarimagemjab() {
    let imagem = document.querySelector('#boxeador');
    imagem.src = 'imagens/jab.jpg';
}
function mudarimagemdireto() {
    let imagem = document.querySelector('#boxeador');
    imagem.src = 'imagens/direto.jpg';
}
function mudarstatus() {
    Mudartexto('#vida', `Vida do jogador: ${Vida_do_jogador}`)
    Mudartexto('#Vidadoinimigo', `Vida do inimigo: ${Vida_do_inimigo}`)

    document.querySelector('#barraJogador').value = Vida_do_jogador
    document.querySelector('#barraInimigo').value = Vida_do_inimigo
}