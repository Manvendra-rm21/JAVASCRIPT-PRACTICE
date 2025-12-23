function Display(a){
    document.getElementById("display").value += a;
}

function Clear(){
    document.getElementById("display").value = "";
}

function Solve(){
    let x = document.getElementById("display").value;
    let y = eval(x)
    document.getElementById("display").value = y;
}

function deleteLast() {
  let input = document.getElementById("display");
  input.value = input.value.slice(0, -1);
}

function percent() {
  let x = document.getElementById("display").value;
    let y = eval(x)
    let per = y / 100
    document.getElementById("display").value = per;
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        Solve();
    }
});

 window.onload = function () {
    document.getElementById("display").focus();
  };



