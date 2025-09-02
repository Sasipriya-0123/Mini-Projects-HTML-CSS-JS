// Function to update word and character counts
function updateCounts() {
    const textInput = document.getElementById('textInput').value;

    // Count characters (including spaces)
    const charCount = textInput.length;

    // Count words (split by whitespace and filter empty strings)
    const wordCount = textInput.trim() === '' ? 0 : textInput.trim().split(/\s+/).length;

    // Display the counts
    document.getElementById('charCount').textContent = charCount;
    document.getElementById('wordCount').textContent = wordCount;
}

// Event listener to trigger the updateCounts function as user types 
document.getElementById('textInput').addEventListener('input', updateCounts);

