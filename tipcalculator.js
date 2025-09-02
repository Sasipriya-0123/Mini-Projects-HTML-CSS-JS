// Function to handle the calculation of the tip, total amount, and amount per person
function calculateTip() {
    // Get user inputs
    const billAmount = parseFloat(document.getElementById("billAmount").value);
    const tipPercentage = document.getElementById("tipPercentage").value;
    const customTip = parseFloat(document.getElementById("customTip").value);
    const splitBill = parseInt(document.getElementById("splitBill").value);

    // Validate bill amount input
    if (isNaN(billAmount) || billAmount <= 0) {
        alert("Please enter a valid bill amount.");
        return;
    }

    // Determine the tip percentage
    let tipPercent = 0;
    if (tipPercentage === "custom" && !isNaN(customTip) && customTip > 0) {
        tipPercent = customTip;
    } else {
        tipPercent = parseFloat(tipPercentage);
    }

    // Calculate the tip and total amount
    const calculatedTip = (billAmount * tipPercent) / 100;
    const totalAmount = billAmount + calculatedTip;

    // Calculate the amount per person if the bill is split
    const amountPerPerson = totalAmount / splitBill;

    // Display the results
    document.getElementById("calculatedTip").textContent = calculatedTip.toFixed(2);
    document.getElementById("totalAmount").textContent = totalAmount.toFixed(2);
    document.getElementById("amountPerPerson").textContent = amountPerPerson.toFixed(2);
}

// Show the custom tip input when "Custom" is selected
document.getElementById("tipPercentage").addEventListener("change", function() {
    const customInput = document.getElementById("customTip");
    if (this.value === "custom") {
        customInput.style.display = "block";
    } else {
        customInput.style.display = "none";
    }
});

// Set initial state for the custom tip input
if (document.getElementById("tipPercentage").value !== "custom") {
    document.getElementById("customTip").style.display = "none";
}
 