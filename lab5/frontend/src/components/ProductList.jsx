import { useEffect, useState } from "react";
import Product from "./Product";

const fetchProducts = async () => {
  const resp = await fetch("https://dummyjson.com/products");

  if (!resp.ok) {
    throw new Error("Unable to fetch products");
  }

  const data = await resp.json();
  return data.products;
};

const ProductList = () => {
  const [mProducts, setMProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getProducts = async () => {
      try {
        const products = await fetchProducts();
        setMProducts(products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl font-semibold text-indigo-600 animate-pulse">
          Loading products...
        </p>
      </div>
    );
  }

  if (error) {
    return <div className="text-center py-20 text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-slate-100 px-6 py-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
            Explore Products
          </h1>
          <p className="text-slate-500 mt-2">
            Discover our collection of amazing products.
          </p>
          <p className="mt-3 text-indigo-600 font-semibold">
            Products Found: {mProducts.length}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
          {mProducts.map((item) => (
            <Product key={item.id} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
