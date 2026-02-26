import { Link } from 'react-router-dom'

function Sidebar() {
  return (
    <div className='bg-blue-500 w-[250px] min-h-screen text-white p-4 '>
       <h2 className="text-xl font-bold mb-6">Admin</h2>
      <ul className="space-y-3" >
        <li className='' >
          <Link to="/dashboard" className="hover:underline" >Dashboard</Link>
        </li>
        <li className=''>
          <Link to="/dashboard/create" className='hover:underline'>Create</Link>
        </li>
        <li className='' >
          <Link to="/dashboard/read" className='hover:underline'>Read</Link>
        </li>
      </ul>
    </div>
  )
}

export default Sidebar;