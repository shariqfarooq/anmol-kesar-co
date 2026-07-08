import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedCategories from "../components/FeaturedCategories";
import FeaturedProducts from "../components/FeaturedProducts";


const Home = ({
  cartItems,
  setCartItems,
  wishlist,
  setWishlist,
}) => {
  return (
    <>
      <Navbar
  cartItems={cartItems}
  wishlist={wishlist}
/>
      <Hero/>
      <FeaturedCategories />
       <FeaturedProducts
  setCartItems={setCartItems}
  wishlist={wishlist}
  setWishlist={setWishlist}
/>

    </>
  );

};

export default Home;

