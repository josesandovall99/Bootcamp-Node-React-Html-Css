let dado1 = "./images/dice1.png";
let dado2 = "./images/dice2.png";
let dado3 = "./images/dice3.png";
let dado4 = "./images/dice4.png";
let dado5 = "./images/dice5.png";
let dado6 = "./images/dice6.png";

let dados = [dado1,dado2,dado3,dado4,dado5,dado6];

let random1 = Math.floor(Math.random()*6);
let random2 = Math.floor(Math.random()*6);

document.querySelector(".img1").setAttribute("src",dados[random1]);
document.querySelector(".img2").setAttribute("src",dados[random2]);

if (random1 > random2) {
    document.querySelector("h1").textContent="Player 1 wins";
}if (random1 < random2) {
    document.querySelector("h1").textContent="Player 2 wins";
}if(random1 === random2){
    document.querySelector("h1").textContent="Draw";
}

console.log(random1);
console.log(random2);