import { Link } from "react-router-dom"
import { FaCartArrowDown } from "react-icons/fa6";
import { useSelector } from "react-redux";
function Header () { 

        const CartValue = useSelector ((state) => state.productCart.CartItems)

    return <>
    <div className="flex h-[50px] pt-3 items-center text-white bg-blue-400 px-[40px] text-xl justify-between">
        <h1>E-commerce</h1>

        <ul className="flex gap-10">
             <Link to="/" ><li>Home</li></Link>
             <Link to="/product" ><li>product</li></Link> 
              <li><Link to="/dashboard">Dashboard</Link></li>

            
             <Link to="/cart" ><FaCartArrowDown className="text-4xl" /> 
             <li className="absolute top-0 right-5">{CartValue.length}</li></Link>
             


             {/* <Link to="/cart" ><FaCartArrowDown className="text-4xl " /><li className="absolute top-0 right-5">0</li></Link>             */}
        </ul>
    </div>
    </>
}

export default Header