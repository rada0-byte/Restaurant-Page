// index.js

import homePage from "./home.js";
import contactPage from "./contact.js";
import menu from "./menu.js";
import "./styles.css";

function loadPage(page) {
  const content = document.querySelector("#content");
  content.replaceChildren();
  page();
}
// home page
document
  .querySelector("#home-btn")
  .addEventListener("click", () => loadPage(homePage));

// menu page
document
  .querySelector("#menu-btn")
  .addEventListener("click", () => loadPage(menu));
// contact page
document
  .querySelector("#contact-btn")
  .addEventListener("click", () => loadPage(contactPage));

loadPage(homePage);
