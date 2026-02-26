import { Link } from "react-router-dom"
function SideBar() {
    return <>
    <div className="w-[300px] h-[550px] bg-blue-400 text-white pl-8">
        <h1 className="text-3xl font-semibold pl-7 pt-10">Admin Panel</h1>
        <ul className=" pt-6 pl-8 text-2xl">
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/dashboard/create">Create</Link></li>
            <li><Link to="/dashboard/read">Read</Link></li>
            
        </ul>
    </div>
    </>
}

export default SideBar