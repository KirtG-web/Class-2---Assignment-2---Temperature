function convertTemperature() {
  // Prompt for Celsius input
  let temperature = prompt("Enter the temperature in Celsius:");

  // Convert to number
  temperature = parseFloat(temperature);

  // Check if it's valid
  if (isNaN(temperature)) {
    document.getElementById("output").innerText = "❗ Invalid input. Please enter a number.";
    console.error("Invalid input.");
  } else {
    // Convert to Fahrenheit
    let fahrenheit = (temperature * 9 / 5) + 32;

    // Show result in HTML
    document.getElementById("output").innerText =
      `${temperature}°C is equal to ${fahrenheit.toFixed(2)}°F`;

    // Log to console
    console.log(`${temperature}°C = ${fahrenheit.toFixed(2)}°F`);
  }
}

// Run once on page load
convertTemperature();

// Also run when "Convert Again" is clicked
document.getElementById("convertAgainBtn").addEventListener("click", convertTemperature);


