let calculation = localStorage.getItem('calculation') || '';

function updateCalculation(value) {
    calculation += value;
    console.log(calculation);
    localStorage.setItem('calculation', calculation);
    fun();
}

function saveCalculation() {
    localStorage.setItem('calculation', calculation);
}
function fun() {
    document.querySelector(".js-input").innerHTML = `${calculation}`;
}