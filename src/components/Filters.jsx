// import { useProductsApi } from "../hooks/productsHook"

const Filters = ({filterProducts}) => {

  // const {filterProducts} = useProductsApi() 
  //Dono jagah custom hook call karne par useProductsApi ke andar useState ki do alag instances create hoti hain.
  // Custom hook reusable logic deta hai, lekin uske andar ka useState automatically components ke beech shared nahi hota.

  return (
    <div className="flex gap-6 p-3 rounded border border-gray-500">
        <div className="flex gap-8 w-full">
            <input 
             onChange={(e)=>filterProducts(e.target.value)}
             className="p-2 outline-0 border w-full rounded"
             type="text" 
             placeholder="Search Products..." />
            <button className="p-2 bg-white/50 text-black rounded border-0">Search</button>
        </div>
        <div className="bg-amber-50 text-black rounded">
          <span>Select Categories</span>
          <select className="text-black">
            <option value="beauty">beauty</option>
            <option value="fragrances">fragrances</option>
            <option value="furniture">furniture</option>
            <option value="groceries">groceries</option>
          </select>
        </div>
    </div>
  )
}

export default Filters