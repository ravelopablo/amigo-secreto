// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listaNombres = [];
let amigoSorteadoHTML = document.querySelector('#resultado');
let listaNombresHTML = document.querySelector('#listaAmigos');

function agregarAmigo(){
    let nombreAmigo = document.getElementById('amigo').value;
    amigoSorteadoHTML.innerHTML = '';
    listaNombresHTML.innerHTML = '';
    if (nombreAmigo == ''){
        alert('Nombre No Válido');
    }
    else{
        listaNombres.push(nombreAmigo);
        printNombres();
        console.log(nombreAmigo);
        console.log(listaNombres);
    }
    return;
}

function printNombres(){
    for(let i=0; i<listaNombres.length; i++){
        const nuevoParrafo = document.createElement('ul');
        nuevoParrafo.textContent=`${listaNombres[i]}`;
        listaNombresHTML.appendChild(nuevoParrafo);
        //listaNombresHTML.innerHTML=
    }
}

function sortearAmigo(){
    if (listaNombres.length==0){
        amigoSorteadoHTML.innerHTML = 'Aún no ingresaste Nombres';
    }
    else{
        let indiceAleatorio = Math.floor(Math.random()*listaNombres.length);
        let amigoSorteado = listaNombres[indiceAleatorio];
        amigoSorteadoHTML.innerHTML = amigoSorteado;
    }
    return;
}