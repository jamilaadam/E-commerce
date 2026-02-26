import Product from "./pages/Product"
import Header from "./components/Header"
import Home from "./pages/Home"
import Data from "./components/Data"
import Cart from "./pages/Cart"
import Dashboard from "./dashboard/Dashboard"
import { Routes, Route } from "react-router-dom"
import Create from "./dashboard/Create"
import Read from "./dashboard/Read"

function App() {
  return <>

  <Header />
  <Routes >
    <Route path="/" element={<Home />} />
    <Route path="/product" element={<Product   />} />
    <Route path="/cart" element={<Cart />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/dashboard/create" element={<Create />} />
     <Route path="/dashboard/read" element={<Read />} />
  </Routes>

  </>
}

export default App