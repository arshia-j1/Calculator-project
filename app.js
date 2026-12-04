let showInput = document.getElementById("show");
let result = false;
let operator = false;
let badArray = ["*", "/"];


function f(id) {
  ///// equal hanaling //////
  if (result == true && !isNaN(id.innerHTML)) {
    showInput.value = "";
  }
  /////// badArray handeling //////
  for (i in badArray) {
    if (showInput.value == "") {
      if (badArray[i] == id.innerHTML) {
        return;
      }
    }
  }

  /////  opreator handeling /////
  if (!isNaN(id.innerHTML)) {
    operator = false;
  }
  ///// equal handaling //////
  if (id.innerHTML == "=") {
    showInput.value = eval(showInput.value);
    result = true;
    operator = false;
    return;
  }
  ///// clear handaling /////
  if (id.innerHTML == "c") {
    showInput.value = "";
    operator = false;
    result = false;
    return;
  }
  /////  opreator handeling /////
  if (operator == true) {
    return;
  }
  if (isNaN(id.innerHTML)) {
    operator = true;
  }
  //// Output ////
  showInput.value += id.innerHTML;
  result = false;
}
