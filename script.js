const calendar = document.getElementById("calendar");
const streakEl = document.getElementById("streak");
const progressEl = document.getElementById("progress");
const themeBtn = document.getElementById("themeBtn");
const resetBtn = document.getElementById("resetBtn");


const daysInMonth = 30;
const todayDate = new Date().getDate();

let habitData = JSON.parse(localStorage.getItem("habitData")) || {};

function updateStats(){
    const completedDays = Object.keys(habitData).length;
    const progress = Math.round((completedDays / daysInMonth) * 100);
    progressEl.innerText = progress;

    let streak = 0;
    for(let i = todayDate; i >= 1; i--){
        if(habitData[i]) streak++;
        else break;
    }
    streakEl.innerText = streak;
}

for (let i = 1; i <= daysInMonth; i++) {

    const day = document.createElement("div");
    day.classList.add("day");
    day.innerText = i;

    if(i === todayDate){
        day.classList.add("today");
    }

    if(habitData[i]){
        const level = Math.min(habitData[i],3);
        day.classList.add(`level-${level}`);
    }

    day.addEventListener("click", () => {

        habitData[i] = (habitData[i] || 0) + 1;
        if(habitData[i] > 3) habitData[i] = 1;

        localStorage.setItem("habitData", JSON.stringify(habitData));
        location.reload();
    });

    calendar.appendChild(day);
}

updateStats();

/* Dark Mode */
themeBtn.addEventListener("click",()=>{
    document.body.classList.toggle("dark");
});
/* RESET FUNCTION */
resetBtn.addEventListener("click", () => {

    const confirmReset = confirm("Are you sure you want to reset all data?");

    if(confirmReset){
        localStorage.removeItem("habitData");
        habitData = {};
        calendar.innerHTML = "";
        location.reload();
    }

});
