import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "./Sidebar";

function Dashboard() {
  const [productCount, setProductCount] = useState(0);

  const productApi = async () => {
    try {
      const res = await axios.get("http://localhost:3000/Product");
      setProductCount(res.data.length);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    productApi();
  }, []);

  return (
    <div className="flex">
      <Sidebar />

      <div className="p-6 w-full">
        <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

        {/* Stats cards */}
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-blue-600 text-white p-6 rounded-xl">
            <h2 className="text-lg">Total Products</h2>
            <p className="text-4xl font-bold mt-2">{productCount}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
