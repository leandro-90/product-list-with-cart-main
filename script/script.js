const card = {
  image: "../assets/images/image-waffle-desktop.jpg",
  category: "Waffle",
  title: "Waffle with Berries",
  price: "$6.50",
  iconCart: "../assets/images/icon-add-to-cart.svg",
  titleAddItem: "Add to Cart",
};

const { image, category, title, price, iconCart, titleAddItem } = card;

const imageCard = document.querySelector(".grid__card-image");
const iconCartCard = document.querySelector(".grid__icon-cart");
const titleAddItemCard = document.querySelector(".grid__title-addItem");
const categoryCard = document.querySelector(".grid__card-category");
const titleCard = document.querySelector(".grid__card-title");
const priceCard = document.querySelector(".grid__card-price");

imageCard.src = image;
iconCartCard.src = iconCart;
titleAddItemCard.textContent = titleAddItem;
categoryCard.textContent = category;
titleCard.textContent = title;
priceCard.textContent = price;
