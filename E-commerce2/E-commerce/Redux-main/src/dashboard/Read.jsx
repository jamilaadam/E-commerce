import { useEffect, useState } from 'react'
import axios from 'axios'
import Sidebar from './Sidebar'

function Read() {

  const [product, setproduct] = useState([])

  const ReadApi = () => {
    axios
      .get("http://localhost:3000/Product")
      .then((res) => {
        setproduct(res.data)
      })
      .catch((err) => {
        console.log(err)
      })
  }

  useEffect(() => {
    ReadApi()
  }, [])

  const DeleteApi = (id) => {
    axios
      .delete(`http://localhost:3000/Product/${id}`)
      .then(() => {
        alert("waan delet gareyey")
        ReadApi()
      })
      .catch((err) => {
        console.log(err)
      })
  }

  return (
    <div className='flex gap-9'>
      <Sidebar />

      <div className='gr'>
        {
          product.map((product) => {
            return (
              <div key={product._id} className="flex justify-center gap-10 w-full mt-7">
                <table>
                  <thead>
                    <tr className='flex space-x-40 w-full bg-gray-200 p-3 rounded-2xl'>
                      <th>name</th>
                      <th>images</th>
                      <th>description</th>
                      <th>price</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr className='flex space-x-32 mt-5'>
                      <td>
                        <img
                          src={product.image}
                          alt=""
                          className='w-20 h-20 rounded-2xl'
                        />
                      </td>

                      <td className='mt-6'>
                        <p className='hover:text-black text-black font-medium h-5'>
                          {product.name}
                        </p>
                      </td>

                      <td className='mt-6'>
                        <p className='hover:text-green-400 h-5'>
                          {product.price}
                        </p>
                      </td>

                      <td className='mt-6'>
                        <button
                          onClick={() => DeleteApi(product._id)}
                          className='text-white px-4 py-1 bg-red-600 rounded-xl mr-3'
                        >
                          Delete
                        </button>
                      </td>

                      <td className='mt-6'>
                        <button
                          className='text-white px-4 py-1 bg-blue-600 rounded-xl'
                        >
                          Update
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default Read