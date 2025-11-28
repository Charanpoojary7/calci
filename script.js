var input=document.querySelector(".inp")

function calci(num){
    input.value+=num
}
function clearcalci() {
  input.value="";
}
function calc(){
    input.value=eval(input.value)

}
function calci1(){
  input.value=input%value
}
function calci4(){
    input.value += "*";
}
function percentage(){
    input.value = input.value/100;
}