import ProductCard from './ProductCard';

const ProductSection = ({ title, products, showViewMore = true }) => {
  if (!products || products.length === 0) {
    return null;
  }

  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-b-4 border-blue-600 pb-2">
            {title}
          </h2>
          {showViewMore && (
            <a
              href="/search"
              className="text-blue-600 hover:text-blue-800 font-semibold text-sm md:text-base"
            >
              Xem tất cả →
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {products.slice(0, 10).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
