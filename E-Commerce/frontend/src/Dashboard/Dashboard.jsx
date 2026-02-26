import SideBar from "./SideBar"

function Dashboard() {
    return <>
     <div className="flex gap-10">
    <SideBar />
    <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
    </div>
    </div>
    </>
}

export default Dashboard