import { NavLink } from "react-router"
import { LogOut } from "lucide-react";

const Navbar = () => {
  return (
    <div className="flex justify-between p-4 items-center">
        <h1>EarthMoon</h1>
        <div className="flex gap-5 text-md">
            <NavLink className={({isActive})=>{
              return isActive? "text-yellow-500" : "";
            }} 
            to={"/main"} 
            end
            >Home</NavLink>
            <NavLink className={({isActive})=>{
              return isActive? "text-yellow-500" : "";
            }}
             to={"/main/shop"}
             >Shop</NavLink>
            <NavLink className={({isActive})=>{
              return isActive? "text-yellow-500" : "";
            }} 
            to={"/main/about"}
            >About</NavLink>
        </div>
        <div className="flex gap-5 items-center">
            <h1>Hi, <strong className="text-blue-500">Susheel</strong></h1>
            <button>Cart</button>
            <LogOut className="cursor-pointer" size={18}/>
        </div>
    </div>
  )
}

export default Navbar