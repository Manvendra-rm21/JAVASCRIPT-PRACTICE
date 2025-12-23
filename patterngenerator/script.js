function Generate(){
    let num = document.getElementById("val").value;

    let result = "";

    for(let i = 1; i<=num; i++){
        result += " *".repeat(i) + "\n"
    }

    document.getElementById("result").innerText = result;
}