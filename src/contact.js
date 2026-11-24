function contactPage() {
  const content = document.querySelector("#content");

  const pageDiv = document.createElement("div");
  pageDiv.classList.add("home-page");

  const contactDiv = document.createElement("div");
  pageDiv.classList.add("contact-page");

  const heading = document.createElement("h1");
  heading.textContent = "contact us";
  pageDiv.appendChild(heading);

  const paragraph = document.createElement("p");
  paragraph.textContent = " Here is our contact details";
  pageDiv.appendChild(paragraph);

  const phoneNum = document.createElement("p");
  phoneNum.textContent = "020 1234 5678";
  contactDiv.appendChild(phoneNum);

  const email = document.createElement("p");
  email.textContent = "hello@myrestaurant.com";
  contactDiv.appendChild(email);

  const address = document.createElement("p");
  address.textContent = "25 Food Street, London";
  contactDiv.appendChild(address);

  pageDiv.appendChild(contactDiv);
  content.appendChild(pageDiv);
}
export default contactPage;
