function updateCurrentTime(){
    const el = document.getElementById("currentTime");
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2,"0");
    const ampm = hours >= 12 ? "pm" : "am";
    
    hours = hours % 12 || 12;
    const h = hours.toString().padStart(2, "0");
    el.textContent = `${h} : ${minutes} ${ampm}`;
}

updateCurrentTime();
setInterval(updateCurrentTime, 60 * 1000);

const fb = document.getElementById("feedback");
let timeout;

function showFeedback(message){
    fb.textContent = message;
    fb.classList.add("show");

    clearTimeout(timeout);
    timeout = setTimeout(() => {
        fb.classList.remove("show");
    }, 2000);
}

document.getElementById("reserveBtn").addEventListener("click", () => {
    showFeedback("Reserve clicked.");
});

document.getElementById("cancelBtn").addEventListener("click", () => {
    document.getElementById("reserve-form").reset();
    showFeedback("Cancel clicked.");
    updateCurrentTime();
});