let array1 = [1,8,9,5,4,6]

let array2 = [12,9,11,10,6,8,5]

// common values are 8, 9, 5 , 6

function Merge(){
    console.log(array1);
    console.log(array2);
    
    
    let merge = array1.concat(array2)
    console.log(merge);

    let sort = merge.sort((a,b) => a-b);
    
    let re = [...new Set(sort)]
    console.log(re);

    let fill = array2.filter((x) => array1.includes(x));
    console.log(fill);
    
    
    
}