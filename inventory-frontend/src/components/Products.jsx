import { Wrapper } from "./Wrapper";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export const Products = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const response = await fetch("http://localhost:8000/products");
      const content = await response.json();
      setProducts(content);
    })();
  }, []);

  console.log(products);

  const del = async (id) => {
    if (window.confirm("Are you sure to delete this record?")) {
      await fetch(`http://localhost:8000/products/${id}`, {
        method: "DELETE",
      });

      setProducts(products.filter((p) => p.id !== id));
    }
  };

  return (
    <Wrapper>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Products</h2>
        <Link
          to={`/create`}
          className="px-3 py-1 border rounded-md text-sm text-gray-700 hover:bg-gray-100"
        >
          Add
        </Link>
      </div>

      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-2">Id</th>
              <th className="p-2">Name</th>
              <th className="p-2">Price</th>
              <th className="p-2">Quantity</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((product) => (
                <tr key={product.id} className="border-t">
                  <td className="p-2">{product.id}</td>
                  <td className="p-2">{product.name}</td>
                  <td className="p-2">${product.price}</td>
                  <td className="p-2">{product.quantity}</td>
                  <td className="p-2">
                    <a
                      onClick={() => del(product.id)}
                      className="px-2 py-1 text-sm border rounded-md text-red-600 hover:bg-red-50"
                    >
                      Delete
                    </a>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-500">
                  No products available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Wrapper>
  );
};
