import { useDispatch, useSelector } from "react-redux"
import { removeCart } from "../Redux/Reduce/cart"
import Product from "./Product"

function Cart() {
    const cartItems = useSelector((state) => state.productCart.cartItems)

    // removing cart
    const dispatch = useDispatch()
    const handleRemoveCart = (index) =>{
        dispatch(removeCart(index))
    }

    // total price calculation
    const totalPrice = cartItems.reduce(
        (state, item) => state + item.price,
        0
    )

    return <>
       <div className="py-16 flex flex-col gap-12 ml-24">
        {
            cartItems.map((product, index)=>{
                return <>
                <div className="flex gap-12 relative border-2 border-black rounded-2xl w-[600px] h-[300px] ">
                    <img className="w-[250px] h-[250px] rounded-xl mt-4 ml-5" src={`http://localhost:3000/AllImages/${product.image}`} alt="" />
                    <div className="flex  gap-5 mt-20 ">
                        <h1 className="text-xl font-semibold ml-4">{product.name}</h1>
                        <p className="text-xl font-semibold ml-8">{product.price}</p>
                    </div>
                <div className="absolute top-40 left-100">
                    <button onClick={() =>handleRemoveCart(index)} className="px-6 py-3 bg-blue-500 rounded-2xl text-white ">Remove</button>
                </div>
                </div>
               
                </>
            })
        }
       </div>
       <div className="w-[700px] h-[1px] bg-gray-400 ml-20">
        <hr />
          <h1 className="text-2xl font-semibold">Total Price:$ <span className="text-2xl font-semibold"> {totalPrice}</span></h1>
       </div>
    </>
}
export default Cart