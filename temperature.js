function convertTemperature() {
    // Get the input value and selected units
    const inputTemp = parseFloat(document.getElementById("inputTemp").value);
    const inputUnit = document.getElementById("inputUnit").value;
    const outputUnit = document.getElementById("outputUnit").value;
    
    let convertedTemp;

    // Check if input is a valid number
    if (isNaN(inputTemp)) {
        alert("Please enter a valid temperature.");
        return;
    } 

    // Conversion logic
    if (inputUnit === "Celsius") {
        if (outputUnit === "Fahrenheit") {
            convertedTemp = (inputTemp * 9/5) + 32;
        } else if (outputUnit === "Kelvin") {
            convertedTemp = inputTemp + 273.15;
        } else {
            convertedTemp = inputTemp;  // Celsius to Celsius
        }
    } else if (inputUnit === "Fahrenheit") {
        if (outputUnit === "Celsius") {
            convertedTemp = (inputTemp - 32) * 5/9;
        } else if (outputUnit === "Kelvin") {
            convertedTemp = (inputTemp - 32) * 5/9 + 273.15;
        } else {
            convertedTemp = inputTemp;  // Fahrenheit to Fahrenheit
        }
    } else if (inputUnit === "Kelvin") {
        if (outputUnit === "Celsius") {
            convertedTemp = inputTemp - 273.15;
        } else if (outputUnit === "Fahrenheit") {
            convertedTemp = (inputTemp - 273.15) * 9/5 + 32;
        } else {
            convertedTemp = inputTemp;  // Kelvin to Kelvin
        }
    }

    // Display the converted temperature
    document.getElementById("outputTemp").value = convertedTemp.toFixed(2);
}
