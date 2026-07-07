import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedCategories from "../components/FeaturedCategories";
import FeaturedProducts from "../components/FeaturedProducts";


const Home = ({cartItems,setCartItems}) => {
  return (
    <>
      <Navbar cartItems={cartItems}/>
      <Hero/>
      <FeaturedCategories />
       <FeaturedProducts setCartItems={setCartItems} />

    </>
  );

};

export default Home;

