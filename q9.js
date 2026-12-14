

for(let row=1;row<=5;row++){
    let rowstring=""
    for(let col=1;col<=4;col++){
        if(col==1||col==4||row==3){
            rowstring=rowstring+" H"
        }else{
            rowstring=rowstring+"  "
        }
    }
    console.log(rowstring)
}
