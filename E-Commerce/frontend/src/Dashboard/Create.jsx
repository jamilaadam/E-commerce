import SideBar from "./SideBar"
import { useState } from "react"
import axios from "axios"

function Create() {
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

    const handleSubmit = async (e)=>{
        e.preventDefault()
        const formData = new FormData()
        for(let key in product){
            if(product[key]){
             formData.append(key, product[key])
            }
        }
        try{
            await axios.post('http://localhost:3000/product', formData)
            alert("Product created successfully")
            setProduct({
                name:"",
                image: null,
                desc: "",
                price: ""
            })
        }catch(err){
            console.log(err)
        }
    }
    console.log(product)

    return <>
      <div className="flex gap-10">
    <SideBar />
    <div>
        {/* <h1 className="text-2xl font-semibold">create</h1> */}
    </div>
    <div className="w-[600px] h-[400px] bg-white shadow-2xl rounded-2xl mt-8">
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4 pt-20 pl-8">
             <input  type="text"  name="name"  placeholder="Enter name"  value={product.name} onChange={handleChange} className="w-[250px] border-2 border-gray-300 rounded-xl pl-3"/>
             <input  type="file"  name="image"  placeholder="Enter image"  onChange={handleChange} className="w-[250px] border-2 border-gray-300 rounded-xl pl-3"/>
             <input  type="text"  name="desc"  placeholder="Enter description"  value={product.desc} onChange={handleChange} className="w-[250px] border-2 border-gray-300 rounded-xl pl-3"/>
             <input  type="text"  name="price"  placeholder="Enter price"  value={product.price} onChange={handleChange} className="w-[250px] border-2 border-gray-300 rounded-xl pl-3"/>
             <div className="ml-26 mt-6">
                <button type="submit" className="px-30 py-2 bg-blue-500 rounded-2xl  ">Create</button>
             </div>
            
        </form>
    </div>
    </div>

    </>
}

export default Create