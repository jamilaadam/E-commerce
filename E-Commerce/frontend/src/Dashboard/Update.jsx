import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
function Update() {
    const {id} = useParams()
    const [product, setProduct] = useState({
        name:"",
        image: null,
        desc: "",
        price: ""
    })

    const handleChange = (e)=>{
        const {name, value, files} = e.target
        setProduct({
            ...product,
            [name]: files ? files[0] : value
        })
    }

    const handleSubmit = async ()=>{
        axios.get(`http://localhost:3000/product/${id}`).then((res)=>{
            setProduct({
                name: res.data.name,
                image: null,
                desc: res.data.desc,
                price: res.data.price
            })
        }).catch((err)=>{
            console.log(err)
        })
    }

    useEffect(()=>{
        handleSubmit()
    },[id])
    console.log(product)

    const handleUpdate = async (e)=>{
        e.preventDefault()
        const formData = new FormData()
        for(let key in product){
            if(product[key]){
                formData.append(key, product[key])
            }
        }
        try{
            await axios.put(`http://localhost:3000/product/${id}`, formData)
            alert("Product updated successfully")  
        }catch(err){
            console.log(err)
        }
    }

    return <>
   <div className="w-[600px] h-[400px] bg-white shadow-2xl rounded-2xl mt-8 ml-28">
        <form onSubmit={handleUpdate} className="grid grid-cols-2 gap-4 pt-20 pl-8">
             <input  type="text"  name="name"  placeholder="Enter name"  value={product.name} onChange={handleChange} className="w-[250px] border-2 border-gray-300 rounded-xl pl-3"/>
             <input  type="file"  name="image"  placeholder="Enter image"  onChange={handleChange} className="w-[250px] border-2 border-gray-300 rounded-xl pl-3"/>
             <input  type="text"  name="desc"  placeholder="Enter description"  value={product.desc} onChange={handleChange} className="w-[250px] border-2 border-gray-300 rounded-xl pl-3"/>
             <input  type="text"  name="price"  placeholder="Enter price"  value={product.price} onChange={handleChange} className="w-[250px] border-2 border-gray-300 rounded-xl pl-3"/>
             <div className="ml-26 mt-6">
                <button type="submit" className="px-30 py-2 bg-blue-500 rounded-2xl  ">Update</button>
             </div>
            
        </form>
    </div>
    </>
}

export default Update