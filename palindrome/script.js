function Check(){
   let a = document.getElementById("Value").value;

   let temp = a.split("").reverse("").join("");

   if(a == temp){
    document.getElementById("Result").innerHTML = "Yes the string is Palindrome"
   }
   else{

     document.getElementById("Result").innerHTML = "Yes the string is not a Palindrome"

   }
}