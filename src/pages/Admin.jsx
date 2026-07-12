import ProductTable from "../components/ProductTable";
import { Link } from "react-router-dom";
const Admin = () => {
  return (
   <div className="flex-1 p-8 bg-gray-100">

  <div className="flex justify-between items-center mb-6">
    <h1 className="text-3xl font-bold">
      Products
    </h1>

    <Link
      to="/admin/add-product"
      className="bg-green-700 text-white px-5 py-3 rounded-lg hover:bg-green-800"
    >
      + Add Product
    </Link>
  </div>

  <ProductTable />

</div>
  );
};

export default Admin;