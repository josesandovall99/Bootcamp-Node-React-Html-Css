// añadir evento de click a cada boton
// recordar que queryselectorall retorna un array con todos los elementos especificados
for (
  let index = 0;
  index < document.querySelectorAll(".drum").length;
  index++
) {
  document
    .querySelectorAll(".drum")
    [index].addEventListener("click", function () {

    let buttonLetra = this.innerHTML;

    hacerSonido(buttonLetra);
    AnimationButton(buttonLetra);
      
    });
}

document.addEventListener("keydown", function (event) {
  let keypress = event.key;
  
  hacerSonido(keypress);
  AnimationButton(keypress);
  
});


function hacerSonido(key) {
    switch (key) {
        case "w":
          var Ksonido1 = new Audio("./sounds/crash.mp3");
          Ksonido1.play();
          break;
    
        case "a":
          var Ksonido2 = new Audio("./sounds/kick-bass.mp3");
          Ksonido2.play();
          break;
    
        case "s":
          var Ksonido3 = new Audio("./sounds/snare.mp3");
          Ksonido3.play();
          break;
    
        case "d":
          var Ksonido4 = new Audio("./sounds/tom-1.mp3");
          Ksonido4.play();
          break;
    
        case "j":
          var Ksonido5 = new Audio("./sounds/tom-2.mp3");
          Ksonido5.play();
          break;
    
        case "k":
          var Ksonido6 = new Audio("./sounds/tom-3.mp3");
          Ksonido6.play();
          break;
    
        case "l":
          var Ksonido7 = new Audio("./sounds/tom-4.mp3");
          Ksonido7.play();
          break;
      }
}

function AnimationButton(currentKey) {

    var activeButton = document.querySelector("."+currentKey);

    activeButton.classList.add("pressed");

    setTimeout(function(){

        activeButton.classList.remove("pressed");

    },100);
    
}
