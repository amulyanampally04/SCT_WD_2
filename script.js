// NUMORA Smart Calculator

const display = document.getElementById("display");
const previous = document.getElementById("previous");
const historyList = document.getElementById("historyList");
const themeBtn = document.getElementById("themeBtn");
const copyBtn = document.getElementById("copyBtn");
const datetime = document.getElementById("datetime");
const clearHistoryBtn = document.getElementById("clearHistory");

let expression = "";


// Add numbers and operators
function append(value){

    expression += value;
    display.value = expression;

}


// Clear display
function clearDisplay(){

    expression = "";
    display.value = "";
    previous.innerHTML = "";

}


// Delete last character
function deleteLast(){

    expression = expression.slice(0,-1);
    display.value = expression;

}


// Percentage calculation
function percentage(){

    try{

        expression = (Number(expression)/100).toString();
        display.value = expression;

    }
    catch{

        display.value = "Error";

    }

}


// Calculate result
function calculate(){

    try{

        if(expression === "")
            return;


        let result = eval(expression);


        previous.innerHTML = expression + " =";


        display.value = result;


        saveHistory(
            expression + " = " + result
        );


        expression = result.toString();

    }

    catch{

        display.value = "Error";
        expression = "";

    }

}


// Scientific functions
function scientific(type){

    try{

        let value = Number(display.value);


        switch(type){


            case "sqrt":

                expression = Math.sqrt(value);

                break;


            case "square":

                expression = value * value;

                break;


            case "pi":

                expression = Math.PI;

                break;


            case "inverse":

                if(value === 0){

                    display.value = "Error";
                    return;

                }

                expression = 1/value;

                break;

        }


        display.value = expression;


    }

    catch{

        display.value = "Error";

    }

}



// Save history
function saveHistory(item){


    let history =
    JSON.parse(
        localStorage.getItem("numoraHistory")
    ) || [];


    history.unshift(item);


    if(history.length > 20){

        history.pop();

    }


    localStorage.setItem(
        "numoraHistory",
        JSON.stringify(history)
    );


    loadHistory();

}



// Load history
function loadHistory(){


    historyList.innerHTML = "";


    let history =
    JSON.parse(
        localStorage.getItem("numoraHistory")
    ) || [];


    history.forEach(item=>{


        let li = document.createElement("li");


        li.textContent = item;


        historyList.appendChild(li);


    });


}



// Clear history
clearHistoryBtn.onclick=function(){

    localStorage.removeItem(
        "numoraHistory"
    );


    loadHistory();

};



// Copy result
copyBtn.onclick=function(){


    if(display.value==="")
        return;


    navigator.clipboard.writeText(
        display.value
    );


    copyBtn.innerHTML="✅";


    setTimeout(()=>{

        copyBtn.innerHTML="📋";

    },1500);

};



// Keyboard support
document.addEventListener(
"keydown",
function(event){


    let key = event.key;


    if(
        (key>="0" && key<="9") ||
        key==="+" ||
        key==="-" ||
        key==="*" ||
        key==="/" ||
        key=="."
    ){

        append(key);

    }


    else if(key==="Enter"){

        calculate();

    }


    else if(key==="Backspace"){

        deleteLast();

    }


    else if(key==="Escape"){

        clearDisplay();

    }


});



// Dark and light mode
themeBtn.onclick=function(){


    document.body.classList.toggle("light");


    if(
        document.body.classList.contains("light")
    ){

        themeBtn.innerHTML="☀️";

    }

    else{

        themeBtn.innerHTML="🌙";

    }

};



// Live date and time
function updateTime(){

    let now = new Date();


    datetime.innerHTML =
    now.toLocaleDateString()
    +
    " | "
    +
    now.toLocaleTimeString();

}


setInterval(
    updateTime,
    1000
);


updateTime();



// Load previous history
loadHistory();