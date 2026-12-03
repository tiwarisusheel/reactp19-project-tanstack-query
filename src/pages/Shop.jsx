import ProductCard from "../components/ProductsCard";
import ProductCardSkeleton from "../components/ProductCardSkeleton";
import { useProductsApi } from "../hooks/productsHook";
import Filters from "../components/Filters";

const Shop = () => {
  const { isPending, data, error, filteredProducts, filterProducts } = useProductsApi();

  if (error) return <p>{error.message}</p>;

  const productsToRender = filteredProducts !== null ? filteredProducts : data

  return (
    <div className="p-6">
      {/* Filters at top */}
      <Filters filterProducts={filterProducts}/>

      {/* Products Grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {isPending
          ? Array.from({ length: 8 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))
          : productsToRender.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
      </div>
    </div>
  );
};

export default Shop;
