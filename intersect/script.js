// let array1 = [1,2,3,4,5,6,7,8,9];

// let array2 = [2,4,6,8]

let array1 = ["mango" , "apple", "kiwi" , "banana","grapes"];

let array2 = ["mango" , "banana" , "kiwi"];

function Intersect(){
    let a = array1.filter((x) => array2.includes(x))
    console.log(a);
    
}