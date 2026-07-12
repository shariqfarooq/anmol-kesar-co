import almonds from "../assets/almonds/almond.jpg";
import almond1 from "../assets/almonds/almond1.jpg"
import almond2 from "../assets/almonds/almond2.jpg";

import walnuts from "../assets/walnuts/walnut.png";
import walnut1 from "../assets/walnuts/walnut1.jpg";
import walnut2 from "../assets/walnuts/walnut2.jpg";

import saffron from "../assets/saffron/saffron.jpg";
import saffron1 from "../assets/saffron/saffron1.jpg";
import saffron2 from "../assets/saffron/saffron2.jpg";


import pista from "../assets/pistacho/pistacho.png";


import honey from "../assets/honey/honey.png";



const products = [
  {
    id: 1,
    name: "Premium Almonds",
    images: [
      almonds,
  almond1,
  almond2,
],

    variants: [
  {
    size: "250g",
    price: 350,
  },
  {
    size: "500g",
    price: 650,
  },
  {
    size: "1kg",
    price: 1200,
  },
],
    rating: 4.9,
      description:
    "Premium Kashmiri almonds rich in protein, healthy fats, and essential nutrients.",
    category: "Dry Fruits",
  },
  {
    id: 2,
    name: "Kashmiri Walnuts",
       images: [
        walnuts,
  walnut1,
  walnut2,
  
],
    variants: [
  {
    size: "250g",
    price: 200,
  },
  {
    size: "500g",
    price: 400,
  },
  {
    size: "1kg",
    price: 800,
  },
],
    rating: 4.8,
    description:
  "Fresh Kashmiri walnuts with a rich taste and high nutritional value.",
  category: "Dry Fruits",
  },
  {
    id: 3,
    name: "Pure Kashmiri Saffron",
       images: [
        saffron,
        saffron1,
        saffron2,
],
    variants: [
  {
    size: "1gm",
    price: 350,
  },
  {
    size: "2gm",
    price: 700,
  },
  {
    size: "5gm",
    price: 1500,
  },
],
    rating: 5.0,
    description:
  "Pure Grade A Kashmiri saffron with a rich aroma and vibrant color.",
    category: "Saffron",

  },
    {
    id: 4,
    name: "Pure Kashmiri Pistacho",
          images: [
        pista,
        pista,
        pista,
],
    variants: [
  {
    size: "250g",
    price: 300,
  },
  {
    size: "500g",
    price: 600,
  },
  {
    size: "1kg",
    price: 1200,
  },
],
    rating: 5.0,
       description:
  "Pure Grade A Pistacho with crispy.",
  category: "Dry Fruits",
},
{
 id: 5,
    name: "Honey",
          images: [
        honey,
        honey,
        honey,
],

    variants: [
  {
    size: "250ml",
    price: 250,
  },
  {
    size: "500ml",
    price: 500,
  },
  {
    size: "1l",
    price: 100,
  },
],
    rating: 5.0,
       description:
  "Pure Grade A Kashmiri Honey with good taste and  vibrant color.",
    category: "Honey",

},
];

export default products;