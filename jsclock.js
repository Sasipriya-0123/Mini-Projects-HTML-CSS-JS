// Function to update the digital clock every second
function updateClock() {
    const timeElement = document.getElementById("time");
    const dateElement = document.getElementById("date");
    
    // Get current date and time
    const now = new Date();
    
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    const dayOfWeek = now.toLocaleString('en', { weekday: 'long' }); // Full day name
    const day = now.getDate();
    const month = now.getMonth();
    const year = now.getFullYear(); 
    
    // AM/PM format
    let ampm = "AM";
    if (hours >= 12) {
        ampm = "PM";
        if (hours > 12) hours -= 12;  // Convert 24-hour format to 12-hour format
    }
    if (hours === 0) hours = 12;  // If hour is 0, set it to 12 for 12-hour format

    // Add leading zeroes if necessary for minutes and seconds
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    // Format the time (HH:MM:SS AM/PM)
    timeElement.textContent = `${hours}:${minutes}:${seconds} ${ampm}`;

    // Format the date (Day, DD Month YYYY)
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const formattedDate = `${dayOfWeek}, ${day < 10 ? "0" + day : day} ${months[month]} ${year}`;
    dateElement.textContent = formattedDate;
}

// Call the updateClock function every second (1000ms)
setInterval(updateClock, 1000);

// Call updateClock initially to set time right away
updateClock();
