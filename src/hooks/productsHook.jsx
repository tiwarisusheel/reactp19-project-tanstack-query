import { useQuery } from "@tanstack/react-query";
import { getProductsDataApi } from "../api/productsApi";
import { useState } from "react";

export const useProductsApi = () => {
  const [filteredProducts, setFilteredProducts] = useState(null);

  const { data, isPending, error } = useQuery({
    queryKey: ["products"],
    queryFn: getProductsDataApi,
    staleTime: 5000,
  });

  const filterProducts = (searchParams) => {
    const filteredData = data.filter((product) =>
      product.title.toLowerCase().includes(searchParams.toLowerCase()),
    );
    setFilteredProducts(filteredData)
    console.log("filteredData", filteredData)
  };

  return {
    data,
    isPending,
    error,
    filterProducts,
    filteredProducts,
  };
};
