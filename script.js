const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

const aboutButton = document.querySelector("#about-button");
const moreAbout = document.querySelector("#more-about");
aboutButton.addEventListener("click", () => {
  moreAbout.hidden = !moreAbout.hidden;
  aboutButton.setAttribute("aria-expanded", String(!moreAbout.hidden));
  aboutButton.textContent = moreAbout.hidden ? "Read more +" : "Show less −";
});

const showMessage = document.querySelector("#show-message");
document.querySelectorAll(".show-button").forEach((button) => {
  button.addEventListener("click", () => {
    showMessage.textContent = `${button.dataset.city} is a demo show. Tickets are not available.`;
  });
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.querySelector("#name").value.trim();
  const message = document.querySelector("#message").value.trim();
  const response = document.querySelector("#form-message");
  if (!name || !message) {
    response.textContent = "Please enter your name and message.";
    return;
  }
  response.textContent = `Thanks, ${name}! This is a demo, so your message was not sent.`;
});
