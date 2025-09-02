function checkPalindrome() {
    const inputText = document.getElementById('inputText').value;
    const result = document.getElementById('result');

    // Remove non-alphanumeric characters and convert to lowercase
    const cleanedText = inputText.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();

    // Check if the cleaned text is a palindrome
    const reversedText = cleanedText.split('').reverse().join('');

    if (cleanedText === reversedText) {
        result.textContent = `"${inputText}" is a palindrome!`;
        result.className = 'valid';
    } else {
        result.textContent = `"${inputText}" is not a palindrome.`;
        result.className = 'invalid';
    }
}
 