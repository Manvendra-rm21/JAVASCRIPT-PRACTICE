const transaction = []

function BT(){
    let name = document.getElementById("text").value;
    let amount = document.getElementById("amount").value;

    let type;

    if(amount > 0){
        type = "income"
    }else{
        type = "expense"
    }

    transaction.push(
        {
            name:name,
            amount:amount,
            type:type
        }

    )

    let sum = 0;
    let income = 0;
    let expense = 0;

    transaction.forEach((x) => {
        sum += parseInt(x.amount)
        if(x.type == "income"){
            income += parseInt(x.amount)
        }
        else{
            expense += parseInt(x.amount)
        }
    })

    document.getElementById("balance").innerHTML = sum;
    document.getElementById("money-plus").innerHTML = income;
    document.getElementById("money-minus").innerHTML = expense;


    let list = document.getElementById("list")
    let li = document.createElement("li")
    let text = document.createTextNode(name + " " + amount)

    li.appendChild(text)
    list.appendChild(li)

    document.getElementById("list").appendChild(list)
    
}