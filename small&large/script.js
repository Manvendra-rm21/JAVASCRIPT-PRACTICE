
// let arr = [];

function Sort(){
    let input = document.getElementById("nums").value;

    let arr = input.split(",").map(Number)

    // arr.push(input);

    let ascending = arr.sort((a,b) => a-b);

    let min = ascending[0]

    let max = ascending[ascending.length - 1]

    document.getElementById("result1").innerHTML = min;
    document.getElementById("result2").innerHTML = max;


}