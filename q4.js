
let num = 121
let output=""
let temp = num

while(num>0){
    let lastDigit=num%10
    output=output+lastDigit
    num=Math.floor(num/10)
    

}if(temp==output){
    console.log("its a palindrome")
}else{
    console.log("its not a palindrome")
}
