function showMessage() {
    alert("Welcome to my Web Development Journey! 🚀");
}

// Display current date
function showDate() {
    const today = new Date();

    document.getElementById("date").innerHTML =
        "Today's Date: " + today.toDateString();
}

console.log("Website loaded successfully!");