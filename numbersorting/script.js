const array = []

function sortNumbers(){

    let input = document.getElementById("nums").value;

    array.push(input)

    // let arr = input.split(",").map(Number)

    let ascending = array.sort(function(a,b){return a-b});
    document.getElementById("result1").innerHTML = JSON.stringify(ascending);

    // let descending = [...arr].sort((a,b) => b - a);

    

    //  document.getElementById("result2").innerHTML = descending.join(", ")

}