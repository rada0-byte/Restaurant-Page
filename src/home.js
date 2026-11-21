// home.js

function homePage() {
  const content = document.querySelector("#content");

  const heading = document.createElement("h1");
  heading.textContent = "Welcome to My Restaurant";

  const paragraph = document.createElement("p");
  paragraph.textContent =
    "Enjoy delicious food made with love and fresh ingredients.";

  content.appendChild(heading);
  content.appendChild(paragraph);
}

export default homePage;
