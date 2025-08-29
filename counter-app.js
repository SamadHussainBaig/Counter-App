let count = document.querySelector("#count");
let btnDec = document.querySelector("#decrease");
let btnReset= document.querySelector("#reset");
let btnIncrease = document.querySelector("#increase");

let cont = 0; 
btnIncrease.addEventListener("click",() =>{
    cont++;
    count.textContent = cont;
})


btnDec.addEventListener("click",() =>{
    cont--;
    count.textContent = cont;
})

btnReset.addEventListener("click",() =>{
    cont = 0;
    count.textContent = cont;
})