// PART A: Asynchronous JavaScript Demonstrations

console.log("1. Start of script");

// setTimeout demo
setTimeout(() => {
    console.log("2. setTimeout executed (async)");
}, 2000);

console.log("3. End of script");

// Promise example
const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise resolved!");
    }, 1000);
});

myPromise.then(result => {
    console.log("4.", result);
});

// Async/Await example
async function asyncExample() {
    try {
        const result = await myPromise;
        console.log("5. Async/Await:", result);
    } catch (error) {
        console.error(error);
    }
}

asyncExample();

// PART B: Fetch API Introduction

// Using .then()
fetch("https://dummyjson.com/quotes/random")
    .then(response => response.json())
    .then(data => {
        console.log("6. Fetch with .then():", data);
    })
    .catch(error => {
        console.error("Fetch error:", error);
    });

// Using async/await
async function fetchQuoteDemo() {
    try {
        const response = await fetch("https://dummyjson.com/quotes/random");
        const data = await response.json();
        console.log("7. Fetch with async/await:", data);
    } catch (error) {
        console.error("Fetch error:", error);
    }
}

fetchQuoteDemo();