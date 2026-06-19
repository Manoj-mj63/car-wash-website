// Get Elements
const modal = document.getElementById("bookingModal");
const bookBtn = document.querySelector(".book-btn");
const scheduleBtn = document.querySelector(".schedule-btn");
const closeBtn = document.querySelector(".close");

// Open Modal from Navbar
if(bookBtn){
    bookBtn.addEventListener("click", () => {
        modal.style.display = "flex";
    });
}

// Open Modal from Hero Section
if(scheduleBtn){
    scheduleBtn.addEventListener("click", () => {
        modal.style.display = "flex";
    });
}

// Close Modal
if(closeBtn){
    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });
}

// Close when clicking outside modal
window.addEventListener("click", (e) => {
    if(e.target === modal){
        modal.style.display = "none";
    }
});

// Form Submission
const bookingForm = document.querySelector(".modal-content form");

if(bookingForm){

    bookingForm.addEventListener("submit", function(e){

        e.preventDefault();

        const name =
        bookingForm.querySelector('input[type="text"]').value;

        const email =
        bookingForm.querySelector('input[type="email"]').value;

        const service =
        bookingForm.querySelector("select").value;

        alert(
            "Booking Confirmed!\n\n" +
            "Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Service: " + service
        );

        bookingForm.reset();

        modal.style.display = "none";

    });

}