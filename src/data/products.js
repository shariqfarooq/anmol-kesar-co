import almonds from "../assets/almond.jpg";
import walnuts from "../assets/walnut.png";
import saffron from "../assets/saffron.jpg";
import pista from "../assets/pistacho.png";
import honey from "../assets/honey.png";

const products = [
  {
    id: 1,
    name: "Premium Almonds",
    image: almonds,
    price: 1200,
    rating: 4.9,
      description:
    "Premium Kashmiri almonds rich in protein, healthy fats, and essential nutrients.",
    category: "Dry Fruits",
  },
  {
    id: 2,
    name: "Kashmiri Walnuts",
    image: walnuts,
    price: 400,
    rating: 4.8,
    description:
  "Fresh Kashmiri walnuts with a rich taste and high nutritional value.",
  category: "Dry Fruits",
  },
  {
    id: 3,
    name: "Pure Kashmiri Saffron",
    image: saffron,
    price: 350,
    rating: 5.0,
    description:
  "Pure Grade A Kashmiri saffron with a rich aroma and vibrant color.",
    category: "Saffron",

  },
    {
    id: 4,
    name: "Pure Kashmiri Pistacho",
    image: pista,
    price: 500,
    rating: 5.0,
       description:
  "Pure Grade A Pistacho with crispy.",
  category: "Dry Fruits",
},
{
 id: 5,
    name: "Honey",
    image: honey,
    price: 1000,
    rating: 5.0,
       description:
  "Pure Grade A Kashmiri Honey with good taste and  vibrant color.",
    category: "Honey",

},
];

export default products;