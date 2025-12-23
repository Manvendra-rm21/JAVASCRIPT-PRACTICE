function Palindrome(){

let n = parseInt(document.getElementById("value").value);

let a = 0
let b = 1

let result; 

let seq = [0,1]

for(i = 2; i < n; i++){
    result  = a + b; // result value is 1
    seq.push(result)
    a = b;  // a value is 1
    b = result;  // b value is 2
}

document.getElementById("output").innerHTML = "The series is " + seq

}