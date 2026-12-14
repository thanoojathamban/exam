

for(let row=1;row<=5;row++){
    let rowstring=""
    for(let col=1;col<=5;col++){
        if(col==row){
            rowstring=rowstring+" * "
        }else{
            rowstring=rowstring+" "
        }
    }
console.log(rowstring)
}
