const ProductCardSkeleton = () => {
  return (
    <article className="w-full max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      {/* Image Skeleton */}
      <div className="relative h-64 animate-pulse bg-gray-200">
        <div className="absolute left-4 top-4 h-6 w-16 rounded-full bg-gray-300" />

        <div className="absolute right-4 top-4 h-6 w-20 rounded-full bg-gray-300" />

        <div className="flex h-full items-center justify-center">
          <div className="h-40 w-40 rounded-xl bg-gray-300" />
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="p-5">
        {/* Brand + Category */}
        <div className="mb-3 flex items-center justify-between">
          <div className="h-4 w-20 animate-pulse rounded bg-gray-200" />
          <div className="h-3 w-16 animate-pulse rounded bg-gray-200" />
        </div>

        {/* Title */}
        <div className="mb-2 h-6 w-4/5 animate-pulse rounded bg-gray-200" />

        {/* Description */}
        <div className="mb-2 h-4 w-full animate-pulse rounded bg-gray-200" />
        <div className="mb-4 h-4 w-3/4 animate-pulse rounded bg-gray-200" />

        {/* Tags */}
        <div className="mb-4 flex gap-2">
          <div className="h-6 w-14 animate-pulse rounded-md bg-gray-200" />
          <div className="h-6 w-16 animate-pulse rounded-md bg-gray-200" />
        </div>

        {/* Rating + Stock */}
        <div className="mb-4 flex items-center justify-between">
          <div className="h-4 w-12 animate-pulse rounded bg-gray-200" />
          <div className="h-4 w-20 animate-pulse rounded bg-gray-200" />
        </div>

        {/* Price */}
        <div className="mb-5 flex items-end gap-2">
          <div className="h-8 w-20 animate-pulse rounded bg-gray-200" />
          <div className="h-4 w-12 animate-pulse rounded bg-gray-200" />
        </div>

        {/* Button */}
        <div className="h-12 w-full animate-pulse rounded-xl bg-gray-200" />
      </div>
    </article>
  );
};

export default ProductCardSkeleton;