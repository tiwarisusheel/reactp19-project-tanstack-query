import { Star, ShoppingCart } from "lucide-react";

const ProductCard = ({ product }) => {
  const {
    title,
    brand,
    category,
    description,
    price,
    discountPercentage,
    rating,
    stock,
    availabilityStatus,
    thumbnail,
    tags,
  } = product;

  const discountedPrice = (
    price -
    (price * discountPercentage) / 100
  ).toFixed(2);

  return (
    <article className="w-full max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Image */}
      <div className="relative flex h-64 items-center justify-center bg-gray-100 p-6">
        <img
          src={thumbnail}
          alt={title}
          className="h-full w-full object-contain transition duration-300 hover:scale-105"
        />

        {/* Discount */}
        {discountPercentage > 0 && (
          <span className="absolute left-4 top-4 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
            -{discountPercentage}%
          </span>
        )}

        {/* Availability */}
        <span
          className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-medium ${
            availabilityStatus === "In Stock"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {availabilityStatus}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Brand + Category */}
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-indigo-600">
            {brand}
          </span>

          <span className="text-xs capitalize text-gray-500">
            {category}
          </span>
        </div>

        {/* Title */}
        <h2 className="mb-2 line-clamp-1 text-lg font-bold text-gray-900">
          {title}
        </h2>

        {/* Description */}
        <p className="mb-4 line-clamp-2 text-sm leading-5 text-gray-600">
          {description}
        </p>

        {/* Tags */}
        <div className="mb-4 flex flex-wrap gap-2">
          {tags?.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-gray-100 px-2 py-1 text-xs text-gray-600"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Rating + Stock */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star
              size={16}
              className="fill-yellow-400 text-yellow-400"
            />
            <span className="text-sm font-semibold text-gray-700">
              {rating}
            </span>
          </div>

          <span className="text-xs text-gray-500">
            {stock} available
          </span>
        </div>

        {/* Price */}
        <div className="mb-5 flex items-end gap-2">
          <span className="text-2xl font-bold text-gray-900">
            ${discountedPrice}
          </span>

          <span className="text-sm text-gray-400 line-through">
            ${price}
          </span>
        </div>

        {/* Button */}
        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-black px-4 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 active:scale-[0.98]"
        >
          <ShoppingCart size={18} />
          Add to Cart
        </button>
      </div>
    </article>
  );
};

export default ProductCard;