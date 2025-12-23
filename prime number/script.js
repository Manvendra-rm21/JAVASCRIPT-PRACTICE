function Check(){
    let a = parseInt(document.getElementById("value1").value);

    let flag = true

    for(let i = 2; i < a ; i++){
        if(a%i == 0 ){
            flag = false
        }
    }
    if(flag == true){
        document.getElementById("Output").innerHTML = "The Number is Prime"
    }
    else{
        document.getElementById("Output").innerHTML = "The Number is not Prime"
    }
}