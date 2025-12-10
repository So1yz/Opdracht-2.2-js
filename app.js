let x = 0;                          
let richting = "rechts";             
const blok = document.getElementById("blok");  

setInterval(function() {


  if (richting === "rechts") {
    x = x + 50;                       
  } else {
    x = x - 50;                       
  }


  if (x > window.innerWidth - 50) {
    richting = "links";              
  }
 
  else if (x < 0) {
    richting = "rechts";            
  }

  blok.style.left = x + "px";

}, 50);
