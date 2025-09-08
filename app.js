

let amigos = [];

function agregarAmigo(){
    let input = document.getElementById("amigo");
    const nombre = input.value.trim();
    
    if (input !== ""){
        amigos.push(nombre);
        mostrarLista();
        input.value = "";
    }else {
        alert("Escribe un nombre");
    }

    
}

function mostrarLista(){
    const lista = document.getElementById("listaAmigos")
    lista.innerHTML = "";
    
    amigos.forEach(amigo => {
        const li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

function sortearAmigo(){
    let numSel = Math.floor(Math.random() * (amigos.length - 1 + 0)) + 0;
    const ress = document.getElementById("resultado");
    ress.innerHTML = "";
    
    const el = document.createTextNode(amigos[numSel]);
    ress.appendChild(el);
}
