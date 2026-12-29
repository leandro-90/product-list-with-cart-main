import {
  categoryCard,
  imageCard,
  iconCartCard,
  priceCard,
  titleAddItemCard,
  titleCard,
} from "../script/Constants.js";

class Card {
  constructor(image, iconImage, textAddCart, category, title, price) {
    this._image = image;
    this._iconImage = iconImage;
    this._textAddCart = textAddCart;
    this._category = category;
    this._title = title;
    this._price = price;
  }
  render() {
    imageCard.src = this._image;
    iconCartCard.src = this._iconImage;
    titleAddItemCard.textContent = this._textAddCart;
    categoryCard.textContent = this._category;
    titleCard.textContent = this._title;
    priceCard.textContent = this._price;
  }
}

const cards = {
  cardWaffle: {
    image: "../assets/images/image-waffle-desktop.jpg",
    category: "Waffle",
    title: "Waffle with Berries",
    price: "$6.50",
    iconCart: "../assets/images/icon-add-to-cart.svg",
    titleAddItem: "Add to Cart",
  },
};

const { image, category, title, price, iconCart, titleAddItem } =
  cards.cardWaffle;

const item = new Card(image, iconCart, titleAddItem, category, title, price);
item.render();
