// home.js

function homePage() {
  const content = document.querySelector("#content");

  const pageDiv = document.createElement("div");
  pageDiv.classList.add("home-page");
  const heading = document.createElement("h1");
  heading.textContent = "Welcome to My Restaurant";

  const paragraph = document.createElement("p");
  paragraph.textContent =
    "Enjoy delicious food made with love and fresh ingredients.";

  pageDiv.appendChild(heading);
  pageDiv.appendChild(paragraph);
  content.appendChild(pageDiv);

  const openHoursDiv = document.createElement("div");
  openHoursDiv.classList.add("open-hours");
  const openP1 = document.createElement("p");
  openP1.textContent = "Monday-Friday: 11:00 AM - 10:00 PM";
  openHoursDiv.appendChild(openP1);

  const openP2 = document.createElement("p");
  openP2.textContent = "Saturday-Sunday: 12:00 PM - 9:00 PM";
  openHoursDiv.appendChild(openP2);
  pageDiv.appendChild(openHoursDiv);

  const locationDiv = document.createElement("div");
  locationDiv.classList.add("location");
  const locationP = document.createElement("p");
  locationP.textContent = "555 foodie Street, foodie City, FoodieLand";
  locationDiv.appendChild(locationP);
  pageDiv.appendChild(locationDiv);
}

export default homePage;
