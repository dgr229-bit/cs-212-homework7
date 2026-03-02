console.log("Hello World!");

let userName = "Daniel";
let resumeDownloaded = false;

const resumeBtn = document.getElementById("downloadBtn");

resumeBtn.addEventListener("click", function() {

  if (resumeDownloaded === false) {
    alert("Your resume downloaded successfully!");
    resumeDownloaded = true;
  }

});

function showGreeting(name) {
    return "Hello, my name is " + name + ". Welcome to my portfolio!";
}

function daysUntilDeadline(deadline) {
  const today = new Date();
  const endDate = new Date(deadline);

  const diffTime = endDate - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return diffDays;
}
// Show greeting message on page
document.getElementById("greetingMsg").textContent = showGreeting(userName);

// Set a deadline date (CHANGE if professor gave one)
const daysLeft = daysUntilDeadline("May 10, 2026");

document.getElementById("deadlineMsg").textContent =
"Days until semester deadline: " + daysLeft;