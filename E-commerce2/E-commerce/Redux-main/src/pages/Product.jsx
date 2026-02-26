import { useDispatch } from "react-redux";
import { addToCart } from "../Redux/Reducer/cart";
import { useEffect, useState } from "react";
import axios from "axios";

function Product() {
  const dispatch = useDispatch();
  const [products, setProducts] = useState([]);

  // 🔹 FETCH PRODUCTS
  const handleProduct = () => {
    axios
      .get(" http://localhost:3000/Product")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    handleProduct();
  }, []);

  // 🔹 ADD TO CART
  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  return (
    <div className="grid grid-cols-3 mt-10 ml-20">
      {products.map((product) => (
        <div key={product._id} className="mt-10">
          <img
            className="w-[400px] h-[400px] rounded-[20px]"
            src={`http://localhost:3000/uploads/${product.image}`}
            alt={product.name}
          />

          <div className="flex gap-10 mt-2">
            <h1>{product.name}</h1>
            <p>${product.price}</p>
            <p>{product.description}</p>

          </div>

          <button
            onClick={() => handleAddToCart(product)}
            className="w-[120px] h-[40px] mt-3 bg-blue-400 rounded-[10px] text-white"
          >
            Add to cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Product;
