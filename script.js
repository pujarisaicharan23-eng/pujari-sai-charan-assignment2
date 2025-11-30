// Online Booking Form Validation 
// (just doing basic checks here, nothing too fancy)

document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("bookingForm");

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const serviceInput = document.getElementById("service");
  const dateInput = document.getElementById("date");
  const timeInput = document.getElementById("time");
  const consentInput = document.getElementById("consent");

  // error spans
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const phoneError = document.getElementById("phoneError");
  const serviceError = document.getElementById("serviceError");
  const dateError = document.getElementById("dateError");
  const timeError = document.getElementById("timeError");
  const patientTypeError = document.getElementById("patientTypeError");
  const consentError = document.getElementById("consentError");
  const successMessage = document.getElementById("successMessage");


  form.addEventListener("submit", (e) => {

    let valid = true;

    // quick clean-up of phone number (just removing spaces/dashes)
    const phoneNum = phoneInput.value.replace(/\D/g, "");

    if (nameInput.value.trim() === "") {
      nameError.style.display = "block";
      valid = false;
    } else {
      nameError.style.display = "none";
    }

    // basic email check (not using regex, keeping it simple)
    if (!emailInput.value.includes("@") || !emailInput.value.includes(".")) {
      emailError.style.display = "block";
      valid = false;
    } else {
      emailError.style.display = "none";
    }

    if (phoneNum.length < 8) {
      phoneError.style.display = "block";
      valid = false;
    } else {
      phoneError.style.display = "none";
    }

    if (serviceInput.value === "") {
      serviceError.style.display = "block";
      valid = false;
    } else {
      serviceError.style.display = "none";
    }

    if (dateInput.value === "") {
      dateError.style.display = "block";
      valid = false;
    } else {
      dateError.style.display = "none";
    }

    if (timeInput.value === "") {
      timeError.style.display = "block";
      valid = false;
    } else {
      timeError.style.display = "none";
    }

    // checking radio buttons manually
    if (!document.querySelector('input[name="patientType"]:checked')) {
      patientTypeError.style.display = "block";
      valid = false;
    } else {
      patientTypeError.style.display = "none";
    }

    if (!consentInput.checked) {
      consentError.style.display = "block";
      valid = false;
    } else {
      consentError.style.display = "none";
    }

    if (!valid) {
      e.preventDefault();
      successMessage.style.display = "none";
      return;
    }

    // If valid:
    e.preventDefault();
    successMessage.style.display = "block";

    // clearing form (simple reset)
    form.reset();

  });

});
