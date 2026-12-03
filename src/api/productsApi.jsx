import { axiosInstance } from "../config/axiosInstance";

 export const getProductsDataApi = async ()=>{
  console.log("api calll product...")
    try {
      const res = await axiosInstance.get("/products");
      console.log(res.data.products)
      return res.data.products;
    } catch (error) {
      console.log("Error in product api", error)
    }
  }
