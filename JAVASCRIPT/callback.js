function sum(a,b){
    return a+b;
}
function sunWithMse(clbk,msg){
    const result = clbk(20,30);
    const fresult ="hi " +msg+  " your score is :" +result;
    console.log(fresult);
}
sunWithMse(sum,"sachin");