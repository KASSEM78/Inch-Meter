let input = document.querySelector('input')
let h4 = document.querySelector('h4')

function calcMeter(){

    let numberOfInchees = input.value;
    let numberOfMeter = numberOfInchees * 0.0254;
    h4.innerHTML = numberOfMeter

}