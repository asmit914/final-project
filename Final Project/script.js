
// Get HTML elements

const guestName = document.getElementById("guestName");
const roomType = document.getElementById("roomType");

const checkIn = document.getElementById("checkIn");
const checkOut = document.getElementById("checkOut");

const guests = document.getElementById("guests");
const extraBed = document.getElementById("extraBed");

const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");

const errorMessage = document.getElementById("errorMessage");


// Set today's date as the minimum date

function getToday() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

checkIn.min = getToday();
checkOut.min = getToday();


// Update checkout minimum date

checkIn.addEventListener("change", function () {

    if (!checkIn.value) return;

    const nextDay = new Date(
        checkIn.value + "T00:00:00"
    );

    nextDay.setDate(nextDay.getDate() + 1);

    const year = nextDay.getFullYear();

    const month = String(
        nextDay.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        nextDay.getDate()
    ).padStart(2, "0");

    const minimumDate = `${year}-${month}-${day}`;

    checkOut.min = minimumDate;

    if (checkOut.value && checkOut.value < minimumDate) {
        checkOut.value = "";
    }

});


// Calculate hotel price

function calculateHotelPrice() {

    errorMessage.textContent = "";

    // Get values

    const name = guestName.value.trim();

    const selectedRoomPrice = Number(roomType.value);

    const startDate = checkIn.value;
    const endDate = checkOut.value;

    const guestCount = Number(guests.value);

    const extraBedPrice = Number(extraBed.value);


    // Validation

    if (!name) {
        errorMessage.textContent =
            "Please enter your name.";
        return;
    }

    if (!selectedRoomPrice) {
        errorMessage.textContent =
            "Please select a room type.";
        return;
    }

    if (!startDate || !endDate) {
        errorMessage.textContent =
            "Please select both check-in and check-out dates.";
        return;
    }

    if (startDate < getToday()) {
        errorMessage.textContent =
            "Check-in date cannot be in the past.";
        return;
    }

    if (endDate <= startDate) {
        errorMessage.textContent =
            "Check-out date must be after check-in date.";
        return;
    }

    if (!Number.isInteger(guestCount) ||
        guestCount < 1 ||
        guestCount > 10) {

        errorMessage.textContent =
            "Please enter between 1 and 10 guests.";
        return;
    }


    // Calculate number of nights

    const checkInDate = new Date(
        startDate + "T00:00:00"
    );

    const checkOutDate = new Date(
        endDate + "T00:00:00"
    );

    const timeDifference =
        checkOutDate - checkInDate;

    const totalNights =
        timeDifference / (1000 * 60 * 60 * 24);


    // Calculate charges

    const roomCharges =
        selectedRoomPrice * totalNights;

    const extraCharges =
        extraBedPrice * totalNights;

    const subtotal =
        roomCharges + extraCharges;

    const tax =
        subtotal * 0.05;

    const totalAmount =
        subtotal + tax;


    // Display summary

    document.getElementById("summaryName").textContent =
        name;

    document.getElementById("summaryRoom").textContent =
        roomType.options[roomType.selectedIndex].text.split(" - ")[0];

    document.getElementById("summaryNights").textContent =
        totalNights;

    document.getElementById("summaryGuests").textContent =
        guestCount;

    document.getElementById("roomCharges").textContent =
        "₹" + roomCharges.toFixed(2);

    document.getElementById("extraCharges").textContent =
        "₹" + extraCharges.toFixed(2);

    document.getElementById("taxAmount").textContent =
        "₹" + tax.toFixed(2);

    document.getElementById("totalAmount").textContent =
        "₹" + totalAmount.toFixed(2);

}


// Calculate button

calculateBtn.addEventListener(
    "click",
    calculateHotelPrice
);


// Reset button

function resetCalculator() {

    document.getElementById("guestName").value = "";

    roomType.value = "";

    checkIn.value = "";
    checkOut.value = "";

    checkIn.min = getToday();
    checkOut.min = getToday();

    guests.value = 1;

    extraBed.value = "0";

    errorMessage.textContent = "";

    document.getElementById("summaryName").textContent = "-";
    document.getElementById("summaryRoom").textContent = "-";
    document.getElementById("summaryNights").textContent = "0";
    document.getElementById("summaryGuests").textContent = "0";

    document.getElementById("roomCharges").textContent = "₹0";
    document.getElementById("extraCharges").textContent = "₹0";
    document.getElementById("taxAmount").textContent = "₹0";
    document.getElementById("totalAmount").textContent = "₹0";

}

resetBtn.addEventListener("click", resetCalculator);
