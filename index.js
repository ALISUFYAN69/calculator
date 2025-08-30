var screen = document.getElementById("screen");

function clearSreen() {
  screen.value = "";
}
function del() {
 screen.value = screen.value.slice(0 , -1);
}
 function btn(val) {
  screen.value += val;
 }
 function equal(){
    screen.value = eval(screen.value)
 }