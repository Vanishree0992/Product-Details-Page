import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="text-center mt-10 text-gray-600">Loading products...</p>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-blue-600 mb-6 text-center">Products</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow p-4 hover:shadow-lg transition flex flex-col"
          >
            <img
              src={product.image}
              alt={product.title}
              className="h-40 w-full object-contain mb-3"
            />
            <h2 className="font-semibold text-lg line-clamp-2">{product.title}</h2>
            <p className="text-blue-600 font-bold mt-2">${product.price}</p>
            <Link
              to={`/product/${product.id}`}
              className="mt-auto bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition text-center"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
