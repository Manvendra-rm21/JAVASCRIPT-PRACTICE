function add(){
    let a = parseInt(document.getElementById("Value1").value);
    let b = parseInt(document.getElementById("Value2").value);

    let c = a + b;

    document.getElementById("Output").innerHTML = "The sum is " + c;
}


function subtract(){
    let a = parseInt(document.getElementById("Value1").value);
    let b = parseInt(document.getElementById("Value2").value);

    let c = a - b;

    document.getElementById("Output").innerHTML = "The difference is " + c;

}


function multiply(){

        let a = parseInt(document.getElementById("Value1").value);
        let b = parseInt(document.getElementById("Value2").value);

        let c = a * b;

        document.getElementById("Output").innerHTML = "The product is " + c;
    }



function divide(){
    let a = parseInt(document.getElementById("Value1").value);
    let b = parseInt(document.getElementById("Value2").value);

    let c = a / b;

    document.getElementById("Output").innerHTML = "The quotient is " + c;
}

