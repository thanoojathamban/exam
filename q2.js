
let num =1
let sum = 0
let temp = num
let output=""

while(num>0){
    console.log(num)
    let lastDigit=num%10
    if(num<=1000){
        
sum = sum+lastDigit**3
output=output+lastDigit
    num++
    }
    num=Math.floor(num/10)

}if(sum==temp){
    console.log('its an amstrong number')
}else{
    console.log('its not an amstrong number')
}