import rl from 'readline-sync'

let num = rl.questionInt ("digite seu num: ")
let cont = 1;
while (cont <= 10){
    console.log(`${num}x ${cont} = ${num * cont}`)
    cont++;
}
