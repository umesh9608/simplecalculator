// display select
let display = document.getElementById("display");

// sabhi buttons
let buttons = document.querySelectorAll("button");

// variables store karne ke liye
let firstNumber = "";
let operator = "";
let secondNumber = "";

// button click
buttons.forEach(function(btn) { //hr button pe same kaam krana hai esliye loop use kiya

  btn.addEventListener("click", function() { //every time when button click new value create

    let value = btn.innerText; //---step 1  //value="5"

    // Clear
    if (value == "C") {
      display.value = "";
      firstNumber = "";
      secondNumber = "";
      operator = "";
    }

    // Operator (+ - * /)  //step 3
    else if (value == "+" || value == "-" || value == "*" || value == "/") { 
      operator = value;
      firstNumber = display.value;
      console.log(value);
      display.value = "";
    }

    // Equal
    else if (value == "=") {    
      secondNumber = display.value;

      let result;

      // calculation manually 
      if (operator == "+") {   
        result = Number(firstNumber) + Number(secondNumber);
        console.log(result)
      } 
      else if (operator == "-") {
        result = Number(firstNumber) - Number(secondNumber);
      } 
      else if (operator == "*") {
        result = Number(firstNumber) * Number(secondNumber);
      } 
      else if (operator == "/") {
        result = Number(firstNumber) / Number(secondNumber);
      }

      display.value = result;
    }

    // Numbers   
    else {  //---step 2 
      display.value += value; //5
      console.log(display.value); //5
    }

  });

});