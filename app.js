const listEl = document.querySelector(".cards-list");
const categoryEl = document.getElementById("category");

const BASE_URL = "https://jsonbek.uz/api/products?style=";

async function getData(category = "comedy") {
  try {
    let response = await fetch(BASE_URL + category);
    if (!response.ok) {
      throw new Error("Xatolik bor: " + response.status);
    }
    let data = await response.json();
    updateUI(data);
  } catch (error) {
    console.error(error.message);
  }
}
function updateUI(products) {
  listEl.innerHTML = "";
  products.forEach((product) => {
    const li = document.createElement("li");
    li.classList.add("cards-item");
    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.title;
    const title = document.createElement("h2");
    title.textContent = product.title;
    const desc = document.createElement("p");
    desc.textContent = product.description;
    const price = document.createElement("span");
    price.textContent = product.price + " so'm";
    const available = document.createElement("h4");
    available.textContent = product.available ? "Mavjud" : "Mavjud emas!";
    li.append(img, title, desc, price, available);
    listEl.append(li);
  });
}
getData();

categoryEl.addEventListener("change", (e) => {
  getData(e.target.value);
});
