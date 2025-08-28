console.log("Condicionais");
const listaDeDestinos = new Array(
    "Salvador",
    "São Paulo",
    "Rio de Janeiro");
console.log(listaDeDestinos);

const idadeComprador = 18;
let estaAcompanhado = false;
//let passagemComprada = false;
//let habilitadoParaViagem = false;
const destino = "Curitiba";

const podeComprar = idadeComprador >= 18 || estaAcompanhado == true;

let contador = 0;
let destinoExite = false;
while(contador < 3){
        
    if(listaDeDestinos[contador] == destino){
        destinoExite = true;
         break;
    }else{
        destinoExite = false;
    }
    contador += 1;
}

console.log("Destino existe: ", destinoExite);

if(podeComprar && destinoExite){
    console.log("Boa viagem!")
}else console.log("Desculpe, tivemos um erro!");

for(let cont = 0;cont < 3; cont++){
        
    if(listaDeDestinos[contador] == destino){
        destinoExite = true;
         break;
    }else{
        destinoExite = false;
    }
}
  