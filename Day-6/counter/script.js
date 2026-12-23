let count = 0;

const counter = document.getElementById("counter");
const increment = document.getElementById("increment");
const decrement = document.getElementById("decrement");
const reset = document.getElementById("reset");

function updateCounter() {
    counter.textContent = count;

    if (count > 0) {
        counter.style.color = "green";
    } else if (count < 0) {
        counter.style.color = "red";
    } else {
        counter.style.color = "black";
    }
}

increment.addEventListener("click", function () {
    count++;
    updateCounter();
});

decrement.addEventListener("click", function () {
    count--;
    updateCounter();
});

reset.addEventListener("click", function () {
    count = 0;
    updateCounter();
});