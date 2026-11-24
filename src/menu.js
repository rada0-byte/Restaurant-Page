function menu() {
  const content = document.querySelector("#content");
  const pageDiv = document.createElement("div");
  pageDiv.classList.add("home-page");
  const head1 = document.createElement("h1");
  head1.textContent = "Our menu";
  pageDiv.appendChild(head1);

  const menuDiv = document.createElement("div");
  menuDiv.classList.add("menu-div");

  const paragraph = document.createElement("p");
  paragraph.textContent = " Explore our delicious dishes";
  menuDiv.appendChild(paragraph);

  const head2 = document.createElement("h2");
  head2.textContent = "Main Courses";
  menuDiv.appendChild(head2);

  const sweetsDiv = document.createElement("div");
  sweetsDiv.classList.add("sweets");

  const paragraphS = document.createElement("p");
  paragraphS.textContent = " Some of our delicious Sweets";
  sweetsDiv.appendChild(paragraphS);

  pageDiv.appendChild(menuDiv);
  pageDiv.appendChild(sweetsDiv);
  content.appendChild(pageDiv);

  function dishCreator(name, parent) {
    const dish = document.createElement("p");
    dish.textContent = name;
    parent.appendChild(dish);
  }
  dishCreator("Creamy Garlic Pasta — £12.50", menuDiv);
  dishCreator("Grilled Chicken Burger — £11.50", menuDiv);
  dishCreator("Margherita Pizza — £10.00", menuDiv);

  // function pastryCreator(name) {
  //   const pastry = document.createElement("p");
  //   pastry.textContent = name;
  //   sweetsDiv.appendChild(pastry);
  // }
  dishCreator(" pancakes — £6.50", sweetsDiv);
  dishCreator(" pain au choc — £3.50", sweetsDiv);
  dishCreator(" choc cookies — £5.50", sweetsDiv);
}
export default menu;
