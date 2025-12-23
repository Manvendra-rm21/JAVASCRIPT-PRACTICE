function Double(){
    let input = document.getElementById("double").value;

    let arr = input.split(",").map(Number)

    let double = arr.map(num => num * 2);

    document.getElementById("result").innerHTML = double.join(",")

}