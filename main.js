// console.log(0);
// console.log(1);
// console.log(2);
// console.log(3);
// console.log(4);
// console.log(5);
// console.log(6);
// console.log(7);
// console.log(8);
// console.log(9);

//Stampa i numeri da 0 a 9
for (let i = 0; i < 10; i++) {
    console.log(i);
}
console.log("Ciclo #1 terminato");

//Mostra in pagina i numeri da 1000 a 1
for (let i = 1000; i > 0; i--) {
    document.getElementById("risultato").innerHTML += `<div>${i}</div>`;
}
console.log("Ciclo #2 terminato");