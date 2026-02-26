import {Link} from "react-router-dom"
import { FaCartArrowDown } from "react-icons/fa"   
import { useSelector } from "react-redux"
function Header() {
    const cartItems = useSelector((state)=> state.productCart.cartItems)

    return <>
    <div className="flex justify-between h-[50px] text-white bg-blue-500 px-5 py-1">
        <h1 className="text-2xl font-semibold">E-Commerce</h1>
        <ul className="flex gap-10 text-2xl">
            <Link to="/"><li>Home</li></Link>
            <Link to="/product"><li>product</li></Link>
            <Link to="/dashboard"><li>Admin</li></Link>

            <Link to="/cart"> <FaCartArrowDown className="text-4xl" /></Link>
            <li className="absolute top-0 right-2">{cartItems.length}</li>
        </ul>
       
    </div>
    </>
}

export default Header