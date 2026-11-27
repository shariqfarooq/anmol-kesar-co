
import Hero from "../components/Hero";
import FeaturedCategories from "../components/FeaturedCategories";
import FeaturedProducts from "../components/FeaturedProducts";


const Home = ({
  setCartItems,
  wishlist,
  setWishlist,
}) => {
  return (
    <>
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

