// let arr = ["mango" , "banana" , "apple" , "banana" , "Mango" , "kiwi"];

// function Dupl(){

//     let input = [...new Set(arr)]

//     console.log(input);
    

// }

let arr = [];

function Dupl(){

    let input = document.getElementById("set").value;

    let d = input.split(",");

    let fruit = [...new Set(d)];

    arr.push(fruit);

    document.getElementById("result").innerHTML = arr;




}