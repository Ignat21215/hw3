export const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "audio",
    price: 120,
    discount: 25,
    inStock: true,
    isNew: false,
    image: "./public/images/headphones.jpg",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    category: "accessories",
    price: 85,
    discount: 0,
    inStock: true,
    isNew: true,
    image: "./public/images/keyboard.jpg",
  },
  {
    id: 3,
    name: "Wireless Mouse",
    category: "accessories",
    price: 45,
    discount: 0,
    inStock: false,
    isNew: false,
    image: "./public/images/mouse.jpg",
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    category: "audio",
    price: 60,
    discount: 20,
    inStock: true,
    isNew: false,
    image: "./public/images/speaker.jpg",
  },
  {
    id: 5,
    name: "Smart Watch",
    category: "wearables",
    price: 200,
    discount: 10,
    inStock: true,
    isNew: false,
    image: "./public/images/smart_watch.jpg",
  },
  {
    id: 6,
    name: "Wireless Earbuds",
    category: "audio",
    price: 95,
    discount: 0,
    inStock: true,
    isNew: true,
    image: "./public/images/earbuds.jpg",
  },
];

export type productsType = {
  id:number;
  name:string;
  category:string;
  price:number;
  discount:number;
  inStock:boolean;
  isNew:boolean;
  image:string;
}