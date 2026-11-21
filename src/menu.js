function menu() {
  const content = document.querySelector("#content");
  const head1 = document.createElement("h1");
  head1.textContent = "Our menu";
  content.appendChild(head1);

  const paragraph = document.createElement("p");
  paragraph.textContent = " Explore our delicious dishes";
  content.appendChild(paragraph);

  const head2 = document.createElement("h2");
  head2.textContent = "Main Courses";
  content.appendChild(head2);

  function dishCreator(name) {
    const dish = document.createElement("p");
    dish.textContent = name;
    content.appendChild(dish);
  }
  dishCreator(" Creamy Garlic Pasta — £12.50");
  dishCreator(" Grilled Chicken Burger — £11.50");
  dishCreator("  Margherita Pizza — £10.00");
}
export default menu;
