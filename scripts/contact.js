let submitButton = document.getElementById("submit-button");
let contactPage = document.getElementById("contact-page");

function submitForm(event) {
  event.preventDefault();
  contactPage.innerHTML = "<p>Thank you for your message</p>";
  contactPage.querySelector("p").style.fontSize = "24px";
}

submitButton.addEventListener("click", submitForm);
