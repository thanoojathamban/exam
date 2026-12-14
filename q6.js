
let num =56739

let largest=9
let secondlargest=0

while(num>0){
let lastDigit=num%10
if(lastDigit>=secondlargest){
    secondlargest=lastDigit
}


num++
num=Math.floor(num/10)

}
console.log(secondlargest)
