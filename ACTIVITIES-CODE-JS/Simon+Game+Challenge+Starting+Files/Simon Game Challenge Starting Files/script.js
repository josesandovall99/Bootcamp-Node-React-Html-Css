var comenzado = false;
var level = "0";
var patron = [""];
var patronUser = [""];
botones = ["blue", "yellow", "red", "green"];
var wrong = new Audio("sounds/wrong.mp3");

function seleccionar(b) {
  $(b).addClass("pressed");

  setTimeout(function () {
    $(b).removeClass("pressed");
  }, 100);
}

$(document).keydown(function (event) {
    console.log(event.key)
  if (comenzado == false) {
    comenzado = true;
    setTimeout(function () {
      pasarLevel();
    }, 100);
  }
});

$(".btn").click(function () {
  var nuevo = $(this).attr("id");
  patronUser.push(nuevo);
  seleccionar("." + nuevo);
  makeSound(nuevo);
  comparar();
});

function comparar() {
  for (let index = 0; index < patronUser.length; index++) {
    console.log("[" + patron + "] con [" + patronUser + "]");
    if (
      patron[index] !== patronUser[index] &&
      patronUser[index] !== undefined
    ) {
      wrong.play();
      $("html").addClass("game-over");
      $("h1").text("Game Over, Presiona cualquier tecla...");
      patron = [""];
      comenzado = false;
      level = "0";
      setTimeout(function () {
        $("html").removeClass("game-over");
      }, 500);
      return false;
    }
  }
  if (patron.length === patronUser.length ) {
    setTimeout(function () {
      pasarLevel();
    }, 1000);
  }
}

function pasarLevel() {
  patronUser = [""];
  level++;
  $("h1").text("Level " + level);
  var bot = Math.floor(Math.random() * 4);
  var bo = botones[bot];
  patron.push(bo);
  makeSound(bo);
  $("#" + bo)
    .addClass("pressed")
    .delay(1000);

  setTimeout(function () {
    $("#" + bo).removeClass("pressed");
  }, 100);
}

function makeSound(id) {
  switch (id) {
    case "yellow":
      var tom1 = new Audio("sounds/yellow.mp3");
      tom1.play();
      break;

    case "blue":
      var tom2 = new Audio("sounds/blue.mp3");
      tom2.play();
      break;

    case "red":
      var tom3 = new Audio("sounds/red.mp3");
      tom3.play();
      break;

    case "green":
      var tom4 = new Audio("sounds/green.mp3");
      tom4.play();
      break;
  }
}
