function Sorting(){
    let input = document.getElementById("sorting").value;

    let arr = input.split(",").map(Number);

    let aesc = arr.sort((a , b) => a - b);
    document.getElementById("result1").innerHTML = aesc.join(",");

    let desc = arr.sort((a , b) => b - a);

    
    document.getElementById("result2").innerHTML = desc.join(",");
}