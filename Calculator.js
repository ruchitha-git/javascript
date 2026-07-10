// Add - Inline Event
function add() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    document.getElementById("result").innerHTML = "Result : " + (a + b);
}

// Subtract - DOM Property Event
document.getElementById("sub").onclick = function () {

    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    document.getElementById("result").innerHTML = "Result : " + (a - b);
};

// Multiply - Event Listener
document.getElementById("mul").addEventListener("click", function () {

    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    document.getElementById("result").innerHTML = "Result : " + (a * b);
});

// Divide - Inline Event
function divide() {

    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    document.getElementById("result").innerHTML = "Result : " + (a / b);
}