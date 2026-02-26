import {   useDispatch, useSelector } from "react-redux"
import { removeCart } from "../Redux/Reducer/cart"

function Cart () {

    const CartValue = useSelector((state) => state.productCart.CartItems)

    const dispatch = useDispatch()

    const handleRemove = (index) => {
        dispatch(removeCart(index))
    }
    
    const totalPrice = CartValue.reduce(
        (state, item) => state + item.price,
        0
    )
   
   

    return <>
    <h1>Cart</h1>
    <div className="">

        {
            CartValue.map((item, index ) => {
                return <>
                <div className="w-[880px] h-[400px] ml-60 mt-10 border border-2 border-black bg-blue-5000 flex gap-30"> 
                <img className="w-[350px] h-[350px] ml-5" src={item.photo} alt="" />
                <div className="flex gap-10 mt-50 text-4xl">
                    <h1>{item.name}</h1>
                     <p>{item.price}</p>
                     <button onClick={() => handleRemove(index)} className="w-[150px] text-white h-[60px] rounded-[20px] bg-blue-500">Remove</button>
                </div>
                </div>
                </>
            })
        }

       <div>
        <hr className="w-[900px] ml-60 mt-20 " />
        <h1 className="text-2xl ml-60 mt-5">Total: $ <span className="font-bold text-2xl">{totalPrice}</span></h1>
       </div>
       

        
           
    </div>
    </>
}

export default Cart