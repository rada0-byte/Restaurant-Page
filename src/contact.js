function contactPage() {
  const content = document.querySelector("#content");

  const heading = document.createElement("h1");
  heading.textContent = "contact us";
  content.appendChild(heading);

  const phoneNum = document.createElement("p");
  phoneNum.textContent = "020 1234 5678";
  content.appendChild(phoneNum);

  const email = document.createElement("p");
  email.textContent = "hello@myrestaurant.com";
  content.appendChild(email);

  const address = document.createElement("p");
  address.textContent = "25 Food Street, London";
  content.appendChild(address);
}
export default contactPage;
