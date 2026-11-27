import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = ({
  cartItems,
  wishlist,
  search,
  setSearch,
}) => {
  return (
    <>
      <Navbar
        cartItems={cartItems}
        wishlist={wishlist}
        search={search}
        setSearch={setSearch}
      />

      <Outlet />
            <Footer />

    </>
  );
};

export default Layout;