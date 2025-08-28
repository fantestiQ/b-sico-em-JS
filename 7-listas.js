console.log("Tribuição de Variáveis");

const listaDeDestinos = new Array(
    "Salvador",
    "São Paulo",
    "Rio de Janeiro");

listaDeDestinos.push("Curitiba"); // Adicionando um item na lista
console.log("Destinos possíveis:");
console.log(listaDeDestinos);

listaDeDestinos.splice(1,1); // Removendo um item da lista
console.log("Destinos possíveis:");
console.log(listaDeDestinos);

console.log(listaDeDestinos[1]); // Acessando um item da lista