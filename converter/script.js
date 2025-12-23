function inrtousd(){
    let inr = document.getElementById("inr").value;

    let usd = inr / 90.93;

    document.getElementById("usa").value = usd;
}

function usdtoinr(){
    let usd = document.getElementById("usa").value;

    let inr = usd * 90.93;

    document.getElementById("inr").value = inr;
}




function temptofar(){
    let temp = document.getElementById("temp").value;

    let far = (temp * 9/5) + 32;

    document.getElementById("far").value = far;
}

function fartotemp(){
    let far = document.getElementById("far").value;

    let temp = (far - 32) * 5/9;

    document.getElementById("temp").value = temp;
}