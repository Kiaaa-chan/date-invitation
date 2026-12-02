
document.addEventListener("DOMContentLoaded", () => {

    // GET HTML ELEMENTS
    const invitation = document.getElementById("invitation");
    const datePlanner = document.getElementById("datePlanner");
    const confirmation = document.getElementById("confirmation");

    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");

    const dateForm = document.getElementById("dateForm");

    const dateInput = document.getElementById("date");
    const timeInput = document.getElementById("time");
    const locationInput = document.getElementById("location");
    const noteInput = document.getElementById("note");

    // CONFIRMATION ELEMENTS
    const showDate = document.getElementById("showDate");
    const showTime = document.getElementById("showTime");
    const showLocation = document.getElementById("showLocation");
    const noteRow = document.getElementById("noteRow");
    const showNote = document.getElementById("showNote");

    // SET MINIMUM DATE TO TODAY
    const today = new Date();
    const localToday = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    if (dateInput) {
        dateInput.min = localToday;
    }

    // YES BUTTON - OPEN DATE PLANNER
    yesBtn.addEventListener("click", () => {
        invitation.classList.add("hidden");
        datePlanner.classList.remove("hidden");
    });

    // NO BUTTON - DODGE THE CURSOR
    function dodgeButton() {
        const buttonWidth = noBtn.offsetWidth;
        const buttonHeight = noBtn.offsetHeight;

        const maxX = Math.max(0, window.innerWidth - buttonWidth - 20);
        const maxY = Math.max(0, window.innerHeight - buttonHeight - 20);

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        noBtn.style.position = "fixed";
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
        noBtn.style.zIndex = "9999";
    }

    noBtn.addEventListener("pointerenter", dodgeButton);

    noBtn.addEventListener("click", (event) => {
        event.preventDefault();
        dodgeButton();
    });

    // DATE FORM SUBMISSION
    dateForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const selectedDate = dateInput.value;
        const selectedTime = timeInput.value;
        const selectedLocation = locationInput.value.trim();
        const selectedNote = noteInput.value.trim();

        // VALIDATE INPUTS
        if (!selectedDate || !selectedTime || !selectedLocation) {
            alert("Please fill in the date, time and location!");
            return;
        }

        // FORMAT DATE
        const dateParts = selectedDate.split("-").map(Number);
        const formattedDate = new Date(
            dateParts[0],
            dateParts[1] - 1,
            dateParts[2]
        ).toLocaleDateString("en-KE", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });

        // FORMAT TIME
        const [hours, minutes] = selectedTime.split(":");
        const formattedTime = new Date(
            2000, 0, 1, Number(hours), Number(minutes)
        ).toLocaleTimeString("en-KE", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true
        });

        // DISPLAY CONFIRMATION DETAILS
        showDate.textContent = formattedDate;
        showTime.textContent = formattedTime;
        showLocation.textContent = selectedLocation;

        // DISPLAY OPTIONAL NOTE
        if (selectedNote) {
            showNote.textContent = selectedNote;
            noteRow.classList.remove("hidden");
        } else {
            noteRow.classList.add("hidden");
        }

        // SHOW FINAL INVITATION
        datePlanner.classList.add("hidden");
        confirmation.classList.remove("hidden");

        // RETURN PAGE TO TOP
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});
