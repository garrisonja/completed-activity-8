const button = document.getElementById("new-quote-btn");
const quoteContainer = document.getElementById("quote-container");
const loading = document.getElementById("loading");
const errorDiv = document.getElementById("error");

// Show loading
function showLoading() {
    loading.classList.remove("hidden");
    quoteContainer.classList.remove("show");
    errorDiv.classList.add("hidden");
}

// Hide loading
function hideLoading() {
    loading.classList.add("hidden");
}

// Display error
function showError(message) {
    errorDiv.textContent = message;
    errorDiv.classList.remove("hidden");
}

// Create quote HTML
function displayQuote(quote, author) {
    quoteContainer.innerHTML = `
        <p>"${quote}"</p>
        <h4>- ${author}</h4>
    `;
    quoteContainer.classList.add("show");
}

// Fetch quote
async function getQuote() {
    showLoading();

    try {
        const response = await fetch("https://dummyjson.com/quotes/random");

        if (!response.ok) {
            throw new Error("Failed to fetch quote");
        }

        const data = await response.json();

        displayQuote(data.quote, data.author);
    } catch (error) {
        showError("Error fetching quote. Please try again.");
        console.error(error);
    } finally {
        hideLoading();
    }
}

// Event listener
button.addEventListener("click", getQuote);

// Load first quote automatically
getQuote();