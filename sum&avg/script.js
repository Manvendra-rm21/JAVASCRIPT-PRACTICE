let array = []

function Sum(){

    
    let input = document.getElementById("val").value;
    
    // let ar = input.split(",").map(Number);
    array.push(input);
    let sum = 0;

    for(i = 0; i < array.length; i++){
        sum += parseInt(array[i])
    }

    console.log(sum);

    let avr = sum / array.length

    console.log(avr);
    
}