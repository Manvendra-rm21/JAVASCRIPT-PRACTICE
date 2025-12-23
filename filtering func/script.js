function Filter(){


    let input = document.getElementById("nums").value;

    let arr = input.split(",").map(Number)


   let even =  arr.filter(input => input % 2 == 0)

let odd = arr.filter(input => input % 2 == !0)


document.getElementById("result").innerHTML = even.join(",")

document.getElementById("result2").innerHTML = odd.join(",")

    
    
   }

    
