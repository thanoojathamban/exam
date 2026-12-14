
let num=1234567
let sum = 0
let product = 1
let output=""
let count = 0

while(num>0){
let lastDigit=num%10
output=output+lastDigit
sum = sum+lastDigit
product=product*lastDigit
num=Math.floor(num/10)
count++
}
console.log(sum)
console.log(product)
console.log(count)