import axios from "axios"
import SideBar from "./SideBar"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
function Read() {
    const navigate = useNavigate()
    const [product, setProduct] = useState([])

    const getProduct = ()=>{
        axios.get("http://localhost:3000/product").then((res)=>{
            setProduct(res.data)
        }).catch((err)=>{
            console.log(err)
        })
    }

    useEffect(()=>{
        getProduct()
    },[])

    console.log(product)

    return <>
      <div className="flex gap-10">
    <SideBar />
    <div className="grid grid-cols-3 gap-10 ml-8 mt-6" >
       {
        product.map((item)=>{
            return <>
            <div > 
            <img src={`http://localhost:3000/AllImages/${item.image}`} alt="" className="w-[200px] h-[200px] rounded-2xl" />
            <div className="flex gap-6 text-2xl font-semibold">
            <h1>{item.name}</h1>
            <p>{item.price}</p>
            </div>
            <button onClick={() => navigate(`/dashboard/update/${item._id}`)}className="px-3 py-2 bg-blue-500 mt-5 text-white rounded-2xl">Update</button>
            <button className="px-3 py-2 bg-blue-500 ml-10 rounded-2xl text-white">Delete</button>
            </div>
            </>
        })
       }
    </div>
    </div>
    </>                                                            
}

export default Read