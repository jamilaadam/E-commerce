import { useDispatch } from "react-redux"
import { addToCart } from "../Redux/Reduce/cart";
import { useState, useEffect } from "react";
import axios from "axios";

function  Product() {
    const dispatch = useDispatch();
    const HandleAddToCart =(item) =>{
            dispatch(addToCart(item))
        }

     const [product, setProduct] = useState([])
    const handleProduct = ()=>{
        axios.get('http://localhost:3000/product').then((res)=>{
            setProduct(res.data)
        })
        .catch((err)=>{
                console.log(err)
            })
    }

    useEffect(()=>{
         handleProduct()
     },[])

     console.log(product)
    return <>
    
  <div className="grid grid-cols-3 gap-16  py-10 ml-24">
    {
        product.map((product)=> {
            return <>
            <div>
                <img className="w-[250px] h-[250px] rounded-xl " src={`http://localhost:3000/AllImages/${product.image}`} alt="" />
                <div className="flex gap-10 ">
                    <h1 className="text-xl font-semibold ml-4">{product.name}</h1>
                    <p className="text-xl font-semibold ml-8">{product.price}</p>
                </div>
                <button onClick={()=> HandleAddToCart(product)} className="px-4 py-2 bg-blue-500 rounded-2xl mt-6 text-white">Add to cart</button>
            </div>
            </>
        })
    }
  </div>
    </>
    
}

export default Product