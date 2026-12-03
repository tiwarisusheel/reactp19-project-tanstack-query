import { Outlet } from "react-router"
import Navbar from "../components/Navbar"

const MainLayout = () => {
  return (
    <div className="p-2 bg-amber-950 min-h-screen text-white">
        <Navbar />
        <div className="p-5">
          <Outlet />
        </div>
    </div>
  )
}

export default MainLayout