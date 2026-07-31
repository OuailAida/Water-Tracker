//JS

//Setting up the DOM // mostly buttons here because their data is not changable

const button1 = document.getElementById("250");
const button2 = document.getElementById("500");
const button3 = document.getElementById("750");
const button4 = document.getElementById("1000");
const buttonSubmit = document.getElementById("submit");
const confirmBtn = document.getElementById("confirm");
const maleGender = document.getElementById("male");
const femaleGender = document.getElementById("female");
const apButton = document.getElementById("ap");
const option1 = document.getElementById("2.7ml")
const option2 = document.getElementById("2.7ml")
const option3 = document.getElementById("select-here")


//result and shit

let shouldDrink = document.getElementById("should");
let amountConsumed = document.getElementById("amount-consumed");
let justKidding = document.getElementById("jk");
let resultGoal = document.getElementById("result-goal");
let select  = document.getElementById("goal");
let result = document.getElementById("advice");
let input = document.getElementById("input-amount");


let addWater = 0;
let remaining = 3.700 - addWater;


// adding interactivity to the website

button1.addEventListener("click", () => {
   
    addWater += 250;
    input.value = addWater;
})

button2.addEventListener("click", () => {
    addWater += 500;
    input.value = addWater;
})

button3.addEventListener("click", () => {
    addWater += 750
    input.value = addWater;
})

button4.addEventListener("click", () => {
    addWater = addWater + 1000;
    input.value = addWater;
})

buttonSubmit.addEventListener("click", () => {

    addWater = Number(input.value);

    if (maleGender.checked && addWater >= 3700) {
        result.textContent = "Great Job u did it"
    } else  if (femaleGender.checked && addWater >= 2700) {
        result.textContent = "Great Job u did it"
    }
    amountConsumed.textContent = `Today you consumed ${addWater}ml of water 😎`;
})

apButton.addEventListener("click", () => {
    if (maleGender.checked) {
   shouldDrink.textContent = "you should drink 3.700ml of water daily (or more)"
    } else if (femaleGender.checked) {
    shouldDrink.textContent = "you should drink 2.700ml of water daily (or more)"
    }
    
})                                                                                 

confirmBtn.addEventListener ("click", () => {
    resultGoal.textContent = "nice goal, i'm too lazy to code this part"
})
   