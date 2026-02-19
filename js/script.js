function btnAzul(){
    const cont = document.getElementById("quadradosA")
    const btnV = document.createElement("div");
    btnV.textContent="";

    btnV.classList.add("azul");
    
    cont.appendChild(btnV); 
}

function btnVermelho(){
    const cont = document.getElementById("quadradosV")
    const btnA = document.createElement("div");
    btnA.textContent="";

    btnA.classList.add("red");
    
   cont.appendChild(btnA); 
}

function criarQuadrados() {
    const azul = document.createElement("div");
    azul.classList.add("azul");

    const vermelho = document.createElement("div");
    vermelho.classList.add("vermelho");

    azul.appendChild(vermelho);

    document.body.appendChild(azul);
}


function limparCores() {
    document.body.classList.remove('fundoR', 'fundoB', 'fundoG');
}

function corVermelha() {
    limparCores();
    document.body.classList.add('fundoR');
}

function corAzul() {
    limparCores();
    document.body.classList.add('fundoB');
}

function corVerde() {
    limparCores();
    document.body.classList.add('fundoG');
}